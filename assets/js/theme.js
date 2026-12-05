// Aplica o tema salvo antes da pintura, para evitar "flash" de tema.
(function () {
  try {
    var t = localStorage.getItem("pd-theme");
    if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
  } catch { /* storage indisponível */ }
})();
