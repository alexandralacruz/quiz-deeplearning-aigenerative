import { QUESTIONS } from "./questions.js";
import { getAllSessions, StudentSession, scoreSession } from "./storage.js";

const TEACHER_PASSWORD = "csai2026"; // change before deployment

export function initTeacher(): void {
  const app = document.getElementById("app")!;
  app.innerHTML = loginScreen();
  document
    .getElementById("btn-login")!
    .addEventListener("click", handleLogin);
  document
    .getElementById("inp-pass")!
    .addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter") handleLogin();
    });
}

function handleLogin(): void {
  const pass = (document.getElementById("inp-pass") as HTMLInputElement).value;
  if (pass !== TEACHER_PASSWORD) {
    document.getElementById("login-error")!.classList.remove("hidden");
    return;
  }
  void renderDashboard();
}

async function renderDashboard(): Promise<void> {
  const sessions = (await getAllSessions()).filter((s) => s.finishedAt);
  const app = document.getElementById("app")!;

  if (sessions.length === 0) {
    app.innerHTML = `
      <div class="card center-card">
        <h1>Panel del Profesor</h1>
        <p class="muted">No hay sesiones completadas aún.</p>
        <button class="btn" onclick="location.href='index.html'">← Volver al inicio</button>
      </div>
    `;
    return;
  }

  const scores = sessions.map((s) => scoreSession(s));
  const avgPct = Math.round(scores.reduce((a, b) => a + b.pct, 0) / scores.length);
  const passing = scores.filter((s) => s.pct >= 60).length;

  app.innerHTML = `
    <div class="dashboard">
      <header class="dash-header">
        <h1>Panel del Profesor — CSAI-353</h1>
        <div class="dash-actions">
          <button class="btn" id="btn-export">Exportar CSV</button>
          <button class="btn" id="btn-refresh">↻ Actualizar</button>
          <a href="index.html" class="btn">← Inicio</a>
        </div>
      </header>

      <div class="summary-grid">
        ${summaryCard("Estudiantes", sessions.length.toString(), "")}
        ${summaryCard("Promedio", avgPct + "%", avgPct >= 70 ? "good" : "warn")}
        ${summaryCard("Aprobados", passing + "/" + sessions.length, passing === sessions.length ? "good" : "warn")}
        ${summaryCard("Pool", QUESTIONS.length.toString(), "")}
      </div>

      <div class="section-title">Resultados por estudiante</div>
      <div class="table-wrap">
        <table class="results-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Puntaje</th>
              <th>%</th>
              <th>Básico</th>
              <th>Avanzado</th>
              <th>Profesional</th>
              <th>Duración</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${sessions.map((s, i) => studentRow(s, scores[i])).join("")}
          </tbody>
        </table>
      </div>

      <div class="section-title">Preguntas más falladas</div>
      ${renderQuestionStats(sessions)}
    </div>
  `;

  document.getElementById("btn-export")!.addEventListener("click", () => exportCSV(sessions, scores));
  document.getElementById("btn-refresh")!.addEventListener("click", () => { void renderDashboard(); });

  // Row expand for answer detail
  document.querySelectorAll(".row-expandable").forEach((row) => {
    row.addEventListener("click", () => {
      const id = (row as HTMLElement).dataset.studentId!;
      const detail = document.getElementById("detail-" + id);
      if (detail) detail.classList.toggle("hidden");
    });
  });
}

function summaryCard(label: string, value: string, tone: string): string {
  const cls = tone === "good" ? "card-good" : tone === "warn" ? "card-warn" : "";
  return `
    <div class="summary-card ${cls}">
      <div class="summary-val">${value}</div>
      <div class="summary-lbl">${label}</div>
    </div>
  `;
}

