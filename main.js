(function () {
  var msgs = document.querySelectorAll('#chat .msg');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  msgs.forEach(function (m, i) {
    if (reduce) { m.classList.add('anim'); return; }
    setTimeout(function () { m.classList.add('anim'); }, 400 + i * 900);
  });

  document.querySelectorAll('.choice').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.parentElement.querySelectorAll('.choice').forEach(function (b) { b.classList.remove('picked'); });
      btn.classList.add('picked');
    });
  });
})();
