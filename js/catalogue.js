(function () {
  "use strict";

  // Evita erro se o ficheiro for carregado duas vezes
  if (window.__catalogoForaDeCenaCarregado) return;
  window.__catalogoForaDeCenaCarregado = true;

  const STORAGE_KEY = "fora_de_cena_catalogo_v7";
  const DATA_BASE_ISO = "2026-12-03"; // dia usado como "hoje" se a data real estiver fora de dezembro de 2026
  const MES_BASE = new Date(2026, 11, 1);

  /* ---------- Utilitários ---------- */

  function esc(texto) {
    return String(texto ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizar(texto) {
    return String(texto ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function formatarDataPt(iso) {
    const [a, m, d] = iso.split("-").map(Number);
    return new Date(a, m - 1, d).toLocaleDateString("pt-PT", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  }

  function formatarPreco(preco) {
    if (preco === 0) return "Grátis";
    const texto = Number.isInteger(preco) ? String(preco) : preco.toFixed(2).replace(".", ",");
    return `${texto} €`;
  }

  function formatISO(ano, mes0, dia) {
    return `${ano}-${String(mes0 + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
  }

  function mesDoISO(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) {
      return new Date(MES_BASE.getFullYear(), MES_BASE.getMonth(), 1);
    }
    const [a, m] = iso.split("-").map(Number);
    return new Date(a, m - 1, 1);
  }

  function calcularHoje() {
    const agora = new Date();
    if (agora.getFullYear() === 2026 && agora.getMonth() === 11) {
      return formatISO(2026, 11, agora.getDate());
    }
    return DATA_BASE_ISO;
  }

  const HOJE_ISO = calcularHoje();

  /* ---------- Dados ---------- */

  // Cria um evento. O texto da data é gerado automaticamente a partir de dataISO.
  function ev(id, titulo, categoria, categoriaLabel, descricao, dataISO, horaInicio, horaFim, local, preco, escala, imagem, notaExtra) {
    return {
      id,
      titulo,
      categoria,
      categoriaLabel,
      descricao,
      notaExtra: notaExtra || "",
      dataISO,
      dataTexto: formatarDataPt(dataISO),
      horaInicio,
      horaFim,
      local,
      preco,
      escala,
      imagem
    };
  }

  const EVENTOS_BASE = [
    ev(1, "Arquiteturas do Silêncio", "Exposição", "EXPOSIÇÃO",
      "Exposição sobre o vazio na arquitetura contemporânea, entre a fotografia e a maqueta.",
      "2026-12-03", "10:00", "19:00", "Museu de Serralves · Lordelo do Ouro", 22, "Destaque",
      "img/exposicao-garagem.galeria.jpg"),
    ev(2, "Oficina de cianotipia", "Oficina", "OFICINA",
      "Imprimir com o sol: fotografia azul à moda antiga. Materiais incluídos.",
      "2026-12-03", "18:00", "20:00", "Garagem 47 · Bonfim", 10, "Fora de cena",
      "img/ciano.jpg"),
    ev(3, "Leituras ao fim da tarde: poesia em voz alta", "Literatura", "LITERATURA",
      "Microfone aberto para quem quiser ler um poema seu ou de outra pessoa.",
      "2026-12-03", "19:00", "20:30", "Livraria Gato Vadio · Cedofeita", 0, "Fora de cena",
      "img/leitura-livraria.inicio-catalogo.jpg"),
    ev(4, "Sessões Acústicas na Cave", "Música", "MÚSICA",
      "Dois projetos autorais do Porto em formato intimista, com escuta atenta e conversa curta no fim.",
      "2026-12-03", "21:30", "23:30", "Cave 45 · Baixa do Porto", 8, "Fora de cena",
      "img/cave.jpg"),
    ev(5, "Cineclube de bairro: Aniki-Bóbó", "Cinema", "CINEMA",
      "O clássico de Manoel de Oliveira projetado na sala da associação, com conversa no fim.",
      "2026-12-04", "21:00", "23:00", "Associação de Moradores de Miragaia · Miragaia", 0, "Fora de cena",
      "img/cineclube.catalogo.jpg"),
    ev(6, "Jam session aberta", "Música", "MÚSICA",
      "Traz o instrumento. Banda residente abre, depois o palco é de todos.",
      "2026-12-04", "22:30", "01:00", "Passos Manuel · Baixa", 0, "Fora de cena",
      "img/jam.jpg"),
    ev(7, "Retrospectiva Manoel de Oliveira", "Cinema", "CINEMA",
      "Ciclo dedicado ao realizador portuense, em cópias restauradas.",
      "2026-12-05", "18:30", "20:30", "Batalha Centro de Cinema · Batalha", 4.5, "Destaque",
      "img/manoel.webp"),
    ev(8, "Desenho de modelo vivo", "Oficina", "OFICINA",
      "Sessão livre de desenho com modelo. Todos os níveis.",
      "2026-12-05", "18:00", "21:30", "Cooperativa Árvore · Virtudes", 8, "Fora de cena",
      "img/modelo.webp"),
    ev(9, "Concerto de câmara na sala de estar", "Música", "MÚSICA",
      "Quarteto de cordas para 20 pessoas. Morada enviada após inscrição.",
      "2026-12-05", "20:00", "21:30", "Casa particular, Rua do Breyner · Cedofeita", 6, "Fora de cena",
      "img/quartetocordas.jpg"),
    ev(10, "Feira de zines e edição independente", "Literatura", "LITERATURA",
      "Pequenas editoras, ilustradores e fanzines feitos à mão.",
      "2026-12-06", "11:00", "18:00", "Mira Fórum · Campanhã", 0, "Fora de cena",
      "img/zines.jpg"),
    ev(11, "Corpo Rio", "Dança", "DANÇA",
      "Dança contemporânea inspirada nas margens do Douro.",
      "2026-12-06", "21:00", "22:15", "Teatro Rivoli · Baixa", 12, "Destaque",
      "img/dança.jpg"),
    ev(12, "Stand-up português", "Teatro", "TEATRO",
      "Cinco comediantes novos, dez minutos cada.",
      "2026-12-06", "22:00", "23:30", "Maus Hábitos · Baixa", 6, "Fora de cena",
      "img/stand-up.jpg"),
    ev(13, "Passeio pela arte urbana", "Exposição", "EXPOSIÇÃO",
      "Caminhada guiada por murais e pequenas intervenções escondidas.",
      "2026-12-07", "11:00", "13:00", "Encontro na Rua das Flores · Baixa", 0, "Fora de cena",
      "img/murais.jpg"),
    ev(16, "Histórias para crianças", "Literatura", "LITERATURA",
      "Leitura encenada para famílias com crianças dos 3 aos 8 anos.",
      "2026-12-08", "11:00", "12:00", "Biblioteca Almeida Garrett · Palácio de Cristal", 0, "Fora de cena",
      "img/leituracriança.jpg"),
    ev(17, "Improviso electroacústico", "Música", "MÚSICA",
      "Música experimental em sala pequena. Instrumentos inventados incluídos.",
      "2026-12-08", "21:30", "23:00", "Sonoscopia · Bonfim", 5, "Fora de cena",
      "img/instrumentos.webp"),
    ev(18, "A Menina do Mar", "Teatro", "TEATRO",
      "Marionetas e música ao vivo a partir de Sophia de Mello Breyner.",
      "2026-12-09", "16:00", "17:00", "Teatro de Marionetas do Porto · Belmonte", 7, "Fora de cena",
      "img/Menina-do-Mar-7.jpg"),
    ev(19, "Orquestra Barroca", "Música", "MÚSICA",
      "Bach e Telemann em instrumentos de época.",
      "2026-12-10", "18:00", "19:30", "Casa da Música · Boavista", 18, "Destaque",
      "img/orquestra.jpg"),
    ev(20, "Bairro Adentro: inauguração", "Exposição", "EXPOSIÇÃO",
      "Exposição coletiva de artistas que vivem e trabalham em Campanhã.",
      "2026-12-10", "10:00", "22:00", "Galeria numa garagem · Campanhã", 0, "Fora de cena",
      "img/bairro.jpg"),
    ev(21, "Clube de leitura feminista", "Literatura", "LITERATURA",
      "Este mês: Maria Teresa Horta. Lê-se ou não, aparece.",
      "2026-12-11", "18:30", "20:00", "Livraria Flâneur · Foz", 0, "Fora de cena",
      "img/mariateresahorta.jpeg"),
    ev(22, "Noite eletrónica", "Festa & Rua", "FESTA E RUA",
      "Três DJs, duas salas, uma noite longa no Mercado Ferreira Borges.",
      "2026-12-11", "23:30", "05:00", "Hard Club · Ribeira", 15, "Destaque",
      "img/dj.jpeg"),
    ev(23, "Oficina de azulejo", "Oficina", "OFICINA",
      "Pintar o teu próprio azulejo, com cozedura incluída.",
      "2026-12-12", "10:00", "13:00", "Atelier da Rua da Alegria · Bonfim", 25, "Fora de cena",
      "img/oficina-azulejo.galeria-inicio.jpg"),
    ev(24, "Curtas portuenses", "Cinema", "CINEMA",
      "Sessão de curtas-metragens feitas no Porto, com os realizadores presentes.",
      "2026-12-12", "21:30", "23:00", "Passos Manuel · Baixa", 3, "Fora de cena",
      "img/cineclube.catalogo.jpg"),
    ev(25, "Conversa com artista", "Exposição", "EXPOSIÇÃO",
      "Visita comentada à exposição com entrada livre nesta sessão.",
      "2026-12-13", "18:00", "19:30", "Museu de Serralves · Lordelo do Ouro", 0, "Destaque",
      "img/serralves.jpg"),
    ev(26, "Fado vadio na tasca", "Música", "MÚSICA",
      "Entre petiscos, quem canta é quem quiser.",
      "2026-12-13", "21:00", "23:30", "Tasca do Ribeirinho · Ribeira", 0, "Fora de cena",
      "img/tasca.fado.jpg"),
    ev(27, "La Bohème", "Música", "MÚSICA",
      "A ópera de Puccini numa produção com coro e orquestra.",
      "2026-12-15", "20:00", "22:45", "Coliseu Porto Ageas · Baixa", 35, "Destaque",
      "img/opera.jpg"),
    ev(28, "Bailarico popular", "Dança", "DANÇA",
      "Concertina, pandeireta e pista aberta. Ninguém fica sentado.",
      "2026-12-15", "21:00", "00:00", "Associação Recreativa de Campanhã · Campanhã", 2, "Fora de cena",
      "img/bailarico.galeria.jpg"),
    ev(29, "Poesia no elétrico 22", "Literatura", "LITERATURA",
      "Uma volta de elétrico com poetas a bordo. Preço do bilhete.",
      "2026-12-17", "17:00", "18:00", "Paragem do Carmo · Baixa", 3.5, "Fora de cena",
      "img/linha22.png"),
    ev(30, "Auto da Barca do Inferno", "Teatro", "TEATRO",
      "Gil Vicente revisitado por uma companhia jovem.",
      "2026-12-17", "19:00", "20:45", "Teatro Nacional São João · Batalha", 16, "Destaque",
      "img/autodabarca.webp"),
    ev(31, "Once Upon a Chapter — Encontro de Leitura", "Literatura", "CLUBE DE LEITURA",
      "Encontro do clube de leitura Once Upon a Chapter para falar de livros e partilhar leituras num ambiente descontraído no Porto.",
      "2026-12-19", "16:00", "18:30", "Alice in Brewland · Porto", 0, "Fora de cena",
      "img/once1.jpeg", "Gratuito · Paga-se apenas consumo no local"),
    ev(32, "Mercado de Natal de Serralves", "Festa & Rua", "FESTA E RUA",
      "Um mercado pensado para valorizar o talento de criadores e produtores locais.",
      "2026-12-08", "10:00", "19:00", "Museu de Serralves · Lordelo do Ouro", 0, "Destaque",
      "img/christmas-shopping-in-porto-2026-hero.webp"),
    ev(33, "Canto coral nos claustros", "Música", "MÚSICA",
      "Coro amador do bairro num dos espaços mais bonitos da cidade.",
      "2026-12-20", "18:00", "19:00", "Claustros da Sé · Sé", 0, "Fora de cena",
      "img/fado01.jpeg"),
    ev(34, "O Quebra-Nozes", "Dança", "DANÇA",
      "Bailado clássico para toda a família.",
      "2026-12-23", "16:00", "18:00", "Coliseu Porto Ageas · Baixa", 22, "Destaque",
      "img/quebra.nozes.jpg"),
    ev(35, "Improviso teatral", "Teatro", "TEATRO",
      "O público dá as ideias, os atores fazem o resto.",
      "2026-12-27", "21:30", "23:00", "Maus Hábitos · Baixa", 6, "Fora de cena",
      "img/improviso.avif"),
    ev(36, "O Tesouro do Natal", "Teatro", "TEATRO",
      "Peça de teatro infantil com música ao vivo, sobre a magia do Natal.",
      "2026-12-20", "11:30", "13:00", "Teatro Sá da Bandeira · Baixa", 11, "Destaque",
      "img/Cartaz-O-TESOURO-DO-NATAL-UM-MUSICAL.jpg")
  ];

  // Eventos semanais: 1 cartão na grelha + 1 entrada por dia no calendário
  function gerarRecorrenciasDezembro2026() {
    const diasQuintas = ["2026-12-03", "2026-12-10", "2026-12-17", "2026-12-24", "2026-12-31"];
    const diasSextas = ["2026-12-04", "2026-12-11", "2026-12-18", "2026-12-25"];

    const maracatu = {
      titulo: "Roda & Baque: Encontro de Maracatu",
      categoria: "Música",
      categoriaLabel: "MARACATU · MÚSICA",
      descricao:
        "Encontro semanal de percussão e movimento inspirado no Baque Flores do Porto e no maracatu de baque virado, aberto à troca coletiva e às raízes da cultura popular.",
      horaInicio: "19:30",
      horaFim: "21:30",
      local: "Bonfim · Porto",
      preco: 0,
      escala: "Fora de cena",
      imagem: "img/baqueflores.jpg"
    };

    const bamu = {
      titulo: "Bamu Zunta Mon: Encontro de Sexta",
      categoria: "Festa & Rua",
      categoriaLabel: "BAMU ZUNTA MON",
      descricao:
        "Encontro de sexta-feira no espírito do Bamu Zunta Mon, espaço comunitário na Rua do Bonjardim dedicado a juntar as mãos em torno da música, dança, conversa e culturas africanas e afrodescendentes.",
      horaInicio: "20:00",
      horaFim: "23:00",
      local: "Bamu Zunta Mon · Bonjardim, Porto",
      preco: 5,
      escala: "Fora de cena",
      imagem: "img/bamu.jpg"
    };

    const cartaoMaracatu = {
      ...maracatu,
      id: 100,
      notaExtra: "Toda quinta-feira em dezembro · Cultura popular no Porto",
      dataISO: "2026-12-10",
      dataTexto: "quintas-feiras de dezembro (ex.: 10 de dezembro)"
    };

    const cartaoBamu = {
      ...bamu,
      id: 200,
      notaExtra: "Toda sexta-feira em dezembro · Rua do Bonjardim, 432",
      dataISO: "2026-12-11",
      dataTexto: "sextas-feiras de dezembro (ex.: 11 de dezembro)"
    };

    const calendario = [
      ...diasQuintas.map((iso, i) => ({
        ...maracatu,
        id: 101 + i,
        notaExtra: "Toda quinta-feira · Cultura popular no Porto",
        dataISO: iso,
        dataTexto: formatarDataPt(iso)
      })),
      ...diasSextas.map((iso, i) => ({
        ...bamu,
        id: 201 + i,
        notaExtra: "Toda sexta-feira · Rua do Bonjardim, 432",
        dataISO: iso,
        dataTexto: formatarDataPt(iso)
      }))
    ];

    return { cartoes: [cartaoMaracatu, cartaoBamu], calendario };
  }

  const recorrencias = gerarRecorrenciasDezembro2026();
  const EVENTOS_CARTOES = [...EVENTOS_BASE, ...recorrencias.cartoes];
  const EVENTOS_CALENDARIO = [...EVENTOS_BASE, ...recorrencias.calendario];

  /* ---------- Peças de HTML partilhadas ---------- */

  function badgeEscalaHTML(e) {
    return e.escala === "Destaque"
      ? `<span class="badge-custom badge-destaque">Destaque</span>`
      : `<span class="badge-custom badge-fora">Fora de cena</span>`;
  }

  function badgePrecoHTML(e) {
    const texto = formatarPreco(e.preco);
    return e.preco === 0
      ? `<span class="badge-custom badge-free">${texto}</span>`
      : `<span class="price-badge">${texto}</span>`;
  }

  /* ---------- Estado guardado ---------- */

  const CATEGORIAS = ["Todos", "Música", "Teatro", "Exposição", "Cinema", "Literatura", "Dança", "Oficina", "Festa & Rua"];
  const ENTRADAS = ["Todos", "Grátis", "Pagos"];
  const ESCALAS = ["Tudo", "Destaque", "Fora de cena"];

  function guardarEstado(estado) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          pesquisa: estado.pesquisa,
          categoria: estado.categoria,
          entrada: estado.entrada,
          escala: estado.escala,
          vista: estado.vista,
          diaSelecionado: estado.diaSelecionado,
          ano: estado.mesAtual.getFullYear(),
          mes0: estado.mesAtual.getMonth()
        })
      );
    } catch (e) {
      /* localStorage bloqueado: ignora */
    }
  }

  function carregarEstado() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  // Lê o dia pedido na URL: ?dia=2026-12-10  ou  #calendario?dia=2026-12-10
  // "#calendario" sozinho abre o calendário no dia de hoje.
  function lerDiaDaUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const diaQuery = params.get("dia");
      if (diaQuery && /^\d{4}-\d{2}-\d{2}$/.test(diaQuery)) return diaQuery;

      const hash = window.location.hash || "";
      const match = hash.match(/dia=(\d{4}-\d{2}-\d{2})/);
      if (match) return match[1];

      if (hash.startsWith("#calendario")) return HOJE_ISO;
      return null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- Página do catálogo ---------- */

  function iniciar() {
    const catalogList = document.getElementById("catalogList");
    if (!catalogList) return;

    const resultsCount = document.getElementById("resultsCount");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const categoryChips = document.getElementById("categoryChips");
    const clearFiltersBtn = document.getElementById("clearFiltersBtn");

    const btnVistaCartoes = document.getElementById("btnVistaCartoes");
    const btnVistaCalendario = document.getElementById("btnVistaCalendario");
    const cardsViewSection = document.getElementById("cardsViewSection");
    const calendarViewSection = document.getElementById("calendarViewSection");

    const calendarMonthLabel = document.getElementById("calendarMonthLabel");
    const calendarGrid = document.getElementById("calendarGrid");
    const prevMonthBtn = document.getElementById("prevMonthBtn");
    const nextMonthBtn = document.getElementById("nextMonthBtn");
    const resetTodayBtn = document.getElementById("resetTodayBtn");
    const selectedDayKicker = document.getElementById("selectedDayKicker");
    const selectedDayTitle = document.getElementById("selectedDayTitle");
    const selectedDayCount = document.getElementById("selectedDayCount");
    const selectedDayList = document.getElementById("selectedDayList");

    const salvo = carregarEstado() || {};
    const diaUrl = lerDiaDaUrl();
    const diaInicial =
      diaUrl || (/^\d{4}-\d{2}-\d{2}$/.test(salvo.diaSelecionado || "") ? salvo.diaSelecionado : HOJE_ISO);

    const estado = {
      pesquisa: typeof salvo.pesquisa === "string" ? salvo.pesquisa : "",
      categoria: CATEGORIAS.includes(salvo.categoria) ? salvo.categoria : "Todos",
      entrada: ENTRADAS.includes(salvo.entrada) ? salvo.entrada : "Todos",
      escala: ESCALAS.includes(salvo.escala) ? salvo.escala : "Tudo",
      vista: diaUrl || salvo.vista === "calendario" ? "calendario" : "cartoes",
      mesAtual: diaUrl
        ? mesDoISO(diaUrl)
        : Number.isInteger(salvo.ano) && Number.isInteger(salvo.mes0) && salvo.mes0 >= 0 && salvo.mes0 <= 11
          ? new Date(salvo.ano, salvo.mes0, 1)
          : new Date(MES_BASE.getFullYear(), MES_BASE.getMonth(), 1),
      diaSelecionado: diaInicial
    };

    /* --- Vista --- */

    function aplicarVista() {
      const isCalendario = estado.vista === "calendario";

      if (btnVistaCartoes && btnVistaCalendario) {
        btnVistaCartoes.classList.toggle("active", !isCalendario);
        btnVistaCartoes.setAttribute("aria-pressed", String(!isCalendario));
        btnVistaCalendario.classList.toggle("active", isCalendario);
        btnVistaCalendario.setAttribute("aria-pressed", String(isCalendario));
      }
      if (cardsViewSection) cardsViewSection.classList.toggle("d-none", isCalendario);
      if (calendarViewSection) calendarViewSection.classList.toggle("d-none", !isCalendario);
    }

    function abrirCalendarioNoDia(dataISO, fazerScroll = true) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dataISO || "")) return;

      estado.diaSelecionado = dataISO;
      estado.mesAtual = mesDoISO(dataISO);
      estado.vista = "calendario";

      aplicarVista();
      const filtradosCalendario = filtrarEventos(EVENTOS_CALENDARIO);
      renderCalendario(filtradosCalendario);
      renderEventosDoDia(filtradosCalendario);
      guardarEstado(estado);

      if (fazerScroll) {
        const alvo = calendarViewSection || btnVistaCalendario;
        if (alvo) {
          alvo.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    function sincronizarControlosUI() {
      if (searchInput) searchInput.value = estado.pesquisa;
      if (categoryFilter) categoryFilter.value = estado.categoria;

      document.querySelectorAll("[data-price]").forEach((b) => {
        b.classList.toggle("active", b.dataset.price === estado.entrada);
      });
      document.querySelectorAll("[data-scale]").forEach((b) => {
        b.classList.toggle("active", b.dataset.scale === estado.escala);
      });
    }

    function renderChips() {
      if (!categoryChips) return;

      categoryChips.innerHTML = CATEGORIAS.map((cat) => {
        const ativo = estado.categoria === cat ? "active" : "";
        return `<button type="button" class="filter-pill ${ativo}" data-category="${esc(cat)}">${esc(cat)}</button>`;
      }).join("");

      categoryChips.querySelectorAll("[data-category]").forEach((btn) => {
        btn.addEventListener("click", () => {
          estado.categoria = btn.dataset.category;
          if (categoryFilter) categoryFilter.value = estado.categoria;
          renderChips();
          atualizarTudo();
        });
      });
    }

    /* --- Filtros --- */

    function filtrarEventos(lista) {
      const termo = normalizar(estado.pesquisa.trim());

      return lista.filter((e) => {
        const matchTexto =
          !termo ||
          normalizar(e.titulo).includes(termo) ||
          normalizar(e.local).includes(termo) ||
          normalizar(e.descricao).includes(termo) ||
          normalizar(e.notaExtra).includes(termo) ||
          normalizar(e.categoriaLabel).includes(termo);

        const matchCat = estado.categoria === "Todos" || e.categoria === estado.categoria;

        const matchEntrada =
          estado.entrada === "Todos" ||
          (estado.entrada === "Grátis" && e.preco === 0) ||
          (estado.entrada === "Pagos" && e.preco > 0);

        const matchEscala = estado.escala === "Tudo" || e.escala === estado.escala;

        return matchTexto && matchCat && matchEntrada && matchEscala;
      });
    }

    /* --- Cartões --- */

    function renderCartoes(lista) {
      if (resultsCount) {
        resultsCount.textContent = lista.length === 1 ? "1 evento" : `${lista.length} eventos`;
      }

      if (!lista.length) {
        catalogList.innerHTML = `
          <div class="col-12">
            <p class="text-center py-4 mb-0">Nenhum evento encontrado com estes filtros.</p>
          </div>`;
        return;
      }

      catalogList.innerHTML = lista
        .map(
          (e) => `
          <div class="col-12 col-sm-6 col-lg-3">
            <article class="card event-card h-100">
              <div class="card-img-wrapper position-relative">
                <img src="${esc(e.imagem)}" alt="${esc(e.titulo)}" class="card-img-top" loading="lazy">
                <div class="card-badges position-absolute top-0 start-0 w-100 p-2 d-flex justify-content-between align-items-center">
                  ${badgeEscalaHTML(e)}
                  ${badgePrecoHTML(e)}
                </div>
              </div>
              <div class="card-body d-flex flex-column p-3">
                <p class="event-category mb-1">${esc(e.categoriaLabel)}</p>
                <h3 class="event-title mb-2">${esc(e.titulo)}</h3>
                <p class="event-desc mb-2">${esc(e.descricao)}</p>
                ${e.notaExtra ? `<p class="event-note mb-3">${esc(e.notaExtra)}</p>` : ""}
                <div class="event-meta mt-auto d-flex flex-column gap-1 mb-3">
                  <div class="meta-item d-flex align-items-center gap-2">
                    <span class="meta-icon" aria-hidden="true">📅</span>
                    <span>${esc(e.dataTexto)}</span>
                  </div>
                  <div class="meta-item d-flex align-items-center gap-2">
                    <span class="meta-icon" aria-hidden="true">🕒</span>
                    <span>${esc(e.horaInicio)} - ${esc(e.horaFim)}</span>
                  </div>
                  <div class="meta-item d-flex align-items-center gap-2">
                    <span class="meta-icon" aria-hidden="true">📍</span>
                    <span>${esc(e.local)}</span>
                  </div>
                </div>
                <a href="#calendario?dia=${esc(e.dataISO)}" class="card-link ver-no-calendario-link" data-open-date="${esc(e.dataISO)}">Ver no calendário &rarr;</a>
              </div>
            </article>
          </div>`
        )
        .join("");

      catalogList.querySelectorAll("[data-open-date]").forEach((link) => {
        link.addEventListener("click", (evClick) => {
          evClick.preventDefault();
          abrirCalendarioNoDia(link.dataset.openDate, true);
        });
      });

      // Se uma imagem não carregar, mostra um fundo neutro em vez de ícone partido
      catalogList.querySelectorAll("img.card-img-top").forEach((img) => {
        img.addEventListener("error", () => {
          img.style.visibility = "hidden";
          if (img.parentElement) img.parentElement.style.backgroundColor = "var(--areia)";
        });
      });
    }

    /* --- Calendário --- */

    function renderCalendario(listaFiltrada) {
      if (!calendarGrid || !calendarMonthLabel) return;

      const ano = estado.mesAtual.getFullYear();
      const mes = estado.mesAtual.getMonth();
      const nomeMes = estado.mesAtual.toLocaleDateString("pt-PT", { month: "long", year: "numeric" });
      calendarMonthLabel.textContent = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);

      const primeiroDia = new Date(ano, mes, 1);
      const ultimoDia = new Date(ano, mes + 1, 0).getDate();
      const offsetSeg = (primeiroDia.getDay() + 6) % 7;

      const celulas = [];
      for (let i = 0; i < offsetSeg; i++) {
        celulas.push(`<button type="button" class="cal-day-btn is-empty-month" disabled aria-hidden="true"></button>`);
      }

      for (let dia = 1; dia <= ultimoDia; dia++) {
        const iso = formatISO(ano, mes, dia);
        const doDia = listaFiltrada.filter((e) => e.dataISO === iso);
        const temGratis = doDia.some((e) => e.preco === 0);
        const temPago = doDia.some((e) => e.preco > 0);

        const classes = ["cal-day-btn"];
        if (iso === estado.diaSelecionado) classes.push("active");
        if (iso === HOJE_ISO) classes.push("is-today");

        celulas.push(`
          <button type="button" class="${classes.join(" ")}" data-date="${iso}">
            <span>${dia}</span>
            <span class="cal-dots">
              ${temGratis ? `<i class="dot dot-free"></i>` : ""}
              ${temPago ? `<i class="dot dot-paid"></i>` : ""}
            </span>
          </button>`);
      }

      calendarGrid.innerHTML = celulas.join("");

      calendarGrid.querySelectorAll("[data-date]").forEach((btn) => {
        btn.addEventListener("click", () => {
          estado.diaSelecionado = btn.dataset.date;
          const filtrados = filtrarEventos(EVENTOS_CALENDARIO);
          renderCalendario(filtrados);
          renderEventosDoDia(filtrados);
          guardarEstado(estado);
        });
      });
    }

    function renderEventosDoDia(listaFiltrada) {
      if (!selectedDayList || !selectedDayTitle || !selectedDayCount) return;

      const tituloDia = formatarDataPt(estado.diaSelecionado);
      selectedDayTitle.textContent = tituloDia.charAt(0).toUpperCase() + tituloDia.slice(1);
      if (selectedDayKicker) {
        selectedDayKicker.textContent = estado.diaSelecionado === HOJE_ISO ? "HOJE" : "DATA SELECIONADA";
      }

      const eventosDia = listaFiltrada.filter((e) => e.dataISO === estado.diaSelecionado);
      selectedDayCount.textContent = eventosDia.length === 1 ? "1 evento" : `${eventosDia.length} eventos`;

      if (!eventosDia.length) {
        selectedDayList.innerHTML = `<p class="mb-0 text-muted">Sem eventos neste dia com os filtros atuais.</p>`;
        return;
      }

      selectedDayList.innerHTML = eventosDia
        .map(
          (e) => `
          <article class="day-event-row">
            <div>
              <div class="day-event-time-start">${esc(e.horaInicio)}</div>
              <div class="day-event-time-end">até ${esc(e.horaFim)}</div>
            </div>
            <div>
              <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                <span class="event-category">${esc(e.categoriaLabel)}</span>
                ${badgeEscalaHTML(e)}
              </div>
              <h3 class="day-event-title mb-1">${esc(e.titulo)}</h3>
              <div class="day-event-meta mb-2">📍 ${esc(e.local)}</div>
              <p class="day-event-desc mb-1">${esc(e.descricao)}</p>
              ${e.notaExtra ? `<div class="event-note">${esc(e.notaExtra)}</div>` : ""}
            </div>
            <div class="d-flex justify-content-end">
              ${badgePrecoHTML(e)}
            </div>
          </article>`
        )
        .join("");
    }

    /* --- Atualização geral --- */

    function atualizarTudo() {
      renderCartoes(filtrarEventos(EVENTOS_CARTOES));
      const filtradosCalendario = filtrarEventos(EVENTOS_CALENDARIO);
      renderCalendario(filtradosCalendario);
      renderEventosDoDia(filtradosCalendario);
      guardarEstado(estado);
    }

    /* --- Eventos dos controlos --- */

    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener("click", () => {
        estado.pesquisa = "";
        estado.categoria = "Todos";
        estado.entrada = "Todos";
        estado.escala = "Tudo";
        estado.vista = "cartoes";
        estado.diaSelecionado = HOJE_ISO;
        estado.mesAtual = new Date(MES_BASE.getFullYear(), MES_BASE.getMonth(), 1);

        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (e) {
          /* ignora */
        }

        sincronizarControlosUI();
        renderChips();
        aplicarVista();
        atualizarTudo();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        estado.pesquisa = searchInput.value;
        atualizarTudo();
      });
    }

    if (categoryFilter) {
      categoryFilter.addEventListener("change", () => {
        estado.categoria = categoryFilter.value;
        renderChips();
        atualizarTudo();
      });
    }

    document.querySelectorAll("[data-price]").forEach((btn) => {
      btn.addEventListener("click", () => {
        estado.entrada = btn.dataset.price;
        sincronizarControlosUI();
        atualizarTudo();
      });
    });

    document.querySelectorAll("[data-scale]").forEach((btn) => {
      btn.addEventListener("click", () => {
        estado.escala = btn.dataset.scale;
        sincronizarControlosUI();
        atualizarTudo();
      });
    });

    if (btnVistaCartoes) {
      btnVistaCartoes.addEventListener("click", () => {
        estado.vista = "cartoes";
        aplicarVista();
        guardarEstado(estado);
      });
    }

    if (btnVistaCalendario) {
      btnVistaCalendario.addEventListener("click", () => {
        estado.vista = "calendario";
        aplicarVista();
        const filtrados = filtrarEventos(EVENTOS_CALENDARIO);
        renderCalendario(filtrados);
        renderEventosDoDia(filtrados);
        guardarEstado(estado);
      });
    }

    if (prevMonthBtn) {
      prevMonthBtn.addEventListener("click", () => {
        estado.mesAtual = new Date(estado.mesAtual.getFullYear(), estado.mesAtual.getMonth() - 1, 1);
        renderCalendario(filtrarEventos(EVENTOS_CALENDARIO));
        guardarEstado(estado);
      });
    }

    if (nextMonthBtn) {
      nextMonthBtn.addEventListener("click", () => {
        estado.mesAtual = new Date(estado.mesAtual.getFullYear(), estado.mesAtual.getMonth() + 1, 1);
        renderCalendario(filtrarEventos(EVENTOS_CALENDARIO));
        guardarEstado(estado);
      });
    }

    if (resetTodayBtn) {
      resetTodayBtn.addEventListener("click", () => {
        estado.mesAtual = new Date(MES_BASE.getFullYear(), MES_BASE.getMonth(), 1);
        estado.diaSelecionado = HOJE_ISO;
        const filtrados = filtrarEventos(EVENTOS_CALENDARIO);
        renderCalendario(filtrados);
        renderEventosDoDia(filtrados);
        guardarEstado(estado);
      });
    }

    /* --- Arranque --- */

    sincronizarControlosUI();
    renderChips();
    aplicarVista();
    atualizarTudo();
  }

  /* ---------- Página inicial ---------- */

  function renderHoje() {
    const todayList = document.getElementById("todayList");
    if (!todayList) return;

    const todayKicker = document.getElementById("todayKicker");
    const tituloHoje = document.getElementById("titulo-hoje");
    const todayCalendarLink = document.getElementById("todayCalendarLink");

    // Se hoje não tem eventos, mostra o próximo dia que tenha
    let diaISO = HOJE_ISO;
    let eventos = EVENTOS_CALENDARIO.filter((e) => e.dataISO === HOJE_ISO);
    let kicker = "HOJE";

    if (!eventos.length) {
      const datasFuturas = [...new Set(EVENTOS_CALENDARIO.filter((e) => e.dataISO > HOJE_ISO).map((e) => e.dataISO))].sort();
      if (datasFuturas.length) {
        diaISO = datasFuturas[0];
        eventos = EVENTOS_CALENDARIO.filter((e) => e.dataISO === diaISO);
        kicker = "PRÓXIMO DIA COM EVENTOS";
      }
    }

    if (todayKicker) todayKicker.textContent = kicker;
    if (tituloHoje) {
      const titulo = formatarDataPt(diaISO);
      tituloHoje.textContent = titulo.charAt(0).toUpperCase() + titulo.slice(1);
    }
    if (todayCalendarLink) {
      todayCalendarLink.setAttribute("href", `catalogue.html#calendario?dia=${diaISO}`);
    }

    if (!eventos.length) {
      todayList.innerHTML = `<p class="today-empty mb-0">Sem eventos agendados por agora.</p>`;
      return;
    }

    eventos = [...eventos].sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));

    todayList.innerHTML = eventos
      .map(
        (e) => `
        <article class="today-row">
          <div>
            <div class="today-time">${esc(e.horaInicio)}</div>
            <div class="today-time-end">até ${esc(e.horaFim)}</div>
          </div>
          <div>
            <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
              <span class="event-category">${esc(e.categoriaLabel)}</span>
              ${badgeEscalaHTML(e)}
            </div>
            <h3 class="today-title mb-1">${esc(e.titulo)}</h3>
            <p class="today-meta mb-2"><span aria-hidden="true">📍</span> ${esc(e.local)}</p>
            <p class="today-desc mb-0">${esc(e.descricao)}</p>
          </div>
          <div class="today-price">${badgePrecoHTML(e)}</div>
        </article>`
      )
      .join("");
  }

  function atualizarInicio() {
    const elHoje = document.getElementById("statHoje");
    const elProximos = document.getElementById("statProximos");
    const elGratis = document.getElementById("statGratis");

    if (elHoje) {
      elHoje.textContent = String(EVENTOS_CALENDARIO.filter((e) => e.dataISO === HOJE_ISO).length);
    }
    if (elProximos) {
      elProximos.textContent = String(EVENTOS_CALENDARIO.filter((e) => e.dataISO > HOJE_ISO).length);
    }
    if (elGratis) {
      elGratis.textContent = String(EVENTOS_CARTOES.filter((e) => Number(e.preco) === 0).length);
    }

    renderHoje();
  }

  function arrancarTudo() {
    iniciar();
    atualizarInicio();
  }

  // Funciona quer o script esteja no <head> quer no fim do <body>
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arrancarTudo);
  } else {
    arrancarTudo();
  }
})();