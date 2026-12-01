FROM python:3.12-slim-bookworm

# git + curl : requis par le launcher (il télécharge son exécutable et les dépôts des outils)
RUN apt-get update \
 && apt-get install -y --no-install-recommends git curl ca-certificates openssh-client procps \
 && rm -rf /var/lib/apt/lists/*

# CLI tailscale seulement (le démon tourne dans l'autre conteneur, via le socket partagé)
COPY --from=tailscale/tailscale:stable /usr/local/bin/tailscale /usr/local/bin/tailscale

ENV HOME=/data
WORKDIR /data
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]
