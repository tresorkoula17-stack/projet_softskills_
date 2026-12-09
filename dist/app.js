const associations = [
  { id: "voisins", name: "Les Voisins Solidaires", theme: "Solidarité", stand: "A01", description: "Collectes et entraide de proximité." },
  { id: "scene", name: "Scène Ouverte", theme: "Culture", stand: "A02", description: "Ateliers de théâtre et spectacles participatifs." },
  { id: "roues", name: "Les Roues Libres", theme: "Environnement", stand: "B01", description: "Ateliers de réparation de vélos et sorties à vélo." },
  { id: "foulee", name: "La Foulée du Parc", theme: "Sport", stand: "B02", description: "Sorties de course à pied à plusieurs rythmes." },
  { id: "jardin", name: "Le Jardin Commun", theme: "Environnement", stand: "C01", description: "Jardin partagé, compostage et échanges de graines." },
  { id: "mots", name: "L’Atelier des Mots", theme: "Culture", stand: "C02", description: "Cercles de lecture et ateliers d’écriture." },
];

const storageKey = "forum-associations-favoris";
const search = document.querySelector("#search");
const theme = document.querySelector("#theme");
const cards = document.querySelector("#cards");
const saved = document.querySelector("#saved");
const count = document.querySelector("#count");
const storageStatus = document.querySelector("#storage-status");

function restoreFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (Array.isArray(stored)) return new Set(stored);
  } catch {
    storageStatus.textContent = "Les favoris enregistrés sont indisponibles.";
  }
  return new Set();
}

const favorites = restoreFavorites();

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function element(tag, text, className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function toggleFavorite(association) {
  if (favorites.has(association.id)) favorites.delete(association.id);
  else favorites.add(association.id);

  try {
    localStorage.setItem(storageKey, JSON.stringify([...favorites]));
    storageStatus.textContent = "";
  } catch {
    storageStatus.textContent = "Les changements sont disponibles jusqu’à la fermeture ou au rechargement de cette page.";
  }
  renderCards();
  renderSaved();
}

function favoriteButton(association, inVisit = false) {
  const selected = favorites.has(association.id);
  const caption = inVisit ? "Retirer" : selected ? "Favori ajouté" : "Ajouter à ma visite";
  const button = element("button", caption);
  button.type = "button";
  button.dataset.favorite = association.id;
  button.setAttribute("aria-label", `${caption} · ${association.name}`);
  if (!inVisit) button.setAttribute("aria-pressed", String(selected));
  button.addEventListener("click", () => {
    toggleFavorite(association);
    const section = inVisit ? saved : cards;
    const next = section.querySelector(`[data-favorite="${association.id}"]`)
      ?? section.querySelector("button");
    if (next) next.focus();
    else {
      section.tabIndex = -1;
      section.focus();
    }
  });
  return button;
}

function renderCards() {
  const query = normalize(search.value.trim());
  const matches = associations.filter(({ name, theme: category, description, stand }) =>
    (!theme.value || theme.value === category)
    && normalize([name, description, stand].join(" ")).includes(query)
  );
  count.textContent = matches.length > 0
    ? `${matches.length} association${matches.length === 1 ? "" : "s"}`
    : "Aucune association ne correspond à la recherche.";
  cards.replaceChildren(...matches.map((association) => {
    const card = document.createElement("article");
    card.append(
      element("div", `${association.theme} · Stand ${association.stand}`, "meta"),
      element("h3", association.name),
      element("p", association.description),
      favoriteButton(association),
    );
    return card;
  }));
}

function renderSaved() {
  const selected = associations.filter(({ id }) => favorites.has(id));
  saved.replaceChildren(...selected.map((association) => {
    const item = element("li", `${association.name} · Stand ${association.stand}`);
    item.append(favoriteButton(association, true));
    return item;
  }));
  if (!selected.length) saved.append(element("li", "Votre liste est vide."));
}

search.addEventListener("input", renderCards);
theme.addEventListener("change", renderCards);
renderCards();
renderSaved();
