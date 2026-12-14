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

})();
