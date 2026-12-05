/* ============================================================
   CodeLearn — script global (progression, footer)
   Version multi-domaines : chaque zone utilise sa propre clé
   de stockage via l'attribut data-course. Sans data-course,
   la clé historique (poo_java) est utilisée.
   ============================================================ */
(function () {
  "use strict";

  var DEFAULT_KEY = "codelearn_progress_poo_java";

  function storageKey(course) {
    return course ? "codelearn_progress_" + course : DEFAULT_KEY;
  }
  function getProgress(course) {
    try { return JSON.parse(localStorage.getItem(storageKey(course))) || []; }
    catch (e) { return []; }
  }
  function saveProgress(course, list) {
    try { localStorage.setItem(storageKey(course), JSON.stringify(list)); }
    catch (e) { /* stockage indisponible */ }
  }

  /* ---- Bouton "Marquer comme terminé" ---- */
  var btn = document.getElementById("mark-complete");
  if (btn) {
    var course = btn.dataset.course || null;
    var item = btn.dataset.week;
    var refresh = function () {
      var done = getProgress(course).indexOf(item) !== -1;
      btn.textContent = done ? "✓ Section terminée" : "Marquer comme terminé";
      btn.classList.toggle("completed", done);
    };
    btn.addEventListener("click", function () {
      var p = getProgress(course);
      var i = p.indexOf(item);
      if (i === -1) { p.push(item); } else { p.splice(i, 1); }
      saveProgress(course, p);
      refresh();
    });
    refresh();
  }

  /* ---- Coches ✓ dans les sidebars et vues d'ensemble ---- */
  document.querySelectorAll("[data-progress-week]").forEach(function (el) {
    var p = getProgress(el.dataset.course || null);
    if (p.indexOf(el.dataset.progressWeek) !== -1) el.classList.add("done");
  });

  /* ---- Barre de progression ---- */
  var bar = document.getElementById("course-progress-bar");
  if (bar) {
    var wrap = bar.closest(".progress-wrap");
    var course2 = (wrap && wrap.dataset.course) || null;
    var total = (wrap && parseInt(wrap.dataset.total, 10)) || 7;
    var unit = (wrap && wrap.dataset.unit) || "semaines terminées";
    var count = getProgress(course2).length;
    bar.style.width = Math.round((count / total) * 100) + "%";
    var label = document.getElementById("course-progress-label");
    if (label) label.textContent = count + " / " + total + " " + unit;
  }

  /* ---- Année du footer ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();