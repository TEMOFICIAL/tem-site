// Movimento e interação do site. Sem bibliotecas, sem rastreamento, nada sai do navegador.
const $ = (s, em = document) => em.querySelector(s);
const $$ = (s, em = document) => [...em.querySelectorAll(s)];
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)');
const temMouse = matchMedia('(hover: hover) and (pointer: fine)');
const telaLarga = matchMedia('(min-width: 821px)');

/* ── Cabeçalho: fundo desfocado ao rolar e parallax do celular (só com mouse) ── */
const topo = $('.topo');
const celular = $('.abertura-c');
let quadro = 0;
function aoRolar() {
  quadro = 0;
  const y = scrollY;
  topo.classList.toggle('rolou', y > 8);
  if (!celular) return;
  const parado = menosMovimento.matches || !temMouse.matches || !telaLarga.matches;
  if (parado) celular.style.transform = '';
  else if (y < 1200) celular.style.transform = `translate3d(0, ${(y * 0.09).toFixed(1)}px, 0)`;
}
addEventListener('scroll', () => { quadro ||= requestAnimationFrame(aoRolar); }, { passive: true });
aoRolar();

/* ── Menu do celular ── */
const botaoMenu = $('.menu-b');
function abreMenu(abrir) {
  botaoMenu.setAttribute('aria-expanded', abrir);
  botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}
botaoMenu.addEventListener('click', () => abreMenu(botaoMenu.getAttribute('aria-expanded') !== 'true'));
$('.menu-l').addEventListener('click', (e) => { if (e.target.closest('a')) abreMenu(false); });
document.addEventListener('click', (e) => { if (!e.target.closest('.menu')) abreMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') { abreMenu(false); botaoMenu.focus(); }
});

