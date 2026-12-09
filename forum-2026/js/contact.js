// US-4 : formulaire de contact avec validation côté client
// Pour un envoi réel sans serveur : créer un formulaire gratuit sur https://formspree.io
// puis renseigner son URL ci-dessous. Tant que FORM_ENDPOINT est vide, l'envoi est simulé.
const FORM_ENDPOINT = "";

(function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  const rules = {
    nom: (v) => (v.trim().length >= 2 ? "" : "Indiquez votre nom (2 caractères minimum)."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Adresse e-mail invalide."),
    sujet: (v) => (v ? "" : "Choisissez un sujet."),
    message: (v) => (v.trim().length >= 20 ? "" : "Votre message doit contenir au moins 20 caractères.")
  };

  function check(name) {
    const field = form.elements[name];
    const msg = rules[name](field.value);
    document.getElementById(name + "-error").textContent = msg;
    field.classList.toggle("invalid", !!msg);
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  Object.keys(rules).forEach((name) =>
    form.elements[name].addEventListener("blur", () => check(name))
  );

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const valid = Object.keys(rules).map(check).every(Boolean);
    if (!valid) {
      status.textContent = "Merci de corriger les champs en rouge.";
      status.className = "form-status ko";
      form.querySelector(".invalid").focus();
      return;
    }

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form)
        });
        if (!res.ok) throw new Error();
      }
      status.textContent = "✅ Merci ! Votre message a bien été envoyé. Nous vous répondrons sous 48 h.";
      status.className = "form-status ok";
      form.reset();
    } catch {
      status.textContent = "❌ L'envoi a échoué. Réessayez ou écrivez à contact@federation-asso.fr.";
      status.className = "form-status ko";
    }
  });
})();
