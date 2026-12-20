"use strict";

const ICONES = {
  dent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 3.5c-2.6 0-4 2-4 4.6 0 2.2.9 3.4 1.5 5 .6 1.7.7 4.4 1.3 6.1.4 1.1 1 1.6 1.7 1.6 1.4 0 1.6-2.6 2.1-4.4.3-1.1.8-1.7 1.9-1.7s1.6.6 1.9 1.7c.5 1.8.7 4.4 2.1 4.4.7 0 1.3-.5 1.7-1.6.6-1.7.7-4.4 1.3-6.1.6-1.6 1.5-2.8 1.5-5 0-2.6-1.4-4.6-4-4.6-1.8 0-2.7 1-4.5 1s-2.7-1-4.5-1z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M8 8c0-1.5 1-1.5 1-3M12 8c0-1.5 1-1.5 1-3M16 8c0-1.5 1-1.5 1-3"/></svg>',
  conquete: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V10h3V7h2v3h2V4h2v6h2V7h2v3h3v11z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/><path d="M12 4V1.5l3 1-3 1"/></svg>',
  suite: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5 3.5 7v10l8.5 4.5 8.5-4.5V7z"/><path d="M3.5 7 12 11.5 20.5 7M12 11.5v10"/></svg>',
  meteo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.5a4 4 0 1 1 .9-7.9A5.5 5.5 0 0 1 18.5 10a3.3 3.3 0 0 1-.5 6.5"/><path d="M12.5 13l-2 3.5h3l-2 3.5"/></svg>',
  hopital: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M10 7.5h4v3.5h3.5v4H14v3.5h-4V15H6.5v-4H10z"/></svg>',
  puce: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".5"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/></svg>',
  eclair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z"/></svg>',
  planete: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3" transform="rotate(-25 12 12)"/></svg>',
  rugby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="10" ry="5.5" transform="rotate(-35 12 12)"/><path d="M8.5 15.5l7-7M10 11l1.5 1.5M12 9.5l1.5 1.5M11.5 13l1.5 1.5"/></svg>',
  flamme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21.5c-4 0-7-2.8-7-6.6 0-3.4 2.4-5.4 3.6-8 .4 2 1.4 3 2.4 3.4C11 6.8 12.6 4 15 2.5c-.4 3 1.2 4.8 2.6 6.8 1 1.5 1.4 3 1.4 4.6 0 4.6-3 7.6-7 7.6z"/><path d="M12 21.5c-1.7 0-3-1.2-3-2.9 0-1.8 1.6-2.8 2.3-4.3.9 1 3.7 2.4 3.7 4.5 0 1.6-1.3 2.7-3 2.7z"/></svg>',
  livre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v14a1.5 1.5 0 0 0-1.5-1.5h-5A1.5 1.5 0 0 1 4 17zM20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v14a1.5 1.5 0 0 1 1.5-1.5h5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>',
  ferme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V10l9-6.5 9 6.5v11z"/><path d="M8 21v-7h8v7M8 14l8 7M16 14l-8 7M10.5 9.5h3"/></svg>',
  couronne: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8l4 4 4.5-6.5 4.5 6.5 4-4-1.5 10h-14z"/><path d="M5 21h14"/></svg>',
  bouclier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z"/><path d="M9 12l2 2 4-4"/></svg>',
  manette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 8h11a4 4 0 0 1 3.9 4.8l-.9 4.3a2.2 2.2 0 0 1-3.8 1L14.8 16H9.2l-1.9 2.1a2.2 2.2 0 0 1-3.8-1l-.9-4.3A4 4 0 0 1 6.5 8z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="15.5" cy="11.8" r=".6" fill="currentColor"/><circle cx="17.3" cy="13.4" r=".6" fill="currentColor"/></svg>',
  bulle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5h16v11H11l-5 4.5v-4.5H4z"/><path d="M8.5 10h.01M12 10h.01M15.5 10h.01"/></svg>',
  defaut: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
};

const PHASES = {
  en_marche: ["En marche", "ok"],
  demarrage: ["Démarrage", "attente"],
  arret: ["Arrêt", "attente"],
  maj: ["Mise à jour", "attente"],
  installation: ["Installation", "attente"],
  arrete: ["Arrêté", "eteint"],
  erreur: ["Erreur", "erreur"],
  externe: ["Lancé hors launcher", "info"],
};

let etat = null;
let menuOuvert = null;
let journalOuvert = null;
const signatures = {};

const $ = (s, r = document) => r.querySelector(s);
const echap = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function toast(texte, erreur = false) {
  const t = $("#toast");
  t.textContent = texte;
  t.className = "toast visible" + (erreur ? " erreur" : "");
  clearTimeout(toast.minuteur);
  toast.minuteur = setTimeout(() => (t.className = "toast"), 3500);
}

async function poster(url, corps) {
  const r = await fetch(url, {
    method: "POST", headers: { "X-Launcher": "1", "Content-Type": "application/json" },
    body: corps ? JSON.stringify(corps) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401) location.replace("/connexion.html");
  if (!r.ok) throw new Error(d.erreur || "Erreur " + r.status);
  return d;
}

// Depuis le Pi lui-même, 127.0.0.1 : WEB·SUITE reconnaît « ce poste » et ne demande pas de code.
function hoteOutils() {
  const h = location.hostname;
  if (h === "localhost" || h.startsWith("127.") || h === "::1" || h === "[::1]") return "127.0.0.1";
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h)) return h;   // IP déjà tapée (réseau local, Tailscale 100.x) : on la garde
  return (etat && (etat.launcher.ici || etat.launcher.ip)) || h;   // un nom (pilou.local, MagicDNS) : l'IP jointe
}
// Les outils du Pi n'écoutent que sur 127.0.0.1 : on les ouvre toujours par le relais public du launcher
// (Tailscale Funnel, port 8443), même depuis le réseau local. Une autre origine que le launcher, pour qu'une
// page d'outil ne puisse pas appeler l'API du launcher. Page ouverte par Funnel : https sans port (sur le
// Wi-Fi, le https garde son port :80). Sans nom Tailscale (launcher hors du Pi) : l'adresse directe IP:port.
const parRelais = () => location.protocol === "https:" && !location.port;
function urlOutil(o) {
  const nom = parRelais() ? location.hostname : etat && etat.launcher.nom_tailscale;
  return nom
    ? `https://${nom}:${(etat && etat.launcher.port_public_relais) || 8443}/o/${o.id}/`
    : `http://${hoteOutils()}:${o.port}/`;
}

