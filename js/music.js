/* Módulo de audio y video con las letras completas integradas. */
const DATA_BASE = {
  canciones: [
    {
      id: 'small-worlds',
      titulo: 'Small Worlds',
      artista: 'Mac Miller',
      youtubeId: 'OyU5bkxqS_Q',
      letra: `Yeah, yeah

The world is so small till it ain't
Yeah
I'm buildin' up a wall till it break
She hate it when I call and it's late
I don't wanna keep you waitin'
I hope I never keep you waitin'
Yeah

I think I know it all, but I don't
Why you always at the mall when you broke?
Yeah
And I just wanna ball, maybe dunk
But I never been tall, yeah
I might trip, I never fall
God knows I came close (don't try this at home)
I know I probably need to do better
Fuck whoever, keep my shit together
You never told me bein' rich was so lonely
Nobody know me, oh, well
Hard to complain from this five-star hotel
I'm always in a rush, I've been thinkin' too much, but
Keep it on the hush, no one need to know, just us

That's really all it takes
We don't need nothin' but today (day)
Today (day), today (day), today (day)

The world is so small till it ain't (till it ain't, till it ain't, till it ain't)
I'm buildin' up a wall till it break (till it break, till it break, till it break)
She hate it when I call and it's late (and it's late, and it's late)
I don't wanna keep you waitin' (I don't wanna keep you waitin')
I hope I never keep you waitin' (I hope I never keep you waitin', waitin', waitin')

Yeah, got a bad attitude, playin' till I'm out of moves
No need for shame, I get mo' peace at slow speeds
Go beat the game, young control freak
It's cold in my veins, I'm below freezin', snow season (made me)
They know that I so need my space
Don't wanna grow old, so I smoke just in case
She say that I glow below the waist
And the stroke is just so PGA
All I got is a little bit of space and time
Drawin' shapes and lines of a world we made
Tomorrow may be right around the corner
But I swear it's gon' be worth it if I make you wait
There's somewhere above you, keep reachin' up

That's really all it takes (that's really all it takes)
We don't need nothin' but today (day)
Today (day), today (day), today (day)

The world is so small till it ain't
I'm buildin' up a wall till it break
She hate it when I call and it's late
I don't wanna keep you waitin'
I hope I never keep you waitin'

Yeah, nine times out of ten, I get it wrong
That's why I wrote this song, tell myself to hold on
I can feel my fingers slippin', in a motherfuckin' instant I'll be gone
Do you want it all if it's all mediocre?
Starin' at the wall and the wall full of posters
Lookin' at my dreams, who I wanna be?
I guess you gotta see it to believe
Ooh, I been a fool, but it's cool, that's what human beings do
Keep your eyes to the sky, never glued to your shoes
Guess there was a time when my mind was consumed
But the Sun comin' out now, clouds start to move
Don't tell me nothin' but the truth
I'm tired, I don't got a spare second
Win or lose, win or lose
I don't keep count, nobody checkin'`
    },
    {
      id: 'my-one-and-only-love',
      titulo: 'My One and Only Love',
      artista: 'Mon Laferte, Natalia Lafourcade y Silvana Estrada',
      youtubeId: 'lcoqOPaBe9M',
      letra: `(Uh-uh-uh-uh)

Mi querido amor
Yo sé, quedaron cicatrices
Hoy será mejor
Ya sabemos de nuestros matices
Ah, ah, yo sé que sanará
Ah, ah, yo sé que sanará

No hay razón
Para no amarte como te amo
Razón, estaremos bien
No lloraremos, ah-ah, ah-ah-ah
Llorar, ah-ah, estaremos bien
No lloraremos

(Uh-uh-uh-uh)

Mi querido amor, seremos un lugar seguro
El tiempo pasará, tenemos miles de futuros
Ah, ah, yo sé que sanará
Ah, ah, yo sé que sanará

No hay razón
Para no amarte como te amo
Razón, estaremos bien
No lloraremos, ah-ah, ah-ah-ah
Ah-ah, ah-ah-ah

(Uh-uh-uh-uh)
Y, de blanco, te esperé en el altar (ah)
Tú eres lo que siempre yo soñé (uh)
Mi amor, mi único y verdadero amor (uh)

No hay razón
Para no amarte como te amo
Razón, estaremos bien
No lloraremos, ah-ah, ah-ah-ah
Ah-ah, tú y yo en cada eternidad`
    },
    {
      id: 'primaveral',
      titulo: 'Primaveral',
      artista: 'Mon Laferte',
      youtubeId: 'plUBZosuW7M',
      letra: `¿Qué puedo decir al verte así?
No hay nada que me guste más que estar desnudos
Recién acabamos de hacer el amor
Y escuchamos mirando al techo esa canción
Que habla de si esto será real
Que habla de si esto es una locura
Que habla que tú ya colgaste tu armadura en mi portal

Días de amor primaveral
Humanos que son sentimental
Tiempo de mi bipolaridad, soy inestable pero sabes que te amo
Días de amor primaveral
Nadie me ha querido tan real
Eres lo mejor que me ha pasado
Y aunque sé que puedo ser insoportable

Cuando mi habitación alcanza para dos
Todo el universo calza bajo el mismo sol
A veces todo es tan normal, tan tranquilo
No creo haberme visto antes, ahora me veo cuando te miro
Luego me preparo un té
Y me voy a tocar la guitarra
Tú te quedas dormido y te hago esta canción para que estés tranquilo

Días de amor primaveral
Humanos que son sentimental
Tiempo de mi bipolaridad, soy inestable pero sabes que te amo
Días de amor primaveral
Nadie me ha querido tan real
Eres lo mejor que me ha pasado
Y aunque sé que puedo ser insoportable

A veces me siento cansada
Y llego a tumbarme en la cama
A veces me aburre la vida
Tú me haces más bellos los días`
    },
    {
      id: 'azul',
      titulo: 'Azul',
      artista: 'Zoé',
      youtubeId: 'TeqXZY4P6Mk',
      letra: `Tú, qué manera de aferrarte, tú
Tú, que me orbitas como el sol
Tú, pegada a la pared
Tú, que habitas en mi mente, tú
Tú, en cada esquina, tú
Tú, debajo del mantel

Estoy cayéndome a pedazos por tu ausencia
Y lo peor es que no quiero verte nunca
Estoy hundiéndome en el hábito de amarte
Y tú ya me olvidaste

Tu mirada en el retrovisor
Tú, con el vestido azul
Tú, llorando en el andén

Estoy cayéndome a pedazos por tu ausencia
Y lo peor es que no quiero verte nunca
Estoy hundiéndome en el hábito de amarte
Y tú ya tienes a otro

Tienes a otro
Ya tienes otro
Ya me olvidaste, ah
Ya me olvidaste, uh
Ya me olvidaste

Estoy cayéndome a pedazos por tu ausencia
Y lo peor es que no quiero verte nunca
Estoy hundiéndome en el hábito de amarte
Y tú ya me olvidaste

Ya me olvidaste
Ya tienes otro`
    }
  ],
  tema: {
    animal: 'tortuga',
    frase: 'Soy tu tortuguita: voy despacio, pero esta Navidad también llego a ti. 🐢🎄',
    respaldo: 'Esta letra la canto mejor yo, pero aquí están tus canciones favoritas 🎶',
    notaCasete: 'Dale play y piensa en mí. — B.'
  }
};

function cancionValida(c) {
  const ok = Boolean(c?.titulo?.trim() && c?.artista?.trim() && c?.youtubeId?.trim());
  if (!ok) console.warn('Canción incompleta:', c);
  return ok;
}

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

function renderCancion(id) {
  const n = Reproductor.lista.findIndex(c => c.id === id);
  const destino = Reproductor.raiz?.querySelector('.reproductor');
  if (n < 0 || !destino) return false;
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

function ofrecerVentana(cancion) {
  const boton = Object.assign(document.createElement('button'), { className: 'boton', textContent: '♡ escuchar en una ventanita' });
  boton.onclick = () => window.open('https://www.youtube.com/watch?v=' + encodeURIComponent(cancion.youtubeId), 'cancion', 'width=480,height=420');
  Reproductor.aviso('Esta solo suena en YouTube ');
  Reproductor.raiz?.querySelector('.aviso').append(boton);
}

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

document.addEventListener('securitypolicyviolation', () => Reproductor.aviso('Aquí YouTube está bloqueado: ábrela con Live Server o GitHub Pages.'));
