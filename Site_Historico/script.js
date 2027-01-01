const biblioteca = document.getElementById("biblioteca");
const filtrosContainer = document.getElementById("filtros");
const search = document.getElementById("search");
const conteudoLivro = document.getElementById("conteudoLivro");

const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modalTitulo");
const modalTexto = document.getElementById("modalTexto");
const fecharModal = document.getElementById("fecharModal");

const params = new URLSearchParams(window.location.search);
const idLivro = params.get("id");

// ---------- Tema de Leitura (Branco / Papel / Preto) ----------
const CHAVE_TEMA_LEITURA = "kl_tema_leitura";
const TEMAS_VALIDOS = ["branco", "sepia", "preto"];

function aplicarTemaLeitura(tema) {
  const temaFinal = TEMAS_VALIDOS.includes(tema) ? tema : "sepia";
  document.documentElement.setAttribute("data-tema", temaFinal);
  localStorage.setItem(CHAVE_TEMA_LEITURA, temaFinal);

  document.querySelectorAll("[data-set-tema]").forEach(btn => {
    const ativo = btn.getAttribute("data-set-tema") === temaFinal;
    btn.classList.toggle("ativo", ativo);
    btn.setAttribute("aria-pressed", String(ativo));
  });
}

function inicializarSeletorTema() {
  const salvo = localStorage.getItem(CHAVE_TEMA_LEITURA);
  aplicarTemaLeitura(salvo || "sepia");

  document.querySelectorAll("[data-set-tema]").forEach(btn => {
    btn.addEventListener("click", () => {
      aplicarTemaLeitura(btn.getAttribute("data-set-tema"));
    });
  });
}

// ---------- Categorias e Palavras-Chave do Acervo ----------
const CATEGORIAS = [
  "Civilizações e Povos",
  "Religiões e Filosofia",
  "História Medieval e Moderna",
  "Ciências e Tecnologia",
  "Programação e Sistemas",
  "Outros"
];

const PALAVRAS_CHAVE_POR_CATEGORIA = {
  "Civilizações e Povos": [
    "mesopotamia", "sumeria", "babilonia", "assiria", "hamurabi",
    "grecia", "atenas", "esparta", "filosofia grega", "mitologia grega",
    "vikings", "norse", "odin", "thor", "valhalla", "drakkar",
    "celtas", "druidas", "samhain", "stonehenge",
    "havai", "hawaii", "polinesia", "aloha", "vulcao",
    "japao", "samurai", "xogum", "ninja", "kanji", "haicai",
    "egito", "farao", "piramides", "nilo"
  ],
  "Religiões e Filosofia": [
    "budismo", "buda", "siddhartha", "dharma", "karma", "nirvana", "zen",
    "siberia", "xamanismo", "xama", "animismo", "totem", "sakha", "yakut",
    "wicca", "paganismo", "bruxaria", "gardner", "sabbat", "esbat", "lei triplice",
    "filosofia", "espiritualidade", "etica", "mitologia"
  ],
  "História Medieval e Moderna": [
    "cruzadas", "templarios", "ordem do templo", "jerusalem", "saladino", "urbano ii",
    "piratas", "corsarios", "barba negra", "caribe", "nassau", "jolly roger",
    "primeira guerra", "guerra mundial", "trincheiras", "versalhes", "entente", "alianca",
    "idade media", "feudalismo", "imperio"
  ],
  "Ciências e Tecnologia": [
    "fisica", "mecanica", "newton", "relatividade", "energia", "optica",
    "quimica", "atomo", "dalton", "thomson", "rutherford", "elementos", "tabela periodica",
    "bomba nuclear", "nuclear", "uranio", "fissao", "fusao", "hiroshima", "nagasaki",
    "ciencia", "laboratorio", "experimento"
  ],
  "Programação e Sistemas": [
    "programacao", "codigo", "algoritmo", "estrutura de dados", "logica",
    "sistemas", "sistema operacional", "processos", "threads", "concorrencia",
    "banco de dados", "sql", "modelagem", "relacional", "acid", "indice",
    "redes", "api", "arquitetura", "distribuido", "observabilidade", "linux", "software"
  ]
};

