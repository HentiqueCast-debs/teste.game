"use strict";

/* =========================================================
   1. BANCO DE PARES
   ========================================================= */
const PARES = [
  {
    id: "cabelo",
    expressao: "Cabelo ruim",
    alternativa: "Cabelo crespo",
    significado: "Usada para falar de cabelos crespos, volumosos ou “duros” — especialmente de pessoas negras.",
    porque: "Chamar de “ruim” um traço natural de pessoas negras ensina, desde cedo, que só o cabelo liso é bonito. É racismo estético: transforma uma característica física em defeito.",
    dica: "Descreva o cabelo pelo que ele é: crespo, cacheado, ondulado, volumoso."
  },
  {
    id: "servico",
    expressao: "Serviço de preto",
    alternativa: "Trabalho malfeito",
    significado: "Usada quando algo foi feito de qualquer jeito, sem capricho.",
    porque: "A expressão cola a identidade negra à ideia de incompetência e descuido. Repete, no dia a dia, o estereótipo de que pessoas negras “não fazem bem as coisas”.",
    dica: "Fale do resultado: “ficou malfeito”, “precisa ser refeito”, “foi feito sem cuidado”."
  },
  {
    id: "coisa-preta",
    expressao: "A coisa tá preta",
    alternativa: "A situação está difícil",
    significado: "Dita quando a situação está complicada, perigosa ou feia.",
    porque: "Aqui “preto” aparece como sinônimo de confusão e tragédia. A língua repete a lógica de que o negro é o lado negativo das coisas.",
    dica: "“Está difícil”, “está complicado”, “o cenário está tenso”."
  },
  {
    id: "denegrir",
    expressao: "Denegrir",
    alternativa: "Difamar",
    significado: "Usado para dizer que alguém manchou a imagem de outra pessoa.",
    porque: "O verbo vem de “tornar negro”. Ao usá-lo para falar de algo ruim, a própria palavra sugere que escurecer é sujar.",
    dica: "“Difamar”, “desqualificar”, “manchar a imagem”."
  },
  {
    id: "alma-branca",
    expressao: "Preto de alma branca",
    alternativa: "Pessoa negra",
    significado: "Usada como “elogio” para uma pessoa negra considerada boa, educada ou confiável.",
    porque: "É um elogio envenenado: diz que a pessoa é boa apesar de ser negra, como se a bondade só pudesse vir do branqueamento.",
    dica: "Elogie sem comparar: “pessoa generosa”, “pessoa íntegra”, “pessoa negra e brilhante”."
  },
  {
    id: "samba",
    expressao: "Samba do crioulo doido",
    alternativa: "Confusão, bagunça",
    significado: "Usada para descrever uma situação desorganizada, sem lógica.",
    porque: "Junta “crioulo” — termo usado como insulto — a “doido”. Além do racismo, reforça o preconceito contra pessoas com transtornos mentais.",
    dica: "“Que confusão”, “que bagunça”, “está tudo desorganizado”."
  },
  {
    id: "mulata",
    expressao: "Mulata",
    alternativa: "Mulher negra",
    significado: "Termo ainda usado para se referir à mulher negra, muitas vezes como se fosse elogio.",
    porque: "Vem do tempo da escravidão, ligado à ideia de animal (mula) e à hipersexualização do corpo negro. Não é elogio: é um rótulo que coisifica.",
    dica: "“Mulher negra”, “mulher parda” (se ela se identifica assim) ou simplesmente o nome dela."
  },
  {
    id: "cor-de-pele",
    expressao: "Cor de pele",
    alternativa: "Bege, rosado",
    significado: "Forma como se chama o lápis, a meia-calça ou o curativo de tom claro.",
    porque: "Chamar um único tom claro de “cor de pele” elege esse tom como se fosse o de todas as pessoas — e apaga todos os outros.",
    dica: "Nomeie o tom: bege, rosado, pardo, retinto, ébano."
  },
  {
    id: "escravizado",
    expressao: "Negro escravo",
    alternativa: "Pessoa escravizada",
    significado: "Forma comum de se referir a pessoas negras trazidas à força da África.",
    porque: "Ninguém nasce escravo. A pessoa foi escravizada por um sistema violento. “Escravo” naturaliza a condição; “escravizada” aponta quem a impôs.",
    dica: "“Pessoas escravizadas”, “pessoas que foram escravizadas”."
  },
  {
    id: "inveja-branca",
    expressao: "Inveja branca",
    alternativa: "Admiração",
    significado: "Usada quando alguém deseja algo bom que outra pessoa tem, sem má intenção.",
    porque: "A expressão divide a inveja em “branca” (boa) e “preta” (ruim), sempre colocando o branco no lugar do positivo e o negro no do negativo.",
    dica: "“Admiração”, “vontade de ter também”, “inveja boa”."
  },
  {
    id: "moreno",
    expressao: "Moreno (eufemismo)",
    alternativa: "Negro, negra",
    significado: "Eufemismo usado para evitar a palavra “negro”.",
    porque: "O eufemismo mostra que “negro” ainda é tratado como palavra proibida. Evitar a palavra não combate o racismo: só o esconde.",
    dica: "Nomeie: “negro”, “negra”. Se a pessoa se identifica como parda ou morena, respeite — o problema é o eufemismo por medo."
  },
  {
    id: "macumba",
    expressao: "Macumba (como ofensa)",
    alternativa: "Candomblé, umbanda",
    significado: "Nome de um instrumento musical e de práticas religiosas afro-brasileiras. Virou sinônimo de “trabalho ruim” e “maldade”.",
    porque: "Transformar o nome de uma religião em ofensa é racismo religioso: ataca diretamente a fé de matriz africana e as pessoas que a praticam.",
    dica: "“Candomblé”, “umbanda”, “religiões de matriz africana”."
  }
];