function dateCourte(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}
function duree(secondes) {
  if (secondes < 60) return "à l'instant";
  const m = Math.floor(secondes / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h} h ${String(m % 60).padStart(2, "0")}`;
  return `${Math.floor(h / 24)} j`;
}
const ilYa = (s) => (s < 60 ? "à l'instant" : "il y a " + duree(s));

/* -- rendu ------------------------------------------------------------- */

function rendreEntete() {
  const l = etat.launcher;
  $("#sous-titre").textContent = `${l.nom_machine} · ${l.ip || "hors réseau"}`;
  $("#sans-compte").hidden = l.compte;
  $("#deconnexion").hidden = !l.compte;
  $("#deconnexion").textContent = l.utilisateur ? `Déconnexion (${l.utilisateur})` : "Déconnexion";
  const html = l.adresses.map((a) => `
    <a class="adresse" href="${echap(a.url)}">
      <small>${echap(a.type)}</small><code>${echap(a.url.replace(/^http:\/\//, "").replace(/\/$/, ""))}</code>
      <button class="copier" data-copier="${echap(a.url)}" title="Copier">copier</button>
    </a>`).join("");
  if ($("#adresses").dataset.sig !== html) {
    $("#adresses").innerHTML = html;
    $("#adresses").dataset.sig = html;
  }
  const n = etat.outils.length;
  const allumes = etat.outils.filter((o) => o.phase === "en_marche").length;
  $("#compte").textContent = `${n} outils · ${allumes} en marche`;

  const v = l.version;
  const m = l.maj || {};
  const pied = `
    <span class="etiquette">Launcher</span>
    <span>Version <code>${v ? echap(v.commit) : "?"}</code>${v ? " · " + dateCourte(v.date) : ""}</span>
    <span>Outils dans <code>${echap(l.dossier_outils)}</code></span>
    <span>launcher.local : <code>${echap(l.mdns)}</code></span>
    <span>${l.heures_maj > 0 ? `Vérification GitHub toutes les ${l.heures_maj} h${l.prochaine_verif ? ` · prochaine ${l.prochaine_verif - l.heure < 60 ? "dans un instant" : "dans " + duree(l.prochaine_verif - l.heure)}` : ""}` : "Vérification GitHub : au démarrage et à la demande"}</span>
    <span class="espace"></span>
    ${m.erreur ? `<span class="message erreur">${echap(m.erreur)}</span>` : ""}
    ${l.action ? `<span class="statut attente">${echap(l.action)}</span>`
      : m.nombre ? `<button class="bouton accent" data-launcher="mettre_a_jour">Mettre à jour le launcher (${m.nombre})</button>`
      : `<button class="lien" data-launcher="verifier">Vérifier et installer sa mise à jour</button>`}
    ${l.action ? "" : `<button class="lien" data-launcher="redemarrer">Redémarrer le launcher</button>`}`;
  if ($("#pied").dataset.sig !== pied) {
    $("#pied").innerHTML = pied;
    $("#pied").dataset.sig = pied;
  }
}

function boutonsPrincipaux(o) {
  const occupe = !!o.action;
  const dis = occupe ? " disabled" : "";
  const b = [];
  if (!o.installe) {
    b.push(`<button class="bouton" data-action="installer"${dis}>${occupe ? echap(o.action) + "…" : "Installer"}</button>`);
    return b.join("");
  }
  if (o.phase === "en_marche" || o.phase === "externe" || (o.phase === "demarrage" && o.pid)) {
    b.push(`<a class="bouton" href="${urlOutil(o)}" target="_blank" rel="noopener">Ouvrir ↗</a>`);
  }
  if (o.maj && o.maj.nombre) {
    b.push(`<button class="bouton accent" data-action="mettre_a_jour"${dis}>Mettre à jour</button>`);
  }
  if (occupe) {
    b.push(`<button class="bouton secondaire" disabled>${echap(o.action)}…</button>`);
  } else if (o.pid) {
    b.push(`<button class="bouton danger" data-action="arreter">Arrêter</button>`);
  } else if (o.phase !== "externe") {
    b.push(`<button class="bouton" data-action="demarrer">Démarrer</button>`);
  }
  return b.join("");
}

function menuPlus(o) {
  const occupe = !!o.action;
  const d = (cond) => (cond ? "" : " disabled");
  return `
    <div class="menu-plus${menuOuvert === o.id ? " ouvert" : ""}">
      <button data-menu="${o.id}" aria-label="Plus d'actions">…</button>
      <div class="liste">
        <button data-action="redemarrer"${d(o.installe && !occupe && o.phase !== "externe")}>Redémarrer</button>
        <button data-action="verifier"${d(o.installe && !occupe)}>Vérifier la mise à jour</button>
        <button data-action="mettre_a_jour"${d(o.installe && !occupe)}>Mettre à jour maintenant</button>
        <button data-maj-auto="${o.id}"${d(o.installe && etat.launcher.heures_maj > 0)}>${o.maj_auto ? "✓ " : ""}Mise à jour auto (toutes les ${etat.launcher.heures_maj || 1} h)</button>
        <button data-terminal="${o.id}">Terminal ↗</button>
        <button data-journal="${o.id}">Voir le journal</button>
        <button data-copier="${echap(urlOutil(o))}">Copier l'adresse</button>
      </div>
    </div>`;
}

function carte(o, i) {
  const [libelle, classe] = PHASES[o.phase] || [o.phase, "eteint"];
  const statuts = [];
  if (!o.installe) statuts.push(`<span class="statut info">Disponible à l'installation</span>`);
  else statuts.push(`<span class="statut ${classe}">${libelle}</span>`);
  if (o.maj && o.maj.nombre) statuts.push(`<span class="statut maj">${o.maj.nombre} mise${o.maj.nombre > 1 ? "s" : ""} à jour</span>`);
  if (o.attend_saisie) statuts.push(`<button class="statut maj" data-terminal="${o.id}" title="Ouvrir son terminal">Attend une réponse ↗</button>`);
  if (o.installe && o.maj_auto) statuts.push(`<span class="statut info" title="Les mises à jour trouvées toutes les ${etat.launcher.heures_maj} h sont installées automatiquement (l'outil redémarre)">MAJ auto</span>`);
  if (o.installe && o.voulu && o.pid) statuts.push(`<span class="statut eteint" title="Rallumé automatiquement au démarrage du Raspberry Pi">Auto</span>`);

  const v = o.version;
  const infos = [];
  if (o.installe) {
    infos.push(`<div class="ligne"><span>Adresse</span><code>${echap(urlOutil(o))}</code>
      <button class="copier" data-copier="${echap(urlOutil(o))}">copier</button></div>`);
    if (v) infos.push(`<div class="ligne"><span>Version</span><span class="tronque" title="${echap(v.sujet)}"><code>${echap(v.commit)}</code> · ${dateCourte(v.date)} · ${echap(v.sujet)}</span></div>`);
    if (o.pid && o.depuis) infos.push(`<div class="ligne"><span>Depuis</span><span>${duree(Math.max(0, etat.launcher.heure - o.depuis))} · PID ${o.pid}</span></div>`);
    if (o.sous_depots.length) infos.push(`<div class="ligne"><span>Contient</span><span>${o.sous_depots.map(echap).join(", ")}</span></div>`);
    if (o.maj && o.maj.verifie_le) {
      const age = ilYa(Math.max(0, etat.launcher.heure - o.maj.verifie_le));
      const texte = o.maj.erreur ? `<span class="message erreur">${echap(o.maj.erreur)}</span>`
        : o.maj.nombre ? `${o.maj.nombre} nouveauté(s)` : "à jour";
      infos.push(`<div class="ligne"><span>GitHub</span><span>${texte} · vérifié ${age}</span></div>`);
    }
  } else {
    infos.push(`<div class="ligne"><span>Dossier</span><code>${echap(o.dossier)}</code></div>`);
    infos.push(`<div class="ligne"><span>Port</span><code>${o.port}</code></div>`);
  }

  const nouveautes = o.maj && o.maj.nombre && o.maj.nouveautes.length
    ? `<ul class="nouveautes">${o.maj.nouveautes.slice(0, 4).map((n) => `<li>${echap(n)}</li>`).join("")}${o.maj.nombre > 4 ? `<li>…</li>` : ""}</ul>` : "";

  const code = o.code_appairage
    ? `<div class="appairage">Code d'appairage <strong>${echap(o.code_appairage.code)}</strong>
       <button class="copier" data-copier="${echap(o.code_appairage.code)}">copier</button>
       <span>à saisir sur la tablette / le téléphone, valable 10 min (affiché ${ilYa(o.code_appairage.age)})</span></div>` : "";

  const erreur = o.phase === "erreur" || /impossible|échou|refus|bloqu|pris par/i.test(o.message || "");
  return `
    <article class="carte ${o.phase}${o.installe ? " installe" : ""}" style="--accent:${echap(o.accent)}" data-id="${o.id}">
      <div class="carte-tete">
        <span class="numero">${String(i + 1).padStart(2, "0")}</span>
        <span class="etiquette">:${o.port}</span>
        <div class="liens">
          ${o.installe && (o.pid || o.phase === "externe") ? `<a href="${urlOutil(o)}" target="_blank" rel="noopener">Ouvrir ↗</a>` : ""}
          <a href="${echap(o.site)}" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
      <div class="carte-corps">
        <div class="identite">
          <div class="icone">${ICONES[o.icone] || ICONES.defaut}</div>
          <div>
            <h2>${echap(o.nom)}<span>${echap(o.suffixe)}</span></h2>
            <p>${echap(o.description)}</p>
          </div>
        </div>
        <div class="statuts">${statuts.join("")}</div>
        <div class="infos">${infos.join("")}</div>
        ${nouveautes}
        ${code}
        <div class="message${erreur ? " erreur" : ""}">${echap(o.message)}</div>
        <div class="actions">${boutonsPrincipaux(o)}${menuPlus(o)}</div>
      </div>
    </article>`;
}

function rendre() {
  rendreEntete();
  const grille = $("#grille");
  etat.outils.forEach((o, i) => {
    const html = carte(o, i);
    let el = grille.querySelector(`[data-id="${o.id}"]`);
    if (signatures[o.id] === html && el) return;
    signatures[o.id] = html;
    const tmp = document.createElement("div");
    tmp.innerHTML = html.trim();
    if (el) el.replaceWith(tmp.firstChild);
    else grille.appendChild(tmp.firstChild);
  });
}

async function actualiser() {
  try {
    const r = await fetch("/api/etat", { cache: "no-store" });
    if (r.status === 401) return location.replace("/connexion.html");
    const nouveau = await r.json();
    // launcher redémarré (mise à jour ou bouton) : recharger pour prendre la nouvelle page
    if (etat && nouveau.launcher.demarre !== etat.launcher.demarre) return location.reload();
    etat = nouveau;
    rendre();
    const avant = sessionStorage.getItem("maj_launcher");
    if (avant && etat.launcher.version) {
      sessionStorage.removeItem("maj_launcher");
      toast(`Launcher mis à jour et redémarré : ${avant} → ${etat.launcher.version.commit}`);
    }
  } catch (e) {
    $("#sous-titre").textContent = "Launcher injoignable… nouvelle tentative";
  }
}

/* -- journal ------------------------------------------------------------ */

async function chargerJournal() {
  if (!journalOuvert) return;
  const pre = $("#journal-texte");
  const enBas = pre.scrollHeight - pre.scrollTop - pre.clientHeight < 40;
  const r = await fetch(`/api/journal/${journalOuvert}?lignes=800`, { cache: "no-store" });
  pre.textContent = await r.text();
  if (enBas) pre.scrollTop = pre.scrollHeight;
}
function ouvrirJournal(id) {
  const o = etat.outils.find((x) => x.id === id);
  journalOuvert = id;
  $("#journal-titre").textContent = `Journal · ${o.nom}${o.suffixe}`;
  $("#journal-texte").textContent = "Chargement…";
  $("#journal").showModal();
  chargerJournal().then(() => { const p = $("#journal-texte"); p.scrollTop = p.scrollHeight; });
}
$("#journal-fermer").onclick = () => $("#journal").close();
$("#journal-actualiser").onclick = chargerJournal;
$("#journal").addEventListener("close", () => (journalOuvert = null));

/* -- clics ------------------------------------------------------------- */

const CONFIRMER = {
  arreter: (o) => `Arrêter ${o.nom}${o.suffixe} ?`,
  redemarrer: (o) => `Redémarrer ${o.nom}${o.suffixe} ?`,
  mettre_a_jour: (o) => o.pid ? `Mettre à jour ${o.nom}${o.suffixe} ? L'outil va redémarrer.` : null,
  installer: (o) => `Télécharger ${o.nom}${o.suffixe} depuis GitHub dans ${o.dossier} ?`,
};

document.addEventListener("click", async (ev) => {
  const cible = ev.target.closest("button, a");
  if (!cible) {
    if (menuOuvert) { menuOuvert = null; rendre(); }
    return;
  }
  if (cible.dataset.copier) {
    ev.preventDefault();
    ev.stopPropagation();
    const texte = cible.dataset.copier;
    try { await navigator.clipboard.writeText(texte); }
    catch {                                  // http:// hors localhost : pas d'API presse-papiers
      const t = document.createElement("textarea");
      t.value = texte; document.body.appendChild(t); t.select();
      document.execCommand("copy"); t.remove();
    }
    toast("Copié : " + texte);
    if (menuOuvert) { menuOuvert = null; rendre(); }
    return;
  }
  if (cible.dataset.menu) {
    menuOuvert = menuOuvert === cible.dataset.menu ? null : cible.dataset.menu;
    rendre();
    return;
  }
  if (cible.dataset.majAuto) {
    const o = etat.outils.find((x) => x.id === cible.dataset.majAuto);
    menuOuvert = null;
    const activer = !o.maj_auto;
    if (activer && !confirm(`Installer automatiquement les mises à jour de ${o.nom}${o.suffixe} ?\n\nToutes les ${etat.launcher.heures_maj} h, si GitHub a une nouvelle version, elle est installée et l'outil redémarre (quelques secondes d'interruption).`)) { rendre(); return; }
    try {
      await poster(`/api/outils/${o.id}/maj_auto`, { valeur: activer });
      toast(`Mise à jour auto ${activer ? "activée" : "désactivée"} pour ${o.nom}${o.suffixe}`);
    } catch (e) { toast(e.message, true); }
    actualiser();
    return;
  }
  if (cible.dataset.terminal !== undefined) {
    // une seule fenêtre « Terminaux », réutilisée : l'onglet de l'outil y est choisi
    menuOuvert = null;
    const f = window.open("/console.html#" + cible.dataset.terminal, "terminaux", "popup=yes,width=1100,height=720");
    if (f) f.focus();
    rendre();
    return;
  }
  if (cible.dataset.journal) {
    menuOuvert = null;
    ouvrirJournal(cible.dataset.journal);
    rendre();
    return;
  }
  if (cible.dataset.launcher) {
    const action = cible.dataset.launcher;
    if (action === "mettre_a_jour" && !confirm("Mettre à jour le launcher ? Il redémarre quelques secondes, les outils continuent de tourner.")) return;
    if (action === "redemarrer" && !confirm("Redémarrer le launcher ? La page est coupée quelques secondes, les outils continuent de tourner. Les mises à jour sont vérifiées au redémarrage.")) return;
    try {
      if (action === "verifier") {
        const r = await poster("/api/launcher/verifier");
        if (r.maj.erreur) return toast(r.maj.erreur, true);
        if (!r.maj.nombre) return toast("Le launcher est à jour");
        toast(`${r.maj.nombre} mise(s) à jour trouvée(s), installation…`);
        const avant = etat.launcher.version && etat.launcher.version.commit;
        const m = await poster("/api/launcher/mettre_a_jour");
        if (avant && /redémarrage/.test(m.message)) sessionStorage.setItem("maj_launcher", avant);
        toast(m.message);
        return actualiser();
      }
      const r = await poster(`/api/launcher/${action}`);
      toast(r.message || (action === "verifier" ? (r.maj.erreur || (r.maj.nombre ? `${r.maj.nombre} mise(s) à jour disponible(s)` : "Le launcher est à jour")) : "OK"), !!(r.maj && r.maj.erreur));
    } catch (e) { toast(e.message, true); }
    actualiser();
    return;
  }
  if (cible.dataset.action) {
    const el = cible.closest("[data-id]");
    const o = etat.outils.find((x) => x.id === el.dataset.id);
    const action = cible.dataset.action;
    menuOuvert = null;
    const question = CONFIRMER[action] && CONFIRMER[action](o);
    if (question && !confirm(question)) { rendre(); return; }
    try {
      await poster(`/api/outils/${o.id}/${action}`);
    } catch (e) { toast(e.message, true); }
    actualiser();
  }
});

/* -- réglages : ports, outils affichés, comptes ---------------------------- */

let mdpOuvert = null;                       // compte dont le formulaire « nouveau mot de passe » est ouvert

function rendreReglages() {
  if (!etat) return;
  const outils = [
    ...etat.outils.map((o) => ({ ...o, affiche: true })),
    ...(etat.launcher.masques || []).map((o) => ({ ...o, affiche: false })),
  ];
  $("#reglages-outils").innerHTML = outils.map((o) => {
    const enMarche = o.affiche && (o.pid || o.action || o.phase === "externe");
    const dis = enMarche ? " disabled" : "";
    return `
      <form class="reglage" data-reglage="${o.id}">
        <div class="nom">${echap(o.nom)}${echap(o.suffixe)}
          <small>${enMarche ? "En marche : l'arrêter pour changer ses réglages" : o.affiche ? "Affiché" : "Masqué"}</small></div>
        <label>Port <input type="number" name="port" min="1024" max="65535" value="${o.port}" required${dis}></label>
        <label><input type="checkbox" name="affiche"${o.affiche ? " checked" : ""}${dis}> Afficher</label>
        <button class="bouton secondaire" type="submit"${dis}>Enregistrer</button>
      </form>`;
  }).join("");

  const comptes = etat.launcher.comptes || [];
  $("#reglages-comptes").innerHTML = comptes.length ? comptes.map((c) => {
    const moi = c.login === etat.launcher.utilisateur;
    const form = mdpOuvert === c.login ? `
      <form class="formulaire" data-mdp="${echap(c.login)}">
        <input name="mdp" type="password" placeholder="Nouveau mot de passe" autocomplete="new-password" required>
        <input name="mdp2" type="password" placeholder="Encore une fois" autocomplete="new-password" required>
        <button class="bouton" type="submit">Changer</button>
        <button class="bouton secondaire" type="button" data-compte-mdp="">Annuler</button>
      </form>` : "";
    return `
      <div class="reglage">
        <div class="nom">${echap(c.login)}${moi ? " (vous)" : ""}<small>${c.cree_le ? "créé le " + echap(c.cree_le) : ""}</small></div>
        <button class="bouton secondaire" type="button" data-compte-mdp="${echap(c.login)}">Mot de passe…</button>
        <button class="bouton danger" type="button" data-compte-suppr="${echap(c.login)}"${comptes.length < 2 ? " disabled title=\"Le dernier compte ne peut pas être supprimé\"" : ""}>Supprimer</button>
        ${form}
      </div>`;
  }).join("") : `<p class="message erreur">Aucun compte : seul ce poste a accès. Ajoutez-en un ci-dessous pour les autres appareils.</p>`;
}

async function apresReglage(message) {
  toast(message);
  await actualiser();
  rendreReglages();
}

$("#ouvrir-reglages").onclick = async () => {
  mdpOuvert = null;
  await actualiser();
  rendreReglages();
  $("#reglages").showModal();
};
$("#reglages-fermer").onclick = () => $("#reglages").close();

$("#reglages").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const f = ev.target;
  try {
    if (f.dataset.reglage) {
      await poster(`/api/outils/${f.dataset.reglage}/reglages`, { port: Number(f.port.value), affiche: f.affiche.checked });
      await apresReglage("Réglages enregistrés");
    } else if (f.dataset.mdp !== undefined) {
      if (f.mdp.value !== f.mdp2.value) throw new Error("Les deux mots de passe diffèrent.");
      await poster("/api/comptes/mot_de_passe", { login: f.dataset.mdp, mot_de_passe: f.mdp.value });
      mdpOuvert = null;
      await apresReglage(`Mot de passe de ${f.dataset.mdp} changé (ses autres appareils sont déconnectés)`);
    } else if (f.id === "ajout-outil") {
      const d = await poster("/api/ajouter_outil", { depot: f.depot.value, options: f.options.value });
      f.reset();
      await apresReglage(`${d.id} ajouté : installation en cours`);
    } else if (f.id === "ajout-compte") {
      if (f.mdp.value !== f.mdp2.value) throw new Error("Les deux mots de passe diffèrent.");
      const premier = !etat.launcher.compte;
      await poster("/api/comptes/ajouter", { login: f.login.value, mot_de_passe: f.mdp.value });
      f.reset();
      if (premier) return location.replace("/connexion.html");
      await apresReglage("Compte ajouté");
    }
  } catch (e) { toast(e.message, true); }
});

$("#reglages").addEventListener("click", async (ev) => {
  const b = ev.target.closest("button");
  if (!b) return;
  if (b.dataset.compteMdp !== undefined) {
    mdpOuvert = mdpOuvert === b.dataset.compteMdp ? null : b.dataset.compteMdp || null;
    rendreReglages();
    const champ = $("#reglages-comptes input");
    if (champ) champ.focus();
  } else if (b.dataset.compteSuppr) {
    const login = b.dataset.compteSuppr;
    const moi = login === etat.launcher.utilisateur;
    if (!confirm(`Supprimer le compte ${login} ?${moi ? "\n\nC'est le vôtre : vous serez déconnecté." : ""}`)) return;
    try {
      await poster("/api/comptes/supprimer", { login });
      if (moi) return location.replace("/connexion.html");
      await apresReglage(`Compte ${login} supprimé`);
    } catch (e) { toast(e.message, true); }
  }
});

/* -- Claude Code : dossiers des sessions remote-control, redémarrage ------- */

async function rendreClaude() {
  const r = await fetch("/api/claude", { cache: "no-store" });
  if (r.status === 401) return location.replace("/connexion.html");
  const d = await r.json();
  const statut = (x) => !x.actif ? "" : x.confiance ? "Attend votre confiance" : x.en_marche ? "En marche" : d.service ? "Arrêtée" : "Service arrêté";
  $("#claude-dossiers").innerHTML = d.dossiers.map((x) => `
    <div class="reglage" data-chemin="${echap(x.chemin)}">
      <div class="nom">${echap(x.chemin)}<small>${statut(x)}</small></div>
      <label><input type="checkbox" data-claude-actif${x.actif ? " checked" : ""}> Session</label>
      ${x.confiance ? '<button class="bouton secondaire" type="button" data-claude-confiance>Faire confiance</button>' : ""}
      <button class="bouton secondaire" type="button" data-claude-${x.en_marche ? "eteindre" : "allumer"}${x.actif ? "" : " disabled"}>${x.en_marche ? "Éteindre" : "Allumer"}</button>
      <button class="bouton secondaire" type="button" data-claude-redemarrer${x.actif ? "" : " disabled"}>Redémarrer</button>
    </div>`).join("");
}

async function actionClaude(url, corps, message) {
  $("#claude").inert = true;                // une action à la fois
  try { await poster(url, corps); toast(message); }
  catch (e) { toast(e.message, true); }
  finally { $("#claude").inert = false; }
  await rendreClaude();
}

$("#ouvrir-claude").onclick = async () => {
  try { await rendreClaude(); $("#claude").showModal(); }
  catch (e) { toast(e.message, true); }
};
$("#claude-fermer").onclick = () => $("#claude").close();
$("#claude-tout").onclick = () => {
  if (confirm("Redémarrer toutes les sessions Claude Code ?"))
    actionClaude("/api/claude/redemarrer", {}, "Sessions Claude Code redémarrées");
};
$("#claude-eteindre").onclick = () => {
  if (confirm("Éteindre toutes les sessions Claude Code ?"))
    actionClaude("/api/claude/eteindre", {}, "Sessions Claude Code éteintes");
};
$("#claude-allumer").onclick = () => actionClaude("/api/claude/allumer", {}, "Sessions Claude Code allumées");
$("#claude-dossiers").addEventListener("click", (ev) => {
  const chemin = ev.target.closest("[data-chemin]")?.dataset.chemin;
  if (ev.target.matches("[data-claude-actif]")) {
    const actif = ev.target.checked;
    actionClaude("/api/claude/activer", { chemin, actif }, `${chemin} : session ${actif ? "ouverte" : "arrêtée"}`);
  } else if (ev.target.matches("[data-claude-confiance]")) {
    if (confirm(`Faire confiance au dossier ${chemin} ? Ses sessions pourront lire, modifier et exécuter des fichiers.`))
      actionClaude("/api/claude/confiance", { chemin }, `${chemin} : confiance accordée`);
  } else if (ev.target.matches("[data-claude-eteindre]")) {
    actionClaude("/api/claude/eteindre", { chemin }, `${chemin} : session éteinte`);
  } else if (ev.target.matches("[data-claude-allumer]")) {
    actionClaude("/api/claude/allumer", { chemin }, `${chemin} : session allumée`);
  } else if (ev.target.matches("[data-claude-redemarrer]")) {
    actionClaude("/api/claude/redemarrer", { chemin }, `${chemin} : session redémarrée`);
  }
});

/* -- temp : ce que les IA déposent pour le montrer ------------------------- */

let tempChoisi = null;
let apiVue = "/api/temp";       // le même affichage sert au bouton Sécurité

const urlTemp = (chemin) => apiVue + "/fichier?chemin=" + encodeURIComponent(chemin);
const octets = (n) => (n < 1024 ? `${n} o` : n < 1048576 ? `${Math.round(n / 1024)} Ko` : `${(n / 1048576).toFixed(1)} Mo`);
const VUES_TEMP = {
  image: (u) => `<img src="${u}" alt="">`,
  video: (u) => `<video src="${u}" controls></video>`,
  audio: (u) => `<audio src="${u}" controls></audio>`,
  pdf: (u, nom) => `<iframe src="${u}" title="${nom}"></iframe>`,
  html: (u, nom) => `<iframe src="${u}" title="${nom}" sandbox></iframe>`,
  autre: () => `<p class="message">Pas d'aperçu pour ce type de fichier.</p>`,
};

async function rendreTemp() {
  const r = await fetch(apiVue, { cache: "no-store" });
  if (r.status === 401) return location.replace("/connexion.html");
  const d = await r.json();
  if (!r.ok) throw new Error(d.erreur || "Erreur " + r.status);
  if (apiVue !== "/api/temp") d.fichiers.sort((a, b) => a.chemin.localeCompare(b.chemin));
  $("#temp-dossier").textContent = d.dossier + (d.total > d.fichiers.length ? ` · les ${d.fichiers.length} plus récents sur ${d.total}` : "");
  const html = d.fichiers.map((f) => `
    <button class="temp-fichier${f.chemin === tempChoisi ? " choisi" : ""}" data-temp="${echap(f.chemin)}" data-genre="${echap(f.genre)}">
      <span>${echap(f.chemin)}</span>
      <small>${echap(f.genre)} · ${octets(f.taille)} · ${new Date(f.date * 1000).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</small>
    </button>`).join("") || `<p class="message">Le dossier est vide.</p>`;
  if ($("#temp-liste").dataset.sig !== html) {     // sans ça, la liste perdrait le focus toutes les 3 s
    $("#temp-liste").innerHTML = html;
    $("#temp-liste").dataset.sig = html;
  }
}

async function afficherTemp(chemin, genre) {
  tempChoisi = chemin;
  const u = echap(urlTemp(chemin)), nom = echap(chemin);
  $("#temp-vue").innerHTML = `
    <div class="temp-tete">
      <code>${nom}</code>
      <span class="espace"></span>
      <a class="lien" href="${u}" target="_blank" rel="noopener">Ouvrir ↗</a>
      <a class="lien" href="${u}" download="${nom.split("/").pop()}">Télécharger</a>
    </div>
    <div class="temp-contenu">${genre === "texte" ? "<pre>Chargement…</pre>" : (VUES_TEMP[genre] || VUES_TEMP.autre)(u, nom)}</div>`;
  await rendreTemp();
  if (genre !== "texte") return;
  const r = await fetch(urlTemp(chemin) + "&apercu=1", { cache: "no-store" });
  const texte = r.ok ? await r.text() : "Fichier introuvable : il a peut-être été supprimé.";
  if (tempChoisi === chemin) $("#temp-vue pre").textContent = texte;   // un autre fichier a pu être choisi entre-temps
}

async function ouvrirVue(api, titre, premier) {
  apiVue = api;
  $("#temp-titre").textContent = titre;
  try {
    await rendreTemp();
    $("#temp").showModal();
    if (premier) await afficherTemp(premier, "html");
  } catch (e) { toast(e.message, true); }
}
$("#ouvrir-temp").onclick = () => ouvrirVue("/api/temp", "Temp");
$("#ouvrir-securite").onclick = () => ouvrirVue("/api/securite", "Sécurité", "diagramme.html");
$("#temp-fermer").onclick = () => $("#temp").close();
$("#temp").addEventListener("close", () => {        // coupe aussi une vidéo ou un son en cours
  tempChoisi = null;
  $("#temp-vue").replaceChildren();
  rendreTemp().catch(() => {});
});
$("#temp-liste").addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-temp]");
  if (b) afficherTemp(b.dataset.temp, b.dataset.genre).catch((e) => toast(e.message, true));
});

