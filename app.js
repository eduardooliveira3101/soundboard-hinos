// Soundboard de hinos: sorteia um time e toca o hino pelo player oficial do YouTube.
// Documentação do player: https://developers.google.com/youtube/iframe_api_reference

const $ = (id) => document.getElementById(id);
const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)");

const GRUPOS = ["Nordeste", "Sudeste", "Sul", "Norte e Centro-Oeste", "Mundo"];
const FILTROS = { "Todos os times": GRUPOS, "Só Brasil": GRUPOS.slice(0, 4) };
GRUPOS.forEach((g) => (FILTROS[g] = [g]));

let player = null;       // objeto do YouTube
let playerPronto = false;
let timeAtual = null;    // time que está tocando
let tentativa = 0;       // qual vídeo da lista do time está em uso
let saco = [];           // times que ainda não saíram no sorteio
let sorteio = null;      // timer da animação de sorteio
const pads = new Map();  // time -> botão dele na mesa

/* ---------- desenho dos botões ---------- */

// Escolhe letra preta ou branca conforme o brilho da cor de fundo.
function corDaLetra(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#111111" : "#FFFFFF";
}

function pintar(botao, time) {
  time.cores.forEach((cor, i) => botao.style.setProperty(`--c${i + 1}`, cor));
  botao.style.setProperty("--letra", corDaLetra(time.cores[2]));
}

function montarMesa() {
  for (const grupo of GRUPOS) {
    const secao = document.createElement("div");
    secao.className = "grupo";
    secao.dataset.grupo = grupo;

    const titulo = document.createElement("h2");
    titulo.textContent = grupo;
    const lista = document.createElement("ul");

    for (const time of TIMES.filter((t) => t.grupo === grupo)) {
      const item = document.createElement("li");
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "botao botao-time";
      botao.setAttribute("aria-label", `Tocar o hino: ${time.nome}`);
      botao.setAttribute("aria-pressed", "false");
      botao.innerHTML = '<span class="botao-centro"><span class="sigla"></span></span>';
      botao.querySelector(".sigla").textContent = time.sigla;
      pintar(botao, time);
      botao.addEventListener("click", () => tocar(time));
      pads.set(time, botao);

      const nome = document.createElement("span");
      nome.textContent = time.nome;
      item.append(botao, nome);
      lista.append(item);
    }
    secao.append(titulo, lista);
    $("mesa").append(secao);
  }
}

/* ---------- sorteio ---------- */

function timesDoFiltro() {
  return TIMES.filter((t) => FILTROS[$("filtro").value].includes(t.grupo));
}

// Tira um time do "saco". Nenhum se repete até todos terem saído.
function tirarDoSaco() {
  if (saco.length === 0) saco = timesDoFiltro();
  let i = Math.floor(Math.random() * saco.length);
  // evita o mesmo time duas vezes seguidas quando o saco enche de novo
  if (saco[i] === timeAtual && saco.length > 1) i = (i + 1) % saco.length;
  return saco.splice(i, 1)[0];
}

function sortear() {
  if (sorteio || !playerPronto) return;
  const escolhido = tirarDoSaco();
  if (semAnimacao.matches) return tocar(escolhido);

  // Para o hino atual e passa as cores de vários times antes de revelar o sorteado.
  player.stopVideo();
  $("nome").textContent = "Sorteando…";
  $("lugar").textContent = "";
  $("parar").hidden = true;
  desenharProgresso(0);
  const opcoes = timesDoFiltro();
  let passos = 9;
  $("sortear").classList.add("apertado");
  sorteio = setInterval(() => {
    if (passos-- === 0) return tocar(escolhido);
    const t = opcoes[Math.floor(Math.random() * opcoes.length)];
    pintar($("sortear"), t);
    $("sortear-sigla").textContent = t.sigla;
    $("sortear").classList.add("tem-time");
  }, 75);
}

/* ---------- tocar e parar ---------- */

