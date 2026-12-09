// US-1 : navigation mobile, lien actif, compte à rebours
(function () {
  // Menu mobile
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("menu");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Lien actif selon la section visible
  const links = [...nav.querySelectorAll("a")];
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.toggle("is-current", l.getAttribute("href") === "#" + e.target.id));
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

  // Compte à rebours jusqu'au forum
  const target = new Date("2026-12-16T10:00:00+01:00");
  const el = document.getElementById("countdown");
  function render() {
    const diff = target - new Date();
    if (diff <= 0) {
      el.innerHTML = "<div><strong>🎉</strong><span>Le forum a commencé !</span></div>";
      return;
    }
    const j = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    el.innerHTML =
      `<div><strong>${j}</strong><span>jours</span></div>` +
      `<div><strong>${h}</strong><span>heures</span></div>` +
      `<div><strong>${m}</strong><span>minutes</span></div>`;
  }
  render();
  setInterval(render, 30000);
})();