/* -- LLM : LM Studio sur le Mac (carte dans la grille, conversation en panneau) ---- */

const llm = { modeles: [], erreur: "", choix: localStorage.getItem("llm_choix") || "", occupe: "", lecture: false };
let llmConversation = JSON.parse(localStorage.getItem("llm_conversation") || "[]");
const llmNom = (m) => m.display_name || m.key;
const llmCharges = (m) => m.loaded_instances || [];

function llmModele() {
  const ms = llm.modeles;
  return ms.find((x) => x.key === llm.choix) || ms.find((x) => llmCharges(x).length) || ms[0];
}

const go = (o) => (o / 2 ** 30).toFixed(1); // Go comme macOS (base 1024) : 16 Go et non 17,2
const pct = (r) => Math.round((r || 0) * 100) + " %";
const mos = (o) => (o / 1e6).toFixed(o < 1e7 ? 1 : 0) + " Mo/s";
const deg = (t) => (t ? Math.round(t) + " °C" : "—");

/* Les lignes de mesures du Mac (macmon), vides tant qu'il n'y a pas de relevé. */
function llmMesures() {
  const d = llm.mac;
  if (!d || !d.memory) return "";
  const m = d.memory, t = d.temp || {};
  const ventilo = (d.fans || []).map((f) => `${f.rpm} tr/min`).join(", ");
  const ligne = (nom, texte) => `<div class="ligne"><span>${nom}</span><span>${echap(texte)}</span></div>`;
  return ligne("RAM", `${go(m.ram_usage)} / ${go(m.ram_total)} Go · pression ${m.pressure_percent} %${m.swap_usage ? ` · swap ${go(m.swap_usage)} Go` : ""}`)
    + ligne("CPU", `${pct(d.cpu_usage_pct)} · ${(d.cpu_power || 0).toFixed(1)} W · ${deg(t.cpu_temp_avg)}`)
    + ligne("GPU", `${pct(d.gpu_usage && d.gpu_usage[1])} · ${(d.gpu_power || 0).toFixed(1)} W · ${deg(t.gpu_temp_avg)}`)
    + (d.ssd ? ligne("SSD", `${pct(d.ssd.occupation)} · lecture ${mos(d.ssd.lecture)} · écriture ${mos(d.ssd.ecriture)}`) : "")
    + ligne("Mac", `${(d.sys_power || d.all_power || 0).toFixed(1)} W${ventilo ? ` · ventilateur ${ventilo}` : ""}`);
}

