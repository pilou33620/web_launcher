#!/bin/sh
# Premier démarrage : clone web_launcher dans ~/Documents (volume). Ensuite : lance le launcher.
# Le launcher se met à jour tout seul depuis GitHub, comme sur le Pi.
set -e
mkdir -p /data/Documents
cd /data/Documents
git config --global --add safe.directory '*'
if [ ! -d web_launcher/.git ]; then
  git clone https://github.com/pilou33620/web_launcher.git
fi
cd web_launcher
exec sh demarrer_WEB_LAUNCHER.sh --port 80 --dossier /data/Documents --sans-mdns
