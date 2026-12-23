//! Alertes Discord sur les connexions au launcher : échec, adresse bloquée, connexion réussie.
//! L'adresse du webhook (`discord_webhook` dans config.local.json) est un secret : jamais dans
//! /api/etat, ni dans le journal, ni dans les arguments de curl (visibles avec `ps`).

use std::collections::HashMap;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::sync::Mutex;

use serde_json::{json, Value};

use crate::{lire_json, maintenant, tenir};

const SILENCE: f64 = 600.0; // une alerte de même genre par adresse toutes les 10 min
const ECHECS_MAX: usize = 20; // et 20 alertes d'échec en 10 min, toutes adresses confondues

pub enum Genre {
    Echec,
    Bloquee,
    Reussie,
}

pub struct Alertes {
    local: PathBuf,
    recentes: Mutex<HashMap<String, f64>>, // adresse et genre -> heure de l'alerte
}

impl Alertes {
    pub fn new(local: &Path) -> Alertes {
        Alertes { local: local.to_path_buf(), recentes: Mutex::new(HashMap::new()) }
    }

    /// Prévient sur Discord, en fond : la connexion n'attend pas. Sans webhook réglé : rien.
    pub fn connexion(&self, ip: &str, genre: Genre) {
        // relu à chaque fois : le réglage prend effet sans redémarrer
        let conf = lire_json(&self.local).unwrap_or(Value::Null);
        let Some(url) = conf["discord_webhook"].as_str().map(str::trim).filter(|u| !u.is_empty()) else { return };
        let Some(texte) = self.message(ip, genre, maintenant()) else { return };
        let (url, texte) = (url.to_string(), format!("{} ({})", texte, crate::heure("%d/%m %H:%M:%S")));
        std::thread::spawn(move || {
            if let Err(e) = envoyer(&url, &texte) {
                println!("  [alerte] Discord : envoi impossible ({})", e);
            }
        });
    }

    /// Le texte à envoyer, ou None si cette alerte vient d'être donnée. Une connexion réussie est
    /// toujours signalée : une rafale d'échecs ne doit pas pouvoir la cacher.
    fn message(&self, ip: &str, genre: Genre, t: f64) -> Option<String> {
        let (cle, texte) = match genre {
            Genre::Reussie => return Some(format!("🔓 Connexion réussie au launcher depuis {ip}. Si ce n'est pas toi, change le mot de passe.")),
            Genre::Echec => (format!("echec {ip}"), format!("⚠️ Échec de connexion au launcher depuis {ip}")),
            Genre::Bloquee => (format!("bloquee {ip}"), format!("⛔ Trop d'essais sur le launcher : adresse {ip} bloquée")),
        };
        let mut r = tenir(&self.recentes);
        r.retain(|_, quand| t - *quand < SILENCE);
        if r.len() >= ECHECS_MAX || r.contains_key(&cle) {
            return None;
        }
        r.insert(cle, t);
        Some(if r.len() == ECHECS_MAX { format!("{texte}\n🚨 Beaucoup d'essais : alertes d'échec en pause, 10 min au plus") } else { texte })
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
    fn echecs_limites_reussites_toujours_dites() {
        let a = Alertes::new(Path::new("/nulle-part.json"));
        assert!(a.message("1.1.1.1", Genre::Echec, 0.0).unwrap().contains("1.1.1.1"));
        assert!(a.message("1.1.1.1", Genre::Echec, 1.0).is_none()); // déjà dit
        assert!(a.message("1.1.1.1", Genre::Bloquee, 2.0).is_some()); // autre genre
        for n in 3..ECHECS_MAX {
            assert!(!a.message(&format!("2.2.2.{n}"), Genre::Echec, 3.0).unwrap().contains("pause"));
        }
        assert!(a.message("3.3.3.3", Genre::Echec, 4.0).unwrap().contains("pause"));
        assert!(a.message("4.4.4.4", Genre::Echec, 5.0).is_none());
        assert!(a.message("4.4.4.4", Genre::Reussie, 5.0).is_some());
        assert!(a.message("1.1.1.1", Genre::Echec, SILENCE + 5.0).is_some());
    }
}
