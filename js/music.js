/* Módulo de audio y video con letras sincronizadas al tiempo del reproductor (estilo Spicetify). */
const DATA_BASE = {
  canciones: [
    {
      id: 'small-worlds',
      titulo: 'Small Worlds',
      artista: 'Mac Miller',
      youtubeId: 'OyU5bkxqS_Q',
      // [segundo, "estrofa"] sincronizado con el video
      sync: [
        [0, "Yeah, yeah"],
        [14, "The world is so small till it ain't\nYeah, I'm buildin' up a wall till it break"],
        [22, "She hate it when I call and it's late\nI don't wanna keep you waitin'\nI hope I never keep you waitin'"],
        [33, "I think I know it all, but I don't\nWhy you always at the mall when you broke?"],
        [41, "And I just wanna ball, maybe dunk\nBut I never been tall, yeah\nI might trip, I never fall"],
        [52, "God knows I came close (don't try this at home)\nI know I probably need to do better\nFuck whoever, keep my shit together"],
        [63, "You never told me bein' rich was so lonely\nNobody know me, oh, well\nHard to complain from this five-star hotel"],
        [74, "I'm always in a rush, I've been thinkin' too much, but\nKeep it on the hush, no one need to know, just us"],
        [84, "That's really all it takes\nWe don't need nothin' but today (day)\nToday (day), today (day), today (day)"],
        [95, "The world is so small till it ain't\nI'm buildin' up a wall till it break\nShe hate it when I call and it's late"],
        [104, "I don't wanna keep you waitin'\nI hope I never keep you waitin'"],
        [135, "Yeah, got a bad attitude, playin' till I'm out of moves\nNo need for shame, I get mo' peace at slow speeds"],
        [147, "Go beat the game, young control freak\nIt's cold in my veins, I'm below freezin', snow season"],
        [168, "All I got is a little bit of space and time\nDrawin' shapes and lines of a world we made"],
        [178, "Tomorrow may be right around the corner\nBut I swear it's gon' be worth it if I make you wait\nThere's somewhere above you, keep reachin' up"],
        [189, "That's really all it takes\nWe don't need nothin' but today\nToday, today, today"],
        [199, "The world is so small till it ain't\nI'm buildin' up a wall till it break\nShe hate it when I call and it's late\nI don't wanna keep you waitin'\nI hope I never keep you waitin'"],
        [221, "Yeah, nine times out of ten, I get it wrong\nThat's why I wrote this song, tell myself to hold on"],
        [242, "Ooh, I been a fool, but it's cool, that's what human beings do\nKeep your eyes to the sky, never glued to your shoes"],
        [254, "Guess there was a time when my mind was consumed\nBut the Sun comin' out now, clouds start to move\nDon't tell me nothin' but the truth"]
      ]
    },
    {
      id: 'my-one-and-only-love',
      titulo: 'My One and Only Love',
      artista: 'Mon Laferte, Natalia Lafourcade y Silvana Estrada',
      youtubeId: 'lcoqOPaBe9M',
      sync: [
        [0, "(Uh-uh-uh-uh)"],
        [16, "Mi querido amor\nYo sé, quedaron cicatrices\nHoy será mejor\nYa sabemos de nuestros matices"],
        [33, "Ah, ah, yo sé que sanará\nAh, ah, yo sé que sanará"],
        [45, "No hay razón\nPara no amarte como te amo\nRazón, estaremos bien\nNo lloraremos, ah-ah, ah-ah-ah"],
        [63, "Llorar, ah-ah, estaremos bien\nNo lloraremos\n(Uh-uh-uh-uh)"],
        [82, "Mi querido amor, seremos un lugar seguro\nEl tiempo pasará, tenemos miles de futuros"],
        [99, "Ah, ah, yo sé que sanará\nAh, ah, yo sé que sanará"],
        [112, "No hay razón\nPara no amarte como te amo\nRazón, estaremos bien\nNo lloraremos, ah-ah, ah-ah-ah"],
        [135, "(Uh-uh-uh-uh)\nY, de blanco, te esperé en el altar (ah)\nTú eres lo que siempre yo soñé (uh)\nMi amor, mi único y verdadero amor (uh)"],
        [156, "No hay razón\nPara no amarte como te amo\nRazón, estaremos bien\nNo lloraremos, ah-ah, ah-ah-ah\nAh-ah, tú y yo en cada eternidad"]
      ]
    },
    {
      id: 'primaveral',
      titulo: 'Primaveral',
      artista: 'Mon Laferte',
      youtubeId: 'plUBZosuW7M',
      sync: [
        [0, "♪ Introducción..."],
        [15, "¿Qué puedo decir al verte así?\nNo hay nada que me guste más que estar desnudos\nRecién acabamos de hacer el amor"],
        [27, "Y escuchamos mirando al techo esa canción\nQue habla de si esto será real\nQue habla de si esto es una locura\nQue habla que tú ya colgaste tu armadura en mi portal"],
        [43, "Días de amor primaveral\nHumanos que son sentimental\nTiempo de mi bipolaridad, soy inestable pero sabes que te amo"],
        [58, "Días de amor primaveral\nNadie me ha querido tan real\nEres lo mejor que me ha pasado\nY aunque sé que puedo ser insoportable"],
        [82, "Cuando mi habitación alcanza para dos\nTodo el universo calza bajo el mismo sol\nA veces todo es tan normal, tan tranquilo\nNo creo haberme visto antes, ahora me veo cuando te miro"],
        [102, "Luego me preparo un té\nY me voy a tocar la guitarra\nTú te quedas dormido y te hago esta canción para que estés tranquilo"],
        [116, "Días de amor primaveral\nHumanos que son sentimental\nTiempo de mi bipolaridad, soy inestable pero sabes que te amo"],
        [131, "Días de amor primaveral\nNadie me ha querido tan real\nEres lo mejor que me ha pasado\nY aunque sé que puedo ser insoportable"],
        [154, "A veces me siento cansada\nY llego a tumbarme en la cama\nA veces me aburre la vida\nTú me haces más bellos los días"]
      ]
    },
    {
      id: 'azul',
      titulo: 'Azul',
      artista: 'Zoé',
      youtubeId: 'TeqXZY4P6Mk',
      sync: [
        [0, "♪ Introducción..."],
        [24, "Tú, qué manera de aferrarte, tú\nTú, que me orbitas como el sol\nTú, pegada a la pared"],
        [36, "Tú, que habitas en mi mente, tú\nTú, en cada esquina, tú\nTú, debajo del mantel"],
        [48, "Estoy cayéndome a pedazos por tu ausencia\nY lo peor es que no quiero verte nunca\nEstoy hundiéndome en el hábito de amarte\nY tú ya me olvidaste"],
        [72, "Tu mirada en el retrovisor\nTú, con el vestido azul\nTú, llorando en el andén"],
        [85, "Estoy cayéndome a pedazos por tu ausencia\nY lo peor es que no quiero verte nunca\nEstoy hundiéndome en el hábito de amarte\nY tú ya tienes a otro"],
        [106, "Tienes a otro\nYa tienes otro\nYa me olvidaste, ah\nYa me olvidaste, uh\nYa me olvidaste"],
        [142, "Estoy cayéndome a pedazos por tu ausencia\nY lo peor es que no quiero verte nunca\nEstoy hundiéndome en el hábito de amarte\nY tú ya me olvidaste"],
        [165, "Ya me olvidaste\nYa tienes otro"]
      ]
    }
  ],
  tema: {
    frase: 'Soy tu tortuguita: voy despacio, pero esta Navidad también llego a ti. 🐢🎄',
    notaCasete: 'Dale play y lee la letra conmigo — B.'
  }
};

