/* Jeu AV2O : Attrape la couronne, 30 secondes, tactile et souris. */
document.addEventListener("DOMContentLoaded", () => {
  const zone = document.getElementById("jeu-zone");
  const cible = document.getElementById("jeu-cible");
  const overlay = document.getElementById("jeu-overlay");
  const bouton = document.getElementById("jeu-demarrer");
  const scoreEl = document.getElementById("jeu-score");
  const tempsEl = document.getElementById("jeu-temps");
  const recordEl = document.getElementById("jeu-record");
  const message = document.getElementById("jeu-message");
  const detail = document.getElementById("jeu-detail");
  if (!zone || !cible || !bouton) return;

  let score = 0, combo = 0, temps = 30, minuteur = null, enJeu = false;
  let record = Number(localStorage.getItem("av2o-jeu-record") || 0);
  recordEl.textContent = record;

  function placer() {
    const r = zone.getBoundingClientRect();
    const marge = 48;
    const x = marge + Math.random() * Math.max(1, r.width - marge * 2);
    const y = 76 + Math.random() * Math.max(1, r.height - 76 - marge);
    cible.style.left = x + "px";
    cible.style.top = y + "px";
    const taille = Math.max(54, 72 - Math.floor(score / 8) * 4);
    cible.style.width = taille + "px";
    cible.style.height = taille + "px";
    cible.style.margin = (-taille / 2) + "px 0 0 " + (-taille / 2) + "px";
  }

  function finir() {
    enJeu = false;
    zone.classList.remove("jeu-en-cours");
    clearInterval(minuteur);
    cible.hidden = true;
    if (score > record) {
      record = score;
      localStorage.setItem("av2o-jeu-record", record);
      recordEl.textContent = record;
    }
    message.textContent = "Temps écoulé ! Score : " + score;
    detail.textContent = score >= record && score > 0 ? "Nouveau record, bravo !" : "Record à battre : " + record + " couronnes.";
    bouton.textContent = "Rejouer";
    overlay.hidden = false;
  }

  function demarrer() {
    score = 0; combo = 0; temps = 30; enJeu = true;
    zone.classList.add("jeu-en-cours");
    scoreEl.textContent = score;
    tempsEl.textContent = temps;
    overlay.hidden = true;
    cible.hidden = false;
    placer();
    clearInterval(minuteur);
    minuteur = setInterval(() => {
      temps -= 1;
      tempsEl.textContent = Math.max(0, temps);
      if (temps <= 0) finir();
    }, 1000);
  }

  cible.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (!enJeu) return;
    combo += 1;
    score += combo % 5 === 0 ? 3 : 1;
    scoreEl.textContent = score;
    placer();
  });

  zone.addEventListener("pointerdown", (e) => {
    if (enJeu && e.target === zone) combo = 0;
  });

  bouton.addEventListener("click", demarrer);
});
