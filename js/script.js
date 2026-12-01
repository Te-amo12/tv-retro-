/* Orquestador: datos, escenas vintage, árbol de Navidad, galería y persistencia. */

const DATOS = {
  desde: '2026-11-15T00:00:00-05:00',
  clave: '1511',
  carta: [
    'Amor:',
    'Hoy empieza diciembre y quise que lo primero que abrieras fuera algo mío.',
    'No es una memoria llena de archivos: es un rincón donde guardé lo que siento, para que entres cuando quieras.',
    'Que este mes y esta Navidad nos acerquen un poquito más. Yo ya estoy contando.',
    'Te amo. Con cariño, B.'
  ],
  notitas: [
    'Recordatorio: te ves bonita incluso recién levantada.',
    'Pendiente: darte el abrazo más largo de esta Navidad.',
    'Importante: toma agüita y abrígate del frío.',
    'Nota para mí: nunca dejar de cuidarte.'
  ],
  dibujos: [
    {
      src: 'img/foto1.jpg',
      pie: 'Así te digo: mi amor ♡',
      detras: 'Aunque pasen los días y cambien los meses, siempre vas a ser mi lugar favorito.'
    },
    {
      src: 'img/foto2.jpg',
      pie: 'Abrakadabra, abrigaditos juntos 🧣',
      detras: 'Promesa de diciembre: compartir bufanda, risas y todo lo bonito que venga.'
    }
  ],
  deseosNavidad: [
    '🎄 Deseo navideño #1: Que nunca nos falten excusas para vernos y reírnos juntos.',
    '❄️ Deseo navideño #2: Que cada día de diciembre te recuerde lo mucho que te quiero.',
    '✨ Deseo navideño #3: Que este cierre de año sea solo el comienzo de nuestra mejor historia.'
  ]
};

const $ = id => document.getElementById(id);
const al = (a, b) => a + Math.random() * (b - a);
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
const crear = (tag, clase = '', texto = '', padre) => {
  const e = Object.assign(document.createElement(tag), { className: clase, textContent: texto });
  padre?.append(e);
  return e;
};
const torcer = e => e.style.setProperty('--giro', al(-3, 3).toFixed(2) + 'deg');
const textos = (lista, nombre) => (Array.isArray(lista) ? lista : []).filter(t => typeof t === 'string' && t.trim());
const pasarA = id => document.querySelectorAll('.escena').forEach(s => s.classList.toggle('fuera', s.id !== id));

/* ===== Persistencia ===== */
const CLAVE = 'amor-diciembre-vintage';
const memoria = { leidas: [], cancion: null, fondo: 0, jardin: [], arbol: false };
try { Object.assign(memoria, JSON.parse(localStorage.getItem(CLAVE))); } catch {}
if (!Array.isArray(memoria.leidas)) memoria.leidas = [];
if (!Array.isArray(memoria.jardin)) memoria.jardin = [];
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch {} };

/* ===== Clima: copos de nieve y corazones suaves ===== */
function iniciarClima() {
  if (calma) return;
  const capaClima = $('clima');
  setInterval(() => {
    if (document.hidden) return;
    const esCorazon = Math.random() < 0.28;
    const copo = crear('span', 'copo' + (esCorazon ? ' corazon' : ''), esCorazon ? '♡' : '❄', capaClima);
    copo.style.left = al(0, 100) + 'vw';
    copo.style.fontSize = al(11, 21) + 'px';
    copo.style.opacity = al(0.45, 0.9);
    copo.style.setProperty('--deriva', al(-45, 45) + 'px');
    const duracion = al(6, 12);
    copo.style.animationDuration = duracion + 's';
    setTimeout(() => copo.remove(), duracion * 1000);
  }, 550);
}
iniciarClima();

