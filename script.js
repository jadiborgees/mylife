const D = DADOS;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const txt = (s, v) => $$(s).forEach(e => (e.textContent = v));
const img = (s, v) => $$(s).forEach(e => (e.src = v));

/* ---------- preencher dados ---------- */
txt(".quem", D.quemFez);
txt(".nomes", `${D.quemFez} e ${D.nomeDela}`);
txt(".nomes-e", `${D.quemFez} & ${D.nomeDela}`);
txt(".frase-musica", D.musica.frase);
txt(".nome-musica", D.musica.nome);
txt(".artista", D.musica.artista);
txt(".mensagem", D.mensagem);
txt(".titulo-saudades", D.saudades.titulo);
txt(".texto-saudades", D.saudades.texto);
txt(".frase-ceu", `"${D.fraseCeu}"`);
txt(".titulo-roleta", D.roleta.titulo);
txt(".frase-palavra", `"${D.fraseDaPalavra}"`);
txt(".titulo-data", D.dataEspecial.titulo);
txt(".data-especial", D.dataEspecial.data);
img(".player__capa", D.fotoCapa);
img(".foto-casal", D.fotoCasal);
img(".foto-final", D.fotoFinal);

const inicio = new Date(D.juntosDesde);
txt(".desde", `Juntas desde ${inicio.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}`);

$(".momentos").innerHTML = D.momentos
  .map(m => `<div class="momento"><img src="${m.foto}" alt="">${m.data ? `<b>${m.data}</b>` : ""}<p>${m.legenda}</p></div>`)
  .join("") +
  `<div class="momento"><label class="add-foto">
     <input type="file" accept="image/*" id="inputFoto" hidden>
     <img id="fotoEncontro" alt="">
     <span class="add-foto__txt">＋<br>Adicionar foto</span>
   </label><p>Nosso próximo encontro</p></div>`;
/* carrossel: ponto ativo, foto em destaque e troca automática */
(function () {
  const box = $(".momentos"), itens = $$(".momento", box);
  box.insertAdjacentHTML("afterend", `<div class="pontos">${itens.map(() => "<i></i>").join("")}</div>`);
  const pontos = $$(".pontos i");
  let atualM = 0, auto;
  const marca = i => { atualM = i; itens.forEach((m, k) => m.classList.toggle("atual", k === i)); pontos.forEach((p, k) => p.classList.toggle("on", k === i)); };
  const vai = i => box.scrollTo({ left: itens[i].offsetLeft - (box.clientWidth - itens[i].clientWidth) / 2 });
  box.addEventListener("scroll", () => {
    const meio = box.scrollLeft + box.clientWidth / 2;
    let melhor = 0;
    itens.forEach((m, k) => { if (Math.abs(m.offsetLeft + m.clientWidth / 2 - meio) < Math.abs(itens[melhor].offsetLeft + itens[melhor].clientWidth / 2 - meio)) melhor = k; });
    marca(melhor);
  }, { passive: true });
  pontos.forEach((p, k) => (p.onclick = () => { vai(k); reinicia(); }));
  itens.forEach((m, k) => (m.onclick = () => { vai(k); reinicia(); }));
  const reinicia = () => { clearInterval(auto); auto = setInterval(() => vai((atualM + 1) % itens.length), 4000); };
  box.addEventListener("touchstart", reinicia, { passive: true });
  marca(0); reinicia();
})();
$(".polaroids").innerHTML = (D.saudades.fotos || D.momentos.map(m => m.foto)).map(f => `<img src="${f}" alt="">`).join("");

/* ---------- contador ---------- */
function contar() {
  const agora = new Date();
  let a = agora.getFullYear() - inicio.getFullYear();
  let m = agora.getMonth() - inicio.getMonth();
  let d = agora.getDate() - inicio.getDate();
  if (d < 0) { m--; d += new Date(agora.getFullYear(), agora.getMonth(), 0).getDate(); }
  if (m < 0) { a--; m += 12; }
  let ms = (agora - inicio) % 86400000;
  if (ms < 0) ms += 86400000;
  const h = Math.floor(ms / 3600000), mi = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  [["cAnos", a], ["cMeses", m], ["cDias", d], ["cHoras", h], ["cMin", mi], ["cSeg", s]]
    .forEach(([id, v]) => ($("#" + id).textContent = Math.max(0, v)));
}
contar(); setInterval(contar, 1000);

