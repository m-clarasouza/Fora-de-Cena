  (function () {
    const CONFIG_ASSUNTOS = {
      "Propor evento": {
        mostrarCamposEvento: true,
        label: "Fala-nos do evento",
        placeholder: "O que é, a que horas, se é grátis ou pago, como se reserva..."
      },
      "Parceria": {
        mostrarCamposEvento: false,
        label: "Proposta de parceria",
        placeholder: "Conta-nos sobre o teu espaço, coletivo ou projeto e como gostarias de colaborar..."
      },
      "Outro": {
        mostrarCamposEvento: false,
        label: "Mensagem",
        placeholder: "Escreve aqui a tua dúvida, sugestão ou comentário..."
      }
    };

    function iniciarFormularioContacto() {
      const botoes = document.querySelectorAll(".subject-btn");
      const inputAssunto = document.getElementById("assuntoInput");
      const camposEvento = document.getElementById("camposEvento");
      const mensagemLabel = document.getElementById("mensagemLabel");
      const mensagemInput = document.getElementById("mensagem");

      if (!botoes.length) return;

      botoes.forEach((btn) => {
        btn.addEventListener("click", () => {
          const assunto = btn.dataset.subject;
          const config = CONFIG_ASSUNTOS[assunto] || CONFIG_ASSUNTOS["Outro"];

          // 1. Atualiza o visual dos botões
          botoes.forEach((b) => {
            const ativo = b === btn;
            b.classList.toggle("btn-dark", ativo);
            b.classList.toggle("btn-outline-secondary", !ativo);
            b.setAttribute("aria-pressed", String(ativo));
          });

          // 2. Atualiza o valor oculto do assunto
          if (inputAssunto) inputAssunto.value = assunto;

          // 3. Mostra ou esconde Data e Local
          if (camposEvento) {
            camposEvento.classList.toggle("d-none", !config.mostrarCamposEvento);
          }

          // 4. Adapta o título e o placeholder da caixa de mensagem
          if (mensagemLabel) mensagemLabel.textContent = config.label;
          if (mensagemInput) mensagemInput.placeholder = config.placeholder;
        });
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", iniciarFormularioContacto);
    } else {
      iniciarFormularioContacto();
    }
  })();
(function () {
    const CONFIG_ASSUNTOS = {
      "Propor evento": {
        mostrarDataLocal: true,
        label: "Fala-nos do evento",
        placeholder: "O que é, a que horas, se é grátis ou pago, como se reserva..."
      },
      "Parceria": {
        mostrarDataLocal: false,
        label: "Proposta de parceria",
        placeholder: "Conta-nos sobre o teu espaço, coletivo ou projeto e como gostarias de colaborar..."
      },
      "Outro": {
        mostrarDataLocal: false,
        label: "Mensagem",
        placeholder: "Escreve aqui a tua dúvida, sugestão ou comentário..."
      }
    };

    function iniciarFormulario() {
      const botoes = document.querySelectorAll(".subject-btn");
      if (!botoes.length) return;

      const inputsAssunto = document.querySelectorAll('input[name="assunto"]');
      const linhaDataLocal = document.getElementById("dataEvento")?.closest(".row");
      const mensagemLabel = document.querySelector('label[for="mensagem"]');
      const mensagemInput = document.getElementById("mensagem");

      botoes.forEach((btn) => {
        btn.addEventListener("click", () => {
          const assunto = btn.dataset.subject;
          const config = CONFIG_ASSUNTOS[assunto] || CONFIG_ASSUNTOS["Outro"];

          botoes.forEach((b) => {
            const ativo = b === btn;
            b.classList.toggle("btn-dark", ativo);
            b.classList.toggle("btn-outline-secondary", !ativo);
            b.setAttribute("aria-pressed", String(ativo));
          });

          inputsAssunto.forEach((inp) => {
            inp.value = assunto;
          });

          if (linhaDataLocal) {
            linhaDataLocal.classList.toggle("d-none", !config.mostrarDataLocal);
          }

          if (mensagemLabel) mensagemLabel.textContent = config.label;
          if (mensagemInput) mensagemInput.placeholder = config.placeholder;
        });
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", iniciarFormulario);
    } else {
      iniciarFormulario();
    }
  })();