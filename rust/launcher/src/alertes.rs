//! Alertes Discord sur les connexions au launcher : échec, adresse bloquée, connexion réussie.
//! Attaque venue d'Internet : l'accès public est coupé par la commande réglée (`si_attaque`).
//! L'adresse du webhook (`discord_webhook` dans config.local.json) est un secret : jamais dans
//! /api/etat, ni dans le journal, ni dans les arguments de curl (visibles avec `ps`).

use std::collections::HashMap;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::sync::Mutex;
use std::time::Duration;

use serde_json::{json, Value};

use crate::{lire_json, maintenant, tenir};

const SILENCE: f64 = 600.0; // une alerte d'échec par adresse toutes les 10 min
const ECHECS_MAX: usize = 20; // et 20 alertes d'échec en 10 min, toutes adresses confondues

pub enum Genre {
    Echec,
    Bloquee,
    Reussie,
}

pub struct Alertes {
    local: PathBuf,
    recentes: Mutex<HashMap<String, f64>>, // adresse -> heure de l'alerte
}

impl Alertes {
    pub fn new(local: &Path) -> Alertes {
        Alertes { local: local.to_path_buf(), recentes: Mutex::new(HashMap::new()) }
    }

    /// Prévient sur Discord, en fond : la connexion n'attend pas. `internet` : le visiteur arrive par
    /// Funnel ; une attaque lance alors la commande `si_attaque.couper` (config.local.json).
    pub fn connexion(&self, ip: &str, genre: Genre, internet: bool) {
        let Some((mut texte, attaque)) = self.message(ip, &genre, maintenant()) else { return };
        texte += &format!(" ({})", crate::heure("%d/%m %H:%M:%S"));
        // relu à chaque fois : les réglages prennent effet sans redémarrer
        let conf = lire_json(&self.local).unwrap_or(Value::Null);
        let couper: Vec<String> =
            conf["si_attaque"]["couper"].as_array().map(|a| a.iter().filter_map(|x| x.as_str().map(str::to_string)).collect()).unwrap_or_default();
        std::thread::spawn(move || {
            if internet && !couper.is_empty() {
                let a_la_main = format!("`{}`", couper.join(" "));
                if attaque {
                    texte += &match lancer(&couper) {
                        Ok(()) => format!("\n🔒 Accès Internet coupé. Pour le rouvrir, sur le Mac : `{}`", conf["si_attaque"]["rouvrir"].as_str().unwrap_or("?")),
                        Err(e) => format!("\n❗ Coupure automatique impossible ({e}). À lancer sur le Mac : {a_la_main}"),
                    };
                    println!("  [alerte] {}", texte.replace('\n', " "));
                } else if matches!(genre, Genre::Reussie) {
                    texte += &format!("\nPour couper l'accès Internet, sur le Mac : {a_la_main}");
                }
            }
            let Some(url) = conf["discord_webhook"].as_str().map(str::trim).filter(|u| !u.is_empty()) else { return };
            if let Err(e) = envoyer(url, &texte) {
                println!("  [alerte] Discord : envoi impossible ({})", e);
            }
        });
    }

    /// Le texte à envoyer et « c'est une attaque » ; None si cet échec vient d'être signalé. Blocages
    /// (rares : 5 erreurs chacun) et réussites sont toujours dits : une rafale ne doit pas les cacher.
    fn message(&self, ip: &str, genre: &Genre, t: f64) -> Option<(String, bool)> {
        match genre {
            Genre::Reussie => return Some((format!("🔓 Connexion réussie au launcher depuis {ip}. Si ce n'est pas toi, coupe l'accès et change le mot de passe."), false)),
            Genre::Bloquee => return Some((format!("⛔ Trop d'essais sur le launcher : adresse {ip} bloquée"), true)),
            Genre::Echec => {}
        }
        let mut r = tenir(&self.recentes);
        r.retain(|_, quand| t - *quand < SILENCE);
        if r.len() >= ECHECS_MAX || r.contains_key(ip) {
            return None;
        }
        r.insert(ip.to_string(), t);
        let texte = format!("⚠️ Échec de connexion au launcher depuis {ip}");
        if r.len() < ECHECS_MAX {
            return Some((texte, false));
        }
        Some((format!("{texte}\n🚨 {ECHECS_MAX} adresses différentes en 10 min : alertes d'échec en pause, 10 min au plus"), true))
    }
}

fn lancer(cmd: &[String]) -> Result<(), String> {
    let mut c = Command::new(&cmd[0]);
    c.args(&cmd[1..]);
    match crate::sortie(c, Duration::from_secs(30)) {
        Ok(s) if s.status.success() => Ok(()),
        Ok(s) => Err(format!("code {}", s.status.code().unwrap_or(-1))),
        Err(crate::Echec::Lancement(e)) => Err(e.to_string()),
        Err(crate::Echec::Delai) => Err("trop long".into()),
    }
}

fn envoyer(url: &str, texte: &str) -> Result<(), String> {
    if url.contains(['"', '\\', '\n', '\r']) {
        return Err("adresse du webhook invalide".into());
    }
    let corps = json!({"content": texte, "allowed_mentions": {"parse": []}}).to_string();
    let mut c = Command::new("curl");
    // -q : sans ~/.curlrc ; -K - : l'adresse arrive par l'entrée
    c.args(["-q", "-sS", "-f", "-m", "15", "-o", "/dev/null", "-H", "Content-Type: application/json", "--data-binary", &corps, "-K", "-"]);
    let mut enfant = c.stdin(Stdio::piped()).stdout(Stdio::null()).stderr(Stdio::piped()).spawn().map_err(|e| format!("curl : {e}"))?;
    if let Some(mut entree) = enfant.stdin.take() {
        entree.write_all(format!("url = \"{url}\"\n").as_bytes()).map_err(|e| e.to_string())?;
    }
    let s = enfant.wait_with_output().map_err(|e| e.to_string())?;
    if s.status.success() {
        return Ok(());
    }
    Err(String::from_utf8_lossy(&s.stderr).trim().replace(url, "webhook"))
}

#[cfg(test)]
mod essais {
    use super::*;

    #[test]
    fn echecs_limites_le_reste_toujours_dit() {
        let a = Alertes::new(Path::new("/nulle-part.json"));
        assert!(!a.message("1.1.1.1", &Genre::Echec, 0.0).unwrap().1);
        assert!(a.message("1.1.1.1", &Genre::Echec, 1.0).is_none()); // déjà dit
        for n in 2..ECHECS_MAX {
            assert!(!a.message(&format!("2.2.2.{n}"), &Genre::Echec, 3.0).unwrap().1);
        }
        let (texte, attaque) = a.message("3.3.3.3", &Genre::Echec, 4.0).unwrap();
        assert!(attaque && texte.contains("pause"));
        assert!(a.message("4.4.4.4", &Genre::Echec, 5.0).is_none());
        for _ in 0..2 {
            assert!(!a.message("4.4.4.4", &Genre::Reussie, 5.0).unwrap().1);
            assert!(a.message("4.4.4.4", &Genre::Bloquee, 5.0).unwrap().1);
        }
        assert!(a.message("1.1.1.1", &Genre::Echec, SILENCE + 5.0).is_some());
    }
}
