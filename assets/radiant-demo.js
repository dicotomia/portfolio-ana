/* RADIANT — demo estática.
   Léxico ponderado sobre notas sintéticas.
   No es el modelo de producción: sirve para mostrar el flujo. */

(function () {
  "use strict";

  var patients = [
    {
      id: "p1",
      name: "Niña, 4 años",
      meta: "Pediatría · primera consulta · motivo: prurito",
      note: "Madre refiere prurito intenso de meses de evolución, sobre todo nocturno; la niña se rasca hasta hacerse lesiones. Ha usado crema emoliente y corticoide de baja potencia sin mejoría. Lesiones extendidas en pliegues antecubitales y poplíteos, con erosiones por rascado. Antecedentes de asma leve y rinitis alérgica. Duerme mal desde hace semanas."
    },
    {
      id: "p2",
      name: "Niño, 7 años",
      meta: "Pediatría · revisión · motivo: control de eccema",
      note: "Control de dermatitis atópica leve. Buen control con emolientes. Sin lesiones activas relevantes. No refiere picor por la noche ni alteración del descanso. Sin nuevos brotes en los últimos seis meses. Se mantiene tratamiento de mantenimiento."
    },
    {
      id: "p3",
      name: "Niña, 2 años",
      meta: "Pediatría · demanda · motivo: brote extenso",
      note: "Brote extenso de dermatitis atópica que afecta aproximadamente al 40% de la superficie corporal. Costras y signos de sobreinfección en zona de pañal. Ha precisado subida de potencia de corticoide tópico en dos ocasiones este trimestre. Refractaria a tratamiento convencional. No mejora y la familia refiere que no duerme por el picor."
    },
    {
      id: "p4",
      name: "Niño, 11 años",
      meta: "Pediatría · consulta · motivo: sequedad",
      note: "Consulta por sequedad cutánea generalizada en invierno. Sin lesiones inflamatorias activas. Se recomienda emoliente diario y evitar jabones agresivos. Sin antecedentes familiares de atopia. No requiere tratamiento farmacológico."
    },
    {
      id: "p5",
      name: "Niña, 9 años",
      meta: "Pediatría · seguimiento · motivo: empeoramiento",
      note: "Seguimiento de dermatitis atópica. Empeora a pesar de tratamiento con tacrolimus y corticoide de potencia media. Prurito de predominio nocturno con despertares frecuentes. Marcha atópica completa: asma, rinitis y alergia alimentaria. Afecta al 60% de la superficie corporal según estimación clínica."
    }
  ];

  var categories = [
    {
      key: "escalado",
      label: "Escalado de tratamiento",
      weight: 25,
      re: /corticoide|corticosteroide|tacrolim|subida de potencia|potencia (baja|media|alta)/gi
    },
    {
      key: "sueno",
      label: "Impacto en el sueño",
      weight: 20,
      re: /no duerme|duerme mal|despertares|prurito nocturno|nocturno|se rasca/gi
    },
    {
      key: "marcha",
      label: "Marcha atópica",
      weight: 15,
      re: /asma|rinitis|alergia alimentaria|sibilantes|alérgic/gi
    },
    {
      key: "refractario",
      label: "Refractariedad",
      weight: 25,
      re: /sin mejor[ií]a|no mejora|no responde|refractari|a pesar de|empeora/gi
    },
    {
      key: "gravedad",
      label: "Extensión o sobreinfección",
      weight: 15,
      re: /extendid|erosiones|sobreinfecc|costras|afecta al \d+%|superficie corporal/gi
    }
  ];

  var listEl = document.getElementById("patient-list");
  var nameEl = document.getElementById("patient-name");
  var metaEl = document.getElementById("patient-meta");
  var noteEl = document.getElementById("note-box");
  var chipsEl = document.getElementById("chips");
  var draftEl = document.getElementById("draft");
  var evidenceEl = document.getElementById("evidence-box");
  var scoreBox = document.getElementById("score-box");
  var scoreValue = document.getElementById("score-value");
  var scoreLabel = document.getElementById("score-label");

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function analyse(text) {
    var found = [];
    var total = 0;
    categories.forEach(function (cat) {
      var matches = text.match(cat.re) || [];
      if (!matches.length) return;
      total += cat.weight;
      found.push({ label: cat.label, hits: matches.length });
    });
    return { score: Math.min(total, 100), found: found };
  }

  function highlight(escaped) {
    var master = new RegExp(categories.map(function (c) { return c.re.source; }).join("|"), "gi");
    return escaped.replace(master, function (m) {
      return '<mark class="hl">' + m + "</mark>";
    });
  }

  function tier(score) {
    if (score >= 70) return { label: "Sospecha alta", cls: "high" };
    if (score >= 40) return { label: "Sospecha moderada", cls: "mid" };
    if (score > 0) return { label: "Sospecha baja", cls: "low" };
    return { label: "Sin señales", cls: "none" };
  }

  function draft(p, res, t) {
    if (!res.found.length) {
      return "No se detectan evidencias de dermatitis atópica moderada-severa. Mantener seguimiento habitual.";
    }
    var items = res.found.map(function (f) { return "· " + f.label.toLowerCase(); }).join("<br>");
    return (
      "<strong>Motivo de derivación:</strong> sospecha de dermatitis atópica moderada-severa (" +
      t.label.toLowerCase() + ", " + res.score + "/100 en esta demo).<br><br>" +
      "<strong>Evidencias:</strong><br>" + items + "<br><br>" +
      "<strong>Paciente:</strong> " + p.name + ".<br>" +
      "<strong>Actitud propuesta:</strong> valoración por dermatología pediátrica. " +
      "El profesional confirma o descarta antes de derivar."
    );
  }

  function renderList() {
    listEl.innerHTML = patients.map(function (p) {
      var res = analyse(p.note);
      var t = tier(res.score);
      return (
        '<li><button type="button" class="patient" data-id="' + p.id + '" aria-current="false">' +
        '<span class="patient__name">' + p.name + "</span>" +
        '<span class="patient__meta">' + p.meta + "</span>" +
        '<span class="patient__score patient__score--' + t.cls + '">' + (res.score || "—") + "</span>" +
        "</button></li>"
      );
    }).join("");
  }

  function select(id) {
    var p = patients.filter(function (x) { return x.id === id; })[0];
    if (!p) return;

    listEl.querySelectorAll(".patient").forEach(function (b) {
      b.setAttribute("aria-current", b.dataset.id === id ? "true" : "false");
    });

    var res = analyse(p.note);
    var t = tier(res.score);

    nameEl.textContent = p.name;
    metaEl.textContent = p.meta;
    noteEl.innerHTML = '<p class="demo__note-text">' + highlight(escapeHtml(p.note)) + "</p>";

    scoreBox.hidden = false;
    scoreBox.className = "demo__score demo__score--" + t.cls;
    scoreValue.textContent = res.score;
    scoreLabel.textContent = t.label;

    if (!res.found.length) {
      evidenceEl.hidden = true;
      return;
    }

    evidenceEl.hidden = false;
    chipsEl.innerHTML = res.found.map(function (f) {
      return (
        "<li class='chip'><span class='chip__label'>" + f.label + "</span>" +
        "<span class='chip__count'>" + f.hits + (f.hits === 1 ? " mención" : " menciones") + "</span></li>"
      );
    }).join("");

    draftEl.innerHTML = draft(p, res, t);
  }

  listEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".patient");
    if (btn) select(btn.dataset.id);
  });

  renderList();

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
