// Small behaviours shared by every page. The site reads fine without any of it.
(function () {
  // 1. Mark the current page in the menu.
  var here = location.pathname.replace(/index\.html$/, '');
  if (here.indexOf('/posts/') === 0) here = '/blog.html';
  document.querySelectorAll('.site-head nav a').forEach(function (a) {
    var p = a.pathname.replace(/index\.html$/, '');
    var hit = p === here || (p !== '/' && here.indexOf(p.replace(/\.html$/, '') + '/') === 0);
    if (hit) a.setAttribute('aria-current', 'page');
  });

  // 2. "Last revised" date and the light/dark link in the closing block.
  var rev = document.querySelector('.sf-rev');
  var d = new Date(document.lastModified);
  if (rev && !isNaN(d)) {
    rev.querySelector('time').textContent = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    rev.hidden = false;
  }
  var scheme = document.querySelector('.sf-scheme');
  if (scheme && window.quartoToggleColorScheme) {
    scheme.hidden = false;
    scheme.querySelector('a').addEventListener('click', function (e) { e.preventDefault(); window.quartoToggleColorScheme(); });
  }

  // 3. Home page: pointing at (or tabbing to) a line of the index shows its plate.
  var stage = document.querySelector('.stage');
  if (!stage) return;
  var plates = stage.querySelectorAll('figure.plate');
  var rows = document.querySelectorAll('.idx li');
  var wide = window.matchMedia('(min-width: 1040px)');
  function show(key) {
    plates.forEach(function (f) { f.classList.toggle('on', f.dataset.plate === key); });
    rows.forEach(function (li) { li.classList.toggle('on', li.dataset.plate === key); });
  }
  rows.forEach(function (li) {
    var label = li.querySelector('a.pl');
    if (!label) return;
    var key = label.hash.replace('#plate-', '');
    li.dataset.plate = key;
    if (wide.matches && li.querySelector('a.t')) label.tabIndex = -1;   // one tab stop per line on wide screens
    li.addEventListener('mouseenter', function () { show(key); });
    li.addEventListener('focusin', function () { show(key); });
    li.querySelectorAll('a').forEach(function (a) {
      if (a.hash !== '#plate-' + key || a.pathname !== location.pathname) return;
      a.addEventListener('click', function (e) { if (wide.matches) { e.preventDefault(); show(key); } });
    });
  });
  show('hopf');
})();
