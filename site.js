(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function current() {
    var t = root.getAttribute('data-ogura');
    if (t === 'light' || t === 'dark') return t;
    return 'light';
  }
  function sync() {
    if (!btn) return;
    var dark = current() === 'dark';
    btn.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro');
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  if (btn) {
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-ogura', next);
      try { localStorage.setItem('ogura-theme-v2', next); } catch (e) {}
      sync();
    });
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', sync);
  sync();
})();
