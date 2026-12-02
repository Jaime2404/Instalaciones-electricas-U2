document.addEventListener("DOMContentLoaded", function () {
  var KEY = "mf0820_practice_v1";
  var view = document.getElementById("practiceView");
  var btn = document.getElementById("openPracticeBtn");
  if (!view || !btn || typeof COURSE_DATA === "undefined") return;

  var Q = COURSE_DATA.questions;
  var byId = {};
  Q.forEach(function (q) { byId[q.id] = q; });

  var rec = load();
  var current = null, lastId = null, answered = false, filter = "ALL";

  function load() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY));
      if (r && r.q) return r;
    } catch (e) {}
    return { q: {}, sessions: 0, log: [] };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(rec)); } catch (e) {}
  }
  function st(id) {
    return rec.q[id] || (rec.q[id] = { a: 0, w: 0, streak: 0, lastWrong: false });
  }

  // Peso: preguntas nuevas y falladas salen más; las dominadas, menos.
  function weight(q) {
    var s = rec.q[q.id];
    if (!s || s.a === 0) return 3;
    var w = 1 + 4 * (s.w / s.a) + (s.lastWrong ? 3 : 0) - 0.6 * Math.min(s.streak, 4);
    return Math.max(0.25, w);
  }

  function pool() {
    return Q.filter(function (q) { return filter === "ALL" || q.uf === filter; });
  }

  function pick() {
    var list = pool().filter(function (q) { return q.id !== lastId; });
    if (!list.length) list = pool();
    var total = list.reduce(function (s, q) { return s + weight(q); }, 0);
    var r = Math.random() * total;
    for (var i = 0; i < list.length; i++) {
      r -= weight(list[i]);
      if (r <= 0) return list[i];
    }
    return list[list.length - 1];
  }

  function unitStats() {
    var map = {};
    Q.forEach(function (q) {
      var k = q.uf + "|" + q.unit;
      var u = map[k] || (map[k] = { uf: q.uf, unit: q.unit, title: q.unitTitle.replace(/^\[[^\]]*\]\s*/, ""), a: 0, w: 0 });
      var s = rec.q[q.id];
      if (s) { u.a += s.a; u.w += s.w; }
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  function level(u) {
    if (u.a < 3) return { cls: "none", txt: "Sin practicar suficiente" };
    var acc = (u.a - u.w) / u.a;
    if (acc < 0.6) return { cls: "bad", txt: "Estudiar con mayor intensidad" };
    if (acc < 0.8) return { cls: "mid", txt: "Repasar" };
    return { cls: "good", txt: "Bien dominada" };
  }

  function totals() {
    var a = 0, w = 0, seen = 0, mastered = 0, pending = 0;
    Q.forEach(function (q) {
      var s = rec.q[q.id];
      if (!s || !s.a) return;
      seen++; a += s.a; w += s.w;
      if (s.lastWrong) pending++;
      else if (s.streak >= 2) mastered++;
    });
    return { a: a, w: w, seen: seen, mastered: mastered, pending: pending };
  }

  function esc(t) { return String(t); }

  function render() {
    var t = totals();
    var acc = t.a ? Math.round(((t.a - t.w) / t.a) * 100) : 0;
    var units = unitStats();

    var unitsHtml = units.map(function (u) {
      var lv = level(u);
      var pct = u.a ? Math.round(((u.a - u.w) / u.a) * 100) : 0;
      return '<div class="pr-unit ' + lv.cls + '">' +
        '<div class="pr-unit-head"><strong>' + u.uf + " · " + u.unit + "</strong><span>" + lv.txt + "</span></div>" +
        '<div class="pr-unit-title">' + u.title + "</div>" +
        '<div class="pr-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pr-unit-foot">' + (u.a ? pct + "% de acierto · " + u.a + " intentos · " + u.w + " fallos" : "Aún sin intentos") +
        ' <a href="#" class="pr-study" data-uf="' + u.uf + '" data-unit="' + u.unit + '">Ver resumen →</a></div></div>';
    }).join("");

    var focus = units.filter(function (u) { return level(u).cls === "bad"; })
      .sort(function (a, b) { return b.w / b.a - a.w / a.a; });
    var focusHtml = focus.length
      ? '<div class="pr-alert"><strong>⚠ Debes estudiar con mayor intensidad:</strong><ul>' +
        focus.map(function (u) {
          return "<li>" + u.uf + " · " + u.unit + ": " + u.title + " (" + Math.round((u.w / u.a) * 100) + "% de fallos)</li>";
        }).join("") + "</ul></div>"
      : (t.a >= 10 ? '<div class="pr-alert ok">Ninguna unidad en zona crítica por ahora. ¡Sigue practicando!</div>' : "");

    view.innerHTML =
      '<div class="eval-header-card"><div><h2>Práctica Adaptativa</h2>' +
      "<p>Se presentan las " + Q.length + " preguntas del banco. Las que fallas (y las que aún no has visto) aparecen con mayor frecuencia; las que dominas, con menos. Tu progreso se guarda en este navegador.</p></div>" +
      '<div class="student-box"><label for="prFilter">Practicar:</label><select id="prFilter">' +
      ['ALL', 'UF1441', 'UF1442', 'UF1443'].map(function (v) {
        return '<option value="' + v + '"' + (v === filter ? " selected" : "") + ">" + (v === "ALL" ? "Todas las UF" : v) + "</option>";
      }).join("") + "</select></div></div>" +

      '<div class="scoreboard-bar" style="position:static"><div class="score-stats">' +
      '<span class="stat-pill neutral">Intentos: <strong>' + t.a + "</strong></span>" +
      '<span class="stat-pill success">Aciertos: <strong>' + (t.a - t.w) + "</strong></span>" +
      '<span class="stat-pill danger">Fallos: <strong>' + t.w + "</strong></span>" +
      '<span class="stat-pill grade">Acierto global: <strong>' + acc + "%</strong></span>" +
      '<span class="stat-pill neutral">Vistas: <strong>' + t.seen + "/" + Q.length + "</strong></span>" +
      '<span class="stat-pill success">Dominadas: <strong>' + t.mastered + "</strong></span>" +
      '<span class="stat-pill danger">Pendientes de corregir: <strong>' + t.pending + "</strong></span></div>" +
      '<div class="eval-actions"><button class="btn btn-secondary" id="prReset">Borrar récord</button></div></div>' +

      focusHtml +
      '<div id="prQuestion"></div>' +
      '<div class="final-summary-card"><h3>Récord por unidad</h3><div class="pr-units">' + unitsHtml + "</div></div>";

    renderQuestion();

    document.getElementById("prFilter").addEventListener("change", function (e) {
      filter = e.target.value; current = null; render();
    });
    document.getElementById("prReset").addEventListener("click", function () {
      if (confirm("¿Seguro que quieres borrar todo tu récord de práctica?")) {
        rec = { q: {}, sessions: 0, log: [] }; save(); current = null; lastId = null; render();
      }
    });
    view.querySelectorAll(".pr-study").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var link = document.querySelector('.dropdown-menu a[data-doc="' + a.dataset.uf + '"][data-unit="' + a.dataset.unit + '"]');
        if (link) link.click();
      });
    });
  }

  function renderQuestion() {
    var box = document.getElementById("prQuestion");
    if (!current) { current = pick(); answered = false; }
    var q = current, s = rec.q[q.id];
    var hist = s && s.a ? "Historial: " + (s.a - s.w) + " aciertos / " + s.w + " fallos" + (s.lastWrong ? " · ⚠ fallada la última vez" : "") : "Pregunta nueva";

    box.innerHTML = '<div class="question-card"><span class="q-meta">' + q.uf + " · " + q.unit + " — " + hist + "</span>" +
      '<p class="q-title">' + q.question + "</p><div class=\"options-group\">" +
      q.options.map(function (o, i) {
        return '<button type="button" class="option-btn" data-opt="' + i + '">' + String.fromCharCode(65 + i) + ") " + o + "</button>";
      }).join("") + '</div><div id="prFeedback"></div></div>';

    box.querySelectorAll(".option-btn").forEach(function (b) {
      b.addEventListener("click", function () { answer(Number(b.dataset.opt)); });
    });
  }

  function answer(opt) {
    if (answered) return;
    answered = true;
    var q = current, ok = opt === q.correctIndex, s = st(q.id);
    s.a++;
    if (ok) { s.streak++; s.lastWrong = false; } else { s.w++; s.streak = 0; s.lastWrong = true; }
    rec.log.push({ id: q.id, ok: ok, t: Date.now() });
    if (rec.log.length > 500) rec.log.shift();
    save();

    var box = document.getElementById("prQuestion");
    box.querySelectorAll(".option-btn").forEach(function (b, i) {
      b.disabled = true;
      if (i === q.correctIndex) b.classList.add("correct");
      else if (i === opt) b.classList.add("incorrect");
    });
    document.getElementById("prFeedback").innerHTML =
      '<p class="q-feedback ' + (ok ? "ok" : "ko") + '">' +
      (ok ? "✔ ¡Correcta!" : "✘ Incorrecta. La correcta es la " + String.fromCharCode(65 + q.correctIndex) + ". Volverá a aparecer pronto.") + "</p>" +
      '<button class="btn btn-primary" id="prNext" style="margin-top:.75rem">Siguiente pregunta →</button>';
    document.getElementById("prNext").addEventListener("click", function () {
      lastId = q.id; current = null; render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  btn.addEventListener("click", function () {
    document.getElementById("summaryView").hidden = true;
    document.getElementById("evalView").hidden = true;
    view.hidden = false;
    document.querySelectorAll(".nav-btn").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    document.getElementById("mainNav").classList.remove("open");
    current = null;
    render();
  });
});