const Reproductor = {
  lista: DATA_BASE.canciones,
  i: 0, video: null, sonando: false, listo: false, raiz: null,
  tiempoActual: 0, versoActivo: -1,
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
  irASegundo(seg) {
    if (!this.video) return;
    this.orden('seekTo', seg, true);
    this.orden('playVideo');
    this.estado(true);
  },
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
  sincronizarLetra(seg) {
    this.tiempoActual = seg;
    const c = this.lista[this.i];
    const contenedor = this.raiz?.querySelector('.letra-sync');
    if (!contenedor || !c?.sync) return;

    let idx = 0;
    for (let j = 0; j < c.sync.length; j++) {
      if (seg >= c.sync[j][0]) idx = j;
      else break;
    }
    if (idx === this.versoActivo) return;
    this.versoActivo = idx;

    const versos = contenedor.querySelectorAll('.verso-sync');
    versos.forEach((v, k) => {
      v.classList.toggle('activo', k === idx);
      v.classList.toggle('pasado', k < idx);
    });
    const activo = versos[idx];
    if (activo) {
      activo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
};

function pintarVersos(cancion) {
  const destino = Reproductor.raiz?.querySelector('.letra-sync');
  if (!destino) return;
  Reproductor.versoActivo = -1;
  destino.replaceChildren();
  cancion.sync.forEach(([seg, texto], idx) => {
    const p = document.createElement('p');
    p.className = 'verso-sync' + (idx === 0 ? ' activo' : '');
    p.textContent = texto;
    p.title = 'Toca para saltar a este momento';
    p.onclick = () => Reproductor.irASegundo(seg);
    destino.append(p);
  });
}

function renderCancion(id) {
  const n = Reproductor.lista.findIndex(c => c.id === id);
  const destino = Reproductor.raiz?.querySelector('.reproductor');
  if (n < 0 || !destino) return false;
  const cancion = Reproductor.lista[n];
  Reproductor.i = n;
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

/* Recibe el tiempo real del iframe de YouTube para sincronizar la letra */
addEventListener('message', e => {
  if (!Reproductor.video || e.source !== Reproductor.video.contentWindow) return;
  let dato;
  try { dato = JSON.parse(e.data); } catch { return; }
  Reproductor.listo = true;
  if (dato.event === 'infoDelivery' && typeof dato.info?.currentTime === 'number') {
    Reproductor.sincronizarLetra(dato.info.currentTime);
  }
  if (dato.event === 'onError') {
    Reproductor.estado(false);
    Reproductor.aviso('Abre en Live Server o GitHub Pages para reproducir aquí ♡');
  }
  if (dato.event === 'onStateChange') {
    if (dato.info === 0) Reproductor.siguiente();
    if (dato.info === 1) Reproductor.estado(true);
    if (dato.info === 2) Reproductor.estado(false);
  }
});

/* Consulta el segundo actual cada 400ms mientras suena */
setInterval(() => {
  if (Reproductor.video && Reproductor.sonando) {
    Reproductor.video.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'amor' }), '*');
  }
}, 400);