function tocar(time) {
  clearInterval(sorteio);
  sorteio = null;
  $("sortear").classList.remove("apertado");
  if (!playerPronto) return;

  timeAtual = time;
  tentativa = 0;
  saco = saco.filter((t) => t !== time);

  pintar($("sortear"), time);
  $("sortear").classList.add("tem-time");
  $("sortear-sigla").textContent = time.sigla;
  $("sortear-dica").textContent = "sortear outro";
  $("nome").textContent = time.nome;
  $("lugar").textContent = time.lugar;
  $("telao-vazio").hidden = true;
  $("parar").hidden = false;
  $("aviso").hidden = true;
  desenharProgresso(0);
  pads.forEach((botao, t) => botao.setAttribute("aria-pressed", String(t === time)));

  player.loadVideoById(time.videos[0]);
}

function alternarParada() {
  const tocando = [YT.PlayerState.PLAYING, YT.PlayerState.BUFFERING].includes(player.getPlayerState());
  if (tocando) player.pauseVideo();
  else player.playVideo();
}

function desenharProgresso(fracao) {
  $("progresso").style.strokeDasharray = `${fracao * 100} 100`;
}

setInterval(() => {
  if (!playerPronto || !timeAtual || sorteio) return;
  const duracao = player.getDuration();
  if (duracao) desenharProgresso(player.getCurrentTime() / duracao);
}, 250);

/* ---------- eventos do player ---------- */

function aoMudarEstado({ data }) {
  const { PLAYING, BUFFERING } = YT.PlayerState;
  $("parar").textContent = data === PLAYING || data === BUFFERING ? "Parar" : "Continuar";
  if (data === YT.PlayerState.ENDED) $("parar").textContent = "Tocar de novo";
}

function aoDarErro({ data }) {
  if (!timeAtual) return;
  // 153: o YouTube não recebeu o endereço da página (acontece com file://)
  if (data === 153) return avisarArquivoLocal();

  tentativa++;
  if (tentativa < timeAtual.videos.length) {
    player.loadVideoById(timeAtual.videos[tentativa]);
  } else {
    avisar(`Nenhum vídeo do hino (${timeAtual.nome}) está disponível. Troque o ID dele no arquivo times.js ou sorteie outro time.`);
  }
}

function avisar(texto) {
  $("aviso").textContent = texto;
  $("aviso").hidden = false;
}

function avisarArquivoLocal() {
  avisar("O YouTube bloqueia o player quando a página é aberta direto do arquivo. No terminal, dentro da pasta do projeto, rode: python -m http.server 8000. Depois abra http://localhost:8000 no navegador.");
}

/* ---------- início ---------- */

// O script do YouTube chama esta função quando termina de carregar.
window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player("player", {
    width: "100%",
    height: "100%",
    playerVars: { playsinline: 1, rel: 0, origin: location.origin },
    events: {
      onReady: () => {
        playerPronto = true;
        player.setVolume(Number($("volume").value));
      },
      onStateChange: aoMudarEstado,
      onError: aoDarErro,
    },
  });
};

function carregarYouTube() {
  const script = document.createElement("script");
  script.src = "https://www.youtube.com/iframe_api";
  script.onerror = () => avisar("Não deu para carregar o YouTube. Confira a internet e recarregue a página.");
  document.head.append(script);
}

Object.keys(FILTROS).forEach((nome) => $("filtro").add(new Option(nome)));
$("filtro").addEventListener("change", () => {
  saco = [];
  document.querySelectorAll(".grupo").forEach((g) => {
    g.classList.toggle("fora", !FILTROS[$("filtro").value].includes(g.dataset.grupo));
  });
});
$("volume").addEventListener("input", (e) => playerPronto && player.setVolume(Number(e.target.value)));
$("sortear").addEventListener("click", sortear);
$("parar").addEventListener("click", alternarParada);

montarMesa();
if (location.protocol === "file:") avisarArquivoLocal();
else carregarYouTube();
