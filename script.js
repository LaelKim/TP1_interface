(function () {
  //EXO 3
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href") || "";

      alert("Vous avez cliqué sur : " + link.textContent);

      if (href === "#" || href.trim() === "") {
        e.preventDefault();
      }
    });
  });

  //EXO 5
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fields = {
    name: {
      el: document.getElementById("name"),
      validate: (v) => v.trim().length >= 2,
      msg: "Le nom est obligatoire (au moins 2 caractères).",
    },
    email: {
      el: document.getElementById("email"),
      validate: (v) => /^\S+@\S+\.\S+$/.test(v),
      msg: "Veuillez saisir une adresse e-mail valide.",
    },
    message: {
      el: document.getElementById("message"),
      validate: (v) => v.trim().length > 0,
      msg: "Le message est obligatoire.",
    },
  };

  function showError(input, message) {
    let msgEl = input.parentElement.querySelector(".error-msg");
    if (!msgEl) {
      msgEl = document.createElement("div");
      msgEl.className = "error-msg";
      input.parentElement.appendChild(msgEl);
    }
    input.classList.add("error");
    msgEl.textContent = message;
    msgEl.setAttribute("aria-live", "polite");
  }

  function clearError(input) {
    input.classList.remove("error");
    const msgEl = input.parentElement.querySelector(".error-msg");
    if (msgEl) msgEl.textContent = "";
  }

  form.addEventListener("submit", function (e) {
    let valid = true;

    Object.values(fields).forEach(({ el, validate, msg }) => {
      clearError(el);
      if (!validate(el.value)) {
        valid = false;
        showError(el, msg);
      }
    });

    if (!valid) e.preventDefault();
    else alert("Formulaire envoyé !");
  });

  Object.values(fields).forEach(({ el, validate }) => {
    el.addEventListener("input", () => {
      if (validate(el.value)) clearError(el);
    });
  });
})();
