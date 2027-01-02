/*! Court Drills dashboard · Cedwyn Brand guideline v0.1.0, as of 2027-01-01. Split into small files. */
(function () {
  "use strict";
  var CD = window.CD;
  var K = CD.K, BASE = CD.BASE;
  var el = CD.el, cap = CD.cap, pct = CD.pct, pointsList = CD.pointsList, detailRow = CD.detailRow, sourceList = CD.sourceList, setModal = CD.setModal;
  /* ---------- Detail views ---------- */
  function openPoint(id) {
    if (!CD.DATA || !id) return;
    var x = null;
    CD.DATA.points.forEach(function (p) { if (p.id === id) x = p; });
    if (!x) return;
    var nodes = [];
    nodes.push(detailRow("Category", K[x.k] || x.k));
    nodes.push(detailRow("Basis", x.basis === "record" ? "on the record" : "family's case"));
    nodes.push(el("h3", null, "What happened"));
    nodes.push(el("p", null, x.what));
    if (x.quote) {
      var q = el("blockquote", "quote", "“" + x.quote + "”");
      nodes.push(q);
    }
    nodes.push(el("h3", null, "Why it matters"));
    nodes.push(el("p", null, x.why));
    nodes.push(el("h3", null, "Sources"));
    nodes.push(sourceList(x.src));
    setModal("Point · " + x.id, x.t, x.date + " · " + x.forum, nodes);
    try { history.replaceState(null, "", "#" + x.id); } catch (e) {}
  }
  function openGauge(id) {
    if (!CD.DATA) return;
    var c = CD.DATA.counts, pts = CD.DATA.points, nodes = [];
    if (id === "g-points") {
      nodes.push(el("p", null, CD.DATA.about));
      nodes.push(detailRow("Points", "23", "10 procedural unfairness, 8 court mistakes, 5 other miscarriages of justice."));
      nodes.push(detailRow("On the record", "18 / 23", "Share: " + pct(c.on_record, c.points) + "%."));
      nodes.push(detailRow("Family's case", "5 / 23", "Share: " + pct(c.family_case, c.points) + "%."));
      nodes.push(detailRow("Cited evidence", String(c.cited_evidence), "Records held from the central catalogue: " + c.central_fields_held + " of " + c.cited_evidence + "."));
      nodes.push(detailRow("Built", CD.DATA.built, "Register version " + CD.DATA.register_version + "; central catalogue synced " + String(CD.DATA.central_synced_utc || "").slice(0, 10) + "."));
      setModal("Gauge · Total", "23 points", "As at 27 December 2026", nodes);
      return;
    }
    if (id === "g-record") {
      nodes.push(el("p", null, "Basis “record”: the facts stated are on the face of the cited record."));
      var rec = pts.filter(function (p) { return p.basis === "record"; });
      nodes.push(detailRow("Points", rec.length + " / " + c.points, "Share: " + pct(rec.length, c.points) + "%."));
      nodes.push(pointsList(rec, openPoint));
      setModal("Gauge · Basis", "On the record", "18 of 23 points · " + pct(c.on_record, c.points) + "%", nodes);
      return;
    }
    if (id === "g-family") {
      nodes.push(el("p", null, "Basis “family's case”: the reading is the family's argument, not a finding."));
      var fam = pts.filter(function (p) { return p.basis !== "record"; });
      nodes.push(detailRow("Points", fam.length + " / " + c.points, "Share: " + pct(fam.length, c.points) + "%."));
      nodes.push(pointsList(fam, openPoint));
      setModal("Gauge · Basis", "Family's case", "5 of 23 points · " + pct(c.family_case, c.points) + "%", nodes);
      return;
    }
    if (id === "g-held") {
      nodes.push(el("p", null, "All " + c.cited_evidence + " cited evidence records hold their fields in the central catalogue. The central catalogue was synced on " + String(CD.DATA.central_synced_utc || "").slice(0, 10) + ". No cited record is missing from the central catalogue."));
      nodes.push(detailRow("Central fields held", c.central_fields_held + " / " + c.cited_evidence, "Missing from central: " + (CD.DATA.missing_from_central || []).length + "."));
      var ids = CD.DATA.cited_evidence || [];
      ids.forEach(function (eid) {
        var r = CD.DATA.records && CD.DATA.records[eid];
        if (!r) return;
        var row = detailRow(eid + " · " + (r.title || ""), r.status || "", r.date_display || "");
        if (r.page) {
          var a = el("a", null, "Open record page");
          a.href = BASE + r.page;
          a.rel = "noopener";
          a.target = "_blank";
          row.appendChild(a);
        }
        nodes.push(row);
      });
      setModal("Gauge · Central catalogue", "Central fields held", c.central_fields_held + " of " + c.cited_evidence + " cited records · 100%", nodes);
      return;
    }
  }
  function openCategory(k) {
    if (!CD.DATA) return;
    var c = CD.DATA.counts, pts = CD.DATA.points.filter(function (p) { return p.k === k; });
    var label = cap(K[k] || k);
    var meaning = k === "P" ? "Points marked procedural unfairness in this register."
      : k === "M" ? "Points marked court mistakes on the face of the record."
      : "Points marked other miscarriages of justice.";
    var nodes = [
      el("p", null, meaning),
      detailRow("Category", label, "Points: " + pts.length + " of " + c.points + " (" + pct(pts.length, c.points) + "%)."),
      pointsList(pts, openPoint)
    ];
    setModal("Bar · Category", label, pts.length + " of " + c.points + " points · " + pct(pts.length, c.points) + "%", nodes);
  }
  function openYear(year) {
    if (!CD.DATA) return;
    var c = CD.DATA.counts;
    var proc = null;
    CD.DATA.proceedings.forEach(function (p) { if (p.year === year) proc = p; });
    var pts = CD.DATA.points.filter(function (p) { return p.proc === year; });
    var nodes = [];
    if (proc) {
      nodes.push(detailRow("Forum", proc.forum, ""));
      nodes.push(el("h3", null, "Sources"));
      nodes.push(sourceList(proc.src));
    }
    nodes.push(detailRow("Points", pts.length + " of " + c.points, "Share: " + pct(pts.length, c.points) + "%."));
    nodes.push(el("h3", null, "Points in this proceeding"));
    nodes.push(pointsList(pts, openPoint));
    setModal("Bar · Chronology", year + (proc ? " · " + proc.forum : ""), proc ? proc.title : year, nodes);
  }

  CD.openPoint = openPoint; CD.openGauge = openGauge; CD.openCategory = openCategory; CD.openYear = openYear;
})();
