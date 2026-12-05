/* ============================================================
   CodeLearn — moteur de quiz générique
   Utilisable pour n'importe quel domaine : il suffit de fournir
   un tableau de quiz (voir js/quizzes/poo-java.js).
   ============================================================ */
(function () {
  "use strict";

  var SCORES_KEY = "codelearn_quiz_scores";

  function loadScores() {
    try { return JSON.parse(localStorage.getItem(SCORES_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function saveScore(id, percent) {
    try {
      var scores = loadScores();
      if (typeof scores[id] !== "number" || percent > scores[id]) {
        scores[id] = percent;
        localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
      }
    } catch (e) { /* stockage indisponible */ }
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Construit la liste de questions (directe, ou échantillon pour l'examen final). */
  function buildQuestions(quiz, all) {
    if (quiz.questions) return quiz.questions.slice();
    if (quiz.sample) {
      var pool = [];
      quiz.sample.from.forEach(function (id) {
        var src = null;
        for (var i = 0; i < all.length; i++) { if (all[i].id === id) { src = all[i]; break; } }
        if (src && src.questions) {
          pool = pool.concat(shuffle(src.questions).slice(0, quiz.sample.perQuiz || 2));
        }
      });
      return shuffle(pool);
    }
    return [];
  }

  function countQuestions(quiz) {
    if (quiz.questions) return quiz.questions.length;
    if (quiz.sample) return quiz.sample.from.length * (quiz.sample.perQuiz || 2);
    return 0;
  }

  /* ---- Menu : liste des quiz d'un domaine ---- */
  function renderMenu(containerId, quizzes, baseUrl) {
    var container = document.getElementById(containerId);
    if (!container) return;
    baseUrl = baseUrl || "quiz.html";
    var scores = loadScores();
    var html = '<div class="quiz-menu">';
    quizzes.forEach(function (q) {
      var best = scores[q.id];
      html += '<div class="quiz-menu-card">' +
        '<div>' +
        '<h3>' + q.title + '</h3>' +
        '<p>' + q.description + '</p>' +
        '<p class="quiz-menu-meta">' + countQuestions(q) + ' questions · ' +
        (typeof best === "number"
          ? 'Meilleur score : <strong>' + best + '%</strong>'
          : 'Pas encore tenté') +
        '</p></div>' +
        '<a class="btn btn-primary" href="' + baseUrl + '?quiz=' + q.id + '">Commencer</a>' +
        '</div>';
    });
    html += '</div>';
    container.innerHTML = html;
  }

  /* ---- Lancement d'un quiz ---- */
  function startQuiz(containerId, quiz, all) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var questions = buildQuestions(quiz, all).map(function (q) {
      var opts = q.options.map(function (text, i) {
        return { text: text, correct: i === q.correct };
      });
      return {
        question: q.question,
        code: q.code || null,
        explanation: q.explanation || "",
        options: shuffle(opts)
      };
    });

    var index = 0, score = 0, answered = false;

    function renderQuestion() {
      var q = questions[index];
      answered = false;
      var html = '<div class="quiz-card">' +
        '<div class="quiz-top">' +
        '<span>Question ' + (index + 1) + ' / ' + questions.length + '</span>' +
        '<span class="quiz-score">Score : ' + score + '</span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' +
        (index / questions.length * 100) + '%"></div></div>' +
        '<h2 class="quiz-question">' + q.question + '</h2>';
      if (q.code) html += '<pre class="code"><code>' + q.code + '</code></pre>';
      html += '<div class="quiz-options">';
      q.options.forEach(function (opt, i) {
        html += '<button type="button" class="quiz-option" data-index="' + i + '">' +
          '<span class="opt-letter">' + String.fromCharCode(65 + i) + '</span>' +
          '<span>' + opt.text + '</span></button>';
      });
      html += '</div>' +
        '<div class="quiz-feedback" hidden>' +
        '<p class="quiz-feedback-verdict"></p>' +
        '<p class="quiz-explanation-text">' + q.explanation + '</p>' +
        '<button type="button" class="btn btn-primary quiz-next">' +
        (index + 1 < questions.length ? 'Question suivante →' : 'Voir les résultats →') +
        '</button></div></div>';
      container.innerHTML = html;

      container.querySelectorAll(".quiz-option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          answer(parseInt(btn.dataset.index, 10));
        });
      });
      container.querySelector(".quiz-next").addEventListener("click", function () {
        if (index + 1 < questions.length) { index++; renderQuestion(); }
        else { renderResult(); }
      });
    }

    function answer(i) {
      if (answered) return;
      answered = true;
      var q = questions[index];
      var buttons = container.querySelectorAll(".quiz-option");
      var chosen = q.options[i];
      buttons.forEach(function (btn, bi) {
        btn.disabled = true;
        if (q.options[bi].correct) btn.classList.add("correct");
      });
      if (chosen.correct) {
        score++;
        container.querySelector(".quiz-score").textContent = "Score : " + score;
      } else {
        buttons[i].classList.add("wrong");
      }
      var verdict = container.querySelector(".quiz-feedback-verdict");
      verdict.textContent = chosen.correct ? "✅ Bonne réponse !" : "❌ Mauvaise réponse.";
      verdict.className = "quiz-feedback-verdict " + (chosen.correct ? "ok" : "ko");
      container.querySelector(".quiz-feedback").hidden = false;
      container.querySelector(".progress-fill").style.width =
        ((index + 1) / questions.length * 100) + "%";
    }

    function renderResult() {
      var percent = Math.round(score / questions.length * 100);
      saveScore(quiz.id, percent);
      var msg, emoji, color;
      if (percent >= 80) { msg = "Excellent travail ! Vous maîtrisez cette partie."; emoji = "🏆"; color = "var(--success)"; }
      else if (percent >= 60) { msg = "Bien joué ! Encore un petit effort pour la perfection."; emoji = "🎉"; color = "var(--success)"; }
      else if (percent >= 40) { msg = "Pas mal, mais une relecture de la leçon serait utile."; emoji = "📖"; color = "var(--accent)"; }
      else { msg = "Courage ! Reprenez la leçon puis retentez le quiz."; emoji = "💪"; color = "var(--danger)"; }
      container.innerHTML = '<div class="quiz-card quiz-result">' +
        '<p class="quiz-result-emoji">' + emoji + '</p>' +
        '<div class="score-circle" style="background:' + color + '">' + percent + '%</div>' +
        '<h2>' + score + ' / ' + questions.length + ' bonnes réponses</h2>' +
        '<p>' + msg + '</p>' +
        '<div class="quiz-result-actions">' +
        '<button type="button" class="btn btn-primary" id="quiz-retry">↻ Recommencer</button>' +
        '<a class="btn btn-outline" href="quiz.html">Tous les quiz</a>' +
        '</div></div>';
      document.getElementById("quiz-retry").addEventListener("click", function () {
        startQuiz(containerId, quiz, all);
      });
    }

    renderQuestion();
  }

  window.CodeLearnQuiz = {
    renderMenu: renderMenu,
    startQuiz: startQuiz,
    countQuestions: countQuestions
  };
})();