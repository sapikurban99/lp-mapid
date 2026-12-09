(function () {
  var root = document.getElementById('pg');
  if (!root) return;

  var tools = {
    service_area_check: {
      credits: 4,
      purpose: 'Who and what you reach from a point in N minutes, on the sample road network.',
      map: 'Sample data. A 15 minute drive polygon around the sample origin. This is not a live analysis.',
      body: { origin: [106.8272, -6.1754], minutes: 15, mode: 'drive' },
      json: {
        sample: true,
        tool: 'service_area_check',
        status: 'Done',
        credits: 4,
        confidence: 91,
        method: 'Road network isochrone, 15 minutes',
        note: 'Sample data. This is not a live analysis.',
        counts: { customersInside: 1204 },
      },
    },
    hazard_exposure: {
      credits: 8,
      purpose: 'See which sample assets sit in a hazard zone.',
      map: 'Sample data. Buildings that touch the sample flood zone. This is not a live analysis.',
      body: { assets: 'buildings layer', hazard: 'flood zone v2' },
      json: {
        sample: true,
        tool: 'hazard_exposure',
        status: 'Done',
        credits: 8,
        confidence: 86,
        method: 'Overlay of sample buildings with flood zone v2',
        note: 'Sample data. This is not a live analysis.',
        counts: { buildingsTouching: 194, footprintHa: 17.4 },
      },
    },
    site_scout: {
      credits: 12,
      purpose: 'Rank sample sites for a new branch.',
      map: 'Sample data. Three ranked sample sites. This is not a live analysis.',
      body: { branches: 'sample branches', area: 'sample city' },
      json: {
        sample: true,
        tool: 'site_scout',
        status: 'Done',
        toolStatus: 'Beta',
        credits: 12,
        confidence: 81,
        method: 'Sample hex score and ranking',
        note: 'Sample data. This is not a live analysis.',
        ranked: [
          { name: 'Sample site 1', score: 82 },
          { name: 'Sample site 2', score: 74 },
          { name: 'Sample site 3', score: 61 },
        ],
      },
    },
  };

  var current = 'service_area_check';
  var cost = document.getElementById('pg-cost');
  var run = document.getElementById('pg-run');
  var purpose = document.getElementById('pg-purpose');
  var jsonEl = document.getElementById('pg-json');
  var curlEl = document.getElementById('pg-curl');
  var pyEl = document.getElementById('pg-py');
  var jsEl = document.getElementById('pg-js');
  var mapNote = document.getElementById('pg-map-note');
  var status = document.getElementById('pg-status');

  function snippet(name, body) {
    var payload = JSON.stringify(body);
    return {
      curl:
        'curl -X POST "[MCP server URL]/tools/' +
        name +
        '" \\\n  -H "Authorization: Bearer …" \\\n  -H "Content-Type: application/json" \\\n  -d \'' +
        payload +
        "'",
      py:
        'import requests\nrequests.post(\n  "[MCP server URL]/tools/' +
        name +
        '",\n  headers={"Authorization": "Bearer …"},\n  json=' +
        payload +
        ',\n)',
      js:
        'await request.post("[MCP server URL]/tools/' +
        name +
        '", {\n  headers: { Authorization: "Bearer …" },\n  body: JSON.stringify(' +
        payload +
        '),\n})',
    };
  }

  function showFields(name) {
    root.querySelectorAll('[data-fields]').forEach(function (el) {
      el.hidden = el.getAttribute('data-fields') !== name;
    });
  }

  function showCost(name) {
    var tool = tools[name];
    current = name;
    cost.textContent = tool.credits + ' credits';
    run.textContent = 'Run · ' + tool.credits + ' credits';
    purpose.textContent = tool.purpose;
    showFields(name);
    root.querySelectorAll('.pg-tool').forEach(function (btn) {
      btn.setAttribute('aria-selected', btn.getAttribute('data-tool') === name ? 'true' : 'false');
    });
    showResult(name);
  }

  function showResult(name) {
    var tool = tools[name];
    var code = snippet(name, tool.body);
    jsonEl.textContent = JSON.stringify(tool.json, null, 2);
    curlEl.textContent = code.curl;
    pyEl.textContent = code.py;
    jsEl.textContent = code.js;
    mapNote.textContent = tool.map;
    status.textContent = 'Done';
  }

  root.querySelectorAll('.pg-tool').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showCost(btn.getAttribute('data-tool'));
    });
  });

  run.addEventListener('click', function () {
    showResult(current);
    var jsonTab = document.getElementById('pg-tab-json');
    if (jsonTab) jsonTab.checked = true;
  });
})();
