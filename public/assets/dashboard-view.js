/*! Court Drills dashboard · Cedwyn Brand guideline v0.1.0, as of 2027-01-01. Split into small files. */
(function () {
  "use strict";
  var CD = window.CD;
  var K = CD.K;
  var el = CD.el, cap = CD.cap, pct = CD.pct, SVG_NS = CD.SVG_NS;
  /* ---------- Render gauges and bars ---------- */
  function gaugeSvg(value) {
    var v = Math.max(0, Math.min(100, Number(value) || 0));
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 120 70");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var d = "M10 62 A50 50 0 0 1 110 62";
    var track = document.createElementNS(SVG_NS, "path");
    track.setAttribute("d", d);
    track.setAttribute("pathLength", "100");
    track.setAttribute("class", "g-track");
    var val = document.createElementNS(SVG_NS, "path");
    val.setAttribute("d", d);
    val.setAttribute("pathLength", "100");
    val.setAttribute("class", "g-val");
    val.setAttribute("stroke-dasharray", v + " 100");
    svg.appendChild(track);
    svg.appendChild(val);
    return svg;
  }
  function addGauge(grid, item) {
    var btn = el("button", "tile glass tilt ghf-round");
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("data-id", item.id);
    btn.setAttribute("aria-label", item.label + ": " + item.display + ", " + item.pct + " percent. Open detail.");
    var top = el("span", "tile-top");
    top.appendChild(el("span", "label", item.label));
    top.appendChild(el("span", "tile-dot " + (item.dot || "")));
    btn.appendChild(top);
    var g = el("span", "gauge");
    g.appendChild(gaugeSvg(item.value));
    btn.appendChild(g);
    btn.appendChild(el("span", "tile-value num", item.display));
    var sub = el("span", "tile-sub");
    sub.appendChild(el("span", "tile-pct num", item.pct + "%"));
    sub.appendChild(el("span", "tile-more", "Detail"));
    btn.appendChild(sub);
    btn.addEventListener("click", function () { item.open(); });
    grid.appendChild(btn);
  }
  function addBar(list, item) {
    var btn = el("button", "bar-row tilt ghf-round");
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("data-id", item.id);
    btn.setAttribute("aria-label", item.label + ": " + item.valueText + ". Open detail.");
    var head = el("span", "bar-head");
    head.appendChild(el("span", "bar-label", item.label));
    head.appendChild(el("span", "bar-val num", item.valueText));
    btn.appendChild(head);
    var track = el("span", "bar-track");
    var fill = el("span", "bar-fill");
    fill.style.width = "0%";
    track.appendChild(fill);
    btn.appendChild(track);
    btn.addEventListener("click", item.open);
    list.appendChild(btn);
    requestAnimationFrame(function () { fill.style.width = Math.max(0, Math.min(100, item.pct)) + "%"; });
  }
  function render(data) {
    CD.DATA = data;
    var c = data.counts, pts = data.points;
    var gaugeGrid = document.getElementById("gaugeGrid");
    var barsCats = document.getElementById("barsCats");
    var barsYears = document.getElementById("barsYears");
    gaugeGrid.textContent = "";
    barsCats.textContent = "";
    barsYears.textContent = "";
    addGauge(gaugeGrid, { id: "g-points", label: "Points", value: 100, display: String(c.points), pct: 100, dot: "kR", open: function () { CD.openGauge("g-points"); } });
    addGauge(gaugeGrid, { id: "g-record", label: "On the record", value: pct(c.on_record, c.points), display: c.on_record + " / " + c.points, pct: pct(c.on_record, c.points), dot: "", open: function () { CD.openGauge("g-record"); } });
    addGauge(gaugeGrid, { id: "g-family", label: "Family's case", value: pct(c.family_case, c.points), display: c.family_case + " / " + c.points, pct: pct(c.family_case, c.points), dot: "kM", open: function () { CD.openGauge("g-family"); } });
    addGauge(gaugeGrid, { id: "g-held", label: "Central fields held", value: pct(c.central_fields_held, c.cited_evidence), display: c.central_fields_held + " / " + c.cited_evidence, pct: pct(c.central_fields_held, c.cited_evidence), dot: "kO", open: function () { CD.openGauge("g-held"); } });

    ["P", "M", "O"].forEach(function (k) {
      var n = pts.filter(function (p) { return p.k === k; }).length;
      addBar(barsCats, { id: "cat-" + k, label: cap(K[k]), valueText: n + " \u00b7 " + pct(n, c.points) + "%", pct: pct(n, c.points), open: function () { CD.openCategory(k); } });
    });
    data.proceedings.forEach(function (proc) {
      var n = pts.filter(function (p) { return p.proc === proc.year; }).length;
      if (!n) return;
      addBar(barsYears, { id: "year-" + proc.year, label: proc.year, valueText: n + " \u00b7 " + pct(n, c.points) + "%", pct: pct(n, c.points), open: function () { CD.openYear(proc.year); } });
    });

    if (CD.setupTilt) CD.setupTilt();
    var h = location.hash ? location.hash.slice(1) : "";
    if (h && /^[PMO]\d\d$/.test(h)) CD.openPoint(h);
  }

  CD.render = render;
})();
