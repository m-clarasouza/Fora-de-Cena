/* 
   index.js — JavaScript só da página inicial
   Função: escrever a data de hoje no título da secção "Hoje".
   Exemplo de resultado: "Segunda-feira, 7 de dezembro"
*/

// IIFE: as funções ficam fechadas aqui dentro e não chocam com as do catalogue.js
(function () {
  "use strict";

  // Recebe uma data e devolve o texto em português, com a primeira letra maiúscula
  function formatarDataHojePt(data) {
    // toLocaleDateString com "pt-PT" escreve o dia da semana e o mês em português
    const texto = data.toLocaleDateString("pt-PT", {
      weekday: "long", // segunda-feira
      day: "numeric",  // 7
      month: "long"    // dezembro
    });
    // O JavaScript devolve tudo em minúsculas ("segunda-feira, 7 de dezembro"),
    // por isso põe-se a primeira letra em maiúscula
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  function atualizarDataHoje() {
    const tituloHoje = document.getElementById("titulo-hoje");
    if (!tituloHoje) return; // se o elemento não existir, não faz nada (evita erro na consola)

    // textContent (e não innerHTML): só insere texto, nunca código HTML. É mais seguro.
    tituloHoje.textContent = formatarDataHojePt(new Date());
  }

  // Não é preciso esperar pelo DOMContentLoaded: o <script> tem "defer" no HTML,
  // o que já faz o ficheiro correr só depois de o HTML estar lido.
  atualizarDataHoje();
})();