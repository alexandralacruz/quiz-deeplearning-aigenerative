import { QUESTIONS, Question } from "./questions.js";
import {
  StudentSession,
  StudentAnswer,
  saveSession,
  setCurrentSession,
  getCurrentSession,
  generateStudentId,
  scoreSession,
} from "./storage.js";

let session: StudentSession;
let currentIndex = 0;
let currentDisplayMap: number[] = []; // displayIdx → originalIdx

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDisplayOptions(q: Question): number[] {
  const correctIdx = q.answer;
  const incorrectIndices = q.options.map((_, i) => i).filter((i) => i !== correctIdx);
  const selected = shuffle(incorrectIndices).slice(0, 3);
  return shuffle([correctIdx, ...selected]);
}

const QUESTIONS_PER_EXAM = 10;

function selectRandomQuestions(): number[] {
  const ids = QUESTIONS.map((q) => q.id);
  return shuffle(ids).slice(0, QUESTIONS_PER_EXAM);
}

function getQuestionById(id: number): Question {
  return QUESTIONS.find((q) => q.id === id)!;
}

export function initStudent(): void {
  const existing = getCurrentSession();
  if (existing && !existing.finishedAt) {
    session = existing;
    currentIndex = session.answers.length;
  } else {
    session = {
      studentId: generateStudentId(),
      name: "",
      startedAt: Date.now(),
      answers: [],
      questionIds: selectRandomQuestions(),
    };
  }
  renderStudent();
}

function renderStudent(): void {
  const app = document.getElementById("app")!;

  if (!session.name) {
    app.innerHTML = nameScreen();
    document
      .getElementById("btn-start")!
      .addEventListener("click", handleNameSubmit);
    document
      .getElementById("inp-name")!
      .addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter") handleNameSubmit();
      });
    return;
  }

  const qIds = session.questionIds ?? QUESTIONS.map((q) => q.id);
  if (currentIndex >= qIds.length) {
    renderResults();
    return;
  }

  renderQuestion(getQuestionById(qIds[currentIndex]));
}

function nameScreen(): string {
  return `
    <div class="card center-card">
      <div class="logo">CSAI-353</div>
      <h1>Examen de Práctica</h1>
      <p class="muted">Generative AI &amp; Deep Learning · 10 preguntas</p>
      <div class="field">
        <label for="inp-name">Tu nombre completo</label>
        <input id="inp-name" type="text" placeholder="Ej. Ana García" autocomplete="off" />
      </div>
      <button id="btn-start" class="btn btn-primary">Comenzar examen →</button>
    </div>
  `;
}

function handleNameSubmit(): void {
  const input = document.getElementById("inp-name") as HTMLInputElement;
  const name = input.value.trim();
  if (!name) {
    input.classList.add("error");
    return;
  }
  session.name = name;
  setCurrentSession(session);
  void saveSession(session);
  renderStudent();
}

function renderQuestion(q: Question): void {
  const app = document.getElementById("app")!;
  const qIds = session.questionIds ?? QUESTIONS.map((q) => q.id);
  const progress = ((currentIndex / qIds.length) * 100).toFixed(0);

  currentDisplayMap = buildDisplayOptions(q);

  app.innerHTML = `
    <div class="quiz-layout">
      <header class="quiz-header">
        <div class="quiz-title">CSAI-353 · ${session.name}</div>
        <div class="quiz-progress-wrap">
          <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
          <span class="progress-label">${currentIndex + 1} / ${qIds.length}</span>
        </div>
      </header>

      <main class="question-area">
        <div class="q-meta">
          <span class="badge badge-${q.level}">${levelLabel(q.level)}</span>
          <span class="muted small">Semana ${q.week}</span>
        </div>
        <h2 class="q-text">${q.text}</h2>
        <div class="options" id="options">
          ${currentDisplayMap
            .map(
              (origIdx, displayIdx) => `
            <button class="option" data-idx="${displayIdx}">
              <span class="opt-letter">${"ABCD"[displayIdx]}</span>
              <span class="opt-text">${q.options[origIdx]}</span>
            </button>
          `
            )
            .join("")}
        </div>
        <div class="explanation hidden" id="explanation">
          <strong>Explicación:</strong> ${q.explanation}
        </div>
      </main>

      <footer class="quiz-footer">
        <button class="btn btn-primary hidden" id="btn-next">
          ${currentIndex + 1 < qIds.length ? "Siguiente →" : "Ver resultados →"}
        </button>
      </footer>
    </div>
  `;

  document.querySelectorAll(".option").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const target = (e.currentTarget as HTMLElement);
      handleAnswer(q, parseInt(target.dataset.idx!));
    });
  });
}