/* Résumé d'une ligne pour l'en-tête du panneau de conversation. */
function llmResume() {
  const d = llm.mac;
  if (!d || !d.memory) return "";
  return `GPU ${pct(d.gpu_usage && d.gpu_usage[1])} · ${(d.sys_power || d.all_power || 0).toFixed(0)} W · ${deg((d.temp || {}).gpu_temp_avg)} · RAM ${go(d.memory.ram_usage)}/${go(d.memory.ram_total)} Go`;
}

async function lireMac() {
  try {
    const r = await fetch("/api/llm/mac", { cache: "no-store" });
    llm.mac = r.ok ? await r.json() : null;
  } catch (e) { llm.mac = null; }
  rendreLlm();
  $("#llm-mac").textContent = llmResume();
}

function carteLlm() {
  const m = llmModele();
  const charge = !!m && llmCharges(m).length > 0;
  const statut = llm.occupe ? `<span class="statut attente">${echap(llm.occupe)}…</span>`
    : llm.erreur ? `<span class="statut erreur">LM Studio injoignable</span>`
    : !m ? `<span class="statut eteint">Aucun modèle téléchargé</span>`
    : `<span class="statut ${charge ? "ok" : "eteint"}">${charge ? "Chargé en mémoire" : "En veille"}</span>`;
  const options = llm.modeles.map((x) => `<option value="${echap(x.key)}"${x === m ? " selected" : ""}>${llmCharges(x).length ? "● " : "○ "}${echap(llmNom(x))}</option>`).join("");
  const details = m ? [m.params_string, m.format, m.size_bytes ? (m.size_bytes / 1e9).toFixed(1) + " Go" : ""].filter(Boolean).join(" · ") : "";
  const infos = m ? `
    <div class="ligne"><span>Modèle</span><select data-llm-choix aria-label="Modèle">${options}</select></div>
    <div class="ligne"><span>Détails</span><span>${echap(details)}</span></div>` : "";
  const dis = llm.occupe ? " disabled" : "";
  return `
    <article class="carte llm installe${charge ? " en_marche" : ""}" style="--accent:#a78bfa" data-llm>
      <div class="carte-tete"><span class="numero">IA</span><span class="etiquette">LM Studio</span></div>
      <div class="carte-corps">
        <div class="identite">
          <div class="icone">${ICONES.bulle}</div>
          <div><h2>LLM<span>local</span></h2><p>Modèle servi par LM Studio sur le Mac : le charger, le décharger, lui poser des questions. Libérer la RAM du Mac sans toucher à Moonlight.</p></div>
        </div>
        <div class="statuts">${statut}</div>
        <div class="infos">${infos}${llmMesures()}</div>
        <div class="message erreur">${echap(llm.erreur)}</div>
        <div class="actions">
          ${llm.erreur ? `<button class="bouton" data-llm-demarrer${dis}>Démarrer LM Studio</button>` : ""}
          <button class="bouton${llm.erreur ? " secondaire" : ""}" data-llm-discuter${m ? "" : " disabled"}>Discuter</button>
          ${m ? `<button class="bouton ${charge ? "danger" : "secondaire"}" data-llm-${charge ? "decharger" : "charger"}${dis}>${charge ? "Décharger" : "Charger"}</button>` : ""}
          <button class="bouton secondaire" data-llm-liberer${dis}>Libérer la RAM</button>
        </div>
      </div>
    </article>`;
}

