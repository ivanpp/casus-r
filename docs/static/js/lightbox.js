// Click a figure image to view it full screen; click anywhere or press Esc to close.
document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.innerHTML = '<img alt="">';
  document.body.appendChild(overlay);
  var big = overlay.querySelector('img');

  function close() { overlay.classList.remove('is-open'); document.body.style.overflow = ''; }
  document.querySelectorAll('figure img').forEach(function (img) {
    img.addEventListener('click', function () {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
});
