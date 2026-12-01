/* Paisaje en acuarela pintado con código: montañas, casa nevada, farol,
   cerezos, cerca, camino, florero y jardín. Se repinta al cambiar el cielo. */
const Paisaje = (() => {
  const lienzo = document.getElementById('paisaje'), g = lienzo.getContext('2d');
  /* azar con semilla: el paisaje sale igual cada vez */
  let semilla = 1;
  const r = (a = 0, b = 1) => { semilla = (semilla * 16807) % 2147483647; return a + semilla / 2147483647 * (b - a); };
  const CIELOS = [
    { alto: ['#c9a8d8', '#f4bfd3', '#fde6d6'], monte: ['#b9a0cc', '#9d86b8'], pasto: ['#a9b878', '#7f9662', '#657c52'], sombra: 0 },
    { alto: ['#7d639f', '#e08aab', '#f9c99a'], monte: ['#8f6f9f', '#6f5488'], pasto: ['#8f9a66', '#6c7d54', '#4f6044'], sombra: .12 },
    { alto: ['#191436', '#40265c', '#8a5078'], monte: ['#3f2f60', '#2c2148'], pasto: ['#45585a', '#31434a', '#232f3a'], sombra: .38 }
  ];

  /* mancha de acuarela: varias capas translúcidas ligeramente movidas */
  function mancha(x, y, rx, ry, color, capas = 3, alfa = .45) {
    g.fillStyle = color;
    for (let k = 0; k < capas; k++) {
      g.globalAlpha = alfa;
      g.beginPath();
      g.ellipse(x + r(-rx, rx) * .15, y + r(-ry, ry) * .15, rx * r(.8, 1.1), ry * r(.8, 1.1), r(0, 3), 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
  }
  function forma(puntos, color, trazo) {
    g.beginPath();
    puntos.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.closePath();
    g.fillStyle = color; g.fill();
    if (trazo) { g.strokeStyle = trazo; g.lineWidth = 1.4; g.stroke(); }
  }
  function flor(x, y, t, color, centro = '#f7d27a') {
    g.fillStyle = color;
    for (let i = 0; i < 5; i++) {
      const a = i * 1.2566 + t;
      g.beginPath(); g.ellipse(x + Math.cos(a) * t * .55, y + Math.sin(a) * t * .55, t * .55, t * .35, a, 0, 7); g.fill();
    }
    g.fillStyle = centro; g.beginPath(); g.arc(x, y, t * .22, 0, 7); g.fill();
  }
  function lirio(x, y, t, giro, color) {
    g.save(); g.translate(x, y); g.rotate(giro);
    for (let i = 0; i < 6; i++) {
      g.rotate(Math.PI / 3);
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(t * .45, -t * .3, t, 0); g.quadraticCurveTo(t * .45, t * .3, 0, 0);
      g.fillStyle = i % 2 ? color : '#fdeef0'; g.fill();
      g.strokeStyle = '#a2486688'; g.lineWidth = .8; g.stroke();
    }
    g.fillStyle = '#d29236'; g.beginPath(); g.arc(0, 0, t * .12, 0, 7); g.fill();
    g.restore();
  }
  function cerezo(x, y, dir, largo) {
    g.strokeStyle = '#6d4048'; g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const fx = x + dir * largo * r(.45, 1), fy = y + r(-40, 110) + i * 14;
      const cx = x + dir * largo * .4, cy = y + r(-30, 60);
      g.lineWidth = 7 - i; g.beginPath(); g.moveTo(x, y + i * 18); g.quadraticCurveTo(cx, cy, fx, fy); g.stroke();
      for (let k = 0; k < 24; k++) {
        const t = r(.3, 1), u = 1 - t;
        flor(u * u * x + 2 * u * t * cx + t * t * fx + r(-18, 18), u * u * (y + i * 18) + 2 * u * t * cy + t * t * fy + r(-16, 16), r(4, 8), ['#f6b8ca', '#ee93b0', '#fbd5df'][k % 3]);
      }
    }
  }
  function loma(w, h, base, alto, color, ondas) {
    g.beginPath(); g.moveTo(0, h);
    g.lineTo(0, base);
    for (let i = 0; i < ondas; i++) {
      const x0 = w * i / ondas, x1 = w * (i + 1) / ondas;
      g.quadraticCurveTo((x0 + x1) / 2, base - alto * r(.5, 1.5), x1, base + r(-alto, alto) * .3);
    }
    g.lineTo(w, h); g.fillStyle = color; g.fill();
  }
  function casa(x, y, s, noche) {
    g.save(); g.translate(x, y); g.scale(s, s);
    forma([[-70, 0], [-70, -78], [66, -78], [66, 0]], '#c79a82', '#5b3340');
    forma([[26, -112], [26, -138], [44, -138], [44, -98]], '#8d5560', '#5b3340');
    forma([[-84, -74], [-8, -150], [80, -74]], '#6f5578', '#4a2f4c');
    /* nieve sobre el techo y la chimenea */
    g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(-82, -76); g.lineTo(-8, -149); g.lineTo(78, -76); g.moveTo(25, -139); g.lineTo(45, -139); g.stroke();
    for (let i = -70; i < 72; i += 13) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(i, -74, 6, r(3, 8), 0, 0, 7); g.fill(); }
    /* ventanas encendidas */
    g.shadowColor = '#ffd27a'; g.shadowBlur = noche ? 26 : 14;
    [[-54, -60], [24, -60], [-17, -112]].forEach(([vx, vy]) => {
      forma([[vx, vy + 26], [vx, vy + 6], [vx + 13, vy - 3], [vx + 26, vy + 6], [vx + 26, vy + 26]], '#ffd98a', '#5b3340');
    });
    g.shadowBlur = 0;
    g.strokeStyle = '#5b3340'; g.lineWidth = 2;
    [[-41, -62, -34], [37, -62, -34], [-4, -114, -86]].forEach(([vx, a, b]) => { g.beginPath(); g.moveTo(vx, a); g.lineTo(vx, b); g.stroke(); });
    forma([[-14, 0], [-14, -34], [0, -44], [14, -34], [14, 0]], '#7d4150', '#4a2334');
    flor(0, -30, 7, '#4f6e57', '#c8355f');   /* corona navideña */
    g.restore();
  }
  function farol(x, y, s) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.strokeStyle = '#4a2f3c'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -128); g.stroke();
    g.shadowColor = '#ffd27a'; g.shadowBlur = 34;
    forma([[-13, -128], [-17, -154], [17, -154], [13, -128]], '#ffe2a0', '#4a2f3c');
    g.shadowBlur = 0;
    forma([[-22, -154], [0, -170], [22, -154]], '#4a2f3c');
    g.fillStyle = '#c8355f'; g.beginPath(); g.ellipse(-9, -116, 10, 6, .5, 0, 7); g.ellipse(9, -116, 10, 6, -.5, 0, 7); g.fill();
    g.restore();
  }
  function florero(x, y, s) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.strokeStyle = '#6e8c45'; g.lineWidth = 4;
    const flores = [[-52, -150], [-10, -178], [38, -158], [-34, -112], [22, -118], [54, -108], [-62, -104]];
    flores.forEach(([fx, fy]) => { g.beginPath(); g.moveTo(0, -70); g.quadraticCurveTo(fx * .3, fy * .7, fx, fy); g.stroke(); });
    for (let i = 0; i < 12; i++) mancha(r(-50, 50), r(-120, -80), 8, 24, '#7f9a52', 1, .9);
    flores.forEach(([fx, fy], i) => lirio(fx, fy, 34, i, i % 3 ? '#f29ab8' : '#f7c3d2'));
    g.beginPath(); g.moveTo(-22, -76); g.bezierCurveTo(-18, -58, -50, -42, -40, -8); g.quadraticCurveTo(0, 14, 40, -8); g.bezierCurveTo(50, -42, 18, -58, 22, -76); g.closePath();
    const f = g.createLinearGradient(-40, 0, 40, 0); f.addColorStop(0, '#fbefe0'); f.addColorStop(1, '#d6b392');
    g.fillStyle = f; g.fill(); g.strokeStyle = '#7a4a3a'; g.lineWidth = 2; g.stroke();
    flor(0, -32, 12, '#d9728f');
    g.restore();
  }

  function pintar(fondo = 0) {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio, 2), c = CIELOS[fondo];
    lienzo.width = w * d; lienzo.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    semilla = 11;
    const ancho = w > 760, horizonte = h * (ancho ? .52 : .46);
    const cielo = g.createLinearGradient(0, 0, 0, horizonte + 80);
    c.alto.forEach((col, i) => cielo.addColorStop(i / 2, col));
    g.fillStyle = cielo; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) mancha(r(0, w), r(h * .05, horizonte * .8), r(40, 130), r(8, 26), fondo === 2 ? '#8f6aa8' : '#fff4f2', 3, .09);
    if (fondo) for (let i = 0; i < (fondo === 2 ? 170 : 50); i++) mancha(r(0, w), r(0, horizonte), r(.6, 1.8), r(.6, 1.8), '#fff3c9', 1, r(.5, 1));
    loma(w, h, horizonte - h * .02, h * .12, c.monte[0], ancho ? 6 : 3);
    loma(w, h, horizonte + h * .03, h * .07, c.monte[1], ancho ? 5 : 3);
    loma(w, h, horizonte + h * .06, h * .03, c.pasto[0], 4);

    const s = Math.min(1.35, Math.max(.55, Math.min(w / 900, h / 640)));
    casa(w * (ancho ? .66 : .72), horizonte + h * .09, s * (ancho ? 1.15 : 1), fondo === 2);
    /* cerca nevada */
    const yc = horizonte + h * .12;
    g.strokeStyle = '#b98d78'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, yc - 12); g.lineTo(w, yc - 12); g.stroke();
    for (let x = 6; x < w; x += 22) {
      forma([[x - 4, yc + 4], [x - 4, yc - 20], [x, yc - 27], [x + 4, yc - 20], [x + 4, yc + 4]], '#d7ad92', '#8a5f55');
      mancha(x, yc - 25, 5, 3, '#fff', 1, 1);
    }
    loma(w, h, yc + 4, h * .02, c.pasto[1], 5);
    /* camino hacia la casa */
    const cx = w * (ancho ? .66 : .72);
    g.beginPath(); g.moveTo(cx - 12, horizonte + h * .09);
    g.bezierCurveTo(cx - 60, h * .72, w * .42, h * .74, w * .38, h);
    g.lineTo(w * .62, h); g.bezierCurveTo(w * .58, h * .78, cx, h * .72, cx + 14, horizonte + h * .09);
    g.fillStyle = '#e6c3a2'; g.globalAlpha = .8; g.fill(); g.globalAlpha = 1;
    /* jardín: matas y flores, más grandes hacia adelante */
    const n = ancho ? 620 : 300;
    for (let i = 0; i < n; i++) {
      const y = r(yc + 8, h), x = r(0, w), k = (y - yc) / (h - yc);
      const enCamino = Math.abs(x - (cx + (w * .5 - cx) * k)) < 20 + k * w * .09;
      if (enCamino) continue;
      mancha(x, y, 9 + k * 16, 5 + k * 9, c.pasto[i % 3], 2, .55);
      if (i % 2) flor(x + r(-8, 8), y - r(0, 8), 2.5 + k * 6 * r(.6, 1.2), ['#f5a9c0', '#fbe0e6', '#e77d9f', '#d9b7e6'][i % 4]);
      if (i % 37 === 0 && k > .25) lirio(x, y - 10, 12 + k * 18, r(0, 6), '#f29ab8');
    }
    farol(w * (ancho ? .2 : .1), yc + h * .07, s);
    if (ancho) florero(w * .07, yc + h * .13, s * 1.15);
    cerezo(-10, h * (ancho ? .1 : .13), 1, Math.min(w * .26, 300));
    cerezo(w + 10, h * .06, -1, Math.min(w * .2, 240));
    if (c.sombra) { g.fillStyle = `rgba(28,14,56,${c.sombra * .45})`; g.fillRect(0, horizonte, w, h - horizonte); }
  }
  return { pintar };
})();
