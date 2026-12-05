// proapps.work: phone menu. No libraries.
(function () {
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  if (!burger || !menu) return;
  var set = function (open) { burger.setAttribute('aria-expanded', open); menu.classList.toggle('open', open); };
  burger.addEventListener('click', function () { set(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
