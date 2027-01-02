/*! Court Drills dashboard · Cedwyn Brand guideline v0.1.0, as of 2027-01-01. Split into small files. */
(function () {
  "use strict";
  var CD = window.CD;
  var reduceMotion = CD.reduceMotion, finePointer = CD.finePointer;
  var el = CD.el, CACHE_KEY = CD.CACHE_KEY;
  /* ---------- Cursor-led physics motion ---------- */
  function setupTilt() {
    var cards = document.querySelectorAll(".tilt");
    Array.prototype.forEach.call(cards, function (card) {
      var raf = 0, rx = 0, ry = 0, tx = 0, ty = 0;
      function step() {
        rx += (tx - rx) * 0.16;
        ry += (ty - ry) * 0.16;
        card.style.setProperty("--rx", rx.toFixed(3) + "deg");
        card.style.setProperty("--ry", ry.toFixed(3) + "deg");
        if (Math.abs(tx - rx) > 0.01 || Math.abs(ty - ry) > 0.01) {
          raf = requestAnimationFrame(step);
        } else {
          raf = 0;
        }
      }
      function start() { if (!raf) raf = requestAnimationFrame(step); }
      card.addEventListener("pointermove", function (e) {
        if (reduceMotion.matches || !finePointer.matches) return;
        var r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        ty = Math.max(-1.6, Math.min(1.6, px * 3.2));
        tx = Math.max(-1.6, Math.min(1.6, -py * 3.2));
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
        card.style.setProperty("--ty", "-2px");
        start();
      });
      function reset() {
        tx = 0; ty = 0;
        card.style.setProperty("--ty", "0px");
        start();
      }
      card.addEventListener("pointerleave", reset);
      card.addEventListener("pointercancel", reset);
      card.addEventListener("blur", reset);
    });
  }

  CD.setupTilt = setupTilt;

  /* ---------- Load slice (runtime + local cache) ---------- */
  function keep(s) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(s)); } catch (e) {}
    CD.root.dataset.slice = s.register_version + "/" + s.counts.points;
  }
  function cached() {
    try { var s = JSON.parse(localStorage.getItem(CACHE_KEY)); if (s && s.points && s.counts) return s; } catch (e) {}
    return null;
  }
  function fail(err) {
    var grid = document.getElementById("gaugeGrid");
    if (grid) {
      grid.textContent = "";
      var p = el("p", "load-error", "Could not load the dashboard data. Open data/slice.json directly.");
      grid.appendChild(p);
    }
    if (window.console && console.error) console.error(err);
  }
  fetch("data/slice.json", { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error("slice " + r.status); return r.json(); })
    .then(function (s) { keep(s); CD.render(s); })
    .catch(function (err) { var s = cached(); if (s) CD.render(s); else fail(err); });

  /* Deep-link helper used by the modal tests and old links. */
  window.open_ = CD.openPoint;
  window.openPoint = CD.openPoint;
  CD.closeModal = CD.closeModal;
})();