/* =========================================================
   2. ESTADO E CONFIGURAÇÃO
   ========================================================= */
const TOTAL_PARES = 8;          // pares por rodada (16 cartas → grade 4×4)
const ESPERA_ERRO = 950;        // ms antes de desvirar

let baralho = [];
let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = false;

let jogadas = 0;
let acertos = 0;
let segundos = 0;
let timerId = null;

let paresAprendidos = [];

let somLigado = true;
let audioCtx = null;

/* =========================================================
   3. REFERÊNCIAS DO DOM
   ========================================================= */
const board          = document.getElementById("board");
const hudPares       = document.getElementById("hud-pares");
const hudJogadas     = document.getElementById("hud-jogadas");
const hudPrecisao    = document.getElementById("hud-precisao");
const hudTempo       = document.getElementById("hud-tempo");
const descoberta     = document.getElementById("descoberta");
const barraProgresso = document.getElementById("barra-progresso");
const btnReiniciar   = document.getElementById("btn-reiniciar");
const btnSom         = document.getElementById("btn-som");
const modalFim       = document.getElementById("modal-fim");
const btnJogarNovamente = document.getElementById("btn-jogar-novamente");
const btnFecharFim   = document.getElementById("btn-fechar-fim");

/* =========================================================
   4. UTILITÁRIOS
   ========================================================= */
