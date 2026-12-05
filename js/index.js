(function () {
  "use strict";

  function formatarDataHojePt(data) {
    const texto = data.toLocaleDateString("pt-PT", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  function atualizarDataHoje() {
    const tituloHoje = document.getElementById("titulo-hoje");
    if (!tituloHoje) return;
    tituloHoje.textContent = formatarDataHojePt(new Date());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", atualizarDataHoje);
  } else {
    atualizarDataHoje();
  }
})();