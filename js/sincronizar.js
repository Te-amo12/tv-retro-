/* =====================================================================
   sincronizar.js — pega tu texto y márcalo mientras suena la canción.
   Se guarda en este navegador; "copiar líneas" sirve para pegarlo en
   js/music.js y que también se vea en el celular de ella.
   ===================================================================== */
(() => {
  const CLAVE = 'amor-sync-v1';
  let guardado = {};
  try { guardado = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch {}
  Reproductor.lista.forEach(c => { if (guardado[c.id]?.length) c.sync = guardado[c.id]; });

  const crear = (tag, props, padre) => {
    const e = Object.assign(document.createElement(tag), props);
    padre.append(e);
    return e;
  };

  function editar(columna) {
    const cancion = Reproductor.lista[Reproductor.i];
    let versos = [], marcas = [];
    columna.classList.add('editando');
    const panel = crear('div', { className: 'panel-sync' }, columna);
    const texto = crear('textarea', { placeholder: `Pega aquí el texto de "${cancion.titulo}", una línea por verso` }, panel);
    const linea = crear('p', { className: 'linea', textContent: 'Toca "empezar" y luego "marcar" al inicio de cada verso' }, panel);
    const empezar = crear('button', { className: 'boton', textContent: 'empezar ▶' }, panel);
    const marcar = crear('button', { className: 'boton', textContent: 'marcar verso ♡', disabled: true }, panel);
    const copiar = crear('button', { className: 'abrir-copiar', textContent: 'copiar líneas', hidden: true }, panel);
    const salir = crear('button', { textContent: 'cerrar' }, panel);
    const cerrar = () => { panel.remove(); columna.classList.remove('editando'); };

    empezar.onclick = () => {
      versos = texto.value.split('\n').map(v => v.trim()).filter(Boolean);
      if (!versos.length) { linea.textContent = 'Primero pega el texto ♡'; return; }
      marcas = [];
      renderCancion(cancion.id);
      Reproductor.irASegundo(0);
      texto.hidden = copiar.hidden = true;
      marcar.disabled = false;
      linea.textContent = 'Sigue: ' + versos[0];
    };

    marcar.onclick = () => {
      /* si cambió la canción, no se mezclan los tiempos */
      if (Reproductor.lista[Reproductor.i] !== cancion) return cerrar();
      marcas.push([Math.round(Reproductor.actual * 10) / 10, versos[marcas.length]]);
      if (marcas.length < versos.length) { linea.textContent = 'Sigue: ' + versos[marcas.length]; return; }
      marcar.disabled = true;
      copiar.hidden = false;
      cancion.sync = guardado[cancion.id] = marcas;
      try { localStorage.setItem(CLAVE, JSON.stringify(guardado)); } catch {}
      pintarVersos(cancion);
      linea.textContent = '¡Listo! Ya quedó sincronizado ♡';
    };

    copiar.onclick = async () => {
      const lineas = marcas.map(m => '      ' + JSON.stringify(m)).join(',\n');
      try {
        await navigator.clipboard.writeText(lineas);
        linea.textContent = 'Copiado: pégalo dentro de sync en js/music.js';
      } catch {
        texto.hidden = false; texto.value = lineas; texto.select();
      }
    };
    salir.onclick = cerrar;
  }

  /* el mixtape se crea al abrirlo: se espera a que aparezca para poner el botón */
  const vigia = new MutationObserver(() => {
    const columna = document.querySelector('.v-mixtape .col-letra');
    if (!columna) return;
    vigia.disconnect();
    const b = Object.assign(document.createElement('button'), { className: 'abrir-sync', textContent: '✎ sincronizar texto' });
    b.onclick = () => editar(columna);
    columna.insertBefore(b, columna.querySelector('.letra-sync'));
  });
  vigia.observe(document.body, { childList: true, subtree: true });
})();
