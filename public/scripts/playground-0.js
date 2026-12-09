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

  function showChrome(name) {
    root.querySelectorAll('[data-chrome]').forEach(function (frame) {
      frame.hidden = frame.getAttribute('data-chrome') !== name;
    });
  }

  root.querySelectorAll('[data-go]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('.proto');
      if (panel) showScreen(panel, btn.getAttribute('data-go'));
    });
  });

  root.querySelectorAll('[data-output]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('.proto');
      if (!panel) return;
      var go = btn.getAttribute('data-go');
      if (go) showScreen(panel, go);
      showOutput(panel, btn.getAttribute('data-output'));
    });
  });

  root.querySelectorAll('[data-open-agent]').forEach(function (btn) {
    btn.addEventListener('click', function () { showChrome('agent'); });
  });

  root.querySelectorAll('[data-open-billing]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showChrome('console');
      var frame = root.querySelector('[data-chrome="console"]');
      if (frame) showScreen(frame, 'billing');
    });
  });

  root.querySelectorAll('[data-open-screen]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showChrome('console');
      var frame = root.querySelector('[data-chrome="console"]');
      if (frame) showScreen(frame, btn.getAttribute('data-open-screen'));
    });
  });

  root.querySelectorAll('[data-open-panel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var screen = btn.closest('[data-screen-panel]') || btn.closest('.proto');
      if (!screen) return;
      var name = btn.getAttribute('data-open-panel');
      screen.querySelectorAll('[data-panel]').forEach(function (el) {
        el.hidden = el.getAttribute('data-panel') !== name;
      });
    });
  });

  root.querySelectorAll('[data-reveal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var screen = btn.closest('[data-screen-panel]');
      if (!screen) return;
      var el = screen.querySelector('[data-panel="' + btn.getAttribute('data-reveal') + '"]');
      if (el) el.hidden = false;
    });
  });

  root.querySelectorAll('[data-source]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var screen = btn.closest('[data-screen-panel]');
      if (!screen) return;
      screen.querySelectorAll('[data-source]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var form = screen.querySelector('[data-panel="postgis"]');
      if (form) form.hidden = btn.getAttribute('data-source') !== 'postgis';
    });
  });

  root.querySelectorAll('[data-tool-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var screen = btn.closest('[data-screen-panel]');
      if (!screen) return;
      screen.querySelectorAll('[data-tool-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var group = btn.getAttribute('data-tool-filter');
      screen.querySelectorAll('[data-tool-group]').forEach(function (row) {
        row.hidden = group !== 'all' && row.getAttribute('data-tool-group') !== group;
      });
    });
  });

  root.querySelectorAll('[data-client]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var screen = btn.closest('[data-screen-panel]');
      if (!screen) return;
      var name = btn.getAttribute('data-client');
      screen.querySelectorAll('[data-client]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      screen.querySelectorAll('[data-client-panel]').forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-client-panel') !== name;
      });
    });
  });

  root.querySelectorAll('[data-project-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var screen = btn.closest('[data-screen-panel]');
      if (!screen) return;
      var mode = btn.getAttribute('data-project-filter');
      screen.querySelectorAll('[data-project-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      screen.querySelectorAll('[data-project]').forEach(function (card) {
        var owner = card.getAttribute('data-owner');
        var auto = card.getAttribute('data-auto') === 'true';
        var show = mode === 'all' || (mode === 'mine' && owner === 'avi') || (mode === 'shared' && owner !== 'avi') || (mode === 'auto' && auto);
        card.hidden = !show;
      });
    });
  });

  var initial = productFromHash();
  if (initial) showProduct(initial, true);
  window.addEventListener('hashchange', function () {
    var next = productFromHash();
    if (next) showProduct(next, true);
  });
})();
