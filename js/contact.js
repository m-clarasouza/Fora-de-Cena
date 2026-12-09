//* Adaptar o formulário dinamicamente de acordo com o assunto que o utilizador escolher

(function () {
  "use strict";

  const CONFIG_ASSUNTOS = {
    "Propor evento": {
      mostrarDataLocal: true,
      label: "Fala-nos do evento *",
      placeholder: "O que é, a que horas, se é grátis ou pago, como se reserva..."
    },
    "Parceria": {
      mostrarDataLocal: false,
      label: "Proposta de parceria *",
      placeholder: "Conta-nos sobre o teu espaço, coletivo ou projeto e como gostarias de colaborar..."
    },
    "Outro": {
      mostrarDataLocal: false,
      label: "Mensagem *",
      placeholder: "Escreve aqui a tua dúvida, sugestão ou comentário..."
    }
  };

  //* Função para iniciar o formulário de contacto
  function iniciarFormularioContacto() {
    const form = document.getElementById("contactForm");
    const botoes = document.querySelectorAll(".subject-btn");
    const inputAssunto = document.getElementById("assuntoInput");
    const linhaDataLocal = document.getElementById("linhaDataLocal");
    const dataEventoInput = document.getElementById("dataEvento");
    const localInput = document.getElementById("local");
    const mensagemLabel = document.getElementById("mensagemLabel");
    const mensagemInput = document.getElementById("mensagem");
    const feedbackBox = document.getElementById("formFeedback");

    if (!form) return;

    function aplicarAssunto(assunto) {
      const config = CONFIG_ASSUNTOS[assunto] || CONFIG_ASSUNTOS["Propor evento"];

      botoes.forEach((b) => {
        const ativo = b.dataset.subject === assunto;
        b.classList.toggle("btn-dark", ativo);
        b.classList.toggle("btn-outline-secondary", !ativo);
        b.setAttribute("aria-pressed", String(ativo));
      });

      if (inputAssunto) inputAssunto.value = assunto;

      if (linhaDataLocal) {
        linhaDataLocal.classList.toggle("d-none", !config.mostrarDataLocal);
      }

      if (!config.mostrarDataLocal) {
        if (dataEventoInput) dataEventoInput.value = "";
        if (localInput) localInput.value = "";
      }

      if (mensagemLabel) mensagemLabel.textContent = config.label;
      if (mensagemInput) mensagemInput.placeholder = config.placeholder;
    }

    //* Alterna o assunto
    botoes.forEach((btn) => {
      btn.addEventListener("click", () => {
        aplicarAssunto(btn.dataset.subject);
      });
    });

    // Garante o estado inicial ao carregar a página
    aplicarAssunto(inputAssunto && inputAssunto.value ? inputAssunto.value : "Propor evento");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      const nome = document.getElementById("nome");
      const email = document.getElementById("email");
      const mensagem = document.getElementById("mensagem");

      let valido = true;

      if (!nome.value.trim()) {
        nome.classList.add("is-invalid");
        nome.classList.remove("is-valid");
        valido = false;
      } else {
        nome.classList.remove("is-invalid");
        nome.classList.add("is-valid");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        email.classList.add("is-invalid");
        email.classList.remove("is-valid");
        valido = false;
      } else {
        email.classList.remove("is-invalid");
        email.classList.add("is-valid");
      }

      if (!mensagem.value.trim()) {
        mensagem.classList.add("is-invalid");
        mensagem.classList.remove("is-valid");
        valido = false;
      } else {
        mensagem.classList.remove("is-invalid");
        mensagem.classList.add("is-valid");
      }

      if (valido) {
        feedbackBox.className = "alert alert-success mb-4";
        feedbackBox.textContent = "Mensagem enviada com sucesso! Responderemos o mais breve possível.";
        feedbackBox.classList.remove("d-none");

        form.reset();
        aplicarAssunto("Propor evento");

        setTimeout(() => {
          [nome, email, mensagem].forEach((el) => el.classList.remove("is-valid"));
          feedbackBox.classList.add("d-none");
        }, 4000);
      } else {
        feedbackBox.className = "alert alert-danger mb-4";
        feedbackBox.textContent = "Por favor, preenche todos os campos obrigatórios (*).";
        feedbackBox.classList.remove("d-none");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarFormularioContacto);
  } else {
    iniciarFormularioContacto();
  }
})();