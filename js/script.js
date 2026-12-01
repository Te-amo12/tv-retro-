/* Orquestador: datos, escenas, florero, televisor, clave y nuestro rincón. */

/* ===== EDITA AQUÍ TUS TEXTOS ===== */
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
      pie: 'Tú y yo, sentaditos ♡',
      detras: 'Aunque pasen los días y cambien los meses, siempre vas a ser mi lugar favorito.'
    },
    {
      src: 'img/foto2.jpg',
      pie: 'Abrigaditos juntos 🧣',
      detras: 'Promesa de diciembre: compartir bufanda, risas y todo lo bonito que venga.'
    },
    { src: 'img/foto3.jpg', pie: 'Así te digo: mi amor 🌹', detras: 'Mi forma favorita de llamarte siempre va a ser amor.' },
    { src: 'img/foto4.jpg', pie: 'Nosotros ♡', detras: 'Tú y yo, en cualquier dibujo y en cualquier Navidad.' }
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
const textos = lista => (Array.isArray(lista) ? lista : []).filter(t => {
  const ok = typeof t === 'string' && t.trim();
  if (!ok) console.warn('Texto vacío en los datos');
  return ok;
});
const pasarA = id => document.querySelectorAll('.escena').forEach(s => s.classList.toggle('fuera', s.id !== id));

/* ===== Persistencia ===== */
const CLAVE = 'amor-scrapbook-v3';
const memoria = { leidas: [], cancion: null, fondo: 1, jardin: [], arbol: true, gusta: false };
try { Object.assign(memoria, JSON.parse(localStorage.getItem(CLAVE))); } catch {}
if (!Array.isArray(memoria.leidas)) memoria.leidas = [];
if (!Array.isArray(memoria.jardin)) memoria.jardin = [];
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch {} };