function studentRow(
  s: StudentSession,
  score: ReturnType<typeof scoreSession>
): string {
  const duration = s.finishedAt
    ? Math.round((s.finishedAt - s.startedAt) / 60000)
    : "-";
  const pass = score.pct >= 60;
  const statusCls = pass ? "badge-pass" : "badge-fail";
  const statusLabel = pass ? "Aprobado" : "Reprobado";

  const qIds = s.questionIds ?? QUESTIONS.map((q) => q.id);
  const detailRows = qIds.map((id) => {
    const q = QUESTIONS.find((x) => x.id === id)!;
    const a = s.answers.find((x) => x.questionId === id);
    if (!a) return "";
    return `
      <tr class="${a.correct ? "ans-ok" : "ans-bad"}">
        <td>${q.id}</td>
        <td>${q.text.slice(0, 55)}…</td>
        <td>${q.options[a.chosen].slice(0, 55)}</td>
        <td>${a.correct ? "✓" : "✗"}</td>
      </tr>
    `;
  }).join("");

  return `
    <tr class="row-expandable" data-student-id="${s.studentId}" style="cursor:pointer">
      <td><strong>${s.name}</strong></td>
      <td>${score.correct}/${score.total}</td>
      <td><span class="${score.pct >= 80 ? "pct-good" : score.pct >= 60 ? "pct-warn" : "pct-bad"}">${score.pct}%</span></td>
      <td>${score.byLevel["basic"].correct}/${score.byLevel["basic"].total}</td>
      <td>${score.byLevel["advanced"].correct}/${score.byLevel["advanced"].total}</td>
      <td>${score.byLevel["professional"].correct}/${score.byLevel["professional"].total}</td>
      <td>${duration} min</td>
      <td><span class="badge ${statusCls}">${statusLabel}</span></td>
    </tr>
    <tr id="detail-${s.studentId}" class="hidden detail-row">
      <td colspan="8">
        <table class="inner-table">
          <thead><tr><th>#</th><th>Pregunta</th><th>Respuesta elegida</th><th>OK</th></tr></thead>
          <tbody>${detailRows}</tbody>
        </table>
      </td>
    </tr>
  `;
}

function renderQuestionStats(sessions: StudentSession[]): string {
  const stats = QUESTIONS.map((q) => {
    const attempts = sessions.filter((s) =>
      s.answers.some((a) => a.questionId === q.id)
    );
    const correct = attempts.filter((s) =>
      s.answers.find((a) => a.questionId === q.id && a.correct)
    ).length;
    const pct =
      attempts.length > 0 ? Math.round((correct / attempts.length) * 100) : 0;
    return { q, attempts: attempts.length, correct, pct };
  });

  stats.sort((a, b) => a.pct - b.pct);

  return `
    <div class="q-stats">
      ${stats
        .map(
          (s) => `
        <div class="q-stat-row">
          <div class="q-stat-meta">
            <span class="badge badge-${s.q.level}">${levelLabel(s.q.level)}</span>
            <span class="q-stat-text">${s.q.text.slice(0, 70)}…</span>
          </div>
          <div class="q-stat-bar-wrap">
            <div class="q-stat-bar">
              <div class="q-stat-fill ${s.pct < 50 ? "fill-bad" : s.pct < 75 ? "fill-warn" : "fill-ok"}"
                   style="width:${s.pct}%"></div>
            </div>
            <span class="q-stat-pct">${s.pct}%</span>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function exportCSV(
  sessions: StudentSession[],
  scores: ReturnType<typeof scoreSession>[]
): void {
  const headers = [
    "Nombre",
    "Puntaje",
    "Porcentaje",
    "Básico",
    "Avanzado",
    "Profesional",
    "Duración (min)",
    "Estado",
  ];
  const rows = sessions.map((s, i) => {
    const sc = scores[i];
    const duration = s.finishedAt
      ? Math.round((s.finishedAt - s.startedAt) / 60000)
      : 0;
    return [
      s.name,
      `${sc.correct}/${sc.total}`,
      sc.pct + "%",
      `${sc.byLevel["basic"].correct}/${sc.byLevel["basic"].total}`,
      `${sc.byLevel["advanced"].correct}/${sc.byLevel["advanced"].total}`,
      `${sc.byLevel["professional"].correct}/${sc.byLevel["professional"].total}`,
      duration,
      sc.pct >= 60 ? "Aprobado" : "Reprobado",
    ].join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "csai353_resultados.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function loginScreen(): string {
  return `
    <div class="card center-card">
      <div class="logo">CSAI-353</div>
      <h1>Panel del Profesor</h1>
      <p class="muted">Ingresa la contraseña para acceder</p>
      <div class="field">
        <label for="inp-pass">Contraseña</label>
        <input id="inp-pass" type="password" placeholder="••••••••" />
        <div id="login-error" class="error-msg hidden">Contraseña incorrecta</div>
      </div>
      <button id="btn-login" class="btn btn-primary">Entrar →</button>
    </div>
  `;
}

function levelLabel(l: string): string {
  return l === "basic" ? "Básico" : l === "advanced" ? "Avanzado" : "Profesional";
}
