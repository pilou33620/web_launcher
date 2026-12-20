//! LLM local (LM Studio sur le Mac) : lister, charger, décharger les modèles, et leur poser une
//! question. Le launcher sert de passerelle : la page n'appelle que /api/llm/..., après connexion,
//! et seul le launcher joint LM Studio (llm_url dans config.local.json, sinon la variable LLM_URL,
//! sinon http://127.0.0.1:1234). Requêtes faites par curl, déjà requis par le launcher.

use std::io::Write;
use std::process::{Command, Stdio};

use serde_json::{json, Map, Value};

use crate::texte;

pub const URL_DEFAUT: &str = "http://127.0.0.1:1234";
const ATTENTE: &str = "600"; // secondes : charger un gros modèle ou une longue réponse
const ROLES: [&str; 3] = ["system", "user", "assistant"];
const MAX_MESSAGES: usize = 200;

/// L'adresse de LM Studio : config.local.json, puis LLM_URL (conteneur Docker), puis le défaut.
pub fn url(conf: &Map<String, Value>) -> String {
    let c = conf.get("llm_url").and_then(Value::as_str).map(str::to_string);
    let u = c.or_else(|| std::env::var("LLM_URL").ok()).filter(|u| !u.trim().is_empty());
    u.unwrap_or_else(|| URL_DEFAUT.into()).trim().trim_end_matches('/').to_string()
}

/// Appelle LM Studio : (code HTTP, JSON rendu). Code 502 si LM Studio ne répond pas.
pub fn appeler(base: &str, chemin: &str, corps: Option<&Value>) -> (u16, Value) {
    let mut c = Command::new("curl");
    c.args(["-sS", "--connect-timeout", "5", "-m", ATTENTE, "-w", "\n%{http_code}", "-H", "Content-Type: application/json"]);
    if corps.is_some() {
        c.args(["-X", "POST", "--data-binary", "@-"]);
    }
    c.arg(format!("{}{}", base, chemin)).stdin(Stdio::piped()).stdout(Stdio::piped()).stderr(Stdio::piped());
    let injoignable = |e: String| (502, json!({ "erreur": format!("LM Studio injoignable ({}) : {}", base, e) }));
    let mut enfant = match c.spawn() {
        Ok(e) => e,
        Err(e) => return injoignable(format!("curl : {}", e)),
    };
    if let (Some(mut entree), Some(v)) = (enfant.stdin.take(), corps) {
        let _ = entree.write_all(v.to_string().as_bytes());
    } // entrée fermée ici : curl envoie le corps
    let sortie = match enfant.wait_with_output() {
        Ok(s) => s,
        Err(e) => return injoignable(e.to_string()),
    };
    let tout = String::from_utf8_lossy(&sortie.stdout);
    let (reponse, code) = tout.rsplit_once('\n').unwrap_or(("", &tout));
    let code: u16 = code.trim().parse().unwrap_or(0);
    if !sortie.status.success() || code == 0 {
        return injoignable(String::from_utf8_lossy(&sortie.stderr).trim().chars().take(300).collect());
    }
    match serde_json::from_str::<Value>(reponse) {
        Ok(v) if code < 400 => (code, v),
        // LM Studio rend {"error": "..."} ou {"error": {"message": "..."}}
        Ok(v) => {
            let e = v.get("error").map(|e| e.get("message").unwrap_or(e).clone()).unwrap_or(v);
            (code, json!({ "erreur": e.as_str().map(str::to_string).unwrap_or_else(|| e.to_string()) }))
        }
        Err(_) => (502, json!({ "erreur": format!("réponse illisible de LM Studio (HTTP {})", code) })),
    }
}

/// Démarre le serveur de LM Studio par sa commande `lms` (dans le PATH, sinon ~/.lmstudio/bin) :
/// seulement quand le launcher tourne sur le même poste que LM Studio (pas depuis Docker).
pub fn demarrer() -> Result<String, String> {
    let maison = std::env::var_os("HOME").map(std::path::PathBuf::from).unwrap_or_default();
    let lms = crate::dans_le_path("lms").unwrap_or_else(|| maison.join(".lmstudio/bin/lms"));
    if !lms.is_file() {
        return Err("commande lms introuvable : démarrer le serveur dans LM Studio (onglet Developer)".into());
    }
    let mut c = Command::new(lms);
    c.args(["server", "start"]);
    match crate::sortie(c, std::time::Duration::from_secs(120)) {
        Ok(o) if o.status.success() => Ok(String::from_utf8_lossy(&o.stdout).trim().to_string()),
        Ok(o) => Err(format!("lms server start : {}", String::from_utf8_lossy(&o.stderr).trim().chars().take(300).collect::<String>())),
        Err(_) => Err("lms server start n'a pas répondu".into()),
    }
}