/* ---------- próximo encontro (último item do carrossel) ---------- */
(function () {
  // a foto adicionada fica salva no navegador de quem adicionou
  const CHAVE = "fotoProximoEncontro";
  const fotoEl = $("#fotoEncontro"), box = $(".add-foto");
  const mostra = src => { fotoEl.src = src; box.classList.add("tem"); };
  try { const salva = localStorage.getItem(CHAVE); if (salva) mostra(salva); } catch (e) {}
  $("#inputFoto").onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const im = new Image();
    im.onload = () => {
      const r = Math.min(1, 900 / Math.max(im.width, im.height));
      const c = document.createElement("canvas");
      c.width = im.width * r; c.height = im.height * r;
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      const src = c.toDataURL("image/jpeg", 0.85);
      mostra(src);
      try { localStorage.setItem(CHAVE, src); } catch (e) {}
      URL.revokeObjectURL(im.src);
    };
    im.src = URL.createObjectURL(f);
  };
})();

/* ---------- estações (hemisfério sul) ---------- */
function estacao(dt) {
  const n = (dt.getMonth() + 1) * 100 + dt.getDate();
  if (n >= 1221 || n < 320) return "Verão";
  if (n < 621) return "Outono";
  if (n < 923) return "Inverno";
  return "Primavera";
}
const meses = (new Date() - inicio) / (1000 * 60 * 60 * 24 * 30.44);
$("#estacoes").innerHTML = `O nosso amor começou ${estacao(inicio) === "Primavera" ? "na" : "no"} <b>${estacao(inicio)}</b> e já durou <b>${Math.max(1, Math.floor(meses / 3))} estações</b>`;

/* ---------- música (player estilo Spotify) ---------- */
const audio = $("#audio");
const usaSpotify = !!D.musica.spotify;
const fmt = t => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00");
const btnPlay = $("#btnPlay");
let tocando = false, duracao = 0, ctrl = null, jaTocou = false, reiniciando = false;
const atualiza = (pos, dur) => {
  duracao = dur || duracao;
  $("#tAtual").textContent = fmt(pos);
  $("#tTotal").textContent = fmt(duracao);
  const pc = duracao ? (pos / duracao) * 100 + "%" : "0";
  $(".barra__fill").style.width = pc;
  $(".mini__barra i").style.width = pc;
};
const setBotao = () => {
  btnPlay.textContent = tocando ? "❚❚" : "▶";
  $("#miniPlay").textContent = tocando ? "❚❚" : "▶";
  $("#mini").classList.toggle("on", tocando || jaTocou);
};

$(".mini img").src = D.fotoCapa;
$(".mini b").textContent = D.musica.nome;
$(".mini small").textContent = D.musica.artista;

if (usaSpotify) {
  // player oficial do Spotify escondido, controlado pelos botões do site
  document.body.insertAdjacentHTML("beforeend", '<div id="spotifyOculto"><div id="spotifyEmbed"></div></div>');
  window.onSpotifyIframeApiReady = API => {
    API.createController($("#spotifyEmbed"), { uri: `spotify:track:${D.musica.spotify}`, width: 300, height: 80 }, c => {
      ctrl = c;
      c.addListener("playback_update", e => {
        const { isPaused, position, duration } = e.data;
        // quando a música termina, começa de novo
        const acabou = duration > 0 && position >= duration - 300;
        if (acabou && !reiniciando) {
          reiniciando = true;
          setTimeout(() => { c.seek(0); c.resume(); reiniciando = false; }, 300);
        }
        tocando = !isPaused || reiniciando; setBotao();
        atualiza(position / 1000, duration / 1000);
      });
    });
  };
  const sc = document.createElement("script");
  sc.src = "https://open.spotify.com/embed/iframe-api/v1"; sc.async = true;
  document.body.appendChild(sc);
} else {
  audio.src = D.musica.arquivo;
  audio.addEventListener("loadedmetadata", () => atualiza(0, audio.duration));
  audio.addEventListener("timeupdate", () => atualiza(audio.currentTime, audio.duration));
  audio.addEventListener("play", () => { tocando = true; setBotao(); });
  audio.addEventListener("pause", () => { tocando = false; setBotao(); });
}
const tocar = () => (usaSpotify ? (ctrl && ((jaTocou = true), ctrl.play())) : audio.play().catch(() => {}));
btnPlay.onclick = () => {
  if (usaSpotify) {
    if (!ctrl) return;
    if (!jaTocou) { jaTocou = true; return ctrl.play(); }
    return ctrl.togglePlay();
  }
  audio.paused ? tocar() : audio.pause();
};
$(".barra").onclick = e => {
  const r = e.currentTarget.getBoundingClientRect(), p = (e.clientX - r.left) / r.width;
  if (usaSpotify) ctrl?.seek(p * duracao);
  else if (audio.duration) audio.currentTime = p * audio.duration;
};
$("#miniPlay").onclick = () => btnPlay.click();
$$(".controles span")[1].onclick = () => (usaSpotify ? ctrl?.seek(0) : (audio.currentTime = 0));

