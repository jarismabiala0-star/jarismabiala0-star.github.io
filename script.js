const CONTACT_EMAIL = "jarismabiala0@gmail.com";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  navigation?.classList.toggle("open", !expanded);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  });
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((filter) => filter.classList.toggle("active", filter === button));
    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#contact-form");
const note = document.querySelector("#form-note");
const emailLink = document.querySelector(".contact-email");

if (CONTACT_EMAIL) {
  emailLink.href = `mailto:${CONTACT_EMAIL}`;
  emailLink.textContent = `${CONTACT_EMAIL} ↗`;
  form.querySelector("button[type=submit]").disabled = false;
  form.querySelector("button[type=submit]").style.opacity = "1";
  note.textContent = "Votre application e-mail s’ouvrira avec le message préparé.";
} else {
  emailLink.removeAttribute("href");
  emailLink.setAttribute("aria-label", "Adresse e-mail à renseigner");
  form.querySelector("button[type=submit]").disabled = true;
  form.querySelector("button[type=submit]").title = "Ajoutez votre adresse e-mail dans script.js pour activer le formulaire.";
  form.querySelector("button[type=submit]").style.opacity = ".55";
  note.textContent = "Adresse e-mail à renseigner pour activer le formulaire.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!CONTACT_EMAIL) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(String(data.get("subject")));
  const body = encodeURIComponent(`Nom : ${data.get("name")}\nE-mail : ${data.get("email")}\n\n${data.get("message")}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

const animatedGauges = document.querySelectorAll(".gauge-fill");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.45 });
  animatedGauges.forEach((gauge) => observer.observe(gauge));
}

