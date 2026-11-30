/* ==================================================
   1. CONFIGURAÇÃO
   Para trocar as fotos, edite os grupos abaixo.
   Os nomes correspondem aos arquivos da pasta imagens.
   ================================================== */

const configAmostra = {
  tempoPorGrupo: 6000,

  grupos: [
    [
      { nome: "Confeitaria", arquivo: "confeitaria.webp" },
      { nome: "Nutrição", arquivo: "nutricao.webp" },
      { nome: "Estética", arquivo: "estetica.webp" }
    ],
    [
      { nome: "Farmácia", arquivo: "farmacia.webp" },
      { nome: "Professora", arquivo: "professora.webp" },
      { nome: "Biotecnologia", arquivo: "biotecnologia.webp" }
    ],
    [
      { nome: "Música", arquivo: "musica.webp" },
      { nome: "Corte e costura", arquivo: "costura.webp" },
      { nome: "Guia de turismo", arquivo: "turismo.webp" }
    ],
    [
      { nome: "Psicologia", arquivo: "psicologia.webp" },
      { nome: "Nutrição", arquivo: "nutricao.webp" },
      { nome: "Professora", arquivo: "professora.webp" }
    ]
  ]
};


/* ==================================================
   2. DATA DA FAIXA DE OFERTA
   ================================================== */

const campoData = document.querySelector("#data-oferta");

const formatoData = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  day: "2-digit",
  month: "2-digit",
  year: "numeric"
});

function atualizarData() {
  const data = formatoData.format(new Date());

  campoData.textContent = data;
  campoData.dateTime = data.split("/").reverse().join("-");
}

atualizarData();
setInterval(atualizarData, 30000);


/* ==================================================
   3. CARROSSEL DA AMOSTRA
   ================================================== */

const amostra = document.querySelector("#amostra");
const imagens = amostra.querySelectorAll("#painel-capas img");
const legenda = amostra.querySelector("#nomes-capas");
const barra = amostra.querySelector("#barra-progresso");

const botaoAnterior = amostra.querySelector("#amostra-anterior");
const botaoProxima = amostra.querySelector("#amostra-proxima");
const botaoPausa = amostra.querySelector("#amostra-pausa");

let indiceAtual = 0;
let tempoPassado = 0;
let quadroAnterior = null;
let idAnimacao = null;
let amostraVisivel = false;

let pausado = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function mostrarGrupo(indice) {
  const grupos = configAmostra.grupos;

  indiceAtual = (indice + grupos.length) % grupos.length;
  const grupo = grupos[indiceAtual];

  grupo.forEach((capa, posicao) => {
    imagens[posicao].src = `imagens/${capa.arquivo}`;
    imagens[posicao].alt = `Capa de ${capa.nome}`;
  });

  legenda.textContent = grupo.map(capa => capa.nome).join(" · ");

  tempoPassado = 0;
  quadroAnterior = null;
  barra.style.transform = "scaleX(0)";
}

function animarBarra(agora) {
  if (quadroAnterior !== null) {
    tempoPassado += agora - quadroAnterior;
  }

  quadroAnterior = agora;

  if (tempoPassado >= configAmostra.tempoPorGrupo) {
    mostrarGrupo(indiceAtual + 1);
  } else {
    const progresso = tempoPassado / configAmostra.tempoPorGrupo;
    barra.style.transform = `scaleX(${progresso})`;
  }

  idAnimacao = requestAnimationFrame(animarBarra);
}

function atualizarReproducao() {
  cancelAnimationFrame(idAnimacao);
  quadroAnterior = null;

  const rotulo = pausado
    ? "Retomar troca automática"
    : "Pausar troca automática";

  botaoPausa.textContent = pausado ? "▶" : "Ⅱ";
  botaoPausa.setAttribute("aria-label", rotulo);
  botaoPausa.title = rotulo;

  if (amostraVisivel && !document.hidden && !pausado) {
    idAnimacao = requestAnimationFrame(animarBarra);
  }
}

botaoAnterior.addEventListener("click", () => {
  mostrarGrupo(indiceAtual - 1);
});

botaoProxima.addEventListener("click", () => {
  mostrarGrupo(indiceAtual + 1);
});

