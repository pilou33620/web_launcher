#!/bin/sh
# Installation du launcher dans Docker (Mac mini) : .env, démarrage, compte, adresse.
#   cd ~/web_launcher/docker && sh installer.sh
# Relançable sans risque : ce qui est déjà fait est sauté.
set -e
cd "$(dirname "$0")"

command -v docker >/dev/null 2>&1 || { echo "[X] Docker introuvable : installer et ouvrir OrbStack."; exit 1; }
docker compose version >/dev/null 2>&1 || { echo "[X] Docker ne répond pas : ouvrir OrbStack."; exit 1; }

# 1) .env (clé Tailscale, mot de passe Caddy, secret du cookie)
if [ ! -f .env ]; then
  echo "== Configuration =="
  printf "Clé Tailscale (tskey-auth-...) : "; read -r cle
  printf "Identifiant Caddy : "; read -r user
  while :; do
    printf "Mot de passe Caddy : "; stty -echo; read -r mdp; stty echo; echo
    printf "Encore une fois : "; stty -echo; read -r mdp2; stty echo; echo
    [ -n "$mdp" ] && [ "$mdp" = "$mdp2" ] && break
    echo "  Vides ou différents, on recommence."
  done
  echo "  Calcul du hash..."
  hash=$(docker run --rm caddy:2 caddy hash-password --plaintext "$mdp")
  cookie=$(openssl rand -hex 32)
  umask 077
  # apostrophes : le hash contient des $
  {
    echo "TS_AUTHKEY=$cle"
    echo "TS_HOSTNAME=macmini-launcher"
    echo "CADDY_USER=$user"
    echo "CADDY_HASH='$hash'"
    echo "CADDY_COOKIE=$cookie"
  } > .env
  echo "  .env créé."
fi

# 2) Démarrage
echo "== Démarrage des conteneurs =="
docker compose up -d --build

# 3) Attente du launcher (premier démarrage : clone + téléchargement de l'exécutable)
echo "== Attente du launcher =="
lanceur=/data/Documents/web_launcher
i=0
until docker compose exec -T launcher test -x "$lanceur/bin/launcher" 2>/dev/null; do
  i=$((i + 1))
  [ "$i" -gt 60 ] && { echo "[X] Launcher pas prêt après 5 min : docker compose logs launcher"; exit 1; }
  sleep 5
done

# 4) Premier compte du launcher
if ! docker compose exec -T launcher test -s "$lanceur/compte.local.json" 2>/dev/null; then
  echo "== Compte du launcher (identifiant + mot de passe de la page) =="
  docker compose exec launcher sh -c "cd $lanceur && bin/launcher --compte"
  docker compose restart launcher
fi

# 5) Adresse publique
nom=$(docker compose exec -T tailscale tailscale status --json --peers=false 2>/dev/null \
  | sed -n 's/.*"DNSName": *"\([^"]*\)\.".*/\1/p' | head -n 1)
echo
echo "== Terminé =="
if [ -n "$nom" ]; then
  echo "Launcher : https://$nom/"
  echo "Outils   : https://$nom:8443/o/<id>/"
else
  echo "[!] Tailscale pas encore connecté : vérifier la clé, puis docker compose logs tailscale"
fi
echo
echo "À faire sur login.tailscale.com (une fois) :"
echo "  - machine macmini-launcher : menu ... > Disable key expiry"
echo "  - Funnel autorisé (Access controls) et HTTPS Certificates activé (DNS)"