/* ===== Escena 1: Ramo de lirios dentro de un florero antiguo ===== */
const lienzo = document.querySelector('#ramo canvas'), g = lienzo.getContext('2d');
let inicio = null, abierto = false, W, H, E;
const suave = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const azar = n => { const s = Math.sin(n * 91.7) * 43758.5; return s - Math.floor(s); };
function medir() {
  const rect = lienzo.parentElement.getBoundingClientRect();
  W = rect.width || innerWidth; H = rect.height || innerHeight;
  const d = Math.min(devicePixelRatio, 2);
  lienzo.width = W * d; lienzo.height = H * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  E = Math.min(W / 330, H / 640);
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
  g.save(); g.rotate(a); hoja(largo, ancho, curva);
  g.fillStyle = degradado(largo, colores); g.fill();
  g.strokeStyle = '#75334999'; g.lineWidth = 1; g.stroke();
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
  g.save(); g.translate(x, y); g.rotate(giro);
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
    g.strokeStyle = i === 3 ? '#d4953b' : '#bfa34b'; g.lineWidth = i === 3 ? 2.4 : 1.3;
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(px * .2, py * .8, px, py); g.stroke();
    if (!largo) continue;
    g.fillStyle = i === 3 ? '#e09a38' : '#9c4328';
    g.beginPath(); g.ellipse(px, py, i === 3 ? 3.4 : 4, i === 3 ? 3.4 : 1.8, a, 0, 7); g.fill();
  }
  g.restore();
}
function dibujarFlorero(crece) {
  if (crece <= 0) return;
  g.save();
  g.translate(0, 15);
  g.scale(crece, crece);
  // Cuerpo del florero vintage en cerámica crema y detalles florales
  g.beginPath();
  g.moveTo(-26, 0);
  g.bezierCurveTo(-22, 18, -54, 42, -46, 98);
  g.quadraticCurveTo(-40, 118, 0, 120);
  g.quadraticCurveTo(40, 118, 46, 98);
  g.bezierCurveTo(54, 42, 22, 18, 26, 0);
  g.closePath();
  const grad = g.createLinearGradient(-48, 0, 48, 120);
  grad.addColorStop(0, '#f5e4cc');
  grad.addColorStop(0.5, '#e6c59e');
  grad.addColorStop(1, '#c4986c');
  g.fillStyle = grad;
  g.fill();
  g.strokeStyle = '#5c3824';
  g.lineWidth = 2.4;
  g.stroke();

  // Cuello y borde superior
  g.beginPath();
  g.ellipse(0, 0, 28, 6, 0, 0, Math.PI * 2);
  g.fillStyle = '#d6b085';
  g.fill();
  g.stroke();

  // Dibujo ornamental en el centro del florero
  g.strokeStyle = '#9e476688';
  g.lineWidth = 1.8;
  g.beginPath();
  g.moveTo(0, 38); g.quadraticCurveTo(-18, 58, -8, 86);
  g.moveTo(0, 38); g.quadraticCurveTo(18, 58, 8, 86);
  g.stroke();
  g.restore();
}
function pintar(ms) {
  if ($('ramo').classList.contains('fuera')) return;
  if (!abierto) inicio = ms;
  inicio ??= ms;
  const t = calma ? 9 : (ms - inicio) / 1000;
  g.clearRect(0, 0, W, H);
  g.save();
  g.translate(W / 2, H * .6);
  g.scale(E, E);
  g.rotate(Math.sin(ms / 1100) * .01);
  const tallos = [[-95, -245, -20], [90, -260, 25], [0, -325, -6], [-50, -165, -30], [55, -160, 28]];
  const crece = suave(t / 1.5);
  g.lineCap = 'round';
  tallos.forEach(([x, y, c], i) => {
    g.strokeStyle = i % 2 ? '#6e8c45' : '#85a356';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo((i - 2) * 4, 25);
    g.quadraticCurveTo(c * .4 * crece, 25 + (y * .35 - 25) * crece, x * crece, 25 + (y - 25) * crece);
    g.stroke();
  });
  [[-2.5, 145, 22, 45], [-.6, 140, 22, -45], [-2.0, 160, 18, 28], [-1.1, 165, 18, -28]]
    .forEach(([a, l, w, c], i) => {
      const k = suave((t - .4 - i * .1) / 1.3);
      if (!k) return;
      g.save(); g.translate(0, 12 - i * 4); g.rotate(a); hoja(l * k, w * k, c * k);
      g.fillStyle = degradado(l * k, ['#5b7834', '#94ab56', '#cfd482']); g.fill();
      g.strokeStyle = '#4a233488'; g.lineWidth = 1; g.stroke();
      g.restore();
    });
  [[0, -325, 72, 0], [-95, -245, 76, -.5], [90, -260, 74, .55], [-50, -165, 68, -.85], [55, -160, 70, .8]]
    .forEach(([x, y, tam, giro], i) => lirio(x, y, tam, giro + Math.sin(ms / 900 + i) * .02, suave((t - 1.2 - i * .32) / 1.7), i * 100 + 1));
  dibujarFlorero(crece);
  g.restore();
  if (t > 3.2) document.querySelector('.dedica').classList.remove('fuera');
  requestAnimationFrame(pintar);
}
medir();
requestAnimationFrame(pintar);
addEventListener('resize', medir);


/* ===== Escena 1: abrir el sobre ===== */
$('sobre').onclick = () => {
  const sobre = $('sobre');
  if (sobre.classList.contains('abriendo')) return;
  sobre.classList.add('abriendo');
  bip(520, .15, 'triangle');
  navigator.vibrate?.(30);
  setTimeout(() => { abierto = true; sobre.classList.add('abierto'); corazones(14); }, calma ? 0 : 1700);
};
$('seguir').onclick = () => { bip(440); pasarA('tele'); };

/* ===== Escena 2: televisor y colgante ===== */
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

const CANALES = ['sin señal ♡', 'canal 1: te extraño', 'canal 2: feliz diciembre, amor', 'canal 3: falta el corazón ▼'];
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
    arrancar();
  }, 750);
}
function arrancar() {
  clearInterval(estatica);
  document.querySelector('.aparato').classList.add('encendida');
  const p = document.querySelector('.pantalla');
  p.replaceChildren();
  Object.assign(crear('img', '', '', p), { src: 'img/foto2.jpg', alt: 'Nosotros abrigados' });
  crear('p', '', '¡hola, amor! ❤', p);
  navigator.vibrate?.([40, 60, 40]);
  bip(660, .3, 'triangle');
  corazones(10);
  setTimeout(() => pasarA('bloqueo'), 2400);
}