const mostrar = id => { $$(".tela").forEach(t => t.classList.remove("ativa")); $("#" + id).classList.add("ativa"); scrollTo(0, 0); };
$("#btnAbrir").onclick = () => { mostrar("principal"); tocar(); };
$("#btnMsg").onclick = e => {
  const aberta = $(".mensagem").classList.toggle("aberta");
  e.target.textContent = aberta ? "Esconder Mensagem" : "Mostrar Mensagem";
};

/* ---------- wrapped (stories) ---------- */
const stories = $$(".story");
const DURACAO = { abertura: 5000, numeros: 9000, saudades: ((D.saudades.fotos || D.momentos).length) * 2200 + 600, ceu: 9000 };
const INTERATIVO = ["quiz", "jornada", "roleta", "palavra", "final"];
$(".barras").innerHTML = stories.map(() => "<i></i>").join("");
const barras = $$(".barras i");
let atual = 0, raf, tInicio;

function abrirStory(i) {
  if (i < 0) i = 0;
  if (i >= stories.length) return mostrar("principal");
  atual = i;
  stories.forEach((s, k) => s.classList.toggle("ativa", k === i));
  barras.forEach((b, k) => b.style.setProperty("--p", k < i ? "100%" : "0%"));
  const tipo = stories[i].dataset.tipo;
  $("#wrapped").toggleAttribute("data-interativo", ["quiz", "jornada", "palavra", "final"].includes(tipo));
  cancelAnimationFrame(raf);
  if (tipo === "saudades") iniciarPolaroids();
  if (tipo === "numeros") iniciarNumeros();
  trocaMusica(tipo === "final");
  if (tipo === "quiz") { const ig = $("#ingressos"); ig.classList.remove("entra"); void ig.offsetWidth; ig.classList.add("entra"); }
  if (tipo === "ceu") iniciarCeu();
  if (INTERATIVO.includes(tipo)) return barras[i].style.setProperty("--p", "100%");
  tInicio = performance.now();
  const dur = DURACAO[tipo];
  const passo = t => {
    const p = Math.min(1, (t - tInicio) / dur);
    barras[i].style.setProperty("--p", p * 100 + "%");
    p < 1 ? (raf = requestAnimationFrame(passo)) : abrirStory(i + 1);
  };
  raf = requestAnimationFrame(passo);
}
/* card retrospectiva */
(function () {
  const ini = new Date(D.juntosDesde), ag = new Date();
  let a = ag.getFullYear() - ini.getFullYear(), m = ag.getMonth() - ini.getMonth(), d = ag.getDate() - ini.getDate();
  if (d < 0) { m--; d += new Date(ag.getFullYear(), ag.getMonth(), 0).getDate(); }
  if (m < 0) { a--; m += 12; }
  const min = Math.floor((ag - ini) / 60000).toLocaleString("pt-BR");
  const txt = `✦ ${a} ANOS, ${m} MESES E ${d} DIAS ✦ ${min} MINUTOS JUNTAS `;
  $("#retroFaixa").textContent = txt.repeat(6);
  $("#retroCap").textContent = `${stories.length} CAPÍTULOS`;
  $(".vinil__foto").src = D.fotoCasal;
})();
$("#btnWrapped").onclick = () => { mostrar("wrapped"); abrirStory(0); };
$("#btnFechar").onclick = () => { trocaMusica(false); cancelAnimationFrame(raf); mostrar("principal"); };
$(".toque.dir").onclick = () => abrirStory(atual + 1);
$(".toque.esq").onclick = () => abrirStory(atual - 1);
$$("[data-proximo]").forEach(b => (b.onclick = () => abrirStory(atual + 1)));

