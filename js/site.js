/* ============================================================
   CodeLearn — script global (progression, footer)
   La progression est stockée dans localStorage.
   ============================================================ */
(function () {
  "use strict";

  var COURSE_KEY = "codelearn_progress_poo_java";

  function getProgress() {
    try { return JSON.parse(localStorage.getItem(COURSE_KEY)) || []; }
    catch (e) { return []; }
  }

  function saveProgress(list) {
    try { localStorage.setItem(COURSE_KEY, JSON.stringify(list)); }
    catch (e) { /* stockage indisponible : on ignore */ }
  }

  /* ---- Bouton "Marquer comme terminé" sur les pages de leçon ---- */
  var btn = document.getElementById("mark-complete");
  if (btn) {
    var week = btn.dataset.week;
    var refresh = function () {
      var done = getProgress().indexOf(week) !== -1;
      btn.textContent = done ? "✓ Semaine terminée" : "Marquer comme terminé";
      btn.classList.toggle("completed", done);
    };
    btn.addEventListener("click", function () {
      var p = getProgress();
      var i = p.indexOf(week);
      if (i === -1) { p.push(week); } else { p.splice(i, 1); }
      saveProgress(p);
      refresh();
    });
    refresh();
  }

  /* ---- Coches ✓ dans la sidebar et sur la vue d'ensemble ---- */
  var done = getProgress();
  document.querySelectorAll("[data-progress-week]").forEach(function (el) {
    if (done.indexOf(el.dataset.progressWeek) !== -1) el.classList.add("done");
  });

  /* ---- Barre de progression de la vue d'ensemble ---- */
  var bar = document.getElementById("course-progress-bar");
  if (bar) {
    var total = 7;
    var count = done.length;
    bar.style.width = Math.round((count / total) * 100) + "%";
    var label = document.getElementById("course-progress-label");
    if (label) label.textContent = count + " / " + total + " semaines terminées";
  }

  /* ---- Année du footer ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();