function handleAnswer(q: Question, displayChosen: number): void {
  const originalIdx = currentDisplayMap[displayChosen];
  const isCorrect = originalIdx === q.answer;
  const answer: StudentAnswer = {
    questionId: q.id,
    chosen: originalIdx,
    correct: isCorrect,
    timestamp: Date.now(),
  };

  session.answers.push(answer);
  void saveSession(session);
  setCurrentSession(session);

  document.querySelectorAll(".option").forEach((btn) => {
    const dIdx = parseInt((btn as HTMLElement).dataset.idx!);
    const orig = currentDisplayMap[dIdx];
    btn.classList.add("answered");
    if (orig === q.answer) btn.classList.add("correct");
    else if (dIdx === displayChosen && !isCorrect) btn.classList.add("wrong");
  });

  document.getElementById("explanation")!.classList.remove("hidden");
  const nextBtn = document.getElementById("btn-next")!;
  nextBtn.classList.remove("hidden");
  nextBtn.addEventListener("click", () => {
    currentIndex++;
    renderStudent();
  });
}

function renderResults(): void {
  session.finishedAt = Date.now();
  void saveSession(session);
  setCurrentSession(session);

  const score = scoreSession(session);
  const app = document.getElementById("app")!;
  const grade = score.pct >= 90 ? "A" : score.pct >= 80 ? "B" : score.pct >= 70 ? "C" : score.pct >= 60 ? "D" : "F";
  const gradeClass = score.pct >= 80 ? "grade-pass" : score.pct >= 60 ? "grade-warn" : "grade-fail";

  app.innerHTML = `
    <div class="card results-card">
      <div class="result-header">
        <div class="grade ${gradeClass}">${grade}</div>
        <h1>${score.correct} / ${score.total} correctas</h1>
        <p class="muted">${score.pct}% · ${session.name}</p>
      </div>

      <div class="breakdown">
        ${renderBreakdown("Básico", score.byLevel["basic"], "basic")}
        ${renderBreakdown("Avanzado", score.byLevel["advanced"], "advanced")}
        ${renderBreakdown("Profesional", score.byLevel["professional"], "professional")}
      </div>

      <div class="result-answers">
        <h3>Revisión de respuestas</h3>
        ${(session.questionIds ?? QUESTIONS.map((q) => q.id)).map((id) => renderAnswerReview(getQuestionById(id), session.answers)).join("")}
      </div>

      <button class="btn btn-primary" onclick="location.reload()">Reintentar examen</button>
    </div>
  `;
}

function renderBreakdown(
  label: string,
  data: { total: number; correct: number },
  level: string
): string {
  const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
  return `
    <div class="breakdown-item">
      <span class="badge badge-${level}">${label}</span>
      <div class="breakdown-bar-wrap">
        <div class="breakdown-bar">
          <div class="breakdown-fill fill-${level}" style="width:${pct}%"></div>
        </div>
      </div>
      <span class="breakdown-score">${data.correct}/${data.total}</span>
    </div>
  `;
}

function renderAnswerReview(q: Question, answers: StudentAnswer[]): string {
  const a = answers.find((x) => x.questionId === q.id);
  if (!a) return "";
  const icon = a.correct ? "✓" : "✗";
  const cls = a.correct ? "review-correct" : "review-wrong";
  return `
    <div class="review-item ${cls}">
      <div class="review-top">
        <span class="review-icon">${icon}</span>
        <span class="review-q">${q.text}</span>
      </div>
      ${!a.correct ? `<div class="review-exp">Tu respuesta: <strong>${q.options[a.chosen]}</strong><br>Respuesta correcta: <strong>${q.options[q.answer]}</strong></div>` : `<div class="review-exp">Respondiste: <strong>${q.options[a.chosen]}</strong></div>`}
    </div>
  `;
}

function levelLabel(l: string): string {
  return l === "basic" ? "Básico" : l === "advanced" ? "Avanzado" : "Profesional";
}