/* ── Link da seção atual em destaque ── */
const links = $$('.menu-l a[href^="#"]');
if (links.length) {
  const vigia = new IntersectionObserver((itens) => itens.forEach((it) => {
    const a = links.find((l) => l.hash === `#${it.target.id}`);
    if (it.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54% 0px' });
  links.forEach((l) => vigia.observe($(l.hash)));
}

/* ── A tela Início aparece duas vezes, mas é escrita uma vez só no HTML ── */
$$('[data-copia]').forEach((destino) => {
  const origem = document.getElementById(destino.dataset.copia);
  destino.innerHTML = origem.innerHTML;
  destino.setAttribute('role', 'img');
  destino.setAttribute('aria-label', origem.getAttribute('aria-label'));
});

/* ── Reveal: uma janela sobe e abre de baixo para cima (só transform) ── */
if (!menosMovimento.matches) {
  const mostra = new IntersectionObserver((itens) => itens.forEach((it) => {
    if (!it.isIntersecting) return;
    mostra.unobserve(it.target);
    const janela = it.target.firstElementChild;
    janela.classList.add('vai');
    setTimeout(() => janela.classList.add('fim'), 850);
  }), { rootMargin: '0px 0px -10% 0px' });
  const abaixo = $$('.rv').filter((el) => el.getBoundingClientRect().top > innerHeight * 0.92);
  abaixo.forEach((el) => {
    const janela = document.createElement('div');
    janela.className = 'rv-j';
    janela.append(...el.children);
    el.append(janela);
    mostra.observe(el);
  });
  addEventListener('beforeprint', () => $$('.rv-j').forEach((j) => j.classList.add('vai', 'fim')));
}

/* ── Números que contam de 0 até o valor escrito no HTML ── */
function conta(el) {
  if (el.dataset.pronto || menosMovimento.matches) return;
  el.dataset.pronto = '1';
  const texto = el.textContent;
  const [numero] = texto.match(/[\d.]+(?:,\d+)?/);
  const casas = (numero.split(',')[1] || '').length;
  const fim = Number(numero.replace(/\./g, '').replace(',', '.'));
  const inicio = performance.now();
  const passo = (agora) => {
    const t = Math.min(1, Math.max(0, (agora - inicio) / 600));
    const valor = fim * (1 - (1 - t) ** 3);
    el.textContent = t < 1 ? texto.replace(numero, valor.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })) : texto;
    if (t < 1) requestAnimationFrame(passo);
  };
  passo(inicio);
}

/* ── Pulse do botão tocado ── */
function pulse(el) {
  if (menosMovimento.matches || !el.animate) return;
  el.animate([{ scale: 1 }, { scale: 1.05 }, { scale: 1 }], { duration: 320, easing: 'ease-out' });
}
const deslize = (grupo, i) => { $('.glide-p', grupo).className = `glide-p p${i}`; };

/* ── Demonstração "Será que tem?" ── */
const demo = $('.demo .glide');
if (demo) {
  const botoes = $$('button', demo);
  const pilhas = $$('.demo .pilha');
  botoes.forEach((b, i) => b.addEventListener('click', () => {
    botoes.forEach((x) => x.setAttribute('aria-pressed', x === b));
    deslize(demo, i);
    pulse(b);
    pilhas.forEach((p) => [...p.children].forEach((x, n) => x.classList.toggle('on', n === i)));
    $('.demo [role=status]').textContent = pilhas[0].children[i].textContent + ' ' + [...pilhas[1].children[i].children].map((x) => x.textContent.replace(/\.$/, '')).join('. ') + '.';
  }));
}

/* ── Abas "Por dentro do app" ── */
const abas = $('.abas');
if (abas) {
  const botoes = $$('button', abas);
  const paineis = $$('.painel');
  const trilho = $('.trilho');
  let atual = 0;
  let rolandoAte = 0;
  const marca = (i) => {
    atual = i;
    botoes.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
    paineis.forEach((p, n) => p.classList.toggle('on', n === i));
    deslize(abas, i);
    $$('[data-conta]', paineis[i]).forEach(conta);
  };
  const vai = (i) => {
    marca(i);
    if (telaLarga.matches) return;
    rolandoAte = performance.now() + 700;
    const p = paineis[i];
    trilho.scrollTo({ left: p.offsetLeft - (trilho.clientWidth - p.offsetWidth) / 2, behavior: menosMovimento.matches ? 'auto' : 'smooth' });
  };
  botoes.forEach((b, i) => {
    b.addEventListener('click', () => { vai(i); pulse(b); });
    b.addEventListener('keydown', (e) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: botoes.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      const alvo = (n + botoes.length) % botoes.length;
      vai(alvo);
      botoes[alvo].focus({ preventScroll: true });
    });
  });
  // Ao arrastar no celular, a aba acompanha a tela que ficou no centro.
  let espera = 0;
  trilho.addEventListener('scroll', () => {
    espera ||= requestAnimationFrame(() => {
      espera = 0;
      if (telaLarga.matches || performance.now() < rolandoAte) return;
      const meio = trilho.scrollLeft + trilho.clientWidth / 2;
      const i = paineis.findIndex((p) => meio < p.offsetLeft + p.offsetWidth + 10);
      if (i >= 0 && i !== atual) marca(i);
    });
  }, { passive: true });
  telaLarga.addEventListener('change', () => { if (!telaLarga.matches) vai(atual); });
  new IntersectionObserver((itens, eu) => {
    if (!itens[0].isIntersecting) return;
    eu.disconnect();
    $$('[data-conta]', paineis[atual]).forEach(conta);
  }, { threshold: 0.25 }).observe($('.palco'));
}

/* ── Botão da lista de espera: brilho, pulse e efeito magnético (só com mouse) ── */
$$('[data-brilho]').forEach((b) => {
  const s = document.createElement('span');
  s.className = 'brilho';
  b.append(s);
});
$$('[data-lista]').forEach((b) => b.addEventListener('pointerdown', () => {
  if (menosMovimento.matches || !b.animate) return;
  pulse(b);
  b.animate([{ transform: 'scale(1)', opacity: 0.7 }, { transform: 'scale(1.08, 1.3)', opacity: 0 }], { duration: 500, easing: 'ease-out', pseudoElement: '::after' });
}));
$$('.ima').forEach((area) => {
  const b = area.firstElementChild;
  let x = 0; let y = 0; let px = 0; let py = 0; let id = 0;
  const passo = () => {
    x += (px - x) * 0.2; y += (py - y) * 0.2;
    const parou = Math.abs(px - x) + Math.abs(py - y) < 0.1;
    if (parou) { x = px; y = py; }
    b.style.translate = x || y ? `${x.toFixed(2)}px ${y.toFixed(2)}px` : '';
    id = parou ? 0 : requestAnimationFrame(passo);
  };
  const puxa = (nx, ny) => { px = nx; py = ny; id ||= requestAnimationFrame(passo); };
  area.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !temMouse.matches || menosMovimento.matches) return;
    const r = area.getBoundingClientRect();
    puxa(((e.clientX - r.left) / r.width - 0.5) * 18, ((e.clientY - r.top) / r.height - 0.5) * 12);
  });
  area.addEventListener('pointerleave', () => puxa(0, 0));
});

/* ── Coração "Curti a ideia": guarda só neste navegador, sem servidor ── */
const curti = $('.curti');
if (curti) {
  const CHAVE = 'tem-curti';
  const aviso = $('.curti-s');
  const mostra = (sim) => {
    curti.setAttribute('aria-pressed', sim);
    aviso.textContent = sim ? 'Valeu! 1 curtida sua, guardada só neste navegador.' : '';
  };
  try { if (localStorage.getItem(CHAVE)) mostra(true); } catch { /* navegador sem armazenamento */ }
  curti.addEventListener('click', () => {
    const sim = curti.getAttribute('aria-pressed') !== 'true';
    mostra(sim);
    curti.classList.remove('enche');
    if (sim) { curti.getBoundingClientRect(); curti.classList.add('enche'); pulse($('svg', curti)); }
    try { if (sim) localStorage.setItem(CHAVE, '1'); else localStorage.removeItem(CHAVE); } catch { /* idem */ }
  });
}

// Faz o "press" dos cartões funcionar no toque do iPhone.
document.addEventListener('touchstart', () => {}, { passive: true });
