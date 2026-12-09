// US-3 : liste des stands avec recherche et filtre par catégorie
(function () {
  const grid = document.getElementById("stand-grid");
  const search = document.getElementById("search");
  const select = document.getElementById("category");
  const count = document.getElementById("result-count");

  // Remplit le menu des catégories à partir des données
  [...new Set(window.STANDS.map((s) => s.categorie))].sort().forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });

  const normalize = (str) => str.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function render() {
    const q = normalize(search.value.trim());
    const cat = select.value;
    const results = window.STANDS.filter(
      (s) =>
        (cat === "toutes" || s.categorie === cat) &&
        (normalize(s.nom).includes(q) || normalize(s.description).includes(q))
    );

    count.textContent = `${results.length} association${results.length > 1 ? "s" : ""} trouvée${results.length > 1 ? "s" : ""}`;
    grid.innerHTML = results.length
      ? results.map((s) => `
          <li class="stand">
            <div class="stand-meta">
              <span class="stand-num">Stand n° ${s.numero}</span>
              <span class="tag">${s.categorie}</span>
            </div>
            <h3>${s.nom}</h3>
            <p>${s.description}</p>
          </li>`).join("")
      : '<li class="empty">Aucune association ne correspond à votre recherche.</li>';
  }

  search.addEventListener("input", render);
  select.addEventListener("change", render);
  render();
})();
