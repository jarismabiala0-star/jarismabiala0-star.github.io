const shareStatus = document.querySelector("#share-status");
const shareFallback = document.querySelector("#share-fallback");
document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", async () => {
    if (button.dataset.copy === "portfolio" && location.protocol === "file:") {
      shareStatus.textContent = "Publie le site pour obtenir un lien accessible à tes amis.";
      return;
    }
    const url = button.dataset.copy === "github"
      ? "https://github.com/jarismabiala0-star"
      : location.origin + location.pathname.replace(/index\.html$/, "");
    try {
      await navigator.clipboard.writeText(url);
      shareStatus.textContent = "Lien copié.";
      shareFallback.hidden = true;
    } catch {
      shareFallback.value = url;
      shareFallback.hidden = false;
      shareFallback.focus();
      shareFallback.select();
      shareStatus.textContent = "Copie le lien sélectionné avec Ctrl+C ou Cmd+C.";
    }
  });
});