const PALAVRAS_CHAVE_POR_ID = {
  1: ["budismo", "buda", "dharma", "karma", "nirvana", "zen"],
  2: ["mesopotamia", "babilonia", "sumeria", "hamurabi", "cuneiforme"],
  3: ["grecia", "atenas", "esparta", "socrates", "platao", "aristoteles"],
  4: ["vikings", "norse", "odin", "thor", "runas", "drakkar"],
  5: ["siberia", "xamanismo", "animismo", "totem", "sakha", "yakut"],
  6: ["celtas", "druidas", "gauleses", "folclore"],
  7: ["havai", "hawaii", "polinesia", "ilhas", "vulcoes"],
  8: ["wicca", "gardner", "bruxaria", "sabbat", "esbat", "neopaganismo"],
  9: ["cruzadas", "templarios", "jerusalem", "saladino", "medieval"],
  10: ["piratas", "barba negra", "corsarios", "caribe", "jolly roger"],
  11: ["primeira guerra", "1914", "1918", "trincheiras", "versalhes", "entente"],
  12: ["japao", "samurai", "xogum", "lendas", "contos", "edo"],
  13: ["programacao", "sistemas", "algoritmos", "sql", "dados", "arquitetura", "redes"],
  15: ["fisica", "mecanica", "cinematica", "dinamica", "leis de newton"],
  17: ["quimica", "atomo", "dalton", "thomson", "rutherford", "modelos atomicos"],
  18: ["bomba nuclear", "nuclear", "fissao", "manhattan", "hiroshima", "nagasaki"]
};

