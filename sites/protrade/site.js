// protrade.work: phone menu, Features tabs, monthly / yearly prices. No libraries.
(function () {
  // Phone menu
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  if (burger && menu) {
    var set = function (open) { burger.setAttribute('aria-expanded', open); menu.classList.toggle('open', open); };
    burger.addEventListener('click', function () { set(burger.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  // Features tabs (arrow keys move between them, like any tab list)
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  var pick = function (t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
    if (t.scrollIntoView && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (e.key === 'Home') n = -i; if (e.key === 'End') n = tabs.length - 1 - i;
      if (n === undefined) return; e.preventDefault();
      pick(tabs[(i + n + tabs.length) % tabs.length], true);
    });
  });

  // Monthly / yearly
  var per = [].slice.call(document.querySelectorAll('.period button'));
  per.forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-per');
      per.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      [].forEach.call(document.querySelectorAll('.amt[data-mo]'), function (a) {
        a.querySelector('b').textContent = a.getAttribute('data-' + k);
        var s = a.querySelector('span'); s.textContent = s.getAttribute('data-' + k);
      });
    });
  });
})();