/* troca de música na tela final */
let musicaAtual = "principal";
function trocaMusica(final) {
  const mf = D.musicaFinal;
  if (!mf || !ctrl || !usaSpotify) return;
  const quer = final ? "final" : "principal";
  if (quer === musicaAtual) return;
  musicaAtual = quer;
  const m = final ? mf : { spotify: D.musica.spotify, nome: D.musica.nome, artista: D.musica.artista };
  ctrl.loadUri(`spotify:track:${m.spotify}`);
  ctrl.play(); jaTocou = true;
  $(".mini b").textContent = m.nome; $(".mini small").textContent = m.artista;
}
if (D.musicaFinal) $("#finMusica").textContent = `${D.musicaFinal.nome} · ${D.musicaFinal.artista}`;
$("#coracoesFinal").innerHTML = Array.from({ length: 22 }, () =>
  `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * 6).toFixed(1)}s;animation-duration:${(5 + Math.random() * 4).toFixed(1)}s;font-size:${(10 + Math.random() * 18).toFixed(0)}px;opacity:${(0.2 + Math.random() * 0.5).toFixed(2)}">♥</i>`).join("");

/* abertura do wrapped */
txt(".ab__n1", D.quemFez); txt(".ab__n2", D.nomeDela);
img(".ab__img", D.fotoCasal);
$("#coracoes").innerHTML = Array.from({ length: 18 }, () =>
  `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * 6).toFixed(1)}s;animation-duration:${(5 + Math.random() * 4).toFixed(1)}s;font-size:${(10 + Math.random() * 18).toFixed(0)}px;opacity:${(0.25 + Math.random() * 0.5).toFixed(2)}">♥</i>`).join("");

/* quiz dos ingressos */
(function () {
  const MESES = ["JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"];
  const DIAS = ["DOMINGO","SEGUNDA","TERÇA","QUARTA","QUINTA","SEXTA","SÁBADO"];
  const certa = new Date(D.juntosDesde);
  const datas = [certa, ...(D.datasErradas || []).map(d => new Date(d + "T12:00:00"))];
  // embaralha mantendo a certa em posição aleatória
  const ordem = datas.map((d, i) => ({ d, certa: i === 0 })).sort(() => Math.random() - 0.5);
  const estilos = ["vermelho", "creme", "rosa"];
  const box = $("#ingressos");
  box.innerHTML = ordem.map((o, i) => `
    <button class="ingresso ${estilos[i % 3]}" data-certa="${o.certa}" style="--r:${[-2, 1.5, -1][i % 3]}deg">
      <div class="ingresso__main">
        <div class="ingresso__topo"><span>ESTREIA · ${D.quemFez.toUpperCase()} & ${D.nomeDela.toUpperCase()}</span><span>Nº ${1000 + Math.floor(Math.random() * 8999)}</span></div>
        <div class="ingresso__data"><b>${o.d.getDate()}</b><div><strong>${MESES[o.d.getMonth()]}</strong><small>${DIAS[o.d.getDay()]} · ${o.d.getFullYear()}</small></div></div>
      </div>
      <div class="ingresso__canhoto"><i>♥</i><b>2</b><small>ENTRADAS</small></div>
      <span class="carimbo">É ESSE!</span>
      <span class="carimbo carimbo--nao">NÃO FOI ESSE</span>
    </button>`).join("");
  $$(".ingresso", box).forEach((b, i) => {
    b.style.setProperty("--i", i);
    // inclina o ingresso seguindo o dedo/mouse
    b.addEventListener("pointermove", e => {
      if (box.classList.contains("fim")) return;
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      b.style.setProperty("--tx", `${(-y * 14).toFixed(1)}deg`);
      b.style.setProperty("--ty", `${(x * 18).toFixed(1)}deg`);
      b.style.setProperty("--brilho", `${(x + 0.5) * 100}%`);
      b.classList.add("mexendo");
    });
    b.addEventListener("pointerleave", () => { b.classList.remove("mexendo"); b.style.setProperty("--tx", "0deg"); b.style.setProperty("--ty", "0deg"); });
  });
  $$(".ingresso", box).forEach(b => (b.onclick = () => {
    if (box.classList.contains("fim")) return;
    if (b.dataset.certa !== "true") {
      b.classList.remove("erro"); void b.offsetWidth; b.classList.add("erro", "errado");
      navigator.vibrate?.(120);
      return;
    }
    navigator.vibrate?.([40, 40, 80]);
    box.classList.add("fim");
    b.classList.add("certo");
    $("#quizTitulo").innerHTML = "ACERTOU<br>EM <em>CHEIO.</em>";
    $("#quizDica").style.display = "none";
    const txt = certa.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
    $("#quizResp").innerHTML = `Foi em <b>${txt}</b>. O dia em que tudo mudou.`;
    $(".quiz").classList.add("acertou");
  }));
})();