/// Un relevé du Mac par macmon (Apple Silicon, sans sudo : `brew install macmon`) : RAM, CPU, GPU,
/// puissances, températures, ventilateurs. Rendu tel quel, sans le détail par cœur, plus « ssd ».
pub fn mesures() -> Result<Value, String> {
    let macmon = crate::dans_le_path("macmon").unwrap_or_else(|| "/opt/homebrew/bin/macmon".into());
    if !macmon.is_file() {
        return Err("macmon absent : brew install macmon".into());
    }
    let avant = (stats_ssd(), std::time::Instant::now());
    let mut c = Command::new(macmon);
    c.args(["pipe", "-s", "1", "-i", "500"]);
    let o = crate::sortie(c, std::time::Duration::from_secs(10)).map_err(|_| "macmon n'a pas répondu".to_string())?;
    let mut v: Value = serde_json::from_slice(&o.stdout).map_err(|_| "relevé macmon illisible".to_string())?;
    if let Some(m) = v.as_object_mut() {
        for k in ["cpu_tiers", "ecpu_cores", "pcpu_cores"] {
            m.remove(k);
        }
        // l'activité du SSD pendant le relevé de macmon (≥ 500 ms), qui ne la mesure pas
        if let (Some(a), Some(b)) = (avant.0, stats_ssd()) {
            m.insert("ssd".into(), activite_ssd(a, b, avant.1.elapsed().as_secs_f64()));
        }
    }
    Ok(v)
}

/// Compteurs cumulés du SSD interne (ioreg, sans sudo) : [octets lus, octets écrits, ns passées à
/// lire, ns passées à écrire]. shortcut: le premier IOBlockStorageDriver est le disque interne
/// (disk0, enregistré au démarrage) ; choisir par nom de disque si un disque externe passe devant.
fn stats_ssd() -> Option<[u64; 4]> {
    let mut c = Command::new("ioreg");
    c.args(["-c", "IOBlockStorageDriver", "-r", "-d", "1", "-w", "0"]);
    let o = crate::sortie(c, std::time::Duration::from_secs(5)).ok()?;
    compteurs_ssd(&String::from_utf8_lossy(&o.stdout))
}

fn compteurs_ssd(texte: &str) -> Option<[u64; 4]> {
    let stats = texte.lines().find(|l| l.contains("\"Statistics\""))?;
    let lire = |cle: &str| -> Option<u64> {
        let reste = &stats[stats.find(&format!("\"{cle}\"="))? + cle.len() + 3..];
        reste[..reste.find(|c: char| !c.is_ascii_digit()).unwrap_or(reste.len())].parse().ok()
    };
    Some([lire("Bytes (Read)")?, lire("Bytes (Write)")?, lire("Total Time (Read)")?, lire("Total Time (Write)")?])
}