/* ===== Escena 1: ramo de lirios ===== */
const lienzo = document.querySelector('#ramo canvas'), g = lienzo.getContext('2d');
let inicio = null, abierto = false, W, H, E;
const suave = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const azar = n => { const s = Math.sin(n * 91.7) * 43758.5; return s - Math.floor(s); };
function medir() {
  W = innerWidth; H = innerHeight;
  const d = Math.min(devicePixelRatio, 2);
  lienzo.width = W * d; lienzo.height = H * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  E = Math.min(W / 380, H / 660);
}
function hoja(largo, ancho, curva) {
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(largo * .25, -ancho, largo * .7, -ancho * .9 + curva * .4, largo, curva);
  g.bezierCurveTo(largo * .68, ancho * .8 + curva * .5, largo * .25, ancho * .75, 0, 0);
}
function degradado(largo, colores) {
  const f = g.createLinearGradient(0, 0, largo, 0);
  colores.forEach((c, i) => f.addColorStop(i / (colores.length - 1), c));
  return f;
}
function petalo(a, largo, ancho, curva, colores, n) {
  g.save();
  g.rotate(a);
  hoja(largo, ancho, curva);
  g.fillStyle = degradado(largo, colores);
  g.fill();
  g.strokeStyle = '#9e385b99';
  g.lineWidth = .9;
  g.stroke();
  g.strokeStyle = '#ad4066aa';
  g.lineWidth = .7;
  [-.35, 0, .35].forEach(s => {
    g.beginPath(); g.moveTo(largo * .08, 0);
    g.quadraticCurveTo(largo * .45, s * ancho, largo * (s ? .72 : .92), curva * (s ? .45 : .8) + s * ancho * .25);
    g.stroke();
  });
  g.fillStyle = '#872448';
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    g.arc(largo * (.18 + azar(n + i) * .34), (azar(n * 3 + i) - .5) * ancho * .7, .9, 0, 7);
    g.fill();
  }
  g.restore();
}
function lirio(x, y, tam, giro, abre, n) {
  if (abre <= 0) return;
  g.save();
  g.translate(x, y);
  g.rotate(giro);
  g.scale(.25 + abre * .75, (.25 + abre * .75) * .88);
  const apertura = .28 + abre * .72;
  const aire = i => calma ? 0 : Math.sin(performance.now() * .001 + n + i) * .05;
  const detras = ['#eedcb0', '#e385a6', '#cc5c84', '#e8a2bb'], delante = ['#f5ebd0', '#f7d2df', '#e88cab', '#f2b8cb'];
  [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6].forEach((a, i) =>
    petalo(-Math.PI / 2 + (a + Math.PI / 2) * apertura + aire(i), tam, tam * .25, (i - 1) * tam * .2, detras, n + i * 11));
  [Math.PI / 2, -Math.PI * 5 / 6, -Math.PI / 6].forEach((a, i) =>
    petalo(-Math.PI / 2 + Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2)) * apertura + aire(i + 3), tam * 1.04, tam * .34, (1 - i) * tam * .18, delante, n + 40 + i * 13));
  const largo = suave(abre * 1.6 - .6);
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * .3, l = tam * (.62 + azar(n + i) * .2 + (i === 3 ? .28 : 0)) * largo;
    const px = Math.cos(a) * l, py = Math.sin(a) * l;
    g.strokeStyle = i === 3 ? '#d4953b' : '#bfa34b';
    g.lineWidth = i === 3 ? 2.4 : 1.3;
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(px * .2, py * .8, px, py); g.stroke();
    if (!largo) continue;
    g.fillStyle = i === 3 ? '#e09a38' : '#9c4328';
    g.beginPath(); g.ellipse(px, py, i === 3 ? 3.4 : 4, i === 3 ? 3.4 : 1.8, a, 0, 7); g.fill();
  }
  g.restore();
}
function capullo(x, y, tam, giro, k) {
  if (k <= 0) return;
  g.save();
  g.translate(x, y);
  g.rotate(giro);
  g.scale(k, k);
  [[0, .2], [-.1, .13], [.1, .13]].forEach(([a, w]) => {
    g.save(); g.rotate(a); hoja(tam, tam * w, 0);
    g.fillStyle = degradado(tam, ['#a8ba6a', '#f2e3ce', '#ecc0c3']); g.fill();
    g.strokeStyle = '#a87c6099'; g.lineWidth = .8; g.stroke(); g.restore();
  });
  g.restore();
}
function pintar(ms) {
  if ($('ramo').classList.contains('fuera')) return;
  if (!abierto) inicio = ms;
  inicio ??= ms;
  const t = calma ? 9 : (ms - inicio) / 1000;
  const fondo = g.createRadialGradient(W / 2, H * .38, 20, W / 2, H * .45, H * .75);
  fondo.addColorStop(0, '#fdf6ed');
  fondo.addColorStop(1, '#f3d7dc');
  g.fillStyle = fondo;
  g.fillRect(0, 0, W, H);
  g.save();
  g.translate(W / 2, H * .64);
  g.scale(E, E);
  g.rotate(Math.sin(ms / 1100) * .012);
  const tallos = [[-100, -255, -20], [95, -270, 25], [0, -345, -6], [-52, -170, -30], [60, -165, 28], [-130, -335, -50], [128, -348, 48]];
  const crece = suave(t / 1.6);
  g.lineCap = 'round';
  tallos.forEach(([x, y, c], i) => {
    g.strokeStyle = i % 2 ? '#7b9649' : '#8fa858';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo((i - 3) * 3, 95);
    const mx = c * .4, my = y * .35;
    g.quadraticCurveTo(mx * crece, 95 + (my - 95) * crece, x * crece, 95 + (y - 95) * crece);
    g.stroke();
  });
  [[-2.55, 175, 24, 55], [-.6, 170, 24, -55], [-2.05, 190, 20, 30], [-1.1, 195, 20, -32], [-2.9, 130, 17, 45], [-.25, 135, 17, -45]]
    .forEach(([a, l, w, c], i) => {
      const k = suave((t - .5 - i * .1) / 1.4);
      if (!k) return;
      g.save(); g.translate(0, 20 - i * 7); g.rotate(a); hoja(l * k, w * k, c * k);
      g.fillStyle = degradado(l * k, ['#628236', '#9eb55c', '#d8dc86']); g.fill();
      g.strokeStyle = '#526e2c99'; g.lineWidth = 1; g.stroke();
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * k * .5, 0, l * k * .95, c * k * .9); g.stroke();
      g.restore();
    });
  capullo(-130, -335, 78, -2.15, suave((t - 1.2) / 1));
  capullo(128, -348, 82, -1.05, suave((t - 1.4) / 1));
  [[0, -345, 74, 0], [-100, -255, 80, -.5], [95, -270, 78, .55], [-52, -170, 70, -.85], [60, -165, 72, .8]]
    .forEach(([x, y, tam, giro], i) => lirio(x, y, tam, giro + Math.sin(ms / 900 + i) * .02, suave((t - 1.4 - i * .35) / 1.8), i * 100 + 1));
  g.fillStyle = '#de7e9f';
  [-1, 1].forEach(s => { g.save(); g.translate(0, 58); g.rotate(s < 0 ? Math.PI - .25 : .25); hoja(42 * crece, 17 * crece, 0); g.fill(); g.restore(); });
  g.strokeStyle = '#de7e9f'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(-22 * crece, 102); g.quadraticCurveTo(-4, 74, 0, 58); g.quadraticCurveTo(4, 74, 22 * crece, 102); g.stroke();
  g.fillStyle = '#c8567e'; g.beginPath(); g.arc(0, 58, 8 * crece, 0, 7); g.fill();
  g.restore();
  for (let i = 0; i < 12 && t > 3.5 && !calma; i++) {
    const y = (ms / (28 + i * 3) + azar(i) * H) % H;
    g.save(); g.translate(azar(i + 20) * W + Math.sin(ms / 900 + i) * 22, y); g.rotate(ms / 800 + i);
    hoja(11, 5, 2); g.fillStyle = '#e89bb699'; g.fill(); g.restore();
  }
  if (t > 3.8) document.querySelector('.dedica').classList.remove('fuera');
  requestAnimationFrame(pintar);
}
medir();
requestAnimationFrame(pintar);
addEventListener('resize', medir);

