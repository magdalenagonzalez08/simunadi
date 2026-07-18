var APP = { simulacroTimer: null };

function setTheme(theme) {
  APP.currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-btn').forEach(function(b) { b.classList.remove('active'); });
  var btns = document.querySelectorAll('.theme-btn');
  var themes = ['light', 'dark', 'study'];
  var idx = themes.indexOf(theme);
  if (idx >= 0 && btns[idx]) btns[idx].classList.add('active');
}

function esc(s) { return s ? s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;').replace(/"/g,'&quot;') : ''; }

function formatTiempo(s) { var m = Math.floor(s / 60); var sec = s % 60; return (m < 10 ? "0" : "") + m + ":" + (sec < 10 ? "0" : "") + sec; }

var SIMULACROS = [];
for (var si = 0; si < 10; si++) {
  SIMULACROS.push({ id: si + 1, nombre: 'Simulacro ' + (si + 1), preguntas: [], respuestas: [], tiempo: 0, activo: false, currentIdx: 0, score: 0, finished: false });
}

function renderSimulacros() {
  if (APP.simulacroInterval) { clearInterval(APP.simulacroInterval); APP.simulacroInterval = null; }
  var h = '<h2>Simulacros de Examen</h2>';
  h += '<p style="margin-bottom:20px;font-size:17px;color:var(--text-secondary);">Selecciona un simulacro para practicar. Cada uno tiene 20 preguntas aleatorias con l\u00edmite de 30 minutos.</p>';
  h += '<div class="simulacro-grid">';
  for (var i = 0; i < SIMULACROS.length; i++) {
    var s = SIMULACROS[i];
    var st = s.finished ? "Completado - " + s.score + "/" + s.preguntas.length + " (clic para reintentar)" : (s.activo ? "En progreso" : "Disponible");
    h += '<div class="simulacro-card" onclick="startSimulacro(' + i + ')" style="background:var(--bg-card);border-radius:12px;padding:20px;cursor:pointer;box-shadow:var(--shadow);border:1px solid var(--border);">';
    h += '<h3 style="margin:0 0 8px 0;font-size:18px;color:var(--accent);">Simulacro ' + s.id + '</h3>';
    h += '<p style="margin:0;font-size:15px;color:var(--text-secondary);">' + st + '</p></div>';
  }
  h += '</div>';
  document.getElementById('moduleContent').innerHTML = h;
}

function startSimulacro(idx) {
  var s = SIMULACROS[idx];
  if (APP.simulacroInterval) { clearInterval(APP.simulacroInterval); APP.simulacroInterval = null; }
  if (s.activo && !s.finished) { renderSimulacroQuestion(idx); return; }
  var todas = typeof PREGUNTAS !== 'undefined' ? PREGUNTAS : [];
  if (todas.length === 0) { document.getElementById('moduleContent').innerHTML = '<h2>Simulacros</h2><p>No hay preguntas disponibles. Verifica que js/preguntas.js se haya cargado correctamente.</p>'; return; }
  var shuffled = [...todas].sort(function() { return Math.random() - 0.5; });
  s.preguntas = shuffled.slice(0, 20);
  s.respuestas = [];
  for (var i = 0; i < s.preguntas.length; i++) { s.respuestas.push(-1); }
  s.tiempo = 0; s.activo = true; s.currentIdx = 0; s.score = 0; s.finished = false;
  APP.simulacroInterval = setInterval(function() {
    s.tiempo++;
    var timerEl = document.getElementById('simulacroTimer');
    if (timerEl) timerEl.textContent = formatTiempo(s.tiempo);
    if (s.tiempo >= 1800) finalizarSimulacro(idx);
  }, 1000);
  renderSimulacroQuestion(idx);
}

function renderSimulacroQuestion(idx) {
  var s = SIMULACROS[idx];
  if (!s || !s.activo) { renderSimulacros(); return; }
  var q = s.preguntas[s.currentIdx];
  if (!q) { finalizarSimulacro(idx); return; }
  var respondida = s.respuestas[s.currentIdx] >= 0;
  var esCorrecta = respondida && s.respuestas[s.currentIdx] === q.correcta;
  var AC = 'var(--accent)';
  var h = '<div style="max-width:780px;margin:0 auto;">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">';
  h += '<button onclick="renderSimulacros()" style="padding:5px 12px;font-size:13px;cursor:pointer;background:transparent;color:var(--text);border:1px solid var(--border);border-radius:6px;">&larr; Volver</button>';
  h += '<h2 style="margin:0;font-size:20px;">Simulacro ' + (idx + 1) + '</h2>';
  h += '<div id="simulacroTimer" style="font-size:22px;font-weight:bold;color:' + AC + ';">' + formatTiempo(s.tiempo) + '</div>';
  h += '</div>';
  h += '<div style="margin-bottom:10px;font-size:15px;color:var(--text-secondary);">Pregunta ' + (s.currentIdx + 1) + ' de ' + s.preguntas.length + '</div>';
  h += '<div style="background:var(--bg-card);border-radius:12px;padding:22px;margin-bottom:14px;border:1px solid var(--border);">';
  h += '<div style="font-size:13px;color:var(--text-secondary);margin-bottom:6px;">' + esc(q.tema) + ' &middot; ' + esc(q.nivel) + '</div>';
  h += '<div style="font-size:19px;font-weight:500;margin-bottom:18px;line-height:1.6;">' + esc(q.pregunta) + '</div>';
  for (var oi = 0; oi < q.opciones.length; oi++) {
    var extra = '';
    var checked = s.respuestas[s.currentIdx] === oi ? 'checked' : '';
    if (respondida) {
      if (oi === q.correcta) extra = ' style="border:2px solid #2d6a4f;background:rgba(45,106,79,0.08);"';
      else if (s.respuestas[s.currentIdx] === oi) extra = ' style="border:2px solid #c0392b;background:rgba(192,57,43,0.08);"';
    }
    h += '<label' + extra + ' style="display:block;padding:11px 14px;margin:6px 0;background:var(--bg-card);border-radius:8px;cursor:pointer;border:2px solid var(--border);font-size:17px;">';
    h += '<input type="radio" name="sq" value="' + oi + '" ' + checked + ' onchange="responderSimulacro(' + idx + ',' + oi + ')"> ';
    h += esc(q.opciones[oi]) + '</label>';
  }
  if (respondida) {
    var bgColor = esCorrecta ? 'rgba(45,106,79,0.12)' : 'rgba(192,57,43,0.12)';
    var txColor = esCorrecta ? '#2d6a4f' : '#c0392b';
    h += '<div style="padding:11px 14px;margin:10px 0;border-radius:8px;font-size:17px;font-weight:500;text-align:center;background:' + bgColor + ';color:' + txColor + ';border:1px solid ' + txColor + ';">';
    h += esCorrecta ? '&check; CORRECTO' : '&times; INCORRECTO &mdash; ' + esc(q.opciones[q.correcta]);
    h += '</div>';
  }
  h += '</div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;">';
  h += '<button onclick="navegarSimulacro(' + idx + ',-1)"' + (s.currentIdx === 0 ? ' disabled' : '') + ' style="padding:9px 18px;font-size:17px;cursor:pointer;background:' + AC + ';color:#fff;border:none;border-radius:8px;">&laquo; Anterior</button>';
  h += '<span style="font-size:17px;color:var(--text-secondary);">' + (s.currentIdx + 1) + ' / ' + s.preguntas.length + '</span>';
  var btnText = s.currentIdx >= s.preguntas.length - 1 ? 'Finalizar' : 'Siguiente &raquo;';
  h += '<button onclick="navegarSimulacro(' + idx + ',1)" style="padding:9px 18px;font-size:17px;cursor:pointer;background:' + AC + ';color:#fff;border:none;border-radius:8px;">' + btnText + '</button>';
  h += '</div></div>';
  document.getElementById('moduleContent').innerHTML = h;
}

function responderSimulacro(idx, opcion) { var s = SIMULACROS[idx]; s.respuestas[s.currentIdx] = opcion; renderSimulacroQuestion(idx); }

function navegarSimulacro(idx, dir) { var s = SIMULACROS[idx]; var ni = s.currentIdx + dir; if (ni < 0 || ni >= s.preguntas.length) { if (dir > 0) finalizarSimulacro(idx); return; } s.currentIdx = ni; renderSimulacroQuestion(idx); }

function finalizarSimulacro(idx) {
  var s = SIMULACROS[idx]; s.activo = false; s.finished = true; s.score = 0;
  if (APP.simulacroInterval) { clearInterval(APP.simulacroInterval); APP.simulacroInterval = null; }
  for (var i = 0; i < s.preguntas.length; i++) { if (s.respuestas[i] === s.preguntas[i].correcta) s.score++; }
  renderSimulacroResultado(idx);
}

function renderSimulacroResultado(idx) {
  var s = SIMULACROS[idx];
  var total = s.preguntas.length, correctas = s.score, pct = Math.round(correctas / total * 100);
  var color = pct >= 70 ? '#2d6a4f' : '#c0392b';
  var AC = 'var(--accent)';
  var h = '<h2>Resultado &mdash; Simulacro ' + (idx + 1) + '</h2>';
  h += '<div style="text-align:center;padding:28px;background:var(--bg-card);border-radius:12px;margin:20px 0;border:1px solid var(--border);">';
  h += '<div style="font-size:46px;font-weight:bold;color:' + color + ';">' + correctas + ' / ' + total + '</div>';
  h += '<div style="font-size:22px;margin:8px 0;color:' + color + ';">' + pct + '%</div>';
  h += '<div style="font-size:17px;">' + (pct >= 70 ? '&check; Aprobado' : '&times; Necesitas mejorar') + '</div></div>';
  h += '<div style="margin:20px 0;"><h3>Detalle de preguntas:</h3>';
  for (var i = 0; i < s.preguntas.length; i++) {
    var q = s.preguntas[i], r = s.respuestas[i], ok = (r === q.correcta);
    var bc = ok ? '#2d6a4f' : '#c0392b';
    h += '<div style="padding:11px;margin:6px 0;background:var(--bg-card);border-radius:8px;border-left:4px solid ' + bc + ';border:1px solid var(--border);">';
    h += '<div style="font-weight:500;margin-bottom:3px;">' + (i + 1) + '. ' + esc(q.pregunta) + '</div>';
    h += '<div style="font-size:15px;color:' + bc + ';">' + (ok ? 'Correcta' : 'Incorrecta &mdash; ' + esc(q.opciones[q.correcta])) + '</div>';
    h += '<div style="font-size:13px;color:var(--text-secondary);margin-top:3px;">' + esc(q.explicacion) + '</div></div>';
  }
  h += '</div>';
  h += '<div style="text-align:center;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">';
  h += '<button onclick="renderSimulacros()" style="padding:11px 22px;font-size:17px;cursor:pointer;background:' + AC + ';color:#fff;border:none;border-radius:8px;">Volver a Simulacros</button>';
  h += '<button onclick="startSimulacro(' + idx + ')" style="padding:11px 22px;font-size:17px;cursor:pointer;background:var(--accent-light);color:#fff;border:none;border-radius:8px;">Reintentar Simulacro</button>';
  h += '</div>';
  document.getElementById('moduleContent').innerHTML = h;
}

document.addEventListener('DOMContentLoaded', function() {
  APP.simulacroInterval = null;
  setTheme('light');
  renderSimulacros();
});
