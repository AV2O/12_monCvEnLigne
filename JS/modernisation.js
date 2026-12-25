// Modernisation du portfolio : titre animé, carrousel de l'écran de PC,
// inclinaison 3D (desktop uniquement) et révélations au scroll.
// Respecte prefers-reduced-motion : pas d'animations automatiques dans ce cas.

document.addEventListener("DOMContentLoaded", () => {
  const mouvementReduit = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ===== Titre animé : les mots défilent en fondu ===== */
  const motElement = document.querySelector(".hero-mot");

  if (motElement && !mouvementReduit) {
    const mots = [
      "Full-Stack",
      "Laravel",
      "Symfony",
      "interfaces modernes",
      "solutions sur mesure",
    ];
    let indexMot = 0;

    setInterval(() => {
      motElement.classList.add("mot-sort");
      setTimeout(() => {
        indexMot = (indexMot + 1) % mots.length;
        motElement.textContent = mots[indexMot];
        motElement.classList.remove("mot-sort");
      }, 350);
    }, 2600);
  }

  /* ===== Carrousel de l'écran de PC ===== */
  const slides = document.querySelectorAll(".ecran-slide");
  const points = document.querySelectorAll(".ecran-nav-point");
  const adresse = document.querySelector(".ecran-adresse");
  const zoneEcran = document.querySelector(".hero-ecran-zone");
  let indexSlide = 0;
  let minuteurCarrousel = null;

  const afficherSlide = (index) => {
    indexSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("slide-active", i === indexSlide);
      slide.setAttribute("aria-hidden", i === indexSlide ? "false" : "true");
    });
    points.forEach((point, i) => {
      point.classList.toggle("point-actif", i === indexSlide);
      point.setAttribute("aria-current", i === indexSlide ? "true" : "false");
    });
    if (adresse && slides[indexSlide]) {
      adresse.textContent = slides[indexSlide].dataset.adresse || "";
    }
  };

  const demarrerCarrousel = () => {
    if (mouvementReduit || slides.length < 2 || minuteurCarrousel) return;
    minuteurCarrousel = setInterval(() => afficherSlide(indexSlide + 1), 3800);
  };

  const arreterCarrousel = () => {
    clearInterval(minuteurCarrousel);
    minuteurCarrousel = null;
  };

  if (slides.length > 0) {
    afficherSlide(0);
    demarrerCarrousel();

    // Pause au survol et au focus clavier, reprise ensuite
    if (zoneEcran) {
      zoneEcran.addEventListener("mouseenter", arreterCarrousel);
      zoneEcran.addEventListener("mouseleave", demarrerCarrousel);
      zoneEcran.addEventListener("focusin", arreterCarrousel);
      zoneEcran.addEventListener("focusout", demarrerCarrousel);
    }

    points.forEach((point, i) => {
      point.addEventListener("click", () => {
        afficherSlide(i);
        // Relance le minuteur pour garder un rythme propre après un clic
        arreterCarrousel();
        demarrerCarrousel();
      });
    });

    // Pause quand l'onglet est masqué, reprise au retour
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        arreterCarrousel();
      } else {
        demarrerCarrousel();
      }
    });
  }

  /* ===== Inclinaison 3D de l'écran : desktop + souris uniquement ===== */
  const ecran = document.querySelector(".ecran-pc");
  const pointeurFin = window.matchMedia("(pointer: fine)").matches;
  const grandEcran = window.matchMedia("(min-width: 1024px)");

  if (ecran && zoneEcran && pointeurFin && !mouvementReduit) {
    zoneEcran.addEventListener("mousemove", (evenement) => {
      if (!grandEcran.matches) return;
      const rect = zoneEcran.getBoundingClientRect();
      const x = (evenement.clientX - rect.left) / rect.width - 0.5;
      const y = (evenement.clientY - rect.top) / rect.height - 0.5;
      ecran.style.transform =
        "rotateY(" + (x * 10).toFixed(2) + "deg) rotateX(" + (-y * 8).toFixed(2) + "deg)";
    });

    zoneEcran.addEventListener("mouseleave", () => {
      ecran.style.transform = "";
    });
  }

  /* ===== Révélations au scroll : fondu + montée ===== */
  const elementsAReveler = document.querySelectorAll(
    ".about-container, .skills-container, .projects-section, " +
      ".gallery-section, .contact-section, .barre, .project-card, .photo-cv"
  );

  if (mouvementReduit || !("IntersectionObserver" in window)) {
    return; // Le contenu reste visible, sans animation
  }

  elementsAReveler.forEach((element) => element.classList.add("reveal"));

  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add("reveal-visible");
          observateur.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elementsAReveler.forEach((element) => observateur.observe(element));
});
