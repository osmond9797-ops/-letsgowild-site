// Auto-splits any element with class "rainbow-auto" into per-letter
// spans so the CSS rainbow coloring in style.css applies automatically.
// Usage: <h1 class="rainbow rainbow-auto">WELCOME TO TANZANIA</h1>
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.rainbow-auto').forEach(function (el) {
    var text = el.textContent;
    el.textContent = '';
    text.split('').forEach(function (ch) {
      var span = document.createElement('span');
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      el.appendChild(span);
    });
  });
});