$('sobre').onclick = () => {
  const sobre = $('sobre');
  if (sobre.classList.contains('abriendo')) return;
  sobre.classList.add('abriendo');
  navigator.vibrate?.(30);
  setTimeout(() => { abierto = true; sobre.classList.add('abierto'); corazones(14); }, calma ? 0 : 1800);
};
$('seguir').onclick = () => pasarA('tele');

/* ===== Escena 2: televisor ===== */
let audio;
function bip(frecuencia, dura = .12, tipo = 'sine') {
  try {
    audio ??= new AudioContext();
    const o = audio.createOscillator(), v = audio.createGain();
    o.type = tipo; o.frequency.value = frecuencia;
    v.gain.setValueAtTime(.06, audio.currentTime);
    v.gain.exponentialRampToValueAtTime(.001, audio.currentTime + dura);
    o.connect(v).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + dura);
  } catch {}
}

const nieve = document.querySelector('.pantalla canvas').getContext('2d');
const grano = nieve.createImageData(96, 72);
const estatica = setInterval(() => {
  if ($('tele').classList.contains('fuera')) return;
  for (let i = 0; i < grano.data.length; i += 4) {
    grano.data[i] = grano.data[i + 1] = grano.data[i + 2] = 30 + Math.random() * 110;
    grano.data[i + 3] = 255;
  }
  nieve.putImageData(grano, 0, 0);
}, calma ? 1000 : 80);