function rendreLlm() {
  const html = carteLlm().trim();
  if (html === rendreLlm.avant) return;   // pas de remplacement inutile : le menu déroulant garde la main
  rendreLlm.avant = html;
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  const el = $("#grille [data-llm]");
  if (el) el.replaceWith(tmp.firstChild);
  else $("#grille").prepend(tmp.firstChild);
}

async function lireLlm() {
  if (llm.lecture) return;
  llm.lecture = true;
  try {
    const r = await fetch("/api/llm/modeles", { cache: "no-store" });
    if (r.status === 401) return location.replace("/connexion.html");
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.erreur || "Erreur " + r.status);
    llm.modeles = (d.models || []).filter((m) => m.type === "llm");
    llm.erreur = "";
  } catch (e) {
    llm.modeles = [];
    llm.erreur = e.message;
  } finally {
    llm.lecture = false;
  }
  rendreLlm();
}

$("#grille").addEventListener("change", (ev) => {
  if (!ev.target.matches("[data-llm-choix]")) return;
  llm.choix = ev.target.value;
  localStorage.setItem("llm_choix", llm.choix);
  rendreLlm();
});

$("#grille").addEventListener("click", async (ev) => {
  const b = ev.target.closest("[data-llm-charger], [data-llm-decharger], [data-llm-discuter], [data-llm-demarrer], [data-llm-liberer]");
  if (!b) return;
  if (b.matches("[data-llm-discuter]")) return ouvrirLlm();
  if (b.matches("[data-llm-liberer]")) {
    if (!confirm("Libérer la RAM du Mac ?\n\nLes modèles de LM Studio sont déchargés et les applications ouvertes quittent (comme Cmd+Q ; un document non enregistré garde son app ouverte).\n\nJamais fermés : Moonlight et son serveur Lumax, Tailscale, Finder, Claude, Terminal, Steam, l'app au premier plan.")) return;
    llm.occupe = "Libération";
    rendreLlm();
    try {
      const d = await poster("/api/llm/liberer");
      const fait = [d.modeles.length ? `${d.modeles.length} modèle(s) déchargé(s)` : "", d.fermees.length ? `fermées : ${d.fermees.join(", ")}` : ""].filter(Boolean);
      toast(d.erreur || (fait.length ? fait.join(" · ") : "Rien à libérer"), !!d.erreur);
    } catch (e) { toast(e.message, true); }
    llm.occupe = "";
    setTimeout(lireMac, 3000);   // laisse le temps aux apps de quitter avant de relire la RAM
    return lireLlm();
  }
  if (b.matches("[data-llm-demarrer]")) {
    llm.occupe = "Démarrage";
    rendreLlm();
    try { await poster("/api/llm/demarrer"); toast("Serveur LM Studio démarré"); }
    catch (e) { toast(e.message, true); }
    llm.occupe = "";
    return lireLlm();
  }
  const m = llmModele();
  const charger = b.matches("[data-llm-charger]");
  llm.occupe = charger ? "Chargement" : "Déchargement";
  rendreLlm();
  try {
    if (charger) {
      const d = await poster("/api/llm/charger", { model: m.key });
      toast(`${llmNom(m)} chargé en ${(d.load_time_seconds || 0).toFixed(1)} s`);
    } else {
      for (const i of llmCharges(m)) await poster("/api/llm/decharger", { instance_id: i.id });
      toast(`${llmNom(m)} déchargé : mémoire rendue au Mac`);
    }
  } catch (e) { toast(e.message, true); }
  llm.occupe = "";
  await lireLlm();
});