/* ===== Tortuga pixel (con gorro navideño) ===== */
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
COLOR.R = '#c8355f';
const TORTU_PIXEL = [
  '........bb......', '.......RRbb.....', '.....RRRRR......', '....bbbbbbbb....',
  '.....nnnnnn.....', '....nvvvvvvn....', '...nvnvvvvnvn...', '...nvvvvvvvvn...',
  '..nnnrrnnrrnnn..', '.nonrrrrrrrrnon.', 'noonrrrrrrrrnoon', 'noovvrrrrrrvvoon',
  '.nonnnrrrrnnnon.', '..nnvvnddnvvnn..', '...nnnn..nnnn...'];

/* ===== Globo de la tortuga y avisos ===== */
let globoReloj;
function mostrarGlobo(texto) {
  document.querySelector('.globo')?.remove();
  const globo = crear('div', 'globo papel-viejo', texto, $('escritorio'));
  clearTimeout(globoReloj);
  globoReloj = setTimeout(() => globo.remove(), 6000);
}

/* ===== Piezas SVG ===== */
function dibujo(id, clase = '') {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg'), uso = document.createElementNS(NS, 'use');
  uso.setAttribute('href', '#i-' + id);
  svg.append(uso);
  if (clase) svg.setAttribute('class', clase);
  return svg;
}

/* ===== Constructores de contenido (se usan en ventanas y en las fichas) ===== */
function polaroid(d, padre) {
  if (!d?.src || !d?.pie) return console.warn('Dibujo incompleto:', d);
  const b = crear('button', 'polaroid', '', padre);
  torcer(b);
  const giro = crear('span', 'giro', '', b);
  const frente = crear('span', 'cara frente-foto', '', giro);
  Object.assign(crear('img', '', '', frente), { src: d.src, alt: d.pie });
  crear('span', 'pie', d.pie, frente);
  crear('span', 'cara reverso', d.detras, giro);
  b.setAttribute('aria-pressed', 'false');
  b.onclick = () => {
    b.setAttribute('aria-pressed', b.classList.toggle('volteada'));
    bip(520, .08);
    navigator.vibrate?.(15);
  };
}
let deseo = 0;
function botonDeseo(padre) {
  const b = crear('button', 'regalo-navidad', '', padre);
  crear('span', '', '🎁 Deseo Navideño', b);
  const texto = crear('small', '', 'toca para abrir uno', b);
  b.onclick = () => {
    texto.textContent = DATOS.deseosNavidad[deseo++ % DATOS.deseosNavidad.length].replace(/^.*?: /, '');
    corazones(12);
    bip(680, .14, 'triangle');
    navigator.vibrate?.(25);
  };
}
function cajasTiempo(padre, clase) {
  const cajas = crear('div', 'cajas ' + clase, '', padre);
  ['días', 'horas', 'min', 'seg'].forEach(t => {
    const d = crear('div', '', '', cajas);
    crear('b', '', '0', d);
    crear('small', '', t, d);
  });
}