const CANALES = ['sin señal ♡', 'canal 1: te extraño', 'canal 2: feliz diciembre, amor', 'canal 3: falta tu memoria ▼'];
let canal = 0, giroCanal = 0;
$('canal').onclick = () => {
  canal = (canal + 1) % CANALES.length;
  $('canal').style.rotate = (giroCanal += 55) + 'deg';
  document.querySelector('.mensaje').textContent = CANALES[canal];
  bip(260);
};

const usb = $('usb'), puerto = document.querySelector('.puerto');
let agarre = null, conectado = false;
const alPuerto = () => {
  const p = puerto.getBoundingClientRect(), u = usb.querySelector('.metal').getBoundingClientRect();
  return { x: p.left + p.width / 2 - (u.left + u.width / 2), y: p.bottom - 19 - u.top };
};
usb.onpointerdown = e => {
  if (conectado) return;
  usb.setPointerCapture(e.pointerId);
  agarre = { x: e.clientX, y: e.clientY };
  usb.classList.add('agarrado');
};
usb.onpointermove = e => {
  if (!agarre) return;
  usb.style.transform = `translate(${e.clientX - agarre.x}px, ${e.clientY - agarre.y}px)`;
  const d = alPuerto();
  puerto.classList.toggle('cerca', Math.hypot(d.x, d.y) < 80);
};
usb.onpointerup = usb.onpointercancel = e => {
  if (!agarre) return;
  const toque = Math.hypot(e.clientX - agarre.x, e.clientY - agarre.y) < 8;
  const d = alPuerto();
  agarre = null;
  usb.classList.remove('agarrado');
  if (toque || Math.hypot(d.x, d.y) < 80) return conectar();
  usb.style.transition = 'transform .6s var(--rebote)';
  usb.style.transform = '';
  setTimeout(() => usb.style.transition = '', 600);
};
usb.onclick = e => { if (!e.detail) conectar(); };

