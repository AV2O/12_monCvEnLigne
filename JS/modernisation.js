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
  const zoneEcran = document.querySelector(".hero-ecran-zone");
  let indexSlide = 0;
  let minuteurCarrousel = null;

  const videosSlides = document.querySelectorAll(".ecran-video");
  let survolOuFocus = false;

  const slideVideoActive = () =>
    slides[indexSlide] && slides[indexSlide].querySelector(".ecran-video");
  // Certains navigateurs n'appliquent l'autoplay muet que si muted est
  // aussi posé en JS avant play() : on le force ici.
  videosSlides.forEach((video) => {
    video.muted = true;
    video.playsInline = true;
    // Si la vidéo n'était pas encore prête au premier play(), on réessaie
    // dès qu'elle peut démarrer, sinon le poster reste affiché.
  });
  const gererVideo = () => {
    videosSlides.forEach((video) => {
      const active = slides[indexSlide] && slides[indexSlide].contains(video);
      if (active && !mouvementReduit && !document.hidden) {
        video.muted = true;
        const lecture = video.play();
        if (lecture) lecture.catch(() => {});
      } else {
        video.pause();
      }
    });
  };

  videosSlides.forEach((video) => {
    video.addEventListener("canplay", () => gererVideo());
  });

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
    gererVideo();
  };

  const demarrerCarrousel = () => {
    if (mouvementReduit || slides.length < 2 || minuteurCarrousel) return;
    // La slide vidéo CaptainHook reste affichée le temps de la regarder :
    // pas d'avance automatique pendant qu'elle est active, les points
    // permettent de passer aux autres projets.
    if (slideVideoActive()) return;
    minuteurCarrousel = setInterval(() => {
      afficherSlide(indexSlide + 1);
      // Arrivé sur la slide vidéo : on arrête l'avance automatique
      if (slideVideoActive()) {
        arreterCarrousel();
      }
    }, 3800);
  };

  const arreterCarrousel = () => {
    clearInterval(minuteurCarrousel);
    minuteurCarrousel = null;
  };

  if (mouvementReduit) {
    videosSlides.forEach((video) => {
      video.removeAttribute("autoplay");
      video.pause();
    });
  }

  if (slides.length > 0) {
    afficherSlide(0);
    demarrerCarrousel();

    // Survol souris : zoom centré hors header, fond flouté (voir CSS),
    // défilement automatique en pause mais vidéo en lecture.
    // Pas de zoom au tactile : pointeur fin uniquement.
    const voile = document.createElement("div");
    voile.className = "carrousel-voile";
    voile.setAttribute("aria-hidden", "true");
    document.body.appendChild(voile);
    const sourisFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (zoneEcran) {
      zoneEcran.addEventListener("mouseenter", () => {
        survolOuFocus = true;
        arreterCarrousel();
        if (sourisFine.matches) {
          // Facteur de zoom : tenir dans le viewport hors header (120px),
          // 55px en haut et en bas, sans dépasser 1200px de large.
          const cadre = zoneEcran.getBoundingClientRect();
          const largeurMax = Math.min(1200, window.innerWidth - 110);
          const hauteurMax = window.innerHeight - 120 - 110;
          const echelle = Math.max(
            1,
            Math.min(largeurMax / cadre.width, hauteurMax / cadre.height)
          );
          // Centrage exact : décalage entre le centre du carrousel et
          // le centre du viewport hors header (120px). La translation
          // n'est pas multipliée par le scale (elle est appliquée
          // avant dans le transform CSS, origine au centre), donc le
          // centre zoomé tombe pile au centre de l'écran.
          const centreEcranX = window.innerWidth / 2;
          const centreEcranY = 120 + (window.innerHeight - 120) / 2;
          const decalageX = centreEcranX - (cadre.left + cadre.width / 2);
          const decalageY = centreEcranY - (cadre.top + cadre.height / 2);
          zoneEcran.style.setProperty("--carrousel-zoom-echelle", echelle);
          zoneEcran.style.setProperty(
            "--carrousel-zoom-x",
            decalageX.toFixed(2) + "px"
          );
          zoneEcran.style.setProperty(
            "--carrousel-zoom-y",
            decalageY.toFixed(2) + "px"
          );
          document.body.classList.add("carrousel-zoom-actif");
          const ecranZoom = zoneEcran.querySelector(".ecran-pc");
          if (ecranZoom) ecranZoom.style.transform = "";
        }
        gererVideo();
      });
      zoneEcran.addEventListener("mouseleave", () => {
        survolOuFocus = false;
        document.body.classList.remove("carrousel-zoom-actif");
        demarrerCarrousel();
        gererVideo();
      });
      zoneEcran.addEventListener("focusin", () => {
        survolOuFocus = true;
        arreterCarrousel();
        gererVideo();
      });
      zoneEcran.addEventListener("focusout", () => {
        survolOuFocus = false;
        demarrerCarrousel();
        gererVideo();
      });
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
      gererVideo();
    });
  }

  /* ===== Inclinaison 3D de l'écran : desktop + souris uniquement ===== */
  const ecran = document.querySelector(".ecran-pc");
  const pointeurFin = window.matchMedia("(pointer: fine)").matches;
  const grandEcran = window.matchMedia("(min-width: 1024px)");

  if (ecran && zoneEcran && pointeurFin && !mouvementReduit) {
    zoneEcran.addEventListener("mousemove", (evenement) => {
      if (!grandEcran.matches || document.body.classList.contains("carrousel-zoom-actif")) return;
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