/* ===== Ventanas flotantes ===== */
const RECUERDOS = {
  carta: {
    titulo: 'carta para ti ♡',
    llenar(c) {
      /* libro abierto: carta a la izquierda, casete a la derecha */
      const izq = crear('div', 'hoja-izq', '', c);
      textos(DATOS.carta).forEach(t => crear('p', '', t, izq));
      const der = crear('div', 'hoja-der', '', c);
      der.append(dibujo('casete', 'casete-grande'));
      crear('p', '', 'Lista de reproducción:', der);
      const ol = crear('ol', '', '', der);
      Reproductor.lista.forEach(x => crear('button', '', '▶ ' + x.titulo, crear('li', '', '', ol)).onclick = () => { abrir('mixtape'); renderCancion(x.id); });
      der.append(dibujo('lirio', 'flor-libro'));
    }
  },
  mixtape: {
    titulo: '♫ Mixtape ♡',
    llenar(c) {
      const izq = crear('div', 'col-video', '', c);
      const casete = crear('div', 'casete', '', izq);
      crear('div', 'etiqueta-casete', 'nuestras canciones ❀', casete);
      const carretes = crear('div', 'carretes', '', casete);
      crear('i', '', '', carretes); crear('i', '', '', carretes);
      crear('div', 'reproductor', '', izq);
      crear('p', 'ahora', '', izq);
      const mandos = crear('div', 'controles', '', izq);
      [['⏮', 'Anterior', 'anterior', ''], ['▶', 'Reproducir o pausar', 'alternar', 'play'], ['⏭', 'Siguiente', 'siguiente', '']].forEach(([icono, nombre, accion, clase]) => {
        const b = crear('button', 'boton ' + clase, icono, mandos);
        b.setAttribute('aria-label', nombre);
        b.onclick = () => { bip(500, .06); Reproductor[accion](); };
      });
      crear('p', 'aviso', '', izq);
      const centro = crear('div', 'col-lista', '', c);
      const lista = crear('ol', 'pistas', '', centro);
      Reproductor.lista.forEach(cancion => {
        const b = crear('button', 'pista', cancion.titulo, crear('li', '', '', lista));
        crear('small', '', cancion.artista, b);
        b.onclick = () => { bip(560, .07); renderCancion(cancion.id); };
      });
      crear('p', 'nota-casete', DATA_BASE.tema.notaCasete, centro);
      const der = crear('div', 'col-letra', '', c);
      crear('h3', '', 'Mensajes sincronizados ♫', der);
      crear('div', 'letra-sync', '', der);
      Reproductor.raiz = c;
      Reproductor.i = Math.max(0, Reproductor.lista.findIndex(x => x.id === memoria.cancion));
      pintarVersos(Reproductor.lista[Reproductor.i]);
      Reproductor.pintar();
    }
  },
  dibujos: {
    titulo: 'galería ♡ (toca una foto)',
    llenar(c) {
      const galeria = crear('div', 'galeria', '', c);
      DATOS.dibujos.forEach(d => polaroid(d, galeria));
    }
  },
  notitas: {
    titulo: 'tablero de notitas',
    llenar(c) {
      const encaje = crear('div', 'encaje', '', c);
      const tablero = crear('div', 'tablero', '', encaje);
      textos(DATOS.notitas).forEach((t, i) => {
        const leida = memoria.leidas.includes(i);
        const n = crear('button', 'nota' + (leida ? ' leida' : ''), leida ? t : '♡', tablero);
        torcer(n);
        n.onclick = () => {
          n.textContent = t;
          n.classList.add('leida');
          if (!memoria.leidas.includes(i)) { memoria.leidas.push(i); guardar(); }
          bip(600, .08);
          corazones(6);
        };
      });
      botonDeseo(c);
    }
  },
  contador: {
    titulo: 'contador ☆',
    llenar(c) {
      crear('h3', '', 'juntos desde el 15 de noviembre', c);
      cajasTiempo(c, 'juntos');
      crear('h3', '', 'faltan para Navidad 🎄', c);
      cajasTiempo(c, 'navidad');
      crear('p', '', 'y cada segundo cuenta ♡', c);
      tic();
    }
  }
};

let capa = 20;
const cerrarTodo = () => document.querySelectorAll('.ventana').forEach(v => v.hidden = true);