function conectar() {
  if (conectado) return;
  conectado = true;
  usb.classList.add('conectado');
  const actual = new DOMMatrix(getComputedStyle(usb).transform);
  const d = alPuerto();
  usb.style.transition = 'transform .7s var(--rebote)';
  usb.style.transform = `translate(${actual.m41 + d.x}px, ${actual.m42 + d.y}px)`;
  setTimeout(() => {
    puerto.classList.remove('cerca');
    puerto.classList.add('lleno');
    bip(520); setTimeout(() => bip(780, .16), 110);
    navigator.vibrate?.([40, 60, 40]);
    arrancar();
  }, 750);
}
function arrancar() {
  clearInterval(estatica);
  document.querySelector('.aparato').classList.add('encendida');
  const p = document.querySelector('.pantalla');
  p.replaceChildren();
  const texto = crear('p', '', 'memoria detectada ♡', p);
  const barra = crear('i', '', '', crear('div', 'barra', '', p));
  const porcentaje = crear('small', '', '0%', p);
  const pasos = ['memoria detectada ♡', 'copiando abrazos…', 'cargando canciones…', 'encendiendo luces…'];
  let n = 0;
  const carga = setInterval(() => {
    n += 2;
    barra.style.width = porcentaje.textContent = n + '%';
    texto.textContent = pasos[Math.min(3, Math.floor(n / 25))];
    if (n < 100) return;
    clearInterval(carga);
    texto.textContent = '¡hola, amor! ❤';
    bip(660, .3, 'triangle');
    setTimeout(() => pasarA('bloqueo'), 1300);
  }, 75);
}

/* ===== Tortuga Pixel ===== */
const COLOR = { n: '#2b1c22', v: '#8fd07a', o: '#4f9a62', b: '#ffffff', r: '#f28aab', d: '#d4557d' };
function pixel(filas) {
  const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', `0 0 ${filas[0].length} ${filas.length}`);
  s.setAttribute('class', 'pixel');
  filas.forEach((fila, y) => [...fila].forEach((c, x) => {
    if (!COLOR[c]) return;
    const r = document.createElementNS(NS, 'rect');
    Object.entries({ x, y, width: 1.03, height: 1.03, fill: COLOR[c] }).forEach(([k, v]) => r.setAttribute(k, v));
    s.append(r);
  }));
  return s;
}
const TORTU_PIXEL = [
  '.....nnnnnn.....', '....nvvvvvvn....', '...nvnvvvvnvn...', '...nvvvvvvvvn...',
  '..nnnrrnnrrnnn..', '.nonrrrrrrrrnon.', 'noonrrrrrrrrnoon', 'noovvrrrrrrvvoon',
  '.nonnnrrrrnnnon.', '..nnvvnddnvvnn..', '...nnnn..nnnn...'];

document.querySelector('.avatar').append(pixel(TORTU_PIXEL));