botaoPausa.addEventListener("click", () => {
  pausado = !pausado;
  atualizarReproducao();
});

/* Fora da tela, a contagem pausa. Ao voltar, continua do mesmo ponto. */
const observador = new IntersectionObserver(([entrada]) => {
  amostraVisivel = entrada.isIntersecting;
  atualizarReproducao();
});

observador.observe(amostra);
document.addEventListener("visibilitychange", atualizarReproducao);

mostrarGrupo(0);
atualizarReproducao();

(() => {
  const secao = document.querySelector("#como-funciona");
  if (!secao) return;

  // Tempo de cada print. Para deixar mais rápido, use 4000.
  const DURACAO = 5000;

  const passos = [
    {
      titulo: "Abra o catálogo",
      legenda: "Sua cliente abre o catálogo que recebeu pelo WhatsApp.",
      imagem: "imagens/passo-1.webp",
      alt: "Capa do catálogo com o botão Abrir catálogo."
    },
    {
      titulo: "Toque em Capas",
      legenda: "Na primeira tela, ela escolhe entre miolos e capas.",
      imagem: "imagens/passo-2.webp",
      alt: "Menu com as opções Miolo e Capas."
    },
    {
      titulo: "Escolha a área",
      legenda: "Para encontrar Administração, ela toca em Negócios.",
      imagem: "imagens/passo-3.webp",
      alt: "Áreas do catálogo, incluindo Negócios."
    },
    {
      titulo: "Encontre a profissão",
      legenda: "Ela escolhe Administração e abre a galeria de capas.",
      imagem: "imagens/passo-4.webp",
      alt: "Lista de profissões de Negócios com Administração."
    },
    {
      titulo: "Escolha o modelo",
      legenda: "Com a profissão e o número, o pedido fica claro:",
      imagem: "imagens/passo-5.webp",
      alt: "Galeria de Administração com as capas numeradas."
    }
  ];

  const box = secao.querySelector(".demo__passo");
  const imagem = secao.querySelector("#demo-print");
  const barra = secao.querySelector("#demo-progresso");
  const contador = secao.querySelector("#demo-contador");
  const titulo = secao.querySelector("#demo-passo-titulo");
  const legenda = secao.querySelector("#demo-legenda");
  const mensagem = secao.querySelector("#demo-mensagem");
  const voltar = secao.querySelector("#demo-voltar");
  const proximo = secao.querySelector("#demo-proximo");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let indice = 0;
  let tempoDecorrido = 0;
  let ultimoQuadro = null;
  let animacao = null;
  let boxVisivel = false;

  function mostrarPasso(novoIndice) {
    indice = (novoIndice + passos.length) % passos.length;

    const passo = passos[indice];
    const ultimoPasso = indice === passos.length - 1;

    imagem.src = passo.imagem;
    imagem.alt = passo.alt;
    contador.textContent = `Passo ${indice + 1} de ${passos.length}`;
    titulo.textContent = passo.titulo;
    legenda.textContent = passo.legenda;

    mensagem.hidden = !ultimoPasso;
    voltar.disabled = indice === 0;
    proximo.textContent = ultimoPasso ? "Rever ↺" : "Próximo →";

    tempoDecorrido = 0;
    ultimoQuadro = null;
    barra.style.transform = "scaleX(0)";
  }

  function preencherBarra(agora) {
    if (ultimoQuadro !== null) {
      tempoDecorrido += agora - ultimoQuadro;
    }

    ultimoQuadro = agora;

    if (tempoDecorrido >= DURACAO) {
      mostrarPasso(indice + 1);
    } else {
      barra.style.transform = `scaleX(${tempoDecorrido / DURACAO})`;
    }

    animacao = requestAnimationFrame(preencherBarra);
  }

  function sincronizarReproducao() {
    cancelAnimationFrame(animacao);
    ultimoQuadro = null;

    if (boxVisivel && !document.hidden && !movimentoReduzido.matches) {
      animacao = requestAnimationFrame(preencherBarra);
    }
  }

  voltar.addEventListener("click", () => {
    if (indice > 0) mostrarPasso(indice - 1);
  });

  proximo.addEventListener("click", () => {
    mostrarPasso(indice + 1);
  });

  // Começa assim que o box entra na tela, sem esperar um clique.
  const observador = new IntersectionObserver(([entrada]) => {
    boxVisivel = entrada.isIntersecting;
    sincronizarReproducao();
  });

  mostrarPasso(0);
  observador.observe(box);

  document.addEventListener("visibilitychange", sincronizarReproducao);
  movimentoReduzido.addEventListener("change", sincronizarReproducao);
})();

