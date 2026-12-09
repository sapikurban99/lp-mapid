(function () {
  var root = document.getElementById('playground');
  if (!root) return;

  function select(buttons, attr, value) {
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-selected', btn.getAttribute(attr) === value ? 'true' : 'false');
    });
  }

  function showProduct(name) {
    select(root.querySelectorAll('.pg-product'), 'data-product', name);
    root.querySelectorAll('[data-product-panel]').forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-product-panel') !== name;
    });
  }

  function showScreen(panel, name) {
    select(panel.querySelectorAll('[data-screen]'), 'data-screen', name);
    panel.querySelectorAll('[data-screen-panel]').forEach(function (view) {
      view.hidden = view.getAttribute('data-screen-panel') !== name;
    });
  }

  root.querySelectorAll('.pg-product').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showProduct(btn.getAttribute('data-product'));
    });
  });

  root.querySelectorAll('.proto').forEach(function (panel) {
    panel.querySelectorAll('[data-screen]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showScreen(panel, btn.getAttribute('data-screen'));
      });
    });
  });

  root.querySelectorAll('[data-go]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('[data-product-panel]');
      if (panel) showScreen(panel, btn.getAttribute('data-go'));
    });
  });
})();