/// { occupation : part du temps où le SSD a servi des lectures ou écritures (0 à 1, comme %util de
/// iostat ; plafonnée à 1 car les requêtes simultanées se cumulent), lecture et ecriture en octets/s }.
fn activite_ssd(a: [u64; 4], b: [u64; 4], secondes: f64) -> Value {
    let d = |i: usize| b[i].saturating_sub(a[i]) as f64;
    json!({
        "occupation": ((d(2) + d(3)) / 1e9 / secondes).min(1.0),
        "lecture": d(0) / secondes,
        "ecriture": d(1) / secondes,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ssd_lu_dans_ioreg() {
        let t = r#"+-o IOBlockStorageDriver  <class IOBlockStorageDriver>
    {
      "Statistics" = {"Operations (Write)"=10,"Bytes (Read)"=1000,"Total Time (Read)"=200000000,"Bytes (Write)"=50,"Total Time (Write)"=300000000}
    }"#;
        let a = compteurs_ssd(t).unwrap();
        assert_eq!(a, [1000, 50, 200000000, 300000000]);
        let v = activite_ssd([0; 4], a, 2.0);
        assert_eq!(v["occupation"], 0.25);
        assert_eq!(v["lecture"], 500.0);
        assert!(compteurs_ssd("rien").is_none());
    }
}

/// Applications jamais fermées par « Libérer la RAM » (début de l'identifiant de bundle) : le serveur
/// Moonlight (Lumax) et Moonlight, Tailscale (accès à distance), le Finder, Claude, le Terminal, Steam.
const GARDER: [&str; 7] =
    ["cc.saxcave.lumax", "com.moonlight-stream", "io.tailscale", "com.apple.finder", "com.anthropic.", "com.apple.terminal", "com.valvesoftware.steam"];

/// Demande à chaque application du Dock de quitter, comme Cmd+Q (NSRunningApplication.terminate :
/// sans autorisation « contrôler l'app » à donner) : une app avec un document non enregistré pose sa
/// question et reste ouverte. Gardées : celles de GARDER (argv) et l'app au premier plan.
const SCRIPT_QUITTER: &str = r#"function run(garder) {
  ObjC.import("AppKit");
  const moi = $.NSRunningApplication.currentApplication.processIdentifier;
  const apps = $.NSWorkspace.sharedWorkspace.runningApplications;
  const r = { fermees: [], gardees: [] };
  for (let i = 0; i < apps.count; i++) {
    const a = apps.objectAtIndex(i);
    if (a.activationPolicy != 0 || a.processIdentifier == moi) continue;
    const nom = ObjC.unwrap(a.localizedName) || "?", id = (ObjC.unwrap(a.bundleIdentifier) || "").toLowerCase();
    if (a.active || garder.some((g) => id.startsWith(g))) r.gardees.push(nom);
    else (a.terminate ? r.fermees : r.gardees).push(nom);
  }
  return JSON.stringify(r);
}"#;

/// « Libérer la RAM » : décharge tous les modèles de LM Studio, puis ferme les applications qui ne
/// servent pas (voir SCRIPT_QUITTER). Rend { modeles, fermees, gardees, erreur? }.
pub fn liberer(base: &str) -> Value {
    let mut modeles = Vec::new();
    let (code, v) = appeler(base, "/api/v1/models", None);
    if code == 200 {
        for m in v.get("models").and_then(Value::as_array).into_iter().flatten() {
            for i in m.get("loaded_instances").and_then(Value::as_array).into_iter().flatten() {
                let Some(id) = i.get("id").and_then(Value::as_str) else { continue };
                if appeler(base, "/api/v1/models/unload", Some(&json!({ "instance_id": id }))).0 < 400 {
                    modeles.push(m.get("display_name").or(m.get("key")).cloned().unwrap_or(json!(id)));
                }
            }
        }
    }
    let mut c = Command::new("osascript");
    c.args(["-l", "JavaScript", "-e", SCRIPT_QUITTER]).args(GARDER);
    let apps = match crate::sortie(c, std::time::Duration::from_secs(20)) {
        Ok(o) if o.status.success() => serde_json::from_slice::<Value>(&o.stdout).map_err(|_| "réponse illisible".to_string()),
        Ok(o) => Err(String::from_utf8_lossy(&o.stderr).trim().chars().take(300).collect()),
        Err(_) => Err("osascript n'a pas répondu".into()),
    };
    let mut r = json!({ "modeles": modeles, "fermees": [], "gardees": [] });
    match apps {
        Ok(a) => {
            r["fermees"] = a["fermees"].clone();
            r["gardees"] = a["gardees"].clone();
        }
        Err(e) => r["erreur"] = json!(format!("fermeture des applications impossible : {}", e)),
    }
    r
}

/// Le contenu d'un message, recopié s'il est permis : un texte non vide, ou une liste de parties
/// « text » et « image_url ». Images seulement en data: (jointes par la page) : LM Studio ne va rien
/// chercher sur le réseau.
fn contenu_permis(v: &Value) -> Option<Value> {
    if let Some(t) = v.as_str() {
        return (!t.is_empty()).then(|| json!(t));
    }
    let mut parties = Vec::new();
    for p in v.as_array()? {
        match p.get("type").and_then(Value::as_str)? {
            "text" => parties.push(json!({ "type": "text", "text": p.get("text")?.as_str()? })),
            "image_url" => {
                let url = p.get("image_url")?.get("url")?.as_str()?;
                let image = ["png", "jpeg", "webp", "gif"].iter().any(|f| url.starts_with(&format!("data:image/{};base64,", f)));
                if !image {
                    return None;
                }
                parties.push(json!({ "type": "image_url", "image_url": { "url": url } }));
            }
            _ => return None,
        }
    }
    (!parties.is_empty()).then(|| Value::Array(parties))
}

/// Le chemin et le corps envoyés à LM Studio pour une action de la page ; Err : demande refusée.
/// Seuls les champs connus passent : la page ne choisit ni le chemin ni les options.
pub fn demande(action: &str, d: &Map<String, Value>) -> Result<(&'static str, Value), String> {
    let modele = texte(d.get("model"), "", 300);
    match action {
        "charger" if !modele.is_empty() => Ok(("/api/v1/models/load", json!({ "model": modele }))),
        "decharger" => {
            let id = texte(d.get("instance_id"), "", 300);
            if id.is_empty() {
                return Err("instance_id manquant".into());
            }
            Ok(("/api/v1/models/unload", json!({ "instance_id": id })))
        }
        "chat" if !modele.is_empty() => {
            let Some(liste) = d.get("messages").and_then(Value::as_array) else { return Err("messages manquants".into()) };
            let mut messages = Vec::new();
            for m in liste.iter().rev().take(MAX_MESSAGES).rev() {
                let role = texte(m.get("role"), "", 20);
                let contenu = m.get("content").and_then(contenu_permis);
                let Some(contenu) = contenu.filter(|_| ROLES.contains(&role.as_str())) else {
                    return Err("message invalide".into());
                };
                messages.push(json!({ "role": role, "content": contenu }));
            }
            if messages.is_empty() {
                return Err("messages manquants".into());
            }
            Ok(("/v1/chat/completions", json!({ "model": modele, "messages": messages, "stream": false })))
        }
        "charger" | "chat" => Err("modèle manquant".into()),
        _ => Err("action inconnue".into()),
    }
}

#[cfg(test)]
mod essais {
    use super::*;

    fn obj(v: Value) -> Map<String, Value> {
        v.as_object().unwrap().clone()
    }

    #[test]
    fn demandes() {
        let (c, v) = demande("charger", &obj(json!({"model": "prism-ml/bonsai-27b", "x": 1}))).unwrap();
        assert_eq!((c, v), ("/api/v1/models/load", json!({"model": "prism-ml/bonsai-27b"})));
        assert_eq!(demande("decharger", &obj(json!({"instance_id": "a"}))).unwrap().0, "/api/v1/models/unload");
        assert!(demande("decharger", &obj(json!({}))).is_err());
        assert!(demande("charger", &obj(json!({}))).is_err());
        assert!(demande("supprimer", &obj(json!({"model": "a"}))).is_err());
        let msg = json!({"model": "a", "messages": [{"role": "user", "content": "salut", "autre": 1}]});
        let (c, v) = demande("chat", &obj(msg)).unwrap();
        assert_eq!(c, "/v1/chat/completions");
        assert_eq!(v["messages"], json!([{"role": "user", "content": "salut"}]));
        assert_eq!(v["stream"], json!(false));
        assert!(demande("chat", &obj(json!({"model": "a", "messages": [{"role": "tool", "content": "x"}]}))).is_err());
        assert!(demande("chat", &obj(json!({"model": "a", "messages": []}))).is_err());
        let image = json!([{"type": "text", "text": "quoi ?"}, {"type": "image_url", "image_url": {"url": "data:image/jpeg;base64,AAAA"}}]);
        let (_, v) = demande("chat", &obj(json!({"model": "a", "messages": [{"role": "user", "content": image.clone()}]}))).unwrap();
        assert_eq!(v["messages"][0]["content"], image);
        for mauvais in [
            json!([{"type": "image_url", "image_url": {"url": "http://exemple.fr/a.png"}}]),
            json!([{"type": "image_url", "image_url": {"url": "data:text/html;base64,AAAA"}}]),
            json!([{"type": "audio", "data": "x"}]),
            json!([]),
        ] {
            assert!(demande("chat", &obj(json!({"model": "a", "messages": [{"role": "user", "content": mauvais}]}))).is_err());
        }
    }

    #[test]
    fn adresse() {
        assert_eq!(url(&obj(json!({"llm_url": "http://mac:1234/ "}))), "http://mac:1234");
    }

    #[test]
    fn injoignable() {
        // port 9 (discard) : personne n'écoute
        let (code, v) = appeler("http://127.0.0.1:9", "/api/v1/models", None);
        assert_eq!(code, 502);
        assert!(v["erreur"].as_str().unwrap().contains("injoignable"));
    }
}
