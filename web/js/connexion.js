"use strict";

const formulaire = document.getElementById("formulaire");
const erreur = document.getElementById("erreur");
const valider = document.getElementById("valider");

// #8443/o/<id>/ (posé par le relais) : l'outil demandé, sur ce même hôte. Sinon l'accueil.
function entrer() {
  const m = location.hash.match(/^#(\d+)\/o\/([\w-]+)\/$/);
  location.replace(m ? `https://${location.hostname}:${m[1]}/o/${m[2]}/` : "/");
}

// Arrivé d'un autre site (lien Discord, launcher ouvert en localhost), le navigateur n'envoie pas le
// cookie Strict : on tombe ici déjà connecté. Cette requête-ci, du même site, l'envoie.
fetch("/api/etat", { cache: "no-store" }).then((r) => { if (r.ok) entrer(); }).catch(() => {});

formulaire.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  erreur.textContent = "";
  valider.disabled = true;
  valider.textContent = "Vérification…";
  try {
    const r = await fetch("/api/connexion", {
      method: "POST",
      headers: { "X-Launcher": "1", "Content-Type": "application/json" },
      body: JSON.stringify({
        login: document.getElementById("login").value,
        mot_de_passe: document.getElementById("mdp").value,
      }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.erreur || "Erreur " + r.status);
    entrer();
  } catch (e) {
    erreur.textContent = e.message;
    document.getElementById("mdp").select();
  } finally {
    valider.disabled = false;
    valider.textContent = "Se connecter";
  }
});