/* Crea la ventana una sola vez (queda oculta al cerrar: la música sigue) */
function construir(nombre) {
  const dato = RECUERDOS[nombre];
  const v = crear('article', `ventana v-${nombre}`, '', $('escritorio'));
  v.id = 'v-' + nombre;
  v.hidden = true;
  v.setAttribute('role', 'dialog');
  v.setAttribute('aria-label', dato.titulo);
  const barra = crear('header', 'titulo', '', v);
  crear('h2', '', dato.titulo, barra);
  const cerrar = crear('button', '', '✕', barra);
  cerrar.setAttribute('aria-label', 'Cerrar');
  cerrar.onclick = () => { v.hidden = true; bip(330, .08); };
  dato.llenar(crear('div', 'cuerpo', '', v));
  /* arrastre desde la barra */
  let desde = null, dx = 0, dy = 0;
  barra.onpointerdown = e => { if (e.target === cerrar) return; barra.setPointerCapture(e.pointerId); desde = { x: e.clientX - dx, y: e.clientY - dy }; };
  barra.onpointermove = e => {
    if (!desde) return;
    dx = Math.max(-innerWidth * .4, Math.min(innerWidth * .4, e.clientX - desde.x));
    dy = Math.max(-30, Math.min(innerHeight * .5, e.clientY - desde.y));
    v.style.translate = `${dx}px ${dy}px`;
  };
  barra.onpointerup = barra.onpointercancel = () => desde = null;
  return v;
}
function abrir(nombre) {
  if (!RECUERDOS[nombre]) return console.warn('No existe:', nombre);
  cerrarTodo();
  const v = $('v-' + nombre) || construir(nombre);
  v.hidden = false;
  v.style.zIndex = ++capa;
  $('menu').hidden = true;
  bip(620, .1, 'triangle');
}
/* El mini reproductor puede sonar sin que ella haya abierto el mixtape */
function crearMixtapeOculto() { return construir('mixtape').querySelector('.reproductor'); }

/* ===== Navegación: barra, menú del celular y estante ===== */
const SECCIONES = [
  ['carta', 'carta', 'Carta', 'carta'], ['mixtape', 'casete', 'Mixtape', 'casete'], ['dibujos', 'dibujos', 'Galería', 'dibujos'],
  ['notitas', 'notas', 'Notitas', 'notitas'], ['contador', 'estrella', 'Contador', 'contador']
];
SECCIONES.forEach(([nombre, icono, largo, corto]) => {
  [$('barra'), $('menu'), $('estante')].forEach(destino => {
    const b = crear('button', 'app', '', destino);
    b.append(dibujo(icono));
    crear('span', '', destino === $('estante') ? corto : largo, b);
    b.onclick = () => abrir(nombre);
  });
});
$('hamburguesa').onclick = () => { $('menu').hidden = !$('menu').hidden; bip(480, .07); };

/* ===== Fichas del escritorio grande ===== */
const fichas = $('fichas');
DATOS.dibujos.slice(0, 2).forEach(d => polaroid(d, fichas));
const lista = crear('div', 'ficha rosa', '', fichas);
crear('h3', '', 'Notitas ♡', lista);
textos(DATOS.notitas).slice(0, 3).forEach(t => crear('p', '', '✓ ' + t.replace(/^.*?: /, ''), lista));
crear('button', 'ver', 'ver todas', lista).onclick = () => abrir('notitas');
botonDeseo(fichas);
const falta = crear('div', 'ficha', '', fichas);
crear('h3', '', 'Faltan para Navidad…', falta);
cajasTiempo(falta, 'navidad');
const previa = crear('button', 'previa papel-viejo', '', $('escritorio'));
crear('h3', '', 'Carta para ti ♡', previa);
crear('p', '', `${DATOS.carta[0]} ${DATOS.carta[1].slice(0, 68)}…`, previa);
crear('i', 'lacre', '❤', previa);
previa.onclick = () => abrir('carta');

/* ===== Árbol de Navidad ===== */
const arbol = $('arbol-navidad');
arbol.classList.toggle('encendido', memoria.arbol);
arbol.onclick = () => {
  const encendido = arbol.classList.toggle('encendido');
  memoria.arbol = encendido;
  guardar();
  [523, 659, 784].forEach((f, i) => setTimeout(() => bip(encendido ? f : f / 2, .18, 'triangle'), i * 90));
  navigator.vibrate?.(25);
  corazones(encendido ? 14 : 4);
  mostrarGlobo(encendido ? '✨ ¡Arbolito encendido para nuestra Navidad juntos! 🎄' : '🎄 Luces apagadas (tócalo para encenderlas)');
};