/* Pièces jointes : photos réduites ici (moins de jetons, requête légère), fichiers texte lus ici. */
const IMAGE_MAX = 1568;                 // côté le plus long, en pixels
const TEXTE_MAX = 200 * 1024;           // par fichier
let llmJoints = [];                     // { nom, image } ou { nom, texte }

async function reduireImage(fichier) {
  const img = await createImageBitmap(fichier);
  const k = Math.min(1, IMAGE_MAX / Math.max(img.width, img.height));
  const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}

function rendreJoints() {
  $("#llm-joints").replaceChildren(...llmJoints.map((j, i) => {
    const e = Object.assign(document.createElement("span"), { className: "llm-joint" });
    if (j.image) e.append(Object.assign(document.createElement("img"), { src: j.image, alt: "" }));
    const retirer = Object.assign(document.createElement("button"), { type: "button", textContent: "✕", title: "Retirer" });
    retirer.setAttribute("aria-label", "Retirer " + j.nom);
    retirer.onclick = () => { llmJoints.splice(i, 1); rendreJoints(); };
    e.append(j.nom, retirer);
    return e;
  }));
}

$("#llm-fichiers").onchange = async (ev) => {
  for (const f of ev.target.files) {
    try {
      if (f.type.startsWith("image/")) llmJoints.push({ nom: f.name, image: await reduireImage(f) });
      else if (f.size > TEXTE_MAX) toast(`${f.name} : trop gros (200 Ko au plus pour un fichier texte)`, true);
      else llmJoints.push({ nom: f.name, texte: await f.text() });
    } catch (e) { toast(`${f.name} : illisible (${e.message})`, true); }
  }
  ev.target.value = "";
  rendreJoints();
};

