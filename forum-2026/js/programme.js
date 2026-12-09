// US-2 : affichage et filtrage du programme
(function () {
  const list = document.getElementById("timeline");
  const chips = document.querySelectorAll(".filters .chip");

  function render(type) {
    const items = window.PROGRAMME
      .filter((p) => type === "tous" || p.type === type)
      .sort((a, b) => a.debut.localeCompare(b.debut));

    list.innerHTML = items.length
      ? items.map((p) => `
          <li>
            <article class="slot">
              <span class="slot-time">${p.debut} – ${p.fin}</span>
              <span class="tag">${p.type}</span>
              <h3>${p.titre}</h3>
              <p>📍 ${p.lieu} · ${p.description}</p>
            </article>
          </li>`).join("")
      : '<li class="empty">Aucun créneau pour ce filtre.</li>';
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      chips.forEach((c) => {
        c.classList.toggle("is-active", c === chip);
        c.setAttribute("aria-pressed", String(c === chip));
      });
      render(chip.dataset.type);
    })
  );

  render("tous");
})();