/* ===== Contador y cuenta regresiva ===== */
const partir = ms => [ms / 864e5, ms / 36e5 % 24, ms / 6e4 % 60, ms / 1e3 % 60].map(Math.floor);
function tic() {
  const juntos = partir(Math.max(0, Date.now() - new Date(DATOS.desde)));
  let navidad = new Date(`${new Date().getFullYear()}-12-25T00:00:00-05:00`);
  if (Date.now() > +navidad + 864e5) navidad = new Date(`${new Date().getFullYear() + 1}-12-25T00:00:00-05:00`);
  const faltan = partir(Math.max(0, navidad - Date.now()));
  $('contador').querySelector('b').textContent = juntos[0];
  document.querySelectorAll('.cajas').forEach(caja => caja.querySelectorAll('b').forEach((b, i) => b.textContent = (caja.classList.contains('navidad') ? faltan : juntos)[i]));
}
$('contador').onclick = () => abrir('contador');

/* ===== Cielo: día, atardecer, noche ===== */
const FONDOS = ['dia', 'atardecer', 'noche'];
function ponerFondo(n) {
  memoria.fondo = ((n % 3) + 3) % 3;
  $('escritorio').dataset.fondo = FONDOS[memoria.fondo];
  document.querySelectorAll('[data-cielo]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.cielo === memoria.fondo));
  Paisaje.pintar(memoria.fondo);
  guardar();
}
ponerFondo(Number.isFinite(memoria.fondo) ? memoria.fondo : 1);
$('astro').onclick = () => { bip(700, .12); ponerFondo(memoria.fondo + 1); };
document.querySelectorAll('[data-cielo]').forEach(b => b.onclick = () => { bip(700, .12); ponerFondo(+b.dataset.cielo); });
let espera;
addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(() => Paisaje.pintar(memoria.fondo), 200); });

/* ===== Jardín: cada toque en el pasto planta un lirio ===== */
function brotar({ x, y }) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  const flor = dibujo('lirio', 'brote');
  flor.style.left = x + '%';
  flor.style.top = y + '%';
  flor.style.setProperty('--tam', al(.65, 1.1).toFixed(2));
  $('jardin').append(flor);
  while ($('jardin').childElementCount > 40) $('jardin').firstChild.remove();
}
memoria.jardin.forEach(brotar);
$('escritorio').addEventListener('click', e => {
  if (!e.target.closest('#menu, #hamburguesa')) $('menu').hidden = true;
  if (e.target !== $('paisaje') || e.clientY < innerHeight * .6) return;
  const lugar = { x: +(e.clientX / innerWidth * 100).toFixed(1), y: +(e.clientY / innerHeight * 100).toFixed(1) };
  memoria.jardin.push(lugar);
  if (memoria.jardin.length > 40) memoria.jardin.shift();
  brotar(lugar);
  guardar();
  bip(880, .09, 'triangle');
  navigator.vibrate?.(15);
  const n = memoria.jardin.length;
  document.querySelector('.consejo').textContent = n === 1 ? 'tu primer lirio navideño ♡' : `ya hay ${n} lirios en tu jardín ♡`;
});
addEventListener('keydown', e => { if (e.key === 'Escape') cerrarTodo(); });

/* ===== Mini reproductor ===== */
const mini = $('mini');
const reloj_ = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
Reproductor.alCambiar = c => {
  mini.querySelector('.nombre').textContent = c.titulo;
  mini.querySelector('.artista').textContent = c.artista;
  mini.querySelector('[data-accion="alternar"]').textContent = Reproductor.sonando ? '⏸' : '▶';
  mini.querySelector('[data-accion="mezclar"]').setAttribute('aria-pressed', Reproductor.azar);
  mini.classList.toggle('sonando', Reproductor.sonando);
  if (Reproductor.video && memoria.cancion !== c.id) { memoria.cancion = c.id; guardar(); }
};
Reproductor.alAvanzar = (s, total) => {
  mini.querySelector('.progreso i').style.width = total ? Math.min(100, s / total * 100) + '%' : '0';
  mini.querySelector('.tiempo').textContent = `${reloj_(s)} / ${reloj_(total)}`;
};
Reproductor.i = Math.max(0, Reproductor.lista.findIndex(x => x.id === memoria.cancion));
Reproductor.alCambiar(Reproductor.lista[Reproductor.i]);
mini.querySelectorAll('[data-accion]').forEach(b => b.onclick = () => {
  bip(500, .06);
  /* la primera vez se abre el mixtape para que el video esté a la vista */
  if (!Reproductor.video && b.dataset.accion !== 'mezclar') abrir('mixtape');
  Reproductor[b.dataset.accion]();
});
mini.querySelector('.portada').onclick = mini.querySelector('.datos').onclick = () => abrir('mixtape');
mini.querySelector('.progreso').onclick = e => {
  const r = e.currentTarget.getBoundingClientRect();
  if (Reproductor.total) Reproductor.irASegundo((e.clientX - r.left) / r.width * Reproductor.total);
};
const gusta = mini.querySelector('.gusta');
const marcarGusta = () => { gusta.textContent = memoria.gusta ? '❤' : '♡'; gusta.setAttribute('aria-pressed', memoria.gusta); };
marcarGusta();
gusta.onclick = () => { memoria.gusta = !memoria.gusta; marcarGusta(); guardar(); bip(780, .1); if (memoria.gusta) corazones(10); };

