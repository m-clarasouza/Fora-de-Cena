/* 
   1. O Bootstrap 5.3 muda de tema quando o <html> tem data-bs-theme="dark" ou "light".
   2. O botão #toggleTheme alterna esse atributo.
   3. A escolha fica guardada no localStorage, por isso mantém-se
      ao mudar de página e ao fechar o browser.
*/

// Função que se executa logo (IIFE): as variáveis ficam "fechadas" aqui dentro
// e não chocam com as de outros ficheiros JS (ex.: catalogue.js) carregados na mesma página.
(function () {
  "use strict"; // modo estrito: o JavaScript avisa de erros comuns (ex.: variáveis não declaradas)

  const htmlEl = document.documentElement;                  // o elemento <html>
  const themeButton = document.getElementById("toggleTheme");

  // Se esta página não tiver o botão, não há nada para fazer
  if (!themeButton) return;

  // Aplica um tema: muda o atributo do Bootstrap e o emoji do botão
  function applyTheme(theme) {
    htmlEl.setAttribute("data-bs-theme", theme);
    themeButton.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // Ao abrir a página: usa o tema guardado, ou "light" se ainda não houver nenhum
  applyTheme(localStorage.getItem("theme") || "light");

  // Ao clicar: troca o tema e guarda a escolha
  themeButton.addEventListener("click", function () {
    const nextTheme = htmlEl.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  });
})();