/* Garde la conversation sur l'appareil ; sans place (photos), la garde sans les photos. */
function garderConversation() {
  try { localStorage.setItem("llm_conversation", JSON.stringify(llmConversation)); }
  catch (e) {
    const sansPhotos = llmConversation.map((m) => Array.isArray(m.content)
      ? { ...m, content: m.content.filter((p) => p.type === "text"), photosRetirees: true } : m);
    try { localStorage.setItem("llm_conversation", JSON.stringify(sansPhotos)); } catch (e2) { localStorage.removeItem("llm_conversation"); }
  }
}

function rendreConversation(attente) {
  const fil = $("#llm-fil");
  fil.replaceChildren();
  const bulle = (classe, texte) => {
    const e = document.createElement("div");
    e.className = "llm-msg " + classe;
    e.textContent = texte;              // jamais innerHTML : la réponse du modèle est du texte
    return e;
  };
  if (!llmConversation.length && !attente) {
    fil.append(Object.assign(document.createElement("p"), { className: "vide", textContent: "Pose ta question en bas. La conversation reste sur cet appareil." }));
  }
  for (const m of llmConversation) {
    // message avec pièces jointes : on montre la question, les noms des fichiers et les photos
    const e = bulle(m.erreur ? "erreur" : m.role, Array.isArray(m.content) ? (m.texte ?? "") : m.content);
    for (const nom of m.fichiers || []) e.append(Object.assign(document.createElement("span"), { className: "fichier", textContent: "📄 " + nom }));
    for (const p of Array.isArray(m.content) ? m.content : []) {
      if (p.type === "image_url") e.append(Object.assign(document.createElement("img"), { src: p.image_url.url, alt: "Photo jointe" }));
    }
    if (m.photosRetirees) e.append(Object.assign(document.createElement("span"), { className: "fichier", textContent: "(photos non gardées sur cet appareil)" }));
    if (m.raisonnement) {
      const det = document.createElement("details");
      det.append(Object.assign(document.createElement("summary"), { textContent: "Raisonnement" }), m.raisonnement);
      e.prepend(det);
    }
    fil.append(e);
  }
  if (attente) fil.append(bulle("assistant attente", "Le modèle réfléchit…"));
  fil.scrollTop = fil.scrollHeight;
  garderConversation();
}