/* ===== Ventanas de recuerdos ===== */
const RECUERDOS = {
  carta: {
    titulo: 'carta para ti',
    llenar(c) {
      textos(DATOS.carta, 'carta').forEach(t => crear('p', '', t, c));
    }
  },
  mixtape: {
    titulo: 'tus canciones',
    llenar(c) {
      const casete = crear('div', 'casete', '', c);
      crear('div', 'etiqueta-casete', DATA_BASE.tema.notaCasete, casete);
      const carretes = crear('div', 'carretes', '', casete);
      crear('i', '', '', carretes); crear('i', '', '', carretes);
      crear('div', 'reproductor', '', c);
      crear('p', 'ahora', '', c);
      const mandos = crear('div', 'controles', '', c);
      [['⏮', 'Anterior', 'anterior', ''], ['▶', 'Reproducir o pausar', 'alternar', 'play'], ['⏭', 'Siguiente', 'siguiente', '']].forEach(([icono, nombre, accion, clase]) => {
        const b = crear('button', 'boton ' + clase, icono, mandos);
        b.setAttribute('aria-label', nombre);
        b.onclick = () => Reproductor[accion]();
      });
      crear('p', 'aviso', '', c);
      const lista = crear('ol', 'pistas', '', c);
      Reproductor.lista.forEach(cancion => {
        const b = crear('button', 'pista', cancion.titulo, crear('li', '', '', lista));
        crear('small', '', cancion.artista, b);
        b.onclick = () => { renderCancion(cancion.id); c.scrollTo({ top: 0, behavior: 'smooth' }); };
      });
      crear('p', 'letra', '', c);
      Reproductor.raiz = c;
      Reproductor.i = Math.max(0, Reproductor.lista.findIndex(x => x.id === memoria.cancion));
      Reproductor.pintar();
    }
  },
  dibujos: {
    titulo: 'nuestros dibujos',
    llenar(c) {
      const galeria = crear('div', 'galeria', '', c);
      DATOS.dibujos.forEach(d => {
        const fig = crear('figure', 'polaroid', '', galeria);
        torcer(fig);
        const img = crear('img', '', '', fig);
        img.src = d.src;
        img.alt = d.pie;
        crear('figcaption', '', d.pie + ' (tócame)', fig);
        crear('div', 'reverso', d.detras, fig);
        fig.onclick = () => {
          fig.classList.toggle('volteada');
          bip(520, .08);
        };
      });
    }
  },
  notitas: {
    titulo: 'notitas',
    llenar(c) {
      const tablero = crear('div', 'tablero', '', c);
      textos(DATOS.notitas, 'notitas').forEach((t, i) => {
        const leida = memoria.leidas.includes(i);
        const n = crear('button', 'nota papel' + (leida ? ' leida' : ''), leida ? t : '♡', tablero);
        torcer(n);
        n.onclick = () => {
          n.textContent = t;
          n.classList.add('leida');
          if (!memoria.leidas.includes(i)) { memoria.leidas.push(i); guardar(); }
          corazones(6);
        };
      });
      const regalo = crear('button', 'regalo-navidad', '🎁 Toca para abrir un deseo de Navidad', c);
      let idxDeseo = 0;
      regalo.onclick = () => {
        regalo.textContent = DATOS.deseosNavidad[idxDeseo % DATOS.deseosNavidad.length];
        idxDeseo++;
        corazones(12);
        bip(680, .14, 'triangle');
      };
    }
  },
  contador: {
    titulo: 'desde el 15 de noviembre',
    llenar(c) {
      const cajas = crear('div', 'cajas', '', c);
      ['días', 'horas', 'min', 'seg'].forEach(t => {
        const d = crear('div', 'papel', '', cajas);
        torcer(d);
        crear('b', '', '0', d);
        crear('small', '', t, d);
      });
      crear('p', '', 'y cada segundo cuenta ♡', c);
      tic();
    }
  }
};

let capa = 10;
const cerrarTodo = () => document.querySelectorAll('.ventana').forEach(v => v.hidden = true);
function abrir(nombre) {
  const dato = RECUERDOS[nombre];
  if (!dato) return;
  cerrarTodo();
  let v = $('v-' + nombre);
  if (v) { v.hidden = false; return; }
  v = crear('article', `ventana v-${nombre}`, '', $('escritorio'));
  v.id = 'v-' + nombre;
  v.setAttribute('role', 'dialog');
  v.setAttribute('aria-label', dato.titulo);
  torcer(v);
  const barra = crear('header', 'titulo', '', v);
  crear('h2', '', dato.titulo, barra);
  const cerrar = crear('button', '', '✕', barra);
  cerrar.onclick = () => v.hidden = true;
  dato.llenar(crear('div', 'cuerpo', '', v));

  let desde = null, dx = 0, dy = 0;
  barra.onpointerdown = e => { if (e.target === cerrar) return; barra.setPointerCapture(e.pointerId); desde = { x: e.clientX - dx, y: e.clientY - dy }; };
  barra.onpointermove = e => {
    if (!desde) return;
    dx = Math.max(-innerWidth * .4, Math.min(innerWidth * .4, e.clientX - desde.x));
    dy = Math.max(-30, Math.min(innerHeight * .5, e.clientY - desde.y));
    v.style.translate = `${dx}px ${dy}px`;
  };
  barra.onpointerup = barra.onpointercancel = () => desde = null;
  v.style.zIndex = ++capa;
}