/* ===== Clima: nieve y corazones en un lienzo. Tocar un copo lo vuelve corazón ===== */
const cielo = $('clima').getContext('2d');
let copos = [];
function medirClima() {
  const d = Math.min(devicePixelRatio, 2);
  $('clima').width = innerWidth * d; $('clima').height = innerHeight * d;
  cielo.setTransform(d, 0, 0, d, 0, 0);
  copos = Array.from({ length: Math.min(70, Math.round(innerWidth / 14)) }, () => nuevoCopo(al(0, innerHeight)));
}
function nuevoCopo(y = -20) {
  return { x: al(0, innerWidth), y, t: al(9, 18), v: al(.25, .8), fase: al(0, 6), corazon: Math.random() < .12 };
}
function nevar(ms) {
  cielo.clearRect(0, 0, innerWidth, innerHeight);
  cielo.textAlign = 'center';
  copos.forEach((c, i) => {
    c.y += c.v;
    c.x += Math.sin(ms / 1400 + c.fase) * .35;
    cielo.font = `${c.t}px serif`;
    cielo.fillStyle = c.corazon ? '#f06e9ccc' : '#ffffffdd';
    cielo.shadowColor = '#6b234266'; cielo.shadowBlur = 3;
    cielo.fillText(c.corazon ? '♥' : '❄', c.x, c.y);
    if (c.y > innerHeight + 20) copos[i] = nuevoCopo();
  });
  requestAnimationFrame(nevar);
}
if (!calma) { medirClima(); requestAnimationFrame(nevar); addEventListener('resize', medirClima); }
addEventListener('pointerdown', e => {
  const c = copos.find(c => !c.corazon && Math.hypot(c.x - e.clientX, c.y - c.t / 3 - e.clientY) < 22);
  if (!c) return;
  c.corazon = true; c.t = 26;
  bip(940, .12, 'triangle');
  navigator.vibrate?.(10);
});

/* Bip suave en los botones que no tienen sonido propio */
document.addEventListener('click', e => { if (e.target.closest('.dedica .boton, .perilla, .ver, .previa')) bip(500, .06); });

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
      if (innerWidth > 900) mostrarGlobo(DATA_BASE.tema.frase);
      else setTimeout(() => abrir('carta'), 1500);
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

/* ===== Reloj y fecha ===== */
const formato = new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false });
const fecha = new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long' });
function reloj() {
  $('hora').textContent = formato.format(new Date()) + ' ♡';
  $('dia').textContent = fecha.format(new Date());
  tic();
}
reloj();
setInterval(reloj, 1000);

/* ===== Tortuga con gorro de Navidad ===== */
const tortuga = crear('button', '', '', $('escritorio'));
tortuga.id = 'tortuga';
tortuga.setAttribute('aria-label', 'Tortuguita');
tortuga.append(pixel(TORTU_PIXEL));
crear('i', 'globito', '♥', tortuga);
const FRASES = [DATA_BASE.tema.frase, 'Debajo del árbol quiero un abrazo tuyo. 🎁', 'Traje mi gorrito para pasar contigo la Navidad. 🎅', 'Lento pero seguro: cada día te quiero más. ♡'];
let frase = 0;
tortuga.onclick = () => {
  mostrarGlobo(FRASES[frase++ % FRASES.length]);
  bip(560, .14, 'triangle');
  navigator.vibrate?.(20);
  corazones(8);
};