function ouvrirLlm() {
  const m = llmModele();
  $("#llm-titre").textContent = m ? llmNom(m) : "LLM";
  rendreConversation(false);
  $("#llm").showModal();
  $("#llm-question").focus();
}

$("#llm-form").onsubmit = async (ev) => {
  ev.preventDefault();
  const q = $("#llm-question").value.trim(), m = llmModele();
  if ((!q && !llmJoints.length) || !m) return;
  const images = llmJoints.filter((j) => j.image), textes = llmJoints.filter((j) => !j.image);
  if (images.length && m.capabilities && m.capabilities.vision === false) {
    return toast(`${llmNom(m)} ne lit pas les images : choisis un modèle avec « Vision »`, true);
  }
  if (llmJoints.length) {
    const texte = [q || "Voici des pièces jointes.", ...textes.map((j) => `Fichier « ${j.nom} » :\n\`\`\`\n${j.texte}\n\`\`\``)].join("\n\n");
    const content = [{ type: "text", text: texte }, ...images.map((j) => ({ type: "image_url", image_url: { url: j.image } }))];
    llmConversation.push({ role: "user", content, texte: q, fichiers: textes.map((j) => j.nom) });
  } else {
    llmConversation.push({ role: "user", content: q });
  }
  llmJoints = [];
  rendreJoints();
  $("#llm-question").value = "";
  $("#llm-envoyer").disabled = true;
  rendreConversation(true);
  try {
    const messages = llmConversation.filter((x) => !x.erreur).map(({ role, content }) => ({ role, content }));
    const d = await poster("/api/llm/chat", { model: m.key, messages });
    const msg = (d.choices && d.choices[0] && d.choices[0].message) || {};
    llmConversation.push({ role: "assistant", content: msg.content || "(réponse vide)", raisonnement: msg.reasoning_content || "" });
  } catch (e) {
    llmConversation.push({ role: "assistant", erreur: true, content: "Erreur : " + e.message });
  }
  $("#llm-envoyer").disabled = false;
  rendreConversation(false);
  lireLlm();                            // le modèle a pu être chargé à la demande
};
$("#llm-question").onkeydown = (ev) => {
  if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) $("#llm-form").requestSubmit();
};
$("#llm-nouvelle").onclick = () => { llmConversation = []; llmJoints = []; rendreJoints(); rendreConversation(false); };
$("#llm-fermer").onclick = () => $("#llm").close();

$("#deconnexion").onclick = async () => {
  await poster("/api/deconnexion").catch(() => {});
  location.replace("/connexion.html");
};

$("#verifier-tout").onclick = async () => {
  try { await poster("/api/verifier_tout"); toast("Recherche des mises à jour sur GitHub…"); }
  catch (e) { toast(e.message, true); }
  actualiser();
};

actualiser();
setInterval(() => { if (!document.hidden) actualiser(); }, 2000);
lireLlm();
lireMac();
setInterval(() => { if (!document.hidden) lireLlm(); }, 5000);
setInterval(() => { if (!document.hidden) lireMac(); }, 3000);
setInterval(() => { if (journalOuvert) chargerJournal(); }, 3000);
setInterval(() => { if ($("#temp").open && !document.hidden) rendreTemp().catch(() => {}); }, 3000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) actualiser(); });
