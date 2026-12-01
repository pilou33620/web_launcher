# web_launcher dans Docker (Mac mini)

3 conteneurs : **tailscale** (Funnel) + **caddy** (mot de passe) + **launcher**. Même schéma que sur le Pi.

## Installation

1. Installer OrbStack (ou Docker Desktop), puis lancer au démarrage de session.
2. Créer la clé Tailscale (lien dans `.env.example`).
3. `cp .env.example .env`, remplir la clé, l'utilisateur, le hash du mot de passe et `CADDY_COOKIE` (`openssl rand -hex 32`).
   Le mot de passe Caddy n'est demandé qu'une fois par appareil (30 jours), pour le launcher et tous les outils.
4. Activer **Funnel** pour la machine dans la console Tailscale (Access controls : `funnel` dans `nodeAttrs`) si ce n'est pas déjà fait.
5. Démarrer :
   ```
   docker compose up -d --build
   ```
6. Créer le compte du launcher (obligatoire : sans compte, seul le « poste local » entre) :
   ```
   docker compose exec -it launcher sh -c 'cd /data/Documents/web_launcher && bin/launcher --compte'
   ```
7. Ouvrir `https://macmini-launcher.<ton-tailnet>.ts.net/` (nom exact : `docker compose exec tailscale tailscale status`).
   Outils : même nom avec `:8443/o/<id>/`.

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
- `launcher.local` (mDNS) n'existe pas ici : accès par l'adresse `.ts.net`.
- Outils qui exigent du matériel (GPIO, USB) ou `sudo` à l'installation (ex. ThemeHospital) : non prévus dans ce conteneur.
