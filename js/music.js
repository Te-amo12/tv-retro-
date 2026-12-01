/* Módulo de audio y video.
   Aquí viven los datos de las canciones para cambiarlas sin tocar la lógica. */
const DATA_BASE = {
  // letra: espacio para tus palabras sobre cada canción. Vacío = frase de respaldo.
  canciones: [
    { id: 'small-worlds', titulo: 'Small Worlds', artista: 'Mac Miller', letra: '', youtubeId: 'OyU5bkxqS_Q' },
    { id: 'my-one-and-only-love', titulo: 'My One and Only Love', artista: 'Mon Laferte, Natalia Lafourcade y Silvana Estrada', letra: '', youtubeId: 'lcoqOPaBe9M' },
    { id: 'yoko', titulo: 'Yoko', artista: 'Álvaro Díaz', letra: '', youtubeId: 'oWOPF2tZqm0' },
    { id: 'primaveral', titulo: 'Primaveral', artista: 'Mon Laferte', letra: '', youtubeId: 'plUBZosuW7M' },
    { id: 'azul', titulo: 'Azul', artista: 'Zoé', letra: '', youtubeId: 'TeqXZY4P6Mk' }
  ],
  tema: {
    animal: 'tortuga',
    frase: 'Soy tu tortuguita: voy despacio, pero siempre llego a ti. 🐢',
    respaldo: 'Esta letra la canto mejor yo, pero aquí está mi canción favorita para ti 🎶',
    notaCasete: 'Amor: te grabé tus canciones. Dale play y piensa en mí. — B.'
  }
};

/* Valida antes de pintar: un dato roto avisa en consola y no rompe la página */
function cancionValida(c) {
  const ok = Boolean(c?.titulo?.trim() && c?.artista?.trim() && c?.youtubeId?.trim());
  if (!ok) console.warn('Canción incompleta:', c);
  return ok;
}

/* ===== Reproductor: un solo video que va cambiando de canción =====
   Se controla con mensajes al marco de YouTube, sin cargar librerías. */
const Reproductor = {
  lista: DATA_BASE.canciones.filter(cancionValida),
  i: 0, video: null, sonando: false, listo: false, raiz: null,
  alCambiar: () => {},

  orden(func, ...args) {
    this.video?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  },
  alternar() {
    if (!this.video) return renderCancion(this.lista[this.i].id);
    this.orden(this.sonando ? 'pauseVideo' : 'playVideo');
    this.estado(!this.sonando);
  },
  saltar(paso) { renderCancion(this.lista[(this.i + paso + this.lista.length) % this.lista.length].id); },
  siguiente() { this.saltar(1); },
  anterior() { this.saltar(-1); },
  estado(sonando) { this.sonando = sonando; this.pintar(); },
  aviso(texto) { const a = this.raiz?.querySelector('.aviso'); if (a) a.textContent = texto; },
  pintar() {
    const c = this.lista[this.i];
    if (this.raiz) {
      this.raiz.querySelector('.casete').classList.toggle('sonando', this.sonando);
      this.raiz.querySelector('.ahora').textContent = this.video ? `${c.titulo} · ${c.artista}` : 'elige una canción ♡';
      this.raiz.querySelector('.play').textContent = this.sonando ? '⏸' : '▶';
      this.raiz.querySelectorAll('.pista').forEach((b, n) => b.classList.toggle('on', Boolean(this.video) && n === this.i));
    }
    this.alCambiar(this.video ? c : null);
  },
  apagar() { this.video = null; this.raiz = null; this.sonando = false; this.listo = false; this.alCambiar(null); }
};

/* Pone la canción "id" en el reproductor (valida antes de tocar el DOM) */
function renderCancion(id) {
  const n = Reproductor.lista.findIndex(c => c.id === id);
  const destino = Reproductor.raiz?.querySelector('.reproductor');
  if (n < 0 || !destino) { console.warn('No se pudo poner la canción:', id); return false; }
  const cancion = Reproductor.lista[n];
  Reproductor.i = n;
  Reproductor.aviso('');
  Reproductor.raiz.querySelector('.letra').textContent = cancion.letra?.trim() || DATA_BASE.tema.respaldo;

  if (Reproductor.video && Reproductor.listo) Reproductor.orden('loadVideoById', cancion.youtubeId);
  else {
    const marco = Object.assign(document.createElement('div'), { className: 'marco-rosa' });
    const video = document.createElement('iframe');
    video.title = 'Reproductor de canciones';
    video.allow = 'autoplay; encrypted-media';
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    const origen = location.protocol.startsWith('http') ? '&origin=' + encodeURIComponent(location.origin) : '';
    video.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(cancion.youtubeId)}?autoplay=1&playsinline=1&rel=0&enablejsapi=1${origen}`;
    /* al cargar, pedimos que nos avise cuando termine o falle */
    video.onload = () => {
      video.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'amor' }), '*');
      Reproductor.orden('addEventListener', 'onStateChange');
      Reproductor.orden('addEventListener', 'onError');
    };
    Reproductor.video = video;
    Reproductor.listo = false;
    marco.append(video);
    destino.replaceChildren(marco);
  }
  Reproductor.estado(true);
  return true;
}

/* Si el dueño no permite oírla aquí, se abre en una ventanita de YouTube */
function ofrecerVentana(cancion) {
  const boton = Object.assign(document.createElement('button'), { className: 'boton', textContent: '♡ escuchar en una ventanita' });
  boton.onclick = () => window.open('https://www.youtube.com/watch?v=' + encodeURIComponent(cancion.youtubeId), 'cancion', 'width=480,height=420');
  Reproductor.aviso('Esta solo suena en YouTube ');
  Reproductor.raiz?.querySelector('.aviso').append(boton);
}

/* Respuestas del video: pasa sola a la siguiente canción */
addEventListener('message', e => {
  if (!Reproductor.video || e.source !== Reproductor.video.contentWindow) return;
  let dato;
  try { dato = JSON.parse(e.data); } catch { return; }
  Reproductor.listo = true;
  if (dato.event === 'onError') {
    Reproductor.estado(false);
    ofrecerVentana(Reproductor.lista[Reproductor.i]);
  }
  if (dato.event === 'onStateChange') {
    if (dato.info === 0) Reproductor.siguiente();
    if (dato.info === 1) Reproductor.estado(true);
    if (dato.info === 2) Reproductor.estado(false);
  }
});

/* Si la vista bloquea YouTube, se avisa en rosa en vez de un cuadro roto */
document.addEventListener('securitypolicyviolation', () => Reproductor.aviso('Aquí YouTube está bloqueado: ábrela con Live Server o GitHub Pages.'));
