(function () {
  var root = document.getElementById('playground');
  if (!root) return;

  function select(buttons, attr, value) {
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-selected', btn.getAttribute(attr) === value ? 'true' : 'false');
    });
  }

  function showProduct(name, fromHash) {
    select(root.querySelectorAll('.pg-product'), 'data-product', name);
    root.querySelectorAll('[data-product-panel]').forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-product-panel') !== name;
    });
    if (!fromHash) {
      var hash = name === 'agent' ? '#agent' : name === 'mcp' ? '#mcp' : '';
      var next = location.pathname + location.search + hash;
      if (location.pathname + location.search + location.hash !== next) {
        history.replaceState(null, '', next);
      }
    }
    if (name === 'agent' && window.mapidFitMap) {
      requestAnimationFrame(function () { window.mapidFitMap(); });
    }
  }

  function productFromHash() {
    var h = location.hash;
    if (h === '#agent' || h === '#demo' || h === '#outputs' || h === '#automations') return 'agent';
    if (h === '#mcp' || h === '#skills' || h === '#console' || h === '#hubungkan') return 'mcp';
    return '';
  }

  window.mapidShowProduct = showProduct;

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

  function showOutput(panel, name) {
    select(panel.querySelectorAll('[role="tab"][data-output]'), 'data-output', name);
    panel.querySelectorAll('[data-output-panel]').forEach(function (view) {
      view.hidden = view.getAttribute('data-output-panel') !== name;
    });
  }

  root.querySelectorAll('[data-go]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('[data-product-panel]');
      if (panel) showScreen(panel, btn.getAttribute('data-go'));
    });
  });

  root.querySelectorAll('[data-output]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('[data-product-panel]');
      if (!panel) return;
      var go = btn.getAttribute('data-go');
      if (go) showScreen(panel, go);
      showOutput(panel, btn.getAttribute('data-output'));
    });
  });

  var initial = productFromHash();
  if (initial) showProduct(initial, true);
  window.addEventListener('hashchange', function () {
    var next = productFromHash();
    if (next) showProduct(next, true);
  });
})();
