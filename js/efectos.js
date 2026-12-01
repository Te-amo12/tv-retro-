/* =====================================================================
   efectos.js — capa de magia, independiente del resto.
   Solo observa la página: si borras este archivo, todo sigue funcionando.
   ===================================================================== */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const escritorio = document.getElementById('escritorio');
  const azar = (a, b) => a + Math.random() * (b - a);
  const lienzo = (id, padre) => {
    const c = Object.assign(document.createElement('canvas'), { id });
    padre.append(c);
    return [c, c.getContext('2d')];
  };
  const [cMagia, magia] = lienzo('magia', document.body);
  const [cCielo, cielo] = lienzo('cielo-vivo', escritorio);
  let w, h, estrellas, luciernagas;

  function medir() {
    w = innerWidth; h = innerHeight;
    const d = Math.min(devicePixelRatio, 2);
    for (const [c, g] of [[cMagia, magia], [cCielo, cielo]]) {
      c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    }
    estrellas = Array.from({ length: 60 }, () => ({ x: azar(0, w), y: azar(0, h * .38), r: azar(.8, 2.4), f: azar(0, 6) }));
    luciernagas = Array.from({ length: 22 }, () => ({ x: azar(0, w), y: azar(h * .52, h * .88), f: azar(0, 6), v: azar(.3, .8) }));
  }
  addEventListener('resize', medir);
  medir();

  /* ----- estela de destellos que sigue al dedo o al mouse ----- */
  let chispas = [];
  const chispa = (x, y, fuerza) => {
    if (chispas.length > 140) return;
    chispas.push({ x, y, vx: azar(-fuerza, fuerza), vy: azar(-fuerza, fuerza), vida: 1, r: azar(2, 5), color: ['#ffd875', '#ffb3cb', '#ffffff'][chispas.length % 3] });
  };
  addEventListener('pointermove', e => chispa(e.clientX, e.clientY, .5), { passive: true });
  addEventListener('pointerdown', e => { for (let i = 0; i < 12; i++) chispa(e.clientX, e.clientY, 2.6); }, { passive: true });

  function estrella(g, x, y, r) {
    g.beginPath();
    g.moveTo(x, y - r);
    g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r);
    g.quadraticCurveTo(x, y, x - r, y); g.quadraticCurveTo(x, y, x, y - r);
    g.fill();
  }

  /* ----- humo, estrellas, estrella fugaz y luciérnagas ----- */
  let humo = [], reloj = 0, fugaz = null, antes = 0;
  function chimenea() {
    const ancho = w > 760;
    const s = Math.min(1.35, Math.max(.55, Math.min(w / 900, h / 640))) * (ancho ? 1.15 : 1);
    return [w * (ancho ? .66 : .72) + 32 * s, h * (ancho ? .52 : .46) + h * .09 - 148 * s];
  }

  function cuadro(ms) {
    requestAnimationFrame(cuadro);
    const dt = Math.min(3, (ms - antes) / 16.7 || 1);
    antes = ms;
    const t = ms / 1000;

    magia.clearRect(0, 0, w, h);
    chispas = chispas.filter(p => (p.vida -= .025 * dt) > 0);
    for (const p of chispas) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += .03 * dt;
      magia.globalAlpha = p.vida; magia.fillStyle = p.color;
      estrella(magia, p.x, p.y, p.r * p.vida + 1);
    }
    magia.globalAlpha = 1;

    if (escritorio.classList.contains('fuera')) return;
    cielo.clearRect(0, 0, w, h);
    const noche = escritorio.dataset.fondo === 'noche';

    const [hx, hy] = chimenea();
    if ((reloj += dt) > 22) { reloj = 0; humo.push({ x: hx, y: hy, edad: 0 }); }
    humo = humo.filter(p => (p.edad += .006 * dt) < 1);
    for (const p of humo) {
      cielo.fillStyle = `rgba(255,246,244,${.5 * (1 - p.edad)})`;
      cielo.beginPath();
      cielo.arc(p.x + Math.sin(p.edad * 7) * 9 + p.edad * 24, p.y - p.edad * 80, 4 + p.edad * 13, 0, 7);
      cielo.fill();
    }

    if (!noche) return;
    for (const e of estrellas) {
      cielo.fillStyle = `rgba(255,243,201,${.35 + .65 * Math.abs(Math.sin(t * 1.3 + e.f))})`;
      estrella(cielo, e.x, e.y, e.r * 2);
    }
    for (const l of luciernagas) {
      const x = l.x + Math.sin(t * l.v + l.f) * 30, y = l.y + Math.cos(t * l.v * 1.4 + l.f) * 18;
      const brillo = cielo.createRadialGradient(x, y, 0, x, y, 9);
      brillo.addColorStop(0, `rgba(255,236,140,${.5 + .5 * Math.sin(t * 2 + l.f)})`);
      brillo.addColorStop(1, 'rgba(255,236,140,0)');
      cielo.fillStyle = brillo; cielo.fillRect(x - 9, y - 9, 18, 18);
    }
    if (!fugaz && Math.random() < .004) fugaz = { x: azar(w * .2, w), y: azar(0, h * .2), edad: 0 };
    if (fugaz) {
      fugaz.edad += .018 * dt;
      const x = fugaz.x - fugaz.edad * 260, y = fugaz.y + fugaz.edad * 110;
      cielo.strokeStyle = `rgba(255,248,220,${1 - fugaz.edad})`; cielo.lineWidth = 2;
      cielo.beginPath(); cielo.moveTo(x, y); cielo.lineTo(x + 60, y - 25); cielo.stroke();
      if (fugaz.edad >= 1) fugaz = null;
    }
  }
  requestAnimationFrame(cuadro);

  /* ----- guirnalda de luces navideñas ----- */
  const NS = 'http://www.w3.org/2000/svg';
  const guirnalda = document.createElementNS(NS, 'svg');
  guirnalda.setAttribute('class', 'guirnalda');
  function colgar() {
    const tramo = 150, n = Math.ceil(innerWidth / tramo);
    let cable = 'M0 2', focos = '';
    for (let i = 0; i < n; i++) {
      cable += ` Q${i * tramo + tramo / 2} 26 ${(i + 1) * tramo} 2`;
      for (let k = 1; k < 5; k++) {
        const u = k / 5, color = ['#ffd875', '#ff7da4', '#8fd0a0', '#9fd3ff'][(i * 4 + k) % 4];
        focos += `<circle cx="${(i + u) * tramo}" cy="${2 + 48 * u * (1 - u) + 5}" r="4.5" fill="${color}" color="${color}" style="animation-delay:${(i + k) % 5 * .3}s"/>`;
      }
    }
    guirnalda.innerHTML = `<path d="${cable}" fill="none" stroke="#3f5b45" stroke-width="2"/>${focos}`;
  }
  addEventListener('resize', colgar);
  colgar();
  escritorio.append(guirnalda);

  /* ----- telón de corazón al cambiar de escena ----- */
  const cambios = new MutationObserver(lista => {
    const entra = lista.some(m => m.oldValue?.includes('fuera') && !m.target.classList.contains('fuera'));
    if (!entra) return;
    const telon = Object.assign(document.createElement('div'), { className: 'telon' });
    telon.innerHTML = '<svg viewBox="0 0 32 32"><path d="M16 29C-6 15 6-4 16 9 26-4 38 15 16 29Z"/></svg>';
    document.body.append(telon);
    setTimeout(() => telon.remove(), 1400);
  });
  document.querySelectorAll('.escena').forEach(s => cambios.observe(s, { attributeFilter: ['class'], attributeOldValue: true }));

  /* ----- el sobre se inclina siguiendo el puntero ----- */
  const sobre = document.querySelector('.ramo-sobre');
  document.getElementById('sobre').addEventListener('pointermove', e => {
    sobre.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 18 + 'deg');
    sobre.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 14 + 'deg');
  });

  /* ----- al encender el árbol suena "Jingle Bells" (1857, dominio público) ----- */
  let audio;
  const arbol = document.getElementById('arbol-navidad');
  arbol.addEventListener('click', () => setTimeout(() => {
    if (!arbol.classList.contains('encendido')) return;
    audio ||= new AudioContext();
    audio.resume();
    const MI = 659.3, SOL = 784, DO = 523.3, RE = 587.3;
    let cuando = audio.currentTime;
    for (const [nota, largo] of [[MI, 1], [MI, 1], [MI, 2], [MI, 1], [MI, 1], [MI, 2], [MI, 1], [SOL, 1], [DO, 1.5], [RE, .5], [MI, 4]]) {
      const osc = audio.createOscillator(), vol = audio.createGain(), dura = largo * .17;
      osc.type = 'triangle'; osc.frequency.value = nota;
      vol.gain.setValueAtTime(.09, cuando);
      vol.gain.exponentialRampToValueAtTime(.001, cuando + dura);
      osc.connect(vol).connect(audio.destination);
      osc.start(cuando); osc.stop(cuando + dura);
      cuando += dura;
    }
  }));
})();
