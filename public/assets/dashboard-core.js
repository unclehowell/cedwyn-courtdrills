/*! Court Drills dashboard · Cedwyn Brand guideline v0.1.0, as of 2027-01-01. Split into small files. */
(function () {
  "use strict";
  var CD = window.CD = {};
  CD.root = document.documentElement;
  CD.SVG_NS = "http://www.w3.org/2000/svg";
  CD.reduceMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  CD.finePointer = window.matchMedia ? window.matchMedia("(pointer: fine)") : { matches: false };
  CD.CACHE_KEY = "courtdrills-slice-v1";
  CD.BASE = "https://bucklerfamily.estate";
  CD.K = { P: "procedural unfairness", M: "court mistakes", O: "other miscarriages of justice };
  CD.DATA = null;
  var lastFocus = null;
  var dlg = CD.dlg = document.getElementById("m");
  var mk = CD.mk = document.getElementById("mk");
  var mt = CD.mt = document.getElementById("mt");
  var mbody = CD.mbody = document.getElementById("mbody");
  var mc = CD.mc = document.getElementById("mc");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }
  function cap(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  function pointsList(pts, onPick) {
    var wrap = el("div", "point-list");
    pts.forEach(function (p) {
      var b = el("button", "point-btn ghf-round");
      b.type = "button";
      b.setAttribute("aria-haspopup", "dialog");
      b.appendChild(el("span", "pid", p.id));
      b.appendChild(el("span", "pt", p.t));
      b.appendChild(el("span", "pdate num", p.date));
      b.addEventListener("click", function () { onPick(p.id); });
      wrap.appendChild(b);
    });
    return wrap;
  }
  function detailRow(label, value, text) {
    var row = el("div", "detail-row");
    var top = el("div", "detail-top");
    top.appendChild(el("span", "detail-label", label));
    if (value !== undefined && value !== null && value !== "") top.appendChild(el("span", "detail-value", value));
    row.appendChild(top);
    if (text) row.appendChild(el("p", null, text));
    return row;
  }
  function sourceList(src) {
    var ul = el("ul", "src-list");
    (src || []).forEach(function (s) {
      var li = el("li");
      if (s.url) {
        var a = el("a", null, s.ref || s.url);
        a.href = s.url;
        a.rel = "noopener";
        a.target = "_blank";
        li.appendChild(a);
      } else {
        li.textContent = s.ref || "";
      }
      ul.appendChild(li);
    });
    return ul;
  }

  /* ---------- Modal ---------- */
  function setModal(kicker, title, summary, nodes) {
    if (!dlg) return;
    lastFocus = document.activeElement;
    mk.textContent = kicker || "Detail";
    mt.textContent = title || "Detail";
    mbody.textContent = "";
    if (summary) mbody.appendChild(el("p", "modal-sum", summary));
    nodes.forEach(function (n) { if (n) mbody.appendChild(n); });
    if (!dlg.open) {
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    }
    mbody.scrollTop = 0;
    try { dlg.focus(); } catch (e) {}
  }
  function closeModal() {
    if (!dlg || !dlg.open) return;
    if (dlg.close) dlg.close(); else dlg.removeAttribute("open");
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (dlg) {
    mc.addEventListener("click", closeModal);
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) closeModal(); });
    dlg.addEventListener("cancel", function (ev) { ev.preventDefault(); closeModal(); });
  }

  CD.el = el; CD.cap = cap; CD.pct = pct; CD.pointsList = pointsList;
  CD.detailRow = detailRow; CD.sourceList = sourceList;
  CD.setModal = setModal; CD.closeModal = closeModal;
})();