function embaralhar(lista){
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function formatarTempo(s){
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const seg = String(s % 60).padStart(2, "0");
  return `${m}:${seg}`;
}

/* ---- som simples via Web Audio (sem arquivos externos) ---- */
function tocar(frequencia, duracao, tipo = "sine", volume = 0.06){
  if (!somLigado) return;
  try{
    if (!audioCtx){
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = tipo;
    osc.frequency.value = frequencia;

    const t0 = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + duracao + 0.02);
  } catch (e){
    /* navegador sem suporte: ignora silenciosamente */
  }
}

/* =========================================================
   5. MONTAGEM DO JOGO
   ========================================================= */
function montarBaralho(){
  const selecionados = embaralhar(PARES).slice(0, TOTAL_PARES);
  const cartas = [];

  selecionados.forEach(par => {
    cartas.push({ parId: par.id, tipo: "expressao",  texto: par.expressao });
    cartas.push({ parId: par.id, tipo: "alternativa", texto: par.alternativa });
  });

  return embaralhar(cartas);
}

function renderizarTabuleiro(){
  board.innerHTML = "";

  baralho.forEach((carta, indice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "carta";
    btn.dataset.par = carta.parId;
    btn.dataset.tipo = carta.tipo;
    btn.dataset.indice = String(indice);
    btn.setAttribute("aria-label", "Carta virada para baixo");

    const rotulo = carta.tipo === "expressao" ? "Expressão" : "Diga assim";

    btn.innerHTML = `
      <div class="carta-inner">
        <div class="face frente">
          <span class="simbolo" aria-hidden="true">◆</span>
        </div>
        <div class="face verso ${carta.tipo}">
          <span class="rotulo">${rotulo}</span>
          <span class="texto">${carta.texto}</span>
        </div>
      </div>`;

    btn.addEventListener("click", aoClicarCarta);
    board.appendChild(btn);
  });
}

/* =========================================================
   6. LÓGICA DO JOGO
   ========================================================= */
function iniciarCronometro(){
  if (timerId) return;
  timerId = setInterval(() => {
    segundos++;
    hudTempo.textContent = formatarTempo(segundos);
  }, 1000);
}

function atualizarHud(){
  hudPares.textContent = `${acertos} / ${TOTAL_PARES}`;
  hudJogadas.textContent = String(jogadas);
  hudPrecisao.textContent = jogadas ? Math.round((acertos / jogadas) * 100) + "%" : "—";
  hudTempo.textContent = formatarTempo(segundos);
  barraProgresso.style.width = ((acertos / TOTAL_PARES) * 100) + "%";
}

function aoClicarCarta(evento){
  const carta = evento.currentTarget;

  if (bloqueado) return;
  if (carta.classList.contains("virada")) return;
  if (carta.classList.contains("combinada")) return;

  iniciarCronometro();

  carta.classList.add("virada");
  carta.setAttribute("aria-label", descreverCarta(carta));
  tocar(520, 0.09, "triangle", 0.05);

  if (!primeiraCarta){
    primeiraCarta = carta;
    return;
  }

  segundaCarta = carta;
  jogadas++;
  atualizarHud();
  conferirPar();
}

function descreverCarta(carta){
  const texto = carta.querySelector(".texto").textContent;
  return carta.dataset.tipo === "expressao"
    ? `Expressão: ${texto}`
    : `Alternativa respeitosa: ${texto}`;
}

function conferirPar(){
  const a = primeiraCarta;
  const b = segundaCarta;

  /* ---- ACERTO ---- */
  if (a.dataset.par === b.dataset.par){
    a.classList.add("combinada");
    b.classList.add("combinada");

    primeiraCarta = null;
    segundaCarta = null;
    acertos++;

    atualizarHud();
    tocar(660, 0.13, "sine", 0.07);
    setTimeout(() => tocar(990, 0.16, "sine", 0.06), 95);

    const par = PARES.find(p => p.id === a.dataset.par);
    if (par && !paresAprendidos.some(p => p.id === par.id)){
      paresAprendidos.push(par);
    }
    mostrarDescoberta(par);

    if (acertos === TOTAL_PARES){
      setTimeout(finalizar, 750);
    }
    return;
  }

  /* ---- ERRO ---- */
  bloqueado = true;
  a.classList.add("erro");
  b.classList.add("erro");
  tocar(190, 0.22, "sawtooth", 0.045);

  setTimeout(() => {
    a.classList.remove("virada", "erro");
    b.classList.remove("virada", "erro");
    a.setAttribute("aria-label", "Carta virada para baixo");
    b.setAttribute("aria-label", "Carta virada para baixo");
    primeiraCarta = null;
    segundaCarta = null;
    bloqueado = false;
  }, ESPERA_ERRO);
}

/* =========================================================
   7. PAINEL DE DESCOBERTAS
   ========================================================= */
function mostrarDescoberta(par){
  if (!par) return;

  descoberta.innerHTML = `
    <div class="descoberta">
      <p class="d-exp">“${par.expressao}”</p>
      <p class="d-seta">▼ diga assim ▼</p>
      <p class="d-alt">${par.alternativa}</p>

      <div class="bloco">
        <h3>O que significa</h3>
        <p>${par.significado}</p>
      </div>

      <div class="bloco">
        <h3>Por que é problemático</h3>
        <p>${par.porque}</p>
      </div>

      <div class="bloco">
        <h3>Como dizer melhor</h3>
        <p>${par.dica}</p>
      </div>
    </div>`;
}

/* =========================================================
   8. FIM DE JOGO
   ========================================================= */
function finalizar(){
  clearInterval(timerId);
  timerId = null;

  const precisao = jogadas ? Math.round((acertos / jogadas) * 100) : 0;

  document.getElementById("fim-stats").innerHTML = `
    <div class="fim-stat"><b>${formatarTempo(segundos)}</b><span>Tempo</span></div>
    <div class="fim-stat"><b>${jogadas}</b><span>Jogadas</span></div>
    <div class="fim-stat"><b>${precisao}%</b><span>Precisão</span></div>
  `;

  document.getElementById("fim-lista").innerHTML = paresAprendidos.map(p => `
    <li>
      <span class="fim-exp">${p.expressao}</span>
      <span class="fim-seta">→</span>
      <span class="fim-alt">${p.alternativa}</span>
    </li>
  `).join("");

  modalFim.classList.add("aberto");

  /* pequena melodia de conclusão */
  [523, 659, 784, 1047].forEach((f, i) => {
    setTimeout(() => tocar(f, 0.22, "sine", 0.06), i * 130);
  });
}

/* =========================================================
   9. REINÍCIO
   ========================================================= */
function novoJogo(){
  clearInterval(timerId);
  timerId = null;

  baralho = montarBaralho();
  primeiraCarta = null;
  segundaCarta = null;
  bloqueado = false;

  jogadas = 0;
  acertos = 0;
  segundos = 0;
  paresAprendidos = [];

  modalFim.classList.remove("aberto");

  descoberta.innerHTML =
    '<div class="vazio">Vire duas cartas e encontre um par para ver a explicação.</div>';

  renderizarTabuleiro();
  atualizarHud();
}

/* =========================================================
   10. EVENTOS
   ========================================================= */
btnReiniciar.addEventListener("click", novoJogo);
btnJogarNovamente.addEventListener("click", novoJogo);
btnFecharFim.addEventListener("click", () => modalFim.classList.remove("aberto"));

btnSom.addEventListener("click", () => {
  somLigado = !somLigado;
  btnSom.textContent = somLigado ? "🔊 Som" : "🔇 Som";
  btnSom.setAttribute("aria-pressed", String(somLigado));
  if (somLigado) tocar(660, 0.1, "sine", 0.05);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalFim.classList.contains("aberto")){
    modalFim.classList.remove("aberto");
  }
});

/* =========================================================
   11. START
   ========================================================= */
novoJogo();
