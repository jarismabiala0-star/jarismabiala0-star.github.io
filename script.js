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

const WHATSAPP_NUMBER = "242040364855";
const form = document.querySelector("#contact-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const email = String(data.get("email") || "").trim();
  const message = [
    "Bonjour Jaris, je suis " + data.get("name") + ".",
    "Sujet : " + data.get("subject"),
    String(data.get("message") || ""),
    email ? "Mon e-mail : " + email : ""
  ].filter(Boolean).join("\n\n");
  window.location.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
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

