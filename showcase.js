const showcase = document.querySelector(".project-showcase");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (showcase) {
  const cards = [...showcase.querySelectorAll(".featured-card")];
  const viewport = showcase.querySelector(".preview-viewport");
  const stage = showcase.querySelector(".showcase-stage");
  const names = ["Air Studio", "Maison Kalo", "Supervision réseau", "Rendez-vous"];
  const pages = cards.map((card, index) => {
    const frame = document.createElement("iframe");
    frame.className = "preview-page";
    frame.title = "Aperçu de " + names[index];
    frame.tabIndex = -1;
    frame.dataset.src = card.getAttribute("href");
    viewport.append(frame);
    return frame;
  });
  function resizePreview() {
    viewport.style.setProperty("--preview-scale", String(viewport.clientWidth / 1200));
  }
  if ("ResizeObserver" in window) new ResizeObserver(resizePreview).observe(viewport);
  else window.addEventListener("resize", resizePreview);
  resizePreview();

  let active = -1;
  function activate(index) {
    if (index === active || !pages[index]) return;
    active = index;
    const frame = pages[index];
    if (!frame.src) frame.src = frame.dataset.src;
    pages.forEach((page, i) => page.classList.toggle("current", i === index));
    cards.forEach((card, i) => card.classList.toggle("is-active", i === index));
    stage.dataset.project = String(index);
    showcase.querySelector("#showcase-number").textContent = "0" + (index + 1) + " / 04";
    showcase.querySelector("#showcase-name").textContent = names[index];
  }
  let pending = false;
  function update() {
    pending = false;
    const center = window.innerHeight * .55;
    let nearest = 0;
    let distance = Infinity;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const delta = Math.abs(rect.top + rect.height / 2 - center);
      if (delta < distance) { distance = delta; nearest = index; }
    });
    activate(nearest);
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }
  cards.forEach((card, index) => {
    card.addEventListener("focus", () => activate(index));
    card.addEventListener("pointerenter", () => activate(index));
  });
  activate(0);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-arrived");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".section-pad, .quote-band").forEach(section => reveal.observe(section));
}
