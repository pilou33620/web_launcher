# web_launcher dans Docker (Mac mini)

3 conteneurs : **tailscale** (Funnel) + **caddy** (mot de passe) + **launcher**. Même schéma que sur le Pi.

## Installation

1. Installer OrbStack (ou Docker Desktop), puis lancer au démarrage de session. Réglages > Énergie : pas de mise en veille.
2. Console Tailscale : créer une clé (Settings > Keys), vérifier MagicDNS + HTTPS Certificates (DNS)
   et Funnel autorisé (Access controls : `funnel` dans `nodeAttrs`).
3. Récupérer le dépôt sans installer git sur le Mac, puis lancer l'installateur :
   ```
   cd ~
   docker run --rm -v "$HOME":/w -w /w alpine/git clone https://github.com/pilou33620/web_launcher.git
   cd ~/web_launcher/docker && sh installer.sh
   ```
   Il demande la clé Tailscale et le mot de passe Caddy, crée `.env`, démarre les conteneurs,
   fait créer le compte du launcher et affiche l'adresse `https://macmini-launcher.<tailnet>.ts.net/`.
   Relançable sans risque.
4. Console Tailscale : machine **macmini-launcher** > **Disable key expiry** (sinon coupure au bout de 180 jours).

Le mot de passe Caddy n'est demandé qu'une fois par appareil (30 jours), pour le launcher et tous les outils.

## Au quotidien

| Besoin | Commande |
|---|---|
| Logs | `docker compose logs -f launcher` |
| Redémarrer | `docker compose restart` |
| Arrêter | `docker compose down` (les données restent) |
| Tout effacer | `docker compose down -v` (supprime aussi les données) |
| Sauvegarde | `docker run --rm -v docker-launcher_launcher_data:/d -v "$PWD":/b alpine tar czf /b/sauvegarde.tgz -C /d .` |

## À savoir

- Après une mise à jour ou une recréation du conteneur `tailscale`, relancer tout : `docker compose up -d --force-recreate` (caddy et launcher utilisent son réseau).

- Données (dépôts des outils, comptes, `config.local.json`) : volume Docker `launcher_data`, rien dans ton dossier perso.
- Le Mac mini ne doit pas se mettre en veille.
- Ne lance pas Funnel avec le même nom que sur le Pi : ici le nom est `macmini-launcher`.
- Dépôts privés (ex. web_menu) : il faut y mettre une clé SSH ou `gh auth login` dans le conteneur `launcher`.
- Page **LLM** : LM Studio tourne sur le Mac (hors Docker), joint par `http://host.docker.internal:1234`. Serveur LM Studio démarré ; si la page dit « injoignable », cocher **Serve on Local Network** dans LM Studio. Autre adresse : `LLM_URL=...` dans `.env`.
- `launcher.local` (mDNS) n'existe pas ici : accès par l'adresse `.ts.net`.
- Outils qui exigent du matériel (GPIO, USB) ou `sudo` à l'installation (ex. ThemeHospital) : non prévus dans ce conteneur.
