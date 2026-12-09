# 🎭 Fora de Cena — Cultura & Eventos no Porto

> **Projeto Final de Programação Web — CESAE Digital**  
> Um site completo, moderno e responsivo para dar visibilidade tanto a grandes produções culturais como a pequenos eventos independentes e locais na cidade do Porto.

## 📌 Visão Geral do Projeto

O **"Fora de Cena"** nasceu com o propósito de democratizar o acesso à cultura no Porto. A plataforma reúne numa só agenda os grandes espetáculos das salas de referência (como o Coliseu ou o Rivoli) e os pequenos eventos independentes de teatro de bolso, dança contemporânea e música local que muitas vezes passam despercebidos.

Este projeto foi desenvolvido como **trabalho de avaliação final do módulo de Programação Web**, cumprindo rigorosamente os requisitos de HTML5 semântico, responsividade com Bootstrap 5.3, CSS customizado e programação orientada a eventos com Vanilla JavaScript.

---

## 👥 Equipa — Grupo 2

| Nome | Papel | Páginas e funcionalidades |
| :--- | :--- | :--- |
| **Clara Souza** | Líder | Início, header, footer, modo escuro, filtros, pesquisa e calendário do Catálogo |
| **Viviane Mohr** | Membro | Cartões do Catálogo criados a partir de arrays, página Contacto |
| **Carlos Fontes** | Membro | Sobre, Galeria e FAQ |

---

## 🗺️ Páginas

| Página | Ficheiro | O que tem |
| :--- | :--- | :--- |
| **Início** | `index.html` | Faixa de abertura, tema, contadores (Hoje, Próximos, Grátis), três destaques, secção «Hoje», ligações para as outras páginas, banner para propor um evento |
| **Catálogo** | `catalogue.html` | 20 eventos em cartões, filtros, pesquisa e calendário |
| **Sobre** | `about.html` | História, missão, valores e equipa |
| **Galeria e FAQ** | `gallery-faq.html` | Carrossel de fotografias e acordeão com 7 perguntas |
| **Contacto** | `contact.html` | Formulário com validação |

---

## ⚙️ Funcionalidades de JavaScript

| N.º | Funcionalidade | Onde |
| :--- | :--- | :--- |
| **F1** | Cartões criados por JavaScript a partir de um array de objetos (mais de 8 itens) | `js/catalogue.js` |
| **F2** | Filtro por categoria, entrada e escala, e pesquisa por texto (ignora maiúsculas e acentos) | `js/catalogue.js` |
| **F3** | Validação do formulário de contacto, com erros (`is-invalid`) e sucesso (`is-valid`) | `js/contact.js` |
| **F4** | Modo escuro, guardado no `localStorage` | `js/script.js` |

### Outras interações

* Calendário interativo no Catálogo, com pontos verdes (eventos grátis) e azuis (eventos pagos).
* Contadores da página Início, calculados a partir do array de eventos.
* Números animados na página Sobre.
* Formulário adaptável ao assunto escolhido (*Propor evento*, *Parceria*, *Outro*).

---

## 🛠️ Tecnologias

* HTML5 semântico (`header`, `nav`, `main`, `section`, `article`, `footer`), um só `h1` por página
* CSS3 com variáveis (guia de estilo) e padrão de azulejo feito só com CSS
* Bootstrap 5.3.3 para o layout e os componentes (navbar, grelha, cartões, carrossel, acordeão, formulários)
* JavaScript (sem bibliotecas)
* Tipografia: **Fraunces** (títulos) e **Archivo** (textos), via Google Fonts
* Git e GitHub Pages

---

## 📁 Arquitetura do Repositório

```text
Fora-de-Cena/
├── index.html
├── catalogue.html
├── about.html
├── gallery-faq.html
├── contact.html
├── css/
│   ├── style.css          (geral: variáveis, tipografia, header, footer, modo escuro)
│   ├── index.css
│   ├── catalogue.css
│   ├── about.css
│   ├── gallery-faq.css
│   └── contact.css
├── js/
│   ├── script.js          (modo escuro, em todas as páginas)
│   ├── catalogue.js       (dados dos eventos, catálogo, calendário e página inicial)
│   ├── index.js           (data de hoje)
│   ├── about.js           (números animados)
│   └── contact.js         (formulário)
├── img/
├── icons/
└── README.md

🖼️ Imagens e Direitos
As imagens foram obtidas por pesquisa na internet e pertencem aos respetivos autores. Uso exclusivamente académico.

📱 Responsivo
O site foi testado nas larguras de 375 px, 768 px e 1280 px, sem scroll horizontal. O menu passa a hambúrguer abaixo dos 992 px e os cartões reorganizam-se (1 coluna no telemóvel, 2 no tablet e 4 em ecrã grande).

🚀 Como ver o projeto
Online: https://m-clarasouza.github.io/Fora-de-Cena/

Localmente:

Bash
git clone [https://github.com/m-clarasouza/Fora-de-Cena.git](https://github.com/m-clarasouza/Fora-de-Cena.git)
cd Fora-de-Cena
Depois, abrir o index.html no navegador.

Nota: O formulário de contacto valida os campos e mostra o feedback no navegador, mas não envia emails: para isso seria preciso um servidor ou um serviço externo.