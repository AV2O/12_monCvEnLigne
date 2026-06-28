document.addEventListener("DOMContentLoaded", () => {
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const currentItem = header.parentElement;
      const isActive = currentItem.classList.contains("active");

      // 1. Ferme tous les autres onglets ouverts
      document.querySelectorAll(".accordion-item").forEach(item => {
        item.classList.remove("active");
        item.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
      });

      // 2. Si l'élément cliqué n'était pas actif, on l'ouvre
      if (!isActive) {
        currentItem.classList.add("active");
        header.setAttribute("aria-expanded", "true");
      }
    });
  });
});