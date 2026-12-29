# web_launcher

Une page web, toujours allumée sur le Raspberry Pi, pour piloter tous les web tools :
**démarrer / arrêter**, **ouvrir** dans un nouvel onglet, voir leur **adresse locale**,
**vérifier et installer les mises à jour** GitHub (l'outil redémarre tout seul), et
**télécharger** un outil absent de `~/Documents`.

Depuis n'importe quel appareil du réseau local : **http://launcher.local**

| Outil | Dépôt | Port | Dossier |
|---|---|---|---|
| ToothDentaire | [tooth_dentaire](https://github.com/pilou33620/tooth_dentaire) | 8150 | `~/Documents/tooth_dentaire` |
| MenuGamelles | [web_menu](https://github.com/pilou33620/web_menu) (privé) | 8080 | `~/Documents/web_menu` |
| Conquête1790 | [web_conquete](https://github.com/pilou33620/web_conquete) | 8790 | `~/Documents/web_conquete` |
| WebSuite | [web_suite](https://github.com/pilou33620/web_suite) | 8100 | `~/Documents/web_suite` (ou `WEB_TOOLS`, `WEB_SUITE`) |
| GridMaster | [web_power](https://github.com/pilou33620/web_power) | 8794 | `~/Documents/web_power` |
| Héliosphère | [web_space](https://github.com/pilou33620/web_space) | 8795 | `~/Documents/web_space` |
| Rugby Top 14 | [web_rugby](https://github.com/pilou33620/web_rugby) | 8796 | `~/Documents/web_rugby` |
| WebFire | [web_fire](https://github.com/pilou33620/web_fire) | 8797 | `~/Documents/web_fire` |
| Manuels | [web_manuel](https://github.com/pilou33620/web_manuel) | 8798 | `~/Documents/web_manuel` |
| Ferme Val Vert | [web_ferme](https://github.com/pilou33620/web_ferme) | 8799 | `~/Documents/web_ferme` |
| Royaumes des Rives | [web_royaumes](https://github.com/pilou33620/web_royaumes) | 8800 | `~/Documents/web_royaumes` (Rust : exécutable compilé ou téléchargé par `binaires.sh`) |
| Tower Défense | [web_defense](https://github.com/pilou33620/web_defense) | 8801 | `~/Documents/web_defense` |
| Web Game | [web_game](https://github.com/pilou33620/web_game) | 8803 | `~/Documents/web_game` (launcher de jeux, un jeu par dossier) |
| ThemeHospital | [web_theme_H](https://github.com/pilou33620/web_theme_H) | 8791 | `~/Documents/web_theme_H` (dépendances : `sh raspberry/installer.sh --dependances`, demande sudo) |

Une autre app d'un dépôt `https://github.com/pilou33620/…` s'ajoute depuis **Réglages › Ajouter une app** :
le launcher la télécharge, prend `serveur.py` ou `server.py` (ou `demarrer_<NOM>.sh`, sinon `lancer.sh`, pour une app en Rust), lui donne un
port libre (8790-8899) et la lance avec `--port <port>` plus les options saisies. L'entrée est gardée dans
`config.local.json`.

Le serveur est en **Rust** (`rust/launcher/`) : le Pi ne compile pas, `scripts/binaires.sh` télécharge l'exécutable
publié par la CI, et `demarrer_WEB_LAUNCHER.sh` le lance (`lancer.sh`, l'ancien nom, y relaie). Il faut seulement git et curl : plus aucun Python.


## Installation sur le Raspberry Pi

```bash
cd ~/Documents
git clone https://github.com/pilou33620/web_launcher.git
cd web_launcher
./installer.sh
```

L'installateur :

1. installe ce qui manque : `git`, `curl`, `avahi-utils` (pour `launcher.local`) ;
2. propose de désactiver les anciens services `gamelles` (web_menu) et `web_conquete`
   s'ils existent : c'est le launcher qui gère ces outils désormais ;
3. télécharge l'exécutable du launcher (`scripts/binaires.sh`) ;
4. demande l'**identifiant et le mot de passe** de la page web (voir « Compte ») ;
5. crée le service systemd `web_launcher` (sur `demarrer_WEB_LAUNCHER.sh` ;
   un service déjà installé sur `lancer.sh` marche aussi, par le relais) : il démarre à
   l'allumage, sur le **port 80** (sans être root), et redémarre tout seul en cas de problème ;
6. propose de connecter le Pi à GitHub si `gh` est installé (dépôts privés, voir plus bas).

À la fin, il affiche les adresses du launcher. Elles sont aussi en haut de la page.

```bash
systemctl status web_launcher        # état
journalctl -u web_launcher -f        # journal du launcher
./installer.sh --retirer             # supprimer le service
```

Sans le service (essai, autre machine) : `sh demarrer_WEB_LAUNCHER.sh --port 8090`.
Autres options : `--dossier ~/Documents`, `--sans-mdns`, `--compte`.

L'exécutable vient de la publication « binaires » du dépôt (`launcher-linux-aarch64` pour le Pi), vérifié par
son empreinte SHA-256 ; avec `cargo` sur le poste, il est compilé sur place.

## Les adresses

- **http://launcher.local** : le launcher annonce ce nom sur le réseau local (mDNS, via
  `avahi-publish`), en plus du nom normal du Pi. Le port 80 permet de ne pas taper de numéro.
  Fonctionne sur iPhone, iPad, Mac, Windows 10/11 et Linux. Sur Android, selon le navigateur
  et la version, les noms en `.local` ne sont pas toujours reconnus : utiliser l'adresse IP.
- **http://192.168.x.x** : l'adresse IP du Pi, affichée en haut de la page (bouton *copier*).
- **http://<nom-du-pi>.local** : le nom habituel du Pi (`raspberrypi.local` par défaut).

Chaque carte affiche l'adresse de son outil et un bouton **Ouvrir ↗**. Les outils n'écoutent
que sur `127.0.0.1` (`--local` dans `outils.json`) : l'adresse est **toujours celle du relais
public**, `https://<nom tailscale>:8443/o/<id>/` (voir « Depuis n'importe où »), même quand
la page est ouverte par l'IP du Pi. Sans nom Tailscale (launcher hors du Pi), c'est
`http://<IP>:<port>/`.

Si l'IP du Pi change (box redémarrée), `launcher.local` suit tout seul. Pour une adresse
stable, réserver l'IP du Pi dans la box (bail DHCP fixe).

## Utilisation

Une carte par outil :

| État | Boutons |
|---|---|
| Disponible à l'installation | **Installer** : `git clone` dans `~/Documents`, puis la suite de l'installation |
| Arrêté | **Démarrer** |
| En marche | **Ouvrir ↗**, **Arrêter** |
| Mise à jour disponible | **Mettre à jour** (avec la liste des nouveautés) |

Le menu **…** : redémarrer, vérifier la mise à jour, mettre à jour maintenant, ouvrir son
**terminal**, voir le **journal**, copier l'adresse.

- **Toujours allumé** : un outil allumé reste allumé après un redémarrage du Pi (badge
  *Auto*). **Arrêter** le retire. S'il plante, il est relancé (3 fois en 10 minutes au plus,
  ensuite l'erreur reste affichée avec le journal).
- **Mises à jour**, à la main ou automatiques :
  - **à la main** : **Vérifier les mises à jour** (en haut, ou menu **…** d'un outil)
    regarde GitHub et affiche les nouveautés ; **Mettre à jour** les installe ;
  - **vérification automatique à chaque démarrage du launcher** (30 s après l'allumage du
    Pi, quelques secondes après un redémarrage du launcher), **puis toutes les heures** :
    les nouveautés s'affichent sur les cartes ; l'heure de la
    prochaine vérification est en bas de la page ;
  - **Mise à jour auto** (menu **…**, outil par outil, activée par défaut) : à chaque
    vérification automatique, la nouvelle version est installée et l'outil redémarre
    (quelques secondes d'interruption). Badge *MAJ auto* sur la carte.

  La mise à jour marche même si l'outil tourne : arrêt,
  `git pull --ff-only`, réinstallation des bibliothèques si `requirements.txt` a changé,
  redémarrage. Jamais de fusion ni d'écrasement : si des fichiers suivis par git ont été
  modifiés sur le Pi, la mise à jour est refusée et les fichiers sont nommés. Exception : un journal
  que l'outil remplit lui-même (`merge=union` dans son `.gitattributes`, comme les simulations de
  WEB_ANTENNA) est mis de côté puis remis, sans rien perdre.
- Les mises à jour automatiques propres à chaque outil sont coupées (`--maj 0`,
  `--no-update`, `--sans-maj`) : le launcher est le seul à mettre à jour, et prévient.
- Le **launcher lui-même** se met à jour depuis le pied de page : **Vérifier et installer sa
  mise à jour** regarde GitHub, installe et redémarre en un clic, puis la page se recharge et
  affiche l'ancienne et la nouvelle version. Les outils continuent de tourner et sont retrouvés.
- **Redémarrer le launcher** (pied de page) : relance le serveur avec le code présent sur le
  Pi, sans mot de passe ni terminal (comme `sudo systemctl restart web_launcher`). Les
  outils continuent de tourner ; les mises à jour sont vérifiées dans la foulée.

## Terminaux

**Terminaux ↗** (en haut de la page, ou menu **…** → *Terminal*) ouvre une fenêtre à part
avec un onglet par outil : tout ce que l'outil affiche, en direct, comme dans une fenêtre de
terminal, et une ligne pour lui **répondre** (Entrée pour envoyer) et un bouton **Ctrl+C**.

Chaque outil tourne dans un vrai terminal (pseudo-terminal tenu par `launcher --console`,
`rust/launcher/src/console.rs`) :
il peut donc poser ses questions au démarrage. Quand une question attend une réponse,
la carte affiche **Attend une réponse ↗** et la fenêtre Terminaux le signale. Exemple :
WEB·SUITE, tant que le Pi n'est pas connecté à GitHub, demande à chaque démarrage
« Se connecter maintenant ? [O/n, j = ne plus demander] » : répondre `o` pour se connecter
(le code `gh` s'affiche dans le terminal), `n` pour plus tard, `j` pour ne plus être
interrogé. Tant que la question est sans réponse, WEB·SUITE ne démarre pas.

Le terminal survit aux redémarrages du launcher. Un Ctrl+C arrête la plupart des outils :
l'arrêt est alors considéré comme voulu (pas de relance automatique).

**Sécurité** : ce n'est **pas** un shell. On ne peut ni lancer de commande sur le Pi ni
ouvrir bash : seulement écrire dans l'entrée de l'outil déjà lancé (texte, Entrée, Tab,
effacement, Ctrl+C, Ctrl+D ; pas de Ctrl+Z ni de séquences d'échappement). Seul un
appareil connecté au launcher peut lire ce que les outils affichent et répondre à leurs
questions (voir « Compte »). Le jeton réseau de WEB·SUITE est masqué (`jeton=•••`).
Pour un outil sans terminal : `"terminal": false` dans `config.local.json`.

## Temp

`~/Documents/temp` est un dépôt où une IA pose ce qu'elle veut montrer : captures d'écran,
rapports, journaux. **Temp** (en haut de la page) liste tous les fichiers, sous-dossiers
compris, les plus récents d'abord, et se met à jour toute seule.

- Affichés dans la page : images, PDF, HTML, vidéo, son, et tout fichier texte (le premier Mo ;
  **Ouvrir ↗** donne le fichier entier). Les autres se téléchargent.
- Le mode ne fait que lire : rien ne se supprime depuis la page, le ménage se fait à la main.
- **Sécurité** : réservé aux comptes du launcher. Ces fichiers ne sont pas de confiance : HTML
  et SVG s'affichent sans script ni accès réseau, donc sans graphique en JavaScript ni image
  externe. Fichiers cachés et liens symboliques : ni listés, ni servis. Comme toute la page, le
  contenu passe en clair sur le Wi-Fi (HTTP) : pas de secret dans ce dossier.

## Andy

**Andy** (en haut de la page, `/andy.html`) est le suivi de santé d'Andy : frise chronologique
(vaccins, vermifuges, consultations, ostéo…), recherche sans accent ni majuscule, filtres par
type, courbe de poids, export JSON.

- L'historique médical est dans `andy_donnees.local.json`, **sur le Pi seulement** (ignoré par git :
  le dépôt est public). À modifier sur le Pi. Il est repris tout seul de l'ancien
  `web/js/andy_donnees.json` (historique git) au premier démarrage après la mise à jour.
- Les pesées ajoutées depuis la page sont gardées sur le Pi, dans `andy.local.json` (ignoré par
  git) : on les retrouve identiques depuis `launcher.local`, l'IP ou Tailscale.
- **Sécurité** : réservé aux comptes du launcher (page, données et pesées). Rien de médical
  dans `/css/` ni `/icones/`, qui sont publics.
- Les pesées vont de la naissance d'Andy (30/11/2025) à aujourd'hui, de 0,5 à 100 kg.

## LLM

La carte **LLM** (première de la grille) pilote un modèle local servi par **LM Studio** sur le Mac :
choix du modèle, état (chargé en mémoire / en veille / LM Studio injoignable), bouton **Charger** /
**Décharger** (pour rendre la RAM au Mac) et **Discuter**, qui ouvre la conversation dans un panneau
(gardée dans le navigateur, bouton « Nouvelle » pour l'effacer).

- Le launcher sert de passerelle (`/api/llm/modeles`, `/api/llm/charger`, `/api/llm/decharger`,
  `/api/llm/chat`, après connexion) : LM Studio n'est jamais exposé à Internet, seul le launcher le joint.
- Adresse de LM Studio : `llm_url` dans `config.local.json`, sinon la variable `LLM_URL`, sinon
  `http://127.0.0.1:1234`. Dans Docker (Mac mini), `docker-compose.yml` met
  `http://host.docker.internal:1234`. Lue au démarrage du launcher.
- Dans LM Studio : onglet **Developer / Model Server**, serveur démarré (et lancé à l'ouverture de
  session). Si le launcher ne le joint pas depuis Docker, cocher **Serve on Local Network**.
  Si l'authentification par jeton est activée dans LM Studio, la désactiver : le launcher n'envoie pas de jeton.
- Quand LM Studio est injoignable, la carte propose **Démarrer LM Studio** : le launcher lance
  `lms server start` (`lms` dans le PATH, sinon `~/.lmstudio/bin/lms`). Seulement si le launcher tourne
  sur le Mac lui-même, pas dans Docker.
- Mesures du Mac sur la carte (et résumées dans le panneau) : RAM, swap et pression mémoire, CPU et GPU
  (utilisation, watts, °C), consommation totale, ventilateur. Lues toutes les 3 s par `macmon`
  (`brew install macmon`, sans sudo, Apple Silicon) via `/api/llm/mac` ; sans macmon, les lignes n'apparaissent pas.
  Plus l'activité du SSD interne (part du temps occupé à lire/écrire, pas le remplissage, et débits
  en Mo/s), tirée des compteurs de `ioreg` pendant le relevé de macmon.
- **Libérer la RAM** (`/api/llm/liberer`) : décharge tous les modèles de LM Studio, puis demande aux
  applications du Dock de quitter, comme Cmd+Q (une app avec un document non enregistré reste ouverte).
  Jamais fermés : Lumax (serveur Moonlight) et Moonlight, Tailscale, Finder, Claude, Terminal, Steam et
  l'app au premier plan (liste `GARDER` dans `llm.rs`). Les processus sans fenêtre (outils du launcher,
  serveurs, apps de la barre des menus) ne sont pas touchés.
- Pièces jointes (bouton 📎 du panneau) : **photos** (réduites à 1568 px en JPEG par la page, pour un modèle
  « Vision » comme Bonsai) et **fichiers texte** (txt, md, csv, json, code… 200 Ko au plus, collés dans la question).
  Pas de PDF ni de Word. Le serveur n'accepte que des images en `data:` (rien à aller chercher sur le réseau) ;
  la conversation peut peser jusqu'à 16 Mo, seulement après connexion. Sans place sur l'appareil, la
  conversation est gardée sans ses photos.
- Réponse affichée d'un bloc (pas mot à mot) : compter quelques secondes à une minute avec un 27B.

## Maison

**Maison** (en haut de la page, `/maison.html`) est l'atelier de la maison de Cestas : plan 2D aux
vraies dimensions (scan LiDAR recoupé avec le DPE), vue 3D avec le terrain, meubles et cloisons à
déplacer, variantes, chiffrage des travaux, budget et prêt, finances, diagnostics.

- Tout ce qui est saisi (variantes, meubles, budget, finances) est enregistré tout seul sur le Pi,
  dans `maison.local.json` (ignoré par git : le dépôt est public). On le retrouve identique depuis
  `launcher.local`, l'IP ou Tailscale, sur tous les appareils.
- Le dépôt ne contient aucun montant personnel : au premier lancement, la page part des valeurs de
  l'annonce. Pour reprendre ses données : copier `maison.local.json` à la racine du launcher, ou
  coller un export dans l'onglet Variantes puis **Importer**.
- La vue 3D charge three.js depuis cdn.jsdelivr.net : il faut internet sur l'appareil.
- **Sécurité** : réservé aux comptes du launcher (page et données).

## Particularités des outils

**Outils en Python ou en Rust** : rien à changer dans le catalogue quand un outil passe de
Python à Rust. Si le script Python de sa commande (`server.py`, `serveur.py`…) a disparu, le launcher
lance `sh demarrer_<NOM>.sh` si le dossier en a un (REGLES-NOUVEAU-WEB-TOOL.md §5.1), sinon
`sh lancer.sh`, avec les mêmes options. Une commande du catalogue déjà en `sh demarrer_…` est
lancée telle quelle. Ses exécutables sont pris par `scripts/binaires.sh` (sinon `binaires.sh` à la
racine, anciens outils) à l'installation et après chaque mise à jour, pas au démarrage (compilés si
`cargo` est sur le Pi, sinon téléchargés depuis GitHub). Un dossier resté en Python garde sa commande Python. Une app ajoutée depuis la
page peut aussi n'avoir que `demarrer_<NOM>.sh` ou `lancer.sh`.

**tooth_dentaire** : un exécutable Rust, comme les autres outils (plus de `.venv`). La base reste
dans `donnees/`, jamais touchée.

**web_menu** : dépôt privé (voir plus bas). `profils.local.js` et `donnees.local.json`
restent sur le Pi, jamais touchés par les mises à jour.

**web_conquete** : lancé avec `--local`, sauvegardes dans `saves/`.

**web_royaumes** : en Rust (`lancer.sh`), lancé avec `--local`, sauvegardes dans `saves/`.

**web_suite** : c'est lui-même un lanceur pour WEB_CAO, WEB_ANTENNA et WEB_3D.

- web_suite est en Rust : le launcher le lance par `demarrer_WEB_SUITE.sh`, qui télécharge ses
  exécutables depuis GitHub au premier démarrage et après chaque mise à jour (Pi en 64 bits ;
  en 32 bits, il faut `cargo` sur le Pi pour les compiler).
- *Installer* clone web_suite puis lance son installateur (`bin/installer tous`),
  qui télécharge les trois outils dans le dossier de web_suite.
- *Démarrer* lance son lanceur en local (`--local`, 127.0.0.1), port 8100. WEB_CAO, WEB_3D et
  WEB_ANTENNA, en local eux aussi, se lancent ensuite depuis la page de WEB·SUITE (bouton *Ouvrir ↗*).
- *Mettre à jour* met à jour web_suite **et** WEB_CAO, WEB_ANTENNA, WEB_3D (la carte compte
  les nouveautés des quatre dépôts), puis redémarre. Le dossier `PROJETS/` n'est pas touché
  par le launcher : WEB·SUITE le synchronise lui-même.
- **Pas de code d'appairage** sous le launcher : WEB·SUITE et ses outils n'écoutent que sur
  127.0.0.1, on les joint par le relais (`relais_sous_outils`).
- WEB_ANTENNA a besoin d'openEMS pour simuler (pas installé automatiquement sur Pi, voir
  le README de web_suite).
- Le dépôt des projets (`WEB_SUITE_PROJETS`) est privé : connecter le Pi à GitHub.

## Dépôts privés

`web_menu` et les projets WEB·SUITE sont privés : le Pi doit pouvoir faire `git clone` /
`git pull` **sans rien taper** (le launcher ne peut pas demander de mot de passe). Une fois :

```bash
sudo apt install gh
gh auth login          # GitHub.com, HTTPS, connexion par le navigateur (code à saisir)
```

`./installer.sh` installe `gh` et propose cette connexion. Le launcher fait passer git par `gh` pour
tous les outils (clonage, mises à jour, scripts lancés), et les adresses `git@github.com:` en HTTPS :
`gh auth setup-git` et les clés SSH ne sont pas nécessaires. Valable aussi sur le Mac.

Sans connexion, la carte affiche « GitHub refuse l'accès (dépôt privé ?) ».

## Réglages propres à ce Pi (facultatif)

**Rien à faire si tout vous convient** : le launcher fonctionne sans ce qui suit.

**Depuis la page** : bouton **Réglages** (en haut). Pour chaque outil, son **port** et
**Afficher** (décoché : l'outil disparaît de la page, il revient en recochant). L'outil
doit être arrêté. C'est enregistré dans `config.local.json` (voir ci-dessous) et appliqué
tout de suite, sans redémarrer le launcher. Le panneau gère aussi les **comptes**.

**À la main**, pour les autres réglages :

Les réglages par défaut sont dans `outils.json` : la liste des outils (dépôt GitHub, port,
commande de lancement), le port du launcher (80), le dossier `~/Documents`, la vérification
GitHub toutes les heures. **Ne pas modifier ce fichier sur le Pi** : il est suivi par git, et
une fois modifié, il bloquerait les mises à jour du launcher.

Pour changer un réglage, créer à côté un fichier `config.local.json` (jamais envoyé sur
GitHub, jamais touché par les mises à jour) avec **seulement ce qui change**. Exemples :

| Besoin | Contenu de `config.local.json` |
|---|---|
| Un port est déjà pris : web_menu sur 8000 au lieu de 8080 | `{ "outils": [ { "id": "web_menu", "port": 8000 } ] }` |
| Cacher un outil qu'on n'utilise pas | `{ "outils": [ { "id": "web_conquete", "masque": true } ] }` |
| Vérifier GitHub toutes les 12 h au lieu de toutes les heures | `{ "verification_maj_heures": 12 }` |
| Ne vérifier GitHub qu'au démarrage du launcher et sur clic (la *Mise à jour auto* n'agit alors qu'au démarrage) | `{ "verification_maj_heures": 0 }` |
| Un autre nom que `launcher.local` (ici `maison.local`) | `{ "nom_mdns": "maison" }` |
| Ne pas annoncer de nom `.local` | `{ "nom_mdns": null }` |
| Alertes de connexion sur Discord (voir *Comptes*) | `{ "discord_webhook": "https://discord.com/api/webhooks/..." }` |

Plusieurs réglages à la fois, dans un seul fichier :

```json
{
  "verification_maj_heures": 12,
  "outils": [
    { "id": "web_menu", "port": 8000 },
    { "id": "web_conquete", "masque": true }
  ]
}
```

Ajouter un nouveau web tool : une entrée avec un nouvel `id` dans `"outils"` (`nom`,
`depot`, `dossiers`, `port`, `commande` avec `{python}` et `{port}`...), sur le modèle de
ceux de `outils.json`.

Ensuite, redémarrer le launcher pour qu'il relise le fichier (les outils continuent de
tourner) :

```bash
sudo systemctl restart web_launcher
```

## Fichiers

```
demarrer_WEB_LAUNCHER.sh point d'entrée : obtient l'exécutable (scripts/binaires.sh) puis le lance
lancer.sh                ancien nom, relaie vers demarrer_WEB_LAUNCHER.sh (services déjà installés)
scripts/binaires.sh      télécharge (ou compile avec cargo) l'exécutable bin/launcher
rust/launcher/src/
  serveur.rs             serveur web et API (/api/etat, /api/outils/<id>/<action>, /api/journal/<id>, /api/console/<id>, /api/temp), options
  gestionnaire.rs        démarrage, arrêt, reprise, installation, mises à jour
  depot.rs               git (fetch, pull --ff-only, clone)
  reseau.rs              IP, ports, annonce mDNS de launcher.local
  relais.rs              relais des outils à /o/<id>/ (https, WebSocket) pour l'accès depuis Internet
  compte.rs              comptes, mots de passe hachés, sessions
  console.rs             terminal d'un outil (pseudo-terminal, saisie via journaux/<id>.entree)
  config.rs, andy.rs, claude.rs, nettoyer.rs   catalogue et réglages, suivi d'Andy, sessions Claude, ménage des branches
  llm.rs                 passerelle vers LM Studio (modèles, chargement, conversation)
web/                     les pages (launcher, Terminaux), HTML, CSS, JS sans dépendance
outils.json              catalogue des outils
installer.sh             installation du service sur le Pi
journaux/<id>.log        sortie de chaque outil (créé tout seul, ignoré par git)
etat.local.json          outils allumés et leurs PID (créé tout seul, ignoré par git)
```

Tests : `cargo test --release` (faux outils et dépôts git locaux, sans réseau), lancés par la CI à chaque
envoi. Le bouton **Sécurité** affiche `~/Documents/rpi_securite` : le diagramme, les scripts
de mise en ligne et de pare-feu, et `verif_acces_outils.sh` (outils fermés au réseau, joints par le relais), à lancer sur le Pi.

## Depuis n'importe où, sans application (Tailscale Funnel)

Le launcher peut être exposé en https avec `pi_launcher_securise.sh` (dossier `rpi_securite`) :
Tailscale Funnel + Caddy (mot de passe) devant le launcher, aucun port ouvert sur la box,
**rien à installer sur l'appareil qui se connecte** : un navigateur suffit.

- `https://<pi>.xxx.ts.net/` : le launcher (Funnel 443 → Caddy 18080 → launcher 80).
- `https://<pi>.xxx.ts.net:8443/o/<id>/` : les outils (Funnel 8443 → Caddy 18081 → relais du
  launcher, `127.0.0.1:18089`). C'est la **seule entrée des outils** : ils n'écoutent que sur
  127.0.0.1. **Ouvrir ↗**, **Copier l'adresse** et le champ « Adresse » donnent ce chemin, même
  sur la page ouverte par l'IP locale (nom pris de `tailscale status`, champ `nom_tailscale` de
  `/api/etat`).
  WEB_CAO, WEB_ANTENNA et WEB_3D, lancés par WEB·SUITE, y sont aussi (`relais_sous_outils` dans
  `outils.json` ; le port réel vient de `/api/etat` de WEB·SUITE) : **Ouvrir ↗** de WEB·SUITE reste sous `/o/` quand la page y est.

Pourquoi une adresse à part pour les outils : une page d'outil relayée sur la même adresse que
le launcher pourrait appeler son API (créer un compte, piloter les terminaux...). Sur le port
8443, c'est une autre origine : le navigateur l'en empêche. Le serveur des outils ne sert que
`/o/<id>/`, le launcher ne relaie jamais.

- La connexion du launcher est exigée sur les deux adresses (même cookie). Le mot de passe
  Caddy est demandé une fois par adresse.
- Le relais ne transmet à l'outil ni la session du launcher, ni l'en-tête `Authorization`, ni
  les en-têtes `Tailscale-*`. Un outil ne peut pas poser les cookies du launcher ni installer
  de service worker. Envois et WebSocket : refusés si la page d'origine est un autre site.
- Pris en charge : liens absolus (`/api/x`), redirections, cookies, envois de fichiers, flux
  (SSE), WebSocket (`rust/launcher/src/relais.rs`).
- Limites : les outils relayés partagent entre eux l'adresse 8443 (cookies et stockage du
  navigateur communs) ; avec deux outils ouverts en même temps, un WebSocket appelé par un
  chemin absolu peut partir vers le dernier outil ouvert. Pour l'outil, la requête vient de
  `127.0.0.1`, avec `Host: 127.0.0.1:<port>` : la garde d'un outil en `--local` l'accepte.
- Réglages (`config.local.json`) : `port_relais` (18089), `port_public_relais` (8443).

## Dans Docker (Mac mini ou autre machine)

Le dossier `docker/` fait tourner le même ensemble (Tailscale Funnel + Caddy + launcher) dans des
conteneurs, sans rien installer sur la machine à part Docker (OrbStack sur Mac). Le mot de passe
Caddy n'y est demandé qu'une fois par appareil (cookie de 30 jours, valable aussi sur `:8443`).
Mode d'emploi : `docker/LISEZ-MOI.md`.

## Sur le Mac mini (sans Docker)

Le launcher y tourne directement, depuis `~/Desktop/IA/launchers/` : `sh demarrer_MAC.sh` (hors dépôt)
compile le launcher avec la chaîne Rust de `launchers/toolchain` et le lance sur le port 8090, outils dans
`launchers/outils`.

Installé sur le Mac en plus du dépôt, à refaire sur un nouveau Mac :

| Quoi | Pourquoi | Installé le |
|---|---|---|
| `macmon` (`brew install macmon`, dans `/opt/homebrew/bin`) | mesures du Mac sur la carte LLM (RAM, CPU, GPU, °C) | 10/12/2026 |
| LM Studio (son serveur sur le port 1234, commande `~/.lmstudio/bin/lms`) | la carte LLM | avant le 10/12/2026 |

Désinstaller macmon : `brew uninstall macmon` (les lignes de mesures disparaissent de la carte, rien d'autre ne casse).

## Comptes

La page du launcher (cartes, terminaux, journaux, API) demande un **identifiant et un mot
de passe**. Il peut y avoir **plusieurs comptes**, un par personne : ils ont tous les mêmes
droits. Le premier est créé par `installer.sh`.

- **Depuis la page**, **Réglages** → *Comptes* : ajouter un compte, changer le mot de passe
  d'un compte, supprimer un compte (sauf le dernier).
- **Sur le Pi** (en SSH), par exemple en cas d'oubli :

```bash
sh demarrer_WEB_LAUNCHER.sh --compte     # identifiant nouveau : ajouté ; existant : nouveau mot de passe
```

- Le mot de passe n'est **jamais stocké en clair** : seule son empreinte **scrypt** (sel
  aléatoire, calcul volontairement lent et gourmand en mémoire) est dans
  `compte.local.json`, lisible par son seul propriétaire (`chmod 600`), ignoré par git.
  Un vol de ce fichier ne donne pas le mot de passe.
- Connecté, l'appareil reçoit un jeton de session aléatoire (256 bits) dans un cookie
  `HttpOnly` / `SameSite=Strict`, valable 30 jours. Le launcher n'en garde que l'empreinte
  SHA-256 (`sessions.local.json`). **Déconnexion** en haut de la page.
- **Force brute** : 5 erreurs depuis une même adresse la bloquent 5 min, puis 10, 20... jusqu'à
  24 h en cas de récidive. 10 erreurs sur un même identifiant (toutes adresses) le bloquent
  15 min à 1 h ; plus de 30 erreurs en 15 min, toutes adresses confondues, bloquent toute
  connexion 15 min. Chaque erreur coûte en plus 1 s. Une adresse qui s'est déjà connectée avec
  succès échappe aux deux derniers blocages : un attaquant ne peut pas empêcher le propriétaire
  d'entrer. Derrière Funnel, l'adresse comptée est celle du vrai visiteur (`X-Forwarded-For`).
- **Alertes Discord** : avec `discord_webhook` dans `config.local.json`, un message part à chaque
  connexion réussie et à chaque adresse bloquée, et pour les échecs (une fois par adresse toutes les
  10 min, 20 au plus en 10 min). Il contient l'adresse IP et l'heure, jamais l'identifiant ni le mot de passe.
  Pris en compte sans redémarrer. Cette adresse est un **secret** : qui l'a peut écrire dans le salon.
- **Coupure automatique** : avec `si_attaque` dans `config.local.json`, une adresse bloquée (5 erreurs)
  ou 20 adresses en échec en 10 min, **par Funnel** seulement, lancent la commande `couper` ; le message
  Discord donne alors la commande `rouvrir`. `couper` doit rendre un code non nul si elle échoue. Le
  revers : n'importe qui peut provoquer la coupure en se trompant 5 fois.
  Exemple : `{ "si_attaque": { "couper": ["sh", "/chemin/prive.sh"], "rouvrir": "sh /chemin/public.sh" } }`
- Mots de passe : 12 caractères au moins.
- Derrière Caddy/Funnel, une requête n'est jamais traitée comme venant de « ce poste », même si
  elle arrive de 127.0.0.1 ; cookies `Secure` et en-tête HSTS en https.
- Changer le mot de passe d'un compte déconnecte ses autres appareils ; supprimer un compte
  déconnecte tous ses appareils. Les autres comptes ne sont pas touchés.
- Mot de passe oublié : `sh demarrer_WEB_LAUNCHER.sh --compte` sur le Pi (en SSH).
- Sans compte créé, seul le Pi lui-même (127.0.0.1) a accès, et la page l'affiche en rouge ;
  les autres appareils sont renvoyés vers la connexion, qui demande de créer le compte.

## Sécurité

- **Ce que protège le compte** : le launcher (démarrer, arrêter, mettre à jour, installer,
  terminaux, journaux). Les autres sites web ne peuvent pas non plus le piloter (cookie
  `SameSite=Strict`, en-tête `X-Launcher` exigé, nom d'hôte contrôlé contre le DNS rebinding).
- **Les outils** : ils n'écoutent que sur 127.0.0.1 (`--local`), leurs ports (8150, 8080...)
  ne sont joignables ni du réseau local ni de Tailscale. Seule entrée : le relais public
  (mot de passe Caddy, puis compte du launcher). Plus de code d'appairage sur le Pi ; la garde
  de chaque outil (caisse `web_tools_commun`) reste pour un outil ouvert sur un réseau hors du
  launcher (tooth_dentaire au cabinet).
- **HTTPS sur le réseau de la maison** : le launcher sert aussi HTTPS sur son port
  (`https://192.168.1.x:80`), et y renvoie les autres appareils, pour que le mot de passe ne passe
  pas en clair sur le Wi-Fi. Sans la CA du poste (`/appairage/ca.pem`), le navigateur affiche une
  alerte, comme `launcher.local`, absent du certificat. Sans `openssl` ou avec `WEB_TOOLS_HTTP=1`,
  tout reste en HTTP, et le journal le dit. Le Pi lui-même reste en HTTP.
- **Ne pas exposer le port 80 du Pi sur Internet** (pas de redirection de port sur la box) : pour y accéder de l'extérieur, passer par Tailscale Funnel (voir plus haut).

## Dépannage

- *« Le port 8080 est déjà pris par un autre programme »* : un outil tourne hors du
  launcher sous un autre utilisateur, ou un autre programme utilise ce port. Changer le port
  dans `config.local.json`.
- *« Lancé hors launcher »* : l'outil a été démarré à la main ou par son ancien service. Si
  c'est le même utilisateur, le launcher le reprend tout seul (bouton Arrêter compris).
- `launcher.local` ne répond pas : `systemctl status avahi-daemon`, puis
  `journalctl -u web_launcher` (« avahi-publish introuvable » → `sudo apt install avahi-utils`).
- Le journal de chaque outil : menu **…** → *Voir le journal*, ou `journaux/<id>.log`.
