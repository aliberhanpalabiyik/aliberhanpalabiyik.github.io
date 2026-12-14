// Small behaviours shared by every page. The site reads fine without any of it.
(function () {
  // 1. Mark the current page in the menu.
  var here = location.pathname.replace(/index\.html$/, '');
  if (here.indexOf('/posts/') === 0) here = '/blog.html';
  document.querySelectorAll('.site-head nav a').forEach(function (a) {
    var p = a.pathname;
    if (p === here || here.indexOf(p.replace(/\.html$/, '') + '/') === 0) a.setAttribute('aria-current', 'page');
  });

  // 2. "Last updated" date and the light/dark link at the foot of the page.
  var rev = document.querySelector('.sf-rev');
  var d = new Date(document.lastModified);
  if (rev && !isNaN(d)) {
    rev.querySelector('time').textContent = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    rev.hidden = false;
  }
  var scheme = document.querySelector('.sf-scheme');
  if (scheme && window.quartoToggleColorScheme) {
    scheme.hidden = false;
    scheme.addEventListener('click', function (e) { e.preventDefault(); window.quartoToggleColorScheme(); });
  }

  // 3. Home page: pointing at (or tabbing to) a line of the list shows its figure.
  var stage = document.querySelector('.stage');
  if (!stage) return;
  var figs = stage.querySelectorAll('figure.mfig');
  var rows = document.querySelectorAll('.idx li');
  var wide = window.matchMedia('(min-width: 1040px)');
  function show(key) {
    figs.forEach(function (f) { f.classList.toggle('on', f.dataset.fig === key); });
    rows.forEach(function (li) { li.classList.toggle('on', li.dataset.fig === key); });
  }
  rows.forEach(function (li) {
    var ref = li.querySelector('a.ref');
    if (!ref) return;
    var key = ref.hash.replace('#fig-', '');
    li.dataset.fig = key;
    if (wide.matches) ref.tabIndex = -1;   // one tab stop per line on wide screens
    li.addEventListener('mouseenter', function () { show(key); });
    li.addEventListener('focusin', function () { show(key); });
    li.querySelectorAll('a').forEach(function (a) {
      if (a.hash !== '#fig-' + key || a.pathname !== location.pathname) return;
      a.addEventListener('click', function (e) { if (wide.matches) { e.preventDefault(); show(key); } });
    });
  });
  show('hopf');
})();