let categoriaAtiva = "Todos";

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Identifica a categoria mesmo sem alterar os arquivos em Livros/*.js
function obterCategoria(livro) {
  if (livro.categoria) return livro.categoria;

  const titulo = normalizarTexto(livro.titulo);

  if (
    titulo.includes("mesopot") ||
    titulo.includes("greg") ||
    titulo.includes("viking") ||
    titulo.includes("celta") ||
    titulo.includes("druida") ||
    titulo.includes("hava") ||
    titulo.includes("hawaii") ||
    titulo.includes("jap")
  ) {
    return "Civilizações e Povos";
  }

  if (
    titulo.includes("budism") ||
    titulo.includes("sib") ||
    titulo.includes("xaman") ||
    titulo.includes("wicca")
  ) {
    return "Religiões e Filosofia";
  }

  if (
    titulo.includes("cruzad") ||
    titulo.includes("templ") ||
    titulo.includes("pirat") ||
    titulo.includes("guerra")
  ) {
    return "História Medieval e Moderna";
  }

  if (
    titulo.includes("fisic") ||
    titulo.includes("quimic") ||
    titulo.includes("bomba") ||
    titulo.includes("nuclear")
  ) {
    return "Ciências e Tecnologia";
  }

  if (
    titulo.includes("programacao") ||
    titulo.includes("sistemas") ||
    titulo.includes("algoritm") ||
    titulo.includes("banco de dados") ||
    titulo.includes("modelagem") ||
    titulo.includes("redes") ||
    titulo.includes("arquitetura")
  ) {
    return "Programação e Sistemas";
  }

  return "Outros";
}

function obterPalavrasChave(livro, categoria) {
  const extrasId = PALAVRAS_CHAVE_POR_ID[Number(livro.id)] || [];
  const extrasCat = PALAVRAS_CHAVE_POR_CATEGORIA[categoria] || [];
  const extrasLivro = Array.isArray(livro.palavrasChave) ? livro.palavrasChave : [];

  return [
    livro.titulo || "",
    categoria || "",
    `id ${livro.id}`,
    ...extrasId,
    ...extrasCat,
    ...extrasLivro
  ]
    .map(normalizarTexto)
    .filter(Boolean);
}

// ---------- Criar botão de filtro ----------
function renderFiltros() {
  if (!filtrosContainer) return;
  filtrosContainer.innerHTML = "";

  const opcoes = [
    "Todos",
    ...CATEGORIAS.filter(cat => livros.some(l => obterCategoria(l) === cat))
  ];

  opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filtro-btn" + (categoriaAtiva === opcao ? " ativo" : "");
    btn.textContent = opcao;
    btn.addEventListener("click", () => {
      categoriaAtiva = opcao;
      renderFiltros();
      aplicarFiltros();
    });
    filtrosContainer.appendChild(btn);
  });
}

// ---------- Criar card de livro ----------
function criarCard(livro) {
  const cat = obterCategoria(livro);
  const card = document.createElement("div");
  card.className = "livro";
  card.innerHTML = `
    <span class="tag-categoria">${cat}</span>
    <img src="${livro.capa}" alt="${livro.titulo}">
    <h3>${livro.titulo}</h3>
  `;
  card.addEventListener("click", () => {
    window.location.href = `livro.html?id=${livro.id}`;
  });
  return card;
}

// ---------- Renderizar biblioteca ----------
function renderLivros(lista) {
  if (!biblioteca) return;
  biblioteca.innerHTML = "";

  if (lista.length === 0) {
    biblioteca.innerHTML = `<p class="vazio">Nenhum livro encontrado para essa busca ou categoria.</p>`;
    return;
  }

  if (categoriaAtiva === "Todos") {
    CATEGORIAS.forEach(categoria => {
      const doGrupo = lista.filter(l => obterCategoria(l) === categoria);
      if (doGrupo.length === 0) return;

      const secao = document.createElement("section");
      secao.className = "secao-categoria";
      secao.innerHTML = `
        <div class="secao-header">
          <h2>${categoria}</h2>
          <span class="contador">${doGrupo.length} ${doGrupo.length === 1 ? "tema" : "temas"}</span>
        </div>
        <div class="grid"></div>
      `;

      const grid = secao.querySelector(".grid");
      doGrupo.forEach(livro => grid.appendChild(criarCard(livro)));
      biblioteca.appendChild(secao);
    });
  } else {
    const secao = document.createElement("section");
    secao.className = "secao-categoria";
    secao.innerHTML = `
      <div class="secao-header">
        <h2>${categoriaAtiva}</h2>
        <span class="contador">${lista.length} ${lista.length === 1 ? "tema" : "temas"}</span>
      </div>
      <div class="grid"></div>
    `;
    const grid = secao.querySelector(".grid");
    lista.forEach(livro => grid.appendChild(criarCard(livro)));
    biblioteca.appendChild(secao);
  }
}

// ---------- Aplicar Busca + Filtro ----------
function aplicarFiltros() {
  const termoNormalizado = search ? normalizarTexto(search.value) : "";
  const tokens = termoNormalizado ? termoNormalizado.split(/\s+/) : [];

  const filtrados = livros.filter(l => {
    const cat = obterCategoria(l);
    const bateCategoria = categoriaAtiva === "Todos" || cat === categoriaAtiva;
    if (!bateCategoria) return false;

    if (!tokens.length) return true;

    const palavras = obterPalavrasChave(l, cat);
    return tokens.every(token => palavras.some(item => item.includes(token)));
  });

  renderLivros(filtrados);
}

if (search) {
  search.addEventListener("input", aplicarFiltros);
}

// ---------- Modal ----------
function ativarTermos() {
  const termos = document.querySelectorAll(".termo");
  termos.forEach(termo => {
    if (termo.dataset.termoAtivo === "1") return;
    termo.dataset.termoAtivo = "1";
    termo.addEventListener("click", () => {
      if (!modal) return;
      modalTitulo.innerText = termo.dataset.titulo || "Definição";
      modalTexto.innerText = termo.dataset.texto || "Sem conteúdo.";
      modal.style.display = "block";
    });
  });
}

if (fecharModal) {
  fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

if (modal) {
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
}

function carregarEstiloLivro(livro) {
  const anterior = document.querySelector('link[data-livro-css="true"]');
  if (anterior) anterior.remove();

  if (!livro || !livro.estilo) return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = livro.estilo;
  link.setAttribute("data-livro-css", "true");
  document.head.appendChild(link);
}

// ---------- Leitor Avançado (Sumário, Busca Interna e Páginas) ----------
function iniciarLeitorLivro(livro) {
  if (conteudoLivro) {
    conteudoLivro.setAttribute("data-livro-id", String(livro.id));
  }

  const sumarioLateral = document.getElementById("sumarioLateral");
  const listaSumario = document.getElementById("listaSumario");
  const btnToggleSumario = document.getElementById("btnToggleSumario");
  const btnFecharSumario = document.getElementById("btnFecharSumario");

  const buscaLivro = document.getElementById("buscaLivro");
  const contadorBusca = document.getElementById("contadorBusca");
  const btnBuscaPrev = document.getElementById("btnBuscaPrev");
  const btnBuscaNext = document.getElementById("btnBuscaNext");

  const btnModoLeitura = document.getElementById("btnModoLeitura");
  const paginacaoLivro = document.getElementById("paginacaoLivro");
  const btnPagAnterior = document.getElementById("btnPagAnterior");
  const btnPagProxima = document.getElementById("btnPagProxima");
  const infoPagina = document.getElementById("infoPagina");

  let modoPaginas = true;
  let paginas = [];
  let paginaAtual = 0;
  let ocorrenciasBusca = [];
  let resultadosGlobais = [];
  let indiceGlobal = -1;

  function montarPaginas(htmlOriginal) {
    const temp = document.createElement("div");
    temp.innerHTML = htmlOriginal;

    let wrapperClasses = "";
    let raiz = temp;

    const filhosElemento = Array.from(temp.children);
    if (
      filhosElemento.length === 1 &&
      filhosElemento[0].tagName === "DIV" &&
      filhosElemento[0].querySelector("h2")
    ) {
      wrapperClasses = filhosElemento[0].className || "";
      raiz = filhosElemento[0];
    }

    const secoes = [];
    let atual = null;

    const temConteudoReal = (html) => {
      const box = document.createElement("div");
      box.innerHTML = html;
      if (box.querySelector("img, table, ul, ol, video, iframe, svg, pre")) return true;
      const textoLimpo = (box.textContent || "").replace(/[\s\u00A0]+/g, "");
      return textoLimpo.length > 0;
    };

    Array.from(raiz.childNodes).forEach(node => {
      if (node.nodeType === 8) return;
      if (node.nodeType === 1 && node.tagName === "HR") return;

      if (node.nodeType === 3 && !(node.textContent || "").trim()) return;

      if (livro.capa && !atual && node.nodeType === 1) {
        if (node.tagName === "H1") return;
        if (node.tagName === "IMG" && node.getAttribute("src") === livro.capa) return;
      }

      if (node.nodeType === 1 && node.tagName === "H2") {
        if (!(node.textContent || "").trim()) return;
        atual = [node.outerHTML];
        secoes.push(atual);
        return;
      }

      const html = node.nodeType === 1 ? node.outerHTML : (node.textContent || "");
      if (!temConteudoReal(html)) return;

      if (!atual) {
        atual = [html];
        secoes.push(atual);
      } else {
        atual.push(html);
      }
    });

    const paginasLimpa = secoes
      .map(sec => sec.join(""))
      .filter(html => temConteudoReal(html))
      .map(html =>
        wrapperClasses ? `<div class="${wrapperClasses}">${html}</div>` : html
      );

    const resultado = [];

    if (livro.capa) {
      const cat = typeof obterCategoria === "function" ? obterCategoria(livro) : "";
      resultado.push(`
        <section class="capa-livro" data-capa="true">
          ${cat ? `<span class="tag-categoria">${cat}</span>` : ""}
          <img src="${livro.capa}" alt="${livro.titulo}" class="capa-livro-img">
          <h1 class="capa-livro-titulo">${livro.titulo}</h1>
        </section>
      `);
    }

    resultado.push(...paginasLimpa);
    return resultado.length ? resultado : [htmlOriginal];
  }

  function montarSumario() {
    if (!listaSumario) return;
    listaSumario.innerHTML = "";

    if (livro.capa) {
      const btnCapa = document.createElement("button");
      btnCapa.type = "button";
      btnCapa.className = "sumario-item sumario-capa";
      btnCapa.textContent = "📖 Capa";
      btnCapa.addEventListener("click", () => {
        if (modoPaginas) {
          irParaPagina(0);
        } else {
          const alvoCapa = conteudoLivro.querySelector(".capa-livro");
          if (alvoCapa) alvoCapa.scrollIntoView({ behavior: "smooth", block: "start" });
          else window.scrollTo({ top: 0, behavior: "smooth" });
        }
        if (sumarioLateral) sumarioLateral.classList.remove("aberto");
      });
      listaSumario.appendChild(btnCapa);
    }

    const temp = document.createElement("div");
    temp.innerHTML = livro.conteudo;
    const headings = Array.from(temp.querySelectorAll("h2"));

    headings.forEach((h2, idx) => {
      const tituloCap = h2.textContent.trim();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sumario-item";
      btn.textContent = tituloCap;
      btn.addEventListener("click", () => {
        if (modoPaginas) {
          const alvoPagina = paginas.findIndex(p => {
            const box = document.createElement("div");
            box.innerHTML = p;
            const h = box.querySelector("h2");
            return h && h.textContent.trim() === tituloCap;
          });
          if (alvoPagina !== -1) irParaPagina(alvoPagina);
        } else {
          const alvo = conteudoLivro.querySelectorAll("h2")[idx];
          if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (sumarioLateral) sumarioLateral.classList.remove("aberto");
      });
      listaSumario.appendChild(btn);
    });
  }

  function limparDestaques() {
    conteudoLivro.querySelectorAll("mark.busca-hit").forEach(mark => {
      mark.replaceWith(document.createTextNode(mark.textContent));
    });
    conteudoLivro.normalize();
    ocorrenciasBusca = [];
  }

  let barraBuscaFlutuante = document.getElementById("buscaFlutuante");
  let contadorFlutuante = document.getElementById("contadorBuscaFlutuante");
  let btnPrevFlutuante = document.getElementById("btnBuscaPrevFlutuante");
  let btnNextFlutuante = document.getElementById("btnBuscaNextFlutuante");
  let btnLimparFlutuante = document.getElementById("btnLimparBuscaFlutuante");

  if (!barraBuscaFlutuante && buscaLivro) {
    barraBuscaFlutuante = document.createElement("div");
    barraBuscaFlutuante.id = "buscaFlutuante";
    barraBuscaFlutuante.className = "busca-flutuante";
    barraBuscaFlutuante.setAttribute("aria-label", "Navegar entre resultados da busca");
    barraBuscaFlutuante.innerHTML = `
      <span id="contadorBuscaFlutuante" class="contador-busca">0/0</span>
      <button type="button" id="btnBuscaPrevFlutuante" class="leitor-btn" title="Ocorrência anterior">▲</button>
      <button type="button" id="btnBuscaNextFlutuante" class="leitor-btn" title="Próxima ocorrência">▼</button>
      <button type="button" id="btnLimparBuscaFlutuante" class="leitor-btn" title="Limpar busca">×</button>
    `;
    document.body.appendChild(barraBuscaFlutuante);

    contadorFlutuante = document.getElementById("contadorBuscaFlutuante");
    btnPrevFlutuante = document.getElementById("btnBuscaPrevFlutuante");
    btnNextFlutuante = document.getElementById("btnBuscaNextFlutuante");
    btnLimparFlutuante = document.getElementById("btnLimparBuscaFlutuante");
  }

  function contarOcorrenciasEmHtml(html, termoLower) {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    let total = 0;
    const walker = document.createTreeWalker(temp, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const texto = (node.nodeValue || "").toLowerCase();
      let pos = 0;
      while ((pos = texto.indexOf(termoLower, pos)) !== -1) {
        total++;
        pos += termoLower.length;
      }
    }
    return total;
  }

  function atualizarContadoresBusca() {
    const total = resultadosGlobais.length;
    const texto = total ? `${indiceGlobal + 1}/${total}` : "0/0";
    if (contadorBusca) contadorBusca.textContent = total ? texto : "0";
    if (contadorFlutuante) contadorFlutuante.textContent = texto;
    if (barraBuscaFlutuante) {
      const termoAtivo = buscaLivro ? buscaLivro.value.trim().length > 0 : false;
      barraBuscaFlutuante.classList.toggle("visivel", termoAtivo);
    }
  }

  function aplicarDestaqueNaPaginaAtual(termo, indiceAlvoNaPagina = 0, deveRolar = true) {
    limparDestaques();
    if (!termo) return;

    const termoLower = termo.toLowerCase();
    const walker = document.createTreeWalker(conteudoLivro, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement && ["SCRIPT", "STYLE", "MARK"].includes(node.parentElement.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textos = [];
    while (walker.nextNode()) textos.push(walker.currentNode);

    textos.forEach(node => {
      const texto = node.nodeValue;
      const lower = texto.toLowerCase();
      let pos = 0;
      let idx = lower.indexOf(termoLower, pos);
      if (idx === -1) return;

      const frag = document.createDocumentFragment();
      while (idx !== -1) {
        if (idx > pos) frag.appendChild(document.createTextNode(texto.slice(pos, idx)));
        const mark = document.createElement("mark");
        mark.className = "busca-hit";
        mark.textContent = texto.slice(idx, idx + termo.length);
        frag.appendChild(mark);
        ocorrenciasBusca.push(mark);
        pos = idx + termo.length;
        idx = lower.indexOf(termoLower, pos);
      }
      if (pos < texto.length) frag.appendChild(document.createTextNode(texto.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });

    if (ocorrenciasBusca.length) {
      const seguro = Math.max(0, Math.min(indiceAlvoNaPagina, ocorrenciasBusca.length - 1));
      ocorrenciasBusca[seguro].classList.add("atual");
      if (deveRolar) {
        ocorrenciasBusca[seguro].scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }

  function indexarBuscaGlobal(termo, deveRolar = true) {
    resultadosGlobais = [];
    indiceGlobal = -1;
    const limpo = (termo || "").trim();

    if (!limpo) {
      limparDestaques();
      atualizarContadoresBusca();
      return;
    }

    const termoLower = limpo.toLowerCase();
    const fontePaginas = modoPaginas ? paginas : [livro.conteudo];

    fontePaginas.forEach((html, pagIdx) => {
      const qtd = contarOcorrenciasEmHtml(html, termoLower);
      for (let i = 0; i < qtd; i++) {
        resultadosGlobais.push({ pagina: pagIdx, indiceNaPagina: i });
      }
    });

    if (!resultadosGlobais.length) {
      limparDestaques();
      atualizarContadoresBusca();
      return;
    }

    const pagRef = modoPaginas ? paginaAtual : 0;
    const naPaginaAtual = resultadosGlobais.findIndex(r => r.pagina === pagRef);
    irParaResultadoGlobal(naPaginaAtual !== -1 ? naPaginaAtual : 0, deveRolar);
  }

  function irParaResultadoGlobal(novoIdx, deveRolar = true) {
    if (!resultadosGlobais.length) return;
    const total = resultadosGlobais.length;
    indiceGlobal = ((novoIdx % total) + total) % total;
    const alvo = resultadosGlobais[indiceGlobal];
    const termo = buscaLivro ? buscaLivro.value.trim() : "";

    if (modoPaginas && alvo.pagina !== paginaAtual) {
      paginaAtual = alvo.pagina;
      conteudoLivro.innerHTML = paginas[paginaAtual];
      if (infoPagina) infoPagina.textContent = `Página ${paginaAtual + 1} de ${paginas.length}`;
      if (btnPagAnterior) btnPagAnterior.disabled = paginaAtual === 0;
      if (btnPagProxima) btnPagProxima.disabled = paginaAtual === paginas.length - 1;
      ativarTermos();
    }

    aplicarDestaqueNaPaginaAtual(termo, alvo.indiceNaPagina, deveRolar);
    atualizarContadoresBusca();
  }

  function irParaPagina(index) {
    paginaAtual = Math.max(0, Math.min(index, paginas.length - 1));
    conteudoLivro.innerHTML = paginas[paginaAtual];
    if (infoPagina) infoPagina.textContent = `Página ${paginaAtual + 1} de ${paginas.length}`;
    if (btnPagAnterior) btnPagAnterior.disabled = paginaAtual === 0;
    if (btnPagProxima) btnPagProxima.disabled = paginaAtual === paginas.length - 1;
    ativarTermos();

    const termo = buscaLivro ? buscaLivro.value.trim() : "";
    if (termo) {
      indexarBuscaGlobal(termo, false);
    } else {
      atualizarContadoresBusca();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderizarLeitor() {
    if (modoPaginas) {
      if (paginacaoLivro) paginacaoLivro.style.display = "flex";
      if (btnModoLeitura) btnModoLeitura.textContent = "📜 Rolagem";
      irParaPagina(paginaAtual);
    } else {
      if (paginacaoLivro) paginacaoLivro.style.display = "none";
      if (btnModoLeitura) btnModoLeitura.textContent = "📖 Páginas";
      conteudoLivro.innerHTML = livro.conteudo;
      ativarTermos();

      const offsetCapa = livro.capa ? 1 : 0;
      const idxCapitulo = Math.max(0, paginaAtual - offsetCapa);
      const headings = conteudoLivro.querySelectorAll("h2");
      if (paginaAtual > 0 && headings[idxCapitulo]) {
        headings[idxCapitulo].scrollIntoView({ behavior: "smooth", block: "start" });
      }

      const termo = buscaLivro ? buscaLivro.value.trim() : "";
      if (termo) {
        indexarBuscaGlobal(termo, false);
      } else {
        atualizarContadoresBusca();
      }
    }
  }

  paginas = montarPaginas(livro.conteudo);
  montarSumario();
  renderizarLeitor();

  if (btnModoLeitura) {
    btnModoLeitura.addEventListener("click", () => {
      modoPaginas = !modoPaginas;
      renderizarLeitor();
    });
  }

  if (btnPagAnterior) btnPagAnterior.addEventListener("click", () => irParaPagina(paginaAtual - 1));
  if (btnPagProxima) btnPagProxima.addEventListener("click", () => irParaPagina(paginaAtual + 1));

  if (btnToggleSumario && sumarioLateral) {
    btnToggleSumario.addEventListener("click", () => sumarioLateral.classList.toggle("aberto"));
  }
  if (btnFecharSumario && sumarioLateral) {
    btnFecharSumario.addEventListener("click", () => sumarioLateral.classList.remove("aberto"));
  }

  if (buscaLivro) {
    buscaLivro.addEventListener("input", e => indexarBuscaGlobal(e.target.value, true));
  }

  const avancarBusca = () => irParaResultadoGlobal(indiceGlobal + 1, true);
  const voltarBusca = () => irParaResultadoGlobal(indiceGlobal - 1, true);

  if (btnBuscaNext) btnBuscaNext.addEventListener("click", avancarBusca);
  if (btnBuscaPrev) btnBuscaPrev.addEventListener("click", voltarBusca);
  if (btnNextFlutuante) btnNextFlutuante.addEventListener("click", avancarBusca);
  if (btnPrevFlutuante) btnPrevFlutuante.addEventListener("click", voltarBusca);

  if (btnLimparFlutuante) {
    btnLimparFlutuante.addEventListener("click", () => {
      if (buscaLivro) buscaLivro.value = "";
      resultadosGlobais = [];
      indiceGlobal = -1;
      limparDestaques();
      atualizarContadoresBusca();
    });
  }

  document.addEventListener("keydown", e => {
    if (!modoPaginas || (buscaLivro && document.activeElement === buscaLivro)) return;
    if (e.key === "ArrowRight") irParaPagina(paginaAtual + 1);
    if (e.key === "ArrowLeft") irParaPagina(paginaAtual - 1);
  });
}

// ---------- Inicialização (após todos os Livros/*.js carregarem) ----------
document.addEventListener("DOMContentLoaded", () => {
  inicializarSeletorTema();

  if (biblioteca) {
    renderFiltros();
    aplicarFiltros();
  }

  if (conteudoLivro && idLivro) {
    const livro = livros.find(l => l.id == idLivro);
    if (livro) {
      document.title = `${livro.titulo} — Biblioteca do Conhecimento`;
      carregarEstiloLivro(livro);
      if (document.getElementById("sumarioLateral")) {
        iniciarLeitorLivro(livro);
      } else {
        conteudoLivro.setAttribute("data-livro-id", String(livro.id));
        conteudoLivro.innerHTML = livro.conteudo;
        ativarTermos();
      }
    } else {
      carregarEstiloLivro(null);
      conteudoLivro.innerHTML = "<h2>Livro não encontrado</h2>";
    }
  }
});