/* ===== Estante de 4 recuerdos ===== */
[['carta', 'carta'], ['mixtape', 'mixtape'], ['dibujos', 'dibujos'], ['notas', 'notitas']].forEach(([icono, texto]) => {
  const b = crear('button', 'app', '', $('estante'));
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg'), uso = document.createElementNS(NS, 'use');
  uso.setAttribute('href', '#i-' + icono);
  svg.append(uso);
  b.append(svg);
  crear('span', '', texto, b);
  torcer(b);
  b.onclick = () => abrir(texto);
});

/* ===== Árbol de Navidad interactivo ===== */
const arbol = $('arbol-navidad');
if (memoria.arbol) arbol.classList.add('encendido');
arbol.onclick = e => {
  e.stopPropagation();
  const encendido = arbol.classList.toggle('encendido');
  memoria.arbol = encendido;
  guardar();
  bip(encendido ? 740 : 440, .18, 'triangle');
  corazones(encendido ? 14 : 4);
  mostrarGlobo(encendido ? '✨ ¡Arbolito encendido para nuestra Navidad juntos! 🎄' : '🎄 Luces apagadas (tócalo para volver a encenderlas)');
};

/* ===== Contador ===== */
function tic() {
  const t = Math.max(0, Date.now() - new Date(DATOS.desde));
  const partes = [t / 864e5, t / 36e5 % 24, t / 6e4 % 60, t / 1e3 % 60].map(Math.floor);
  $('contador').querySelector('b').textContent = partes[0];
  document.querySelectorAll('.cajas b').forEach((b, i) => b.textContent = partes[i]);
}
torcer($('contador'));
$('contador').onclick = () => abrir('contador');

/* ===== Cielo ===== */
const FONDOS = ['dia', 'atardecer', 'noche'];
const ponerFondo = n => { memoria.fondo = n % FONDOS.length; $('escritorio').dataset.fondo = FONDOS[memoria.fondo]; guardar(); };
ponerFondo(Number(memoria.fondo) || 0);
$('astro').onclick = () => ponerFondo(memoria.fondo + 1);

/* ===== Jardín ===== */
function brotar({ x, y }) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  const NS = 'http://www.w3.org/2000/svg';
  const flor = document.createElementNS(NS, 'svg'), uso = document.createElementNS(NS, 'use');
  uso.setAttribute('href', '#i-lirio');
  flor.append(uso);
  flor.setAttribute('class', 'brote');
  flor.style.left = x + '%';
  flor.style.top = y + '%';
  flor.style.setProperty('--tam', al(.65, 1.1).toFixed(2));
  $('jardin').append(flor);
  while ($('jardin').childElementCount > 40) $('jardin').firstChild.remove();
}
memoria.jardin.forEach(brotar);
$('escritorio').addEventListener('click', e => {
  if (e.target.closest('button, .ventana') || e.clientY < innerHeight * .68) return;
  const lugar = { x: +(e.clientX / innerWidth * 100).toFixed(1), y: +(e.clientY / innerHeight * 100).toFixed(1) };
  memoria.jardin.push(lugar);
  if (memoria.jardin.length > 40) memoria.jardin.shift();
  brotar(lugar);
  guardar();
  navigator.vibrate?.(15);
  const n = memoria.jardin.length;
  document.querySelector('.consejo').textContent = n === 1 ? 'tu primer lirio navideño ♡' : `ya hay ${n} lirios en tu jardín ♡`;
});