/* amor em números */
function iniciarNumeros() {
  const dias = Math.floor((new Date() - new Date(D.juntosDesde)) / 86400000);
  const itens = [
    [dias, "dias lado a lado"],
    [Math.floor(dias / 7), "fins de semana"],
    [Math.floor(dias / 29.53), "luas cheias"],
    [Math.floor(dias / 91.31), "estações do ano"],
  ];
  const fmtN = n => n.toLocaleString("pt-BR");
  const faixa = itens.map(i => fmtN(i[0])).join("  ");
  $("#faixa1").textContent = $("#faixa2").textContent = (faixa + "  ").repeat(4);
  $("#numLista").innerHTML = itens.map(([n, t], k) => `<div class="num__linha" style="--d:${k * 0.35}s"><b data-n="${n}">0</b><span>${t}</span></div>`).join("");
  $$("#numLista b").forEach((b, k) => {
    const alvo = +b.dataset.n, t0 = performance.now() + k * 350, dur = 1400;
    const passo = t => {
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      b.textContent = fmtN(Math.round(alvo * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  });
}

/* nossa jornada: baralho de fotos */
(function () {
  const lista = D.momentos;
  $("#jorQtd").textContent = `${lista.length} MOMENTOS`;
  const bar = $("#baralho");
  bar.innerHTML = lista.map((m, i) => `
    <div class="carta" style="--z:${lista.length - i};--r:${[-4, 3, -2, 5, -3, 2][i % 6]}deg">
      <img src="${m.foto}" alt=""><p>${m.legenda}</p>
    </div>`).join("");
  let cartas = $$(".carta", bar), vistas = 0, y0 = null;
  const arruma = () => cartas.forEach((c, i) => {
    c.style.zIndex = cartas.length - i;
    c.style.visibility = i > 4 ? "hidden" : "visible";
    c.style.transform = i === 0 ? "rotate(0deg)" : `rotate(var(--r)) translate(${Math.min(i, 3) * 6}px, ${Math.min(i, 3) * -6}px) scale(${1 - Math.min(i, 3) * 0.03})`;
    c.classList.toggle("topo", i === 0);
  });
  const proxima = () => {
    const c = cartas.shift();
    c.classList.add("sai");
    setTimeout(() => { c.classList.remove("sai"); cartas.push(c); arruma(); }, 450);
    if (++vistas >= lista.length) $(".jor").classList.add("viu");
  };
  arruma();
  bar.addEventListener("click", proxima);
  bar.addEventListener("touchstart", e => (y0 = e.touches[0].clientY), { passive: true });
  bar.addEventListener("touchend", e => { if (y0 !== null && y0 - e.changedTouches[0].clientY > 40) { e.preventDefault(); proxima(); } y0 = null; });
})();

/* polaroids */
let polTimer;
function iniciarPolaroids() {
  const fotos = $$(".polaroids img");
  let k = 0;
  clearInterval(polTimer);
  const troca = () => {
    fotos.forEach((f, j) => {
      f.classList.toggle("on", j === k);
      if (j === k) f.style.transform = `rotate(${(Math.random() * 8 - 4).toFixed(1)}deg)`;
    });
    k = (k + 1) % fotos.length;
  };
  troca();
  polTimer = setInterval(troca, 2200);
}

/* céu estrelado com constelação */
function iniciarCeu() {
  const c = $("#ceu"), ctx = c.getContext("2d");
  const dpr = devicePixelRatio || 1;
  c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr;
  const W = c.width, H = c.height;
  // sempre o mesmo céu: estrelas com sorteio fixo e constelação em forma de coração
  let semente = 30092022;
  const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
  const estrelas = Array.from({ length: 140 }, () => ({ x: rnd() * W, y: rnd() * H, r: rnd() * 1.4 * dpr, f: rnd() * 6 }));
  const esc = Math.min(W, H) * 0.028, cx = W / 2, cy = H * 0.45;
  const pontos = [];
  for (let k = 0; k <= 12; k++) {
    const t = Math.PI * 2 * (k / 12);
    pontos.push({ x: cx + esc * 16 * Math.pow(Math.sin(t), 3), y: cy - esc * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) });
  }
  const frase = $(".frase-ceu");
  frase.classList.remove("on");
  setTimeout(() => frase.classList.add("on"), 2500);
  const t0 = performance.now();
  const desenha = t => {
    if (stories[atual].dataset.tipo !== "ceu") return;
    const s = (t - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    estrelas.forEach(e => {
      ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(s * 1.5 + e.f));
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
    const n = Math.min(pontos.length, s * 2.5);
    ctx.strokeStyle = "#ffffff99"; ctx.lineWidth = dpr; ctx.beginPath();
    for (let i = 0; i < n; i++) i ? ctx.lineTo(pontos[i].x, pontos[i].y) : ctx.moveTo(pontos[i].x, pontos[i].y);
    ctx.stroke();
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = "#fff"; ctx.shadowColor = "#fff"; ctx.shadowBlur = 10 * dpr;
      ctx.beginPath(); ctx.arc(pontos[i].x, pontos[i].y, 2.6 * dpr, 0, 7); ctx.fill();
    }
    ctx.shadowBlur = 0;
    requestAnimationFrame(desenha);
  };
  requestAnimationFrame(desenha);
}

/* roleta */
(function () {
  const c = $("#roleta"), ctx = c.getContext("2d"), op = D.roleta.opcoes, n = op.length, ang = (Math.PI * 2) / n;
  const cores = ["#e98aa8", "#d9608a"];
  ctx.translate(300, 300);
  op.forEach((o, i) => {
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.arc(0, 0, 295, i * ang - Math.PI / 2, (i + 1) * ang - Math.PI / 2);
    ctx.fillStyle = cores[i % 2]; ctx.fill();
    ctx.strokeStyle = "#fff6"; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.rotate(i * ang + ang / 2 - Math.PI / 2);
    ctx.fillStyle = "#fff"; ctx.font = "600 30px Montserrat"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(o, 270, 0); ctx.restore();
  });
  ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fillStyle = "#fff"; ctx.fill();
  let giro = 0, girando = false;
  $("#btnGirar").onclick = () => {
    if (girando) return;
    girando = true; $("#btnGirar").textContent = "Girando..."; $("#resultadoRoleta").classList.remove("on");
    const fixo = op.indexOf(D.roleta.resultado);
    const alvo = fixo >= 0 ? fixo : Math.floor(Math.random() * n);
    const atualMod = giro % 360;
    giro += 360 * 5 + (360 - atualMod) + (360 - (alvo + 0.5) * (360 / n));
    c.style.transform = `rotate(${giro}deg)`;
    setTimeout(() => {
      girando = false; $("#btnGirar").textContent = "Girar de novo";
      $("#resultadoRoleta").innerHTML = D.roleta.voucher
        ? `<span class="v-tag">🎟️ VOUCHER</span><b>${D.roleta.voucher}</b>${D.roleta.mensagem ? `<small>${D.roleta.mensagem}</small>` : ""}<em>válido para: ${D.nomeDela} ❤️</em>`
        : D.roleta.mensagem || `Hoje vamos: ${op[alvo]}! 🎉`;
      $("#resultadoRoleta").classList.add("on");
    }, 4600);
  };
})();

/* jogo da palavra */
(function () {
  const palavra = D.palavraSecreta.toUpperCase().normalize("NFD").replace(/[^A-Z]/g, "");
  const L = palavra.length, TENT = 6;
  $("#qtdLetras").textContent = L;
  const grade = $("#grade");
  grade.innerHTML = Array.from({ length: TENT }, () => `<div class="linha">${"<div class='celula'></div>".repeat(L)}</div>`).join("");
  const linhas = $$(".linha", grade);
  let linha = 0, letra = "", fim = false;
  const linhasTec = ["QWERTYUIOP", "ASDFGHJKL", "↵ZXCVBNM⌫"];
  $("#teclado").innerHTML = linhasTec.map(l => `<div>${[...l].map(k => `<button class="${"↵⌫".includes(k) ? "largo" : ""}" data-k="${k}">${k === "↵" ? "ENTER" : k}</button>`).join("")}</div>`).join("");
  const pinta = () => $$(".celula", linhas[linha]).forEach((c, i) => (c.textContent = letra[i] || ""));
  function tecla(k) {
    if (fim) return;
    if (k === "⌫") letra = letra.slice(0, -1);
    else if (k === "↵") {
      if (letra.length !== L) return;
      const cel = $$(".celula", linhas[linha]);
      const resto = [...palavra];
      const res = [...letra].map((ch, i) => (ch === palavra[i] ? ((resto[i] = null), "certa") : null));
      [...letra].forEach((ch, i) => {
        if (res[i]) return;
        const j = resto.indexOf(ch);
        res[i] = j >= 0 ? ((resto[j] = null), "quase") : "errada";
      });
      res.forEach((r, i) => setTimeout(() => {
        cel[i].classList.add(r);
        const b = $(`[data-k="${letra[i]}"]`);
        if (b && r === "certa") b.style.background = "#3aaa35";
        else if (b && r === "quase" && b.style.background !== "rgb(58, 170, 53)") b.style.background = "#c9a227";
        else if (b && r === "errada") b.style.background = "#3a3a3a";
      }, i * 120));
      const acertou = letra === palavra;
      setTimeout(() => {
        if (acertou || linha === TENT - 1) ganhar();
        else { linha++; letra = ""; }
      }, L * 120 + 200);
      if (acertou || linha === TENT - 1) fim = true;
      return;
    } else if (letra.length < L) letra += k;
    pinta();
  }
  function ganhar(revelou) {
    fim = true;
    $("#tituloVitoria").textContent = revelou || letra !== palavra ? D.tituloRevelar || "A palavra era" : "Parabéns! 🎉";
    $("#btnRevelar").style.display = "none";
    $("#palavraFinal").innerHTML = [...palavra].map(c => `<div class="celula certa">${c}</div>`).join("");
    grade.style.display = "none"; $("#teclado").style.display = "none";
    $("#vitoria").classList.add("on");
  }
  $("#btnRevelar").onclick = () => ganhar(true);
  $("#teclado").onclick = e => { const k = e.target.dataset.k; if (k) tecla(k); };
  addEventListener("keydown", e => {
    if (stories[atual]?.dataset.tipo !== "palavra") return;
    if (e.key === "Enter") tecla("↵");
    else if (e.key === "Backspace") tecla("⌫");
    else if (/^[a-z]$/i.test(e.key)) tecla(e.key.toUpperCase());
  });
})();

/* compartilhar */
$("#btnCompartilhar").onclick = () => {
  if (navigator.share) navigator.share({ title: "Nosso Wrapped ❤️", url: location.href }).catch(() => {});
  else $("#btnCopiar").click();
};
$("#btnCopiar").onclick = () => navigator.clipboard?.writeText(location.href).then(() => ($("#btnCopiar").textContent = "Link copiado! ✓"));
