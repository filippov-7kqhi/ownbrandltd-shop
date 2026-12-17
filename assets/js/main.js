(function () {
  'use strict';

  // Mobile menu
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    menu.hidden = !open;
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !menu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', function (event) {
    if (event.matches) setMenu(false);
  });

  // Legal dialogs (Esc is handled natively by <dialog>)
  document.querySelectorAll('[data-dialog]').forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.dataset.dialog);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  document.querySelectorAll('dialog.legal').forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
  });

  // Copy the postal address
  var copy = document.getElementById('copy-address');
  var status = document.getElementById('copy-status');
  var lines = document.querySelectorAll('#postal-address span');

  if (navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      var text = Array.prototype.map.call(lines, function (line) {
        return line.textContent.trim();
      }).join('\n');
      navigator.clipboard.writeText(text).then(function () {
        status.textContent = 'Address copied.';
      }, function () {
        status.textContent = 'The address could not be copied. Please select it and copy it by hand.';
      });
    });
  }
})();
