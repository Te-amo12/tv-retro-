/* Módulo de audio y video con mensajes sincronizados al tiempo del reproductor.
   sync: [segundo, "texto"]. Son palabras tuyas (no la letra de la canción):
   cámbialas y ajusta los segundos como quieras. */
const DATA_BASE = {
  canciones: [
    { id: 'small-worlds', titulo: 'Small Worlds', artista: 'Mac Miller', youtubeId: 'OyU5bkxqS_Q', sync: [
      [0, 'Ponte cómoda, amor. Esta va para ti.'], [15, 'El mundo se me hace pequeño cuando estás cerca.'],
      [35, 'Me gusta pensar que aquí solo entramos tú y yo.'], [60, 'Si hoy fue un día pesado, descansa conmigo.'],
      [90, 'Voy despacio, pero voy en serio.'], [130, 'Guardo cada risa tuya.'], [180, 'Gracias por quedarte hasta aquí. Te amo.'] ] },
    { id: 'my-one-and-only-love', titulo: 'My One and Only Love', artista: 'Mon Laferte, Natalia Lafourcade y Silvana Estrada', youtubeId: 'lcoqOPaBe9M', sync: [
      [0, 'Escúchala con los ojos cerrados.'], [16, 'Gracias por dejarme estar en tu vida otra vez.'],
      [45, 'Quiero cuidarte bonito, sin apuro.'], [80, 'Eres lo más feliz que me puede pasar.'],
      [110, 'Que lo nuestro tenga muchas navidades.'], [150, 'Pienso en ti cada día.'] ] },
    { id: 'primaveral', titulo: 'Primaveral', artista: 'Mon Laferte', youtubeId: 'plUBZosuW7M', sync: [
      [0, 'Un poquito de primavera en diciembre.'], [15, 'Mirarte es mi parte favorita del día.'],
      [45, 'Contigo hasta lo normal se siente especial.'], [80, 'Me gusta la calma que me das.'],
      [120, 'Eres de lo mejor que me ha pasado.'], [150, 'Abrázame cuando termine la canción.'] ] },
    { id: 'azul', titulo: 'Azul', artista: 'Zoé', youtubeId: 'TeqXZY4P6Mk', sync: [
      [0, 'Esta suena a cielo de noche.'], [24, 'Te busco hasta en las cosas pequeñas.'],
      [50, 'Mi lugar favorito sigue siendo a tu lado.'], [85, 'Si el cielo se pone azul, piensa en mí.'],
      [140, 'Te amo. Con cariño, B.'] ] }
  ],
  tema: {
    frase: 'Soy tu tortuguita: voy despacio, pero esta Navidad también llego a ti. 🐢🎄',
    notaCasete: 'Dale play y léeme mientras suena — B.'
  }
};

