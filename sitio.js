/* Idioma, ampliación de fotos y probador 3D. Sin librerías. */
(function () {
  var $ = function (i) { return document.getElementById(i); };

  /* ---------- español / inglés ---------- */
  var EN = window.EN || {};
  function leer() {
    var q = /[?&]lang=(es|en)\b/.exec(location.search);
    if (q) return q[1];
    try { return localStorage.getItem('idioma') === 'en' ? 'en' : 'es'; } catch (e) { return 'es'; }
  }
  var idioma = leer();
  function tr(es) { return idioma === 'en' && EN[es] ? EN[es] : es; }
  function limpio(s) { return s.replace(/\s+/g, ' ').trim(); }

  var textos = [];
  var caminante = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (var nodo = caminante.nextNode(); nodo; nodo = caminante.nextNode()) {
    var padre = nodo.parentNode;
    if (padre.nodeName === 'SCRIPT' || padre.id === 'como') continue;
    if (EN[limpio(nodo.nodeValue)]) textos.push([nodo, nodo.nodeValue]);
  }
  var atributos = [];
  document.querySelectorAll('[alt],[aria-label]').forEach(function (el) {
    ['alt', 'aria-label'].forEach(function (a) { var v = el.getAttribute(a); if (v && EN[v]) atributos.push([el, a, v]); });
  });
  var titulo = document.title;
  var descripcion = document.querySelector('meta[name="description"]');
  var descripcionEs = descripcion ? descripcion.content : '';
  var alCambiar = [];

  function aplicar() {
    textos.forEach(function (t) {
      var es = t[1];
      t[0].nodeValue = idioma === 'en' ? es.match(/^\s*/)[0] + EN[limpio(es)] + es.match(/\s*$/)[0] : es;
    });
    atributos.forEach(function (a) { a[0].setAttribute(a[1], tr(a[2])); });
    document.documentElement.lang = idioma;
    document.title = tr(titulo);
    if (descripcion) descripcion.content = tr(descripcionEs);
    document.querySelectorAll('[data-l]').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-l') === idioma); });
    alCambiar.forEach(function (f) { f(); });
  }
  $('idioma').addEventListener('click', function () {
    idioma = idioma === 'es' ? 'en' : 'es';
    try { localStorage.setItem('idioma', idioma); } catch (e) { /* sin almacenamiento: vale para esta página */ }
    if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    aplicar();
  });
  /* si llega con ?lang=en, que se mantenga al pasar de una página a otra */
  try { localStorage.setItem('idioma', idioma); } catch (e) { /* nada */ }

  /* ---------- ampliar una foto ---------- */
  var zoom = $('zoom');
  document.querySelectorAll('[data-zoom]').forEach(function (b) {
    b.addEventListener('click', function () { var i = b.querySelector('img'); $('zimg').src = i.currentSrc || i.src; $('zimg').alt = i.alt; zoom.hidden = false; });
  });
  zoom.addEventListener('click', function () { zoom.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zoom.hidden = true; });

  /* ---------- probador: 48 vistas ya dibujadas y una capa transparente por cota ---------- */
  var stage = $('stage');
  if (stage) probador();
  function probador() {
    var N = 48, cuadro = 0, cota = null, como = null, visible = false, reloj = null, viaje = null, guardadas = {};
    var quiere = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var g = $('lienzo').getContext('2d');
    var AYUDA = 'Toca una cota de la lista. Tócala otra vez para quitarla.';
    var paquetes = {};
    function paquete(archivo) {
      if (!paquetes[archivo]) paquetes[archivo] = new Promise(function (ok) {
        var s = document.createElement('script');
        s.src = archivo;
        s.onload = function () { ok(true); };
        s.onerror = function () { delete paquetes[archivo]; s.remove(); ok(false); };
        document.head.appendChild(s);
      });
      return paquetes[archivo];
    }
    function traer(n) {
      if (!guardadas[n]) guardadas[n] = paquete(n.charAt(0) === 'v' ? 'probador-vistas.js' : 'probador-cotas.js').then(function () {
        return new Promise(function (ok) {
          var i = new Image();
          i.onload = function () { ok(i); };
          i.onerror = function () { delete guardadas[n]; ok(null); };
          i.src = (window.F3D && window.F3D[n]) || 'data:,';
        });
      });
      return guardadas[n];
    }
    var turno = 0, pintado = 0;
    function pintar() {
      var mio = ++turno, dos = ('0' + cuadro).slice(-2), cual = cota;
      Promise.all([traer('v' + dos), cual ? traer(cual + dos) : null]).then(function (r) {
        if (mio < pintado || !r[0]) return;
        pintado = mio;
        g.clearRect(0, 0, 680, 800);
        g.drawImage(r[0], 0, 0, 680, 800);
        if (r[1]) g.drawImage(r[1], 0, 0, 680, 800);
        stage.setAttribute('data-cuadro', cuadro);
        stage.setAttribute('data-viendo', cual || '');
      });
      $('angulo').value = cuadro;
    }
    function ir(n) { cuadro = ((n % N) + N) % N; pintar(); }
    function revisar() {
      var debe = quiere && visible && !document.hidden;
      /* solo avanza cuando la vista actual ya se dibujó: con internet lento no se salta cuadros */
      if (debe && !reloj) reloj = setInterval(function () { if (stage.getAttribute('data-cuadro') === String(cuadro)) ir(cuadro + 1); }, 140);
      if (!debe && reloj) { clearInterval(reloj); reloj = null; }
      $('auto').setAttribute('aria-pressed', String(quiere));
    }
    function soltar() { quiere = false; if (viaje) { clearInterval(viaje); viaje = null; } revisar(); $('hint').hidden = true; }
    function viajar(meta) {
      if (viaje) clearInterval(viaje);
      viaje = setInterval(function () {
        if (cuadro === meta) { clearInterval(viaje); viaje = null; return; }
        var d = ((meta - cuadro) % N + N) % N;
        ir(cuadro + (d <= N / 2 ? 1 : -1));
      }, 28);
    }
    var x0 = null, c0 = 0;
    stage.addEventListener('pointerdown', function (e) { soltar(); x0 = e.clientX; c0 = cuadro; stage.classList.add('drag'); try { stage.setPointerCapture(e.pointerId); } catch (_) { /* nada */ } });
    stage.addEventListener('pointermove', function (e) { if (x0 === null) return; var paso = Math.max(5, stage.clientWidth / 60); var n = c0 - Math.round((e.clientX - x0) / paso); if (((n % N) + N) % N !== cuadro) ir(n); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { stage.addEventListener(ev, function () { x0 = null; stage.classList.remove('drag'); }); });
    $('giroIzq').onclick = function () { soltar(); ir(cuadro + 2); };
    $('giroDer').onclick = function () { soltar(); ir(cuadro - 2); };
    $('angulo').oninput = function (e) { soltar(); ir(Number(e.target.value)); };
    $('auto').onclick = function () { var v = !quiere; soltar(); quiere = v; revisar(); };
    $('cerca').onclick = function () { var v = !stage.classList.contains('near'); stage.classList.toggle('near', v); $('cerca').setAttribute('aria-pressed', String(v)); };
    var botones = document.querySelectorAll('button[data-cota]');
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-cota');
        soltar();
        cota = cota === k ? null : k;
        como = cota ? b.getAttribute('data-como') : null;
        botones.forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-cota') === cota)); });
        $('como').textContent = tr(como || AYUDA);
        pintar();
        if (cota) viajar(Number(b.getAttribute('data-vista')));
        var r = stage.getBoundingClientRect();
        if (cota && (r.bottom < 200 || r.top > window.innerHeight - 200)) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
    alCambiar.push(function () { $('como').textContent = tr(como || AYUDA); });
    var arrancado = false;
    function arrancar() { if (arrancado) return; arrancado = true; for (var i = 0; i < N; i++) traer('v' + ('0' + i).slice(-2)); paquete('probador-vistas.js').then(function () { paquete('probador-cotas.js'); }); }
    document.addEventListener('visibilitychange', revisar);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; if (visible) arrancar(); revisar(); }, { rootMargin: '120px' }).observe(stage);
    } else { visible = true; arrancar(); revisar(); }
    pintar();
  }

  aplicar();
})();
