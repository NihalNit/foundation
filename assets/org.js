/* Adds the foundation's own pages to the shared NihalNit menu (loaded after nihalnit.com/assets/site.js). */
(function () {
  var PAGES = [
    { name: 'Our Causes', url: '/causes', note: 'Taking shape' },
    { name: 'Get Involved', url: '/get-involved', note: 'Opening soon' },
    { name: 'Updates', url: '/updates', note: 'In progress' }
  ];
  var panel = document.getElementById('menu-panel');
  if (!panel) return;
  var path = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  var html = '<p class="menu-label">Explore</p><div class="menu-pages">';
  PAGES.forEach(function (p) {
    var cur = path === p.url;
    html += '<a class="menu-page' + (cur ? ' here' : '') + '" href="' + p.url + '"' + (cur ? ' aria-current="page"' : '') + '><span>' + p.name + '</span><em>' + p.note + '</em></a>';
  });
  html += '</div>';
  var follow = [].filter.call(panel.querySelectorAll('.menu-label'), function (l) { return l.textContent === 'Follow'; })[0];
  if (follow) follow.insertAdjacentHTML('beforebegin', html);
})();