const Reproductor = {
  lista: DATA_BASE.canciones.filter(c => {
    const ok = c.titulo && c.artista && c.youtubeId;
    if (!ok) console.warn('Canción incompleta:', c);
    return ok;
  }),
  i: 0, video: null, sonando: false, listo: false, raiz: null,
  actual: 0, total: 0, versoActivo: -1, azar: false,
  alCambiar: () => {}, alAvanzar: () => {},

  orden(func, ...args) { this.video?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*'); },
  escuchar() { this.video?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'amor' }), '*'); },
  alternar() {
    if (!this.video) return renderCancion(this.lista[this.i].id);
    this.orden(this.sonando ? 'pauseVideo' : 'playVideo');
    this.estado(!this.sonando);
  },
  saltar(paso) { renderCancion(this.lista[(this.i + paso + this.lista.length) % this.lista.length].id); },
  siguiente() { this.saltar(this.azar ? 1 + Math.floor(Math.random() * (this.lista.length - 1)) : 1); },
  anterior() { this.saltar(-1); },
  mezclar() { this.azar = !this.azar; this.pintar(); },
  irASegundo(seg) {
    if (!this.video) renderCancion(this.lista[this.i].id);
    this.orden('seekTo', seg, true);
    this.orden('playVideo');
    this.estado(true);
  },
  estado(sonando) { this.sonando = sonando; this.pintar(); },
  aviso(texto) { const a = this.raiz?.querySelector('.aviso'); if (a) a.textContent = texto; },
  pintar() {
    const c = this.lista[this.i];
    if (this.raiz) {
      this.raiz.classList.toggle('sonando', this.sonando);
      this.raiz.querySelector('.ahora').textContent = this.video ? `${c.titulo} · ${c.artista}` : 'elige una canción ♡';
      this.raiz.querySelector('.play').textContent = this.sonando ? '⏸' : '▶';
      this.raiz.querySelectorAll('.pista').forEach((b, n) => b.classList.toggle('on', n === this.i));
    }
    this.alCambiar(c);
  },
  sincronizar(seg) {
    this.actual = seg;
    this.alAvanzar(seg, this.total);
    const lista = this.lista[this.i].sync;
    let idx = 0;
    while (idx + 1 < lista.length && seg >= lista[idx + 1][0]) idx++;
    if (idx === this.versoActivo) return;
    const caja = this.raiz?.querySelector('.letra-sync');
    if (!caja) return;
    this.versoActivo = idx;
    const versos = caja.children;
    [...versos].forEach((v, k) => { v.classList.toggle('activo', k === idx); v.classList.toggle('pasado', k < idx); });
    /* se mueve solo la columna, no toda la página */
    const v = versos[idx];
    if (v) caja.parentElement.scrollTo({ top: v.offsetTop - caja.parentElement.clientHeight / 2, behavior: 'smooth' });
  }
};

function pintarVersos(cancion) {
  const destino = Reproductor.raiz?.querySelector('.letra-sync');
  if (!destino) return;
  Reproductor.versoActivo = -1;
  destino.replaceChildren(...cancion.sync.map(([seg, texto], idx) => {
    const b = Object.assign(document.createElement('button'), { className: 'verso-sync' + (idx ? '' : ' activo'), textContent: texto });
    b.onclick = () => Reproductor.irASegundo(seg);
    return b;
  }));
}

function renderCancion(id) {
  const n = Reproductor.lista.findIndex(c => c.id === id);
  if (n < 0) { console.warn('No existe la canción:', id); return false; }
  const cancion = Reproductor.lista[n];
  const destino = document.querySelector('.v-mixtape .reproductor') || crearMixtapeOculto();
  Reproductor.i = n; Reproductor.actual = Reproductor.total = 0;
  Reproductor.alAvanzar(0, 0);
  Reproductor.aviso('');
  pintarVersos(cancion);

  if (Reproductor.video && Reproductor.listo) Reproductor.orden('loadVideoById', cancion.youtubeId);
  else {
    const marco = Object.assign(document.createElement('div'), { className: 'marco-rosa' });
    const video = document.createElement('iframe');
    video.title = 'Reproductor de canciones';
    video.allow = 'autoplay; encrypted-media';
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    const origen = location.protocol.startsWith('http') ? '&origin=' + encodeURIComponent(location.origin) : '';
    video.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(cancion.youtubeId)}?autoplay=1&playsinline=1&rel=0&enablejsapi=1${origen}`;
    video.onload = () => {
      Reproductor.escuchar();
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

/* Respuestas del reproductor de YouTube: tiempo real, fin y errores */
addEventListener('message', e => {
  if (!Reproductor.video || e.source !== Reproductor.video.contentWindow) return;
  let dato;
  try { dato = JSON.parse(e.data); } catch { return; }
  Reproductor.listo = true;
  if (dato.event === 'infoDelivery') {
    if (typeof dato.info?.duration === 'number') Reproductor.total = dato.info.duration;
    if (typeof dato.info?.currentTime === 'number') Reproductor.sincronizar(dato.info.currentTime);
  }
  if (dato.event === 'onError') {
    Reproductor.estado(false);
    Reproductor.aviso('Esta no suena aquí. Prueba la siguiente ♡');
  }
  if (dato.event === 'onStateChange') {
    if (dato.info === 0) Reproductor.siguiente();
    if (dato.info === 1) Reproductor.estado(true);
    if (dato.info === 2) Reproductor.estado(false);
  }
});

/* Pide el segundo actual mientras suena */
setInterval(() => { if (Reproductor.sonando) Reproductor.escuchar(); }, 400);