/* ===== Mini reproductor ===== */
const mini = $('mini');
Reproductor.alCambiar = c => {
  mini.hidden = !c;
  if (!c) return;
  mini.querySelector('.nombre').textContent = `♪ ${c.titulo}`;
  mini.querySelector('[data-accion="alternar"]').textContent = Reproductor.sonando ? '⏸' : '▶';
  if (memoria.cancion !== c.id) { memoria.cancion = c.id; guardar(); }
};
mini.querySelector('.nombre').onclick = () => abrir('mixtape');
mini.querySelectorAll('[data-accion]').forEach(b => b.onclick = () => Reproductor[b.dataset.accion]());

/* ===== Teclado de clave ===== */
let escrito = '', fallos = 0;
const circulos = [...document.querySelectorAll('.puntos-clave i')];
const marcar = () => circulos.forEach((c, i) => c.classList.toggle('lleno', i < escrito.length));
function teclear(t) {
  if (escrito.length >= 4 && t !== '⌫') return;
  escrito = t === '⌫' ? escrito.slice(0, -1) : escrito + t;
  bip(400 + escrito.length * 90, .06, 'triangle');
  marcar();
  if (escrito.length < 4) return;
  setTimeout(() => {
    if (escrito === DATOS.clave) {
      pasarA('escritorio');
      corazones(28);
      setTimeout(() => abrir('carta'), 1400);
      return;
    }
    const tarjeta = document.querySelector('.libreta');
    tarjeta.classList.remove('mal'); void tarjeta.offsetWidth; tarjeta.classList.add('mal');
    escrito = ''; marcar(); bip(160, .25);
    document.querySelector('.pregunta').textContent = ++fallos < 2 ? 'casi… inténtalo otra vez ♡' : `te ayudo: ${DATOS.clave} ♡`;
  }, 300);
}
['1', '2', '3', '4', '5', '6', '7', '8', '9', '♡', '0', '⌫'].forEach(t => {
  const b = crear('button', 'tecla', t, document.querySelector('.teclado'));
  b.onclick = () => t === '♡' ? corazones(6) : teclear(t);
});
addEventListener('keydown', e => {
  if ($('bloqueo').classList.contains('fuera')) return;
  if (/^[0-9]$/.test(e.key)) teclear(e.key);
  if (e.key === 'Backspace') teclear('⌫');
});

/* ===== Corazones flotantes ===== */
function corazones(n) {
  for (let i = 0; i < n && !calma; i++) {
    const c = crear('span', 'sube', Math.random() < .3 ? '❄' : '❤', document.body);
    Object.assign(c.style, { left: al(0, 96) + 'vw', fontSize: al(14, 32) + 'px' });
    c.animate([{ translate: '0 0', opacity: 1 }, { translate: `${al(-40, 40)}px -105vh`, opacity: 0 }], { duration: al(1800, 3800), delay: al(0, 900) }).onfinish = () => c.remove();
  }
}

/* ===== Reloj ===== */
const formato = new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false });
const reloj = () => $('hora').textContent = formato.format(new Date());
reloj();
setInterval(reloj, 1000);
tic();
setInterval(tic, 1000);

/* ===== Tortuga y globos ===== */
let globoReloj;
function mostrarGlobo(texto) {
  document.querySelector('.globo')?.remove();
  const globo = crear('div', 'globo', texto, $('escritorio'));
  clearTimeout(globoReloj);
  globoReloj = setTimeout(() => globo.remove(), 5000);
}
const tortuga = crear('button', '', '', $('escritorio'));
tortuga.id = 'tortuga';
tortuga.setAttribute('aria-label', 'Tortuguita');
tortuga.append(pixel(TORTU_PIXEL));
tortuga.onclick = () => {
  mostrarGlobo(DATA_BASE.tema.frase);
  corazones(8);
};