(() => {
  const secao = document.querySelector("#avaliacoes");
  if (!secao) return;

  /* CONFIGURAÇÃO */
  const TEMPO_POR_PRINT = 3000;

  const arquivos = [
    "imagens/avaliacoes/avaliacao-01.webp",
    "imagens/avaliacoes/avaliacao-02.webp",
    "imagens/avaliacoes/avaliacao-03.webp",
    "imagens/avaliacoes/avaliacao-04.webp",
    "imagens/avaliacoes/avaliacao-05.webp"
  ];

  const tela = secao.querySelector("#avaliacoes-tela");
  const rodape = secao.querySelector("#avaliacoes-rodape");
  const barra = secao.querySelector("#avaliacoes-barra");
  const contador = secao.querySelector("#avaliacoes-contador");
  const anterior = secao.querySelector("#avaliacao-anterior");
  const proxima = secao.querySelector("#avaliacao-proxima");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let fotos = [];
  let indice = 0;
  let tempoDecorrido = 0;
  let ultimoQuadro = null;
  let animacao = null;
  let visivel = false;
  let carregamentoIniciado = false;

  function carregarFoto(caminho) {
    return new Promise(resolve => {
      const foto = new Image();

      foto.decoding = "async";
      foto.onload = () => resolve(foto);
      foto.onerror = () => resolve(null);
      foto.src = caminho;
    });
  }

  function mostrarFoto(novoIndice) {
    if (!fotos.length) return;

    indice = (novoIndice + fotos.length) % fotos.length;

    const foto = fotos[indice];
    foto.alt = `Avaliação de cliente, ${indice + 1} de ${fotos.length}.`;

    tela.replaceChildren(foto);
    contador.textContent = `${indice + 1} de ${fotos.length}`;

    tempoDecorrido = 0;
    ultimoQuadro = null;
    barra.style.transform = "scaleX(0)";
  }

  function preencherBarra(agora) {
    if (ultimoQuadro !== null) {
      tempoDecorrido += agora - ultimoQuadro;
    }

    ultimoQuadro = agora;

    if (tempoDecorrido >= TEMPO_POR_PRINT) {
      mostrarFoto(indice + 1);
    } else {
      const progresso = tempoDecorrido / TEMPO_POR_PRINT;
      barra.style.transform = `scaleX(${progresso})`;
    }

    animacao = requestAnimationFrame(preencherBarra);
  }

  function sincronizar() {
    cancelAnimationFrame(animacao);
    ultimoQuadro = null;

    const podeRodar =
      visivel &&
      fotos.length > 1 &&
      !document.hidden &&
      !movimentoReduzido.matches;

    if (podeRodar) {
      animacao = requestAnimationFrame(preencherBarra);
    }
  }

  async function carregarAvaliacoes() {
    if (carregamentoIniciado) return;
    carregamentoIniciado = true;

    const resultados = await Promise.all(arquivos.map(carregarFoto));
    fotos = resultados.filter(Boolean);

    // Sem fotos: mantém o espaço reservado no celular.
    if (!fotos.length) return;

    // Uma foto: exibe o depoimento sem controles de troca.
    rodape.hidden = fotos.length < 2;

    mostrarFoto(0);
    sincronizar();
  }

  anterior.addEventListener("click", () => mostrarFoto(indice - 1));
  proxima.addEventListener("click", () => mostrarFoto(indice + 1));

  const observador = new IntersectionObserver(
    ([entrada]) => {
      visivel = entrada.isIntersecting;

      if (visivel) carregarAvaliacoes();
      sincronizar();
    },
    { threshold: 0.2 }
  );

  observador.observe(tela);
  document.addEventListener("visibilitychange", sincronizar);
  movimentoReduzido.addEventListener("change", sincronizar);
})();