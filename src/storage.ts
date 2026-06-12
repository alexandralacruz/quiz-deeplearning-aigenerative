import { QUESTIONS } from "./questions.js";
import { supabase } from "./supabase.js";

export interface StudentAnswer {
  questionId: number;
  chosen: number;
  correct: boolean;
  timestamp: number;
}

export interface StudentSession {
  studentId: string;
  name: string;
  startedAt: number;
  finishedAt?: number;
  answers: StudentAnswer[];
  questionIds?: number[];
}

const CURRENT_KEY = "csai353_current";

export async function saveSession(session: StudentSession): Promise<void> {
  await supabase.from("sessions").upsert({
    student_id: session.studentId,
    name: session.name,
    started_at: session.startedAt,
    finished_at: session.finishedAt ?? null,
    answers: session.answers,
    question_ids: session.questionIds ?? null,
  }, { onConflict: "student_id" });
}

export async function getAllSessions(): Promise<StudentSession[]> {
  const { data, error } = await supabase
    .from("sessions")
    .select("*");

  if (error) {
    console.error("Error al obtener sesiones:", error);
    return [];
  }

  return (data ?? []).map((row: any) => ({
    studentId: row.student_id,
    name: row.name,
    startedAt: row.started_at,
    finishedAt: row.finished_at ?? undefined,
    answers: row.answers ?? [],
    questionIds: row.question_ids ?? undefined,
  }));
}

export function setCurrentSession(session: StudentSession): void {
  localStorage.setItem(CURRENT_KEY, JSON.stringify(session));
}

export function getCurrentSession(): StudentSession | null {
  try {
    const raw = localStorage.getItem(CURRENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearCurrentSession(): void {
  localStorage.removeItem(CURRENT_KEY);
}

export function scoreSession(session: StudentSession): {
  total: number;
  correct: number;
  pct: number;
  byLevel: Record<string, { total: number; correct: number }>;
} {
  // Derive total from answers to ensure consistency (teacher dashboard
  // loads from DB which doesn't store questionIds; student gets 10 Qs)
  // Use || (not ??) because old DB rows have question_ids = [] → length = 0
  const totalQuestions =
    session.questionIds?.length ||
    new Set(session.answers.map((a) => a.questionId)).size ||
    QUESTIONS.length;
  const byLevel: Record<string, { total: number; correct: number }> = {
    basic: { total: 0, correct: 0 },
    advanced: { total: 0, correct: 0 },
    professional: { total: 0, correct: 0 },
  };

  let correct = 0;
  for (const a of session.answers) {
    const q = QUESTIONS.find((q) => q.id === a.questionId);
    if (!q) continue;
    byLevel[q.level].total++;
    if (a.correct) {
      correct++;
      byLevel[q.level].correct++;
    }
  }

  return {
    total: totalQuestions,
    correct,
    pct: Math.round((correct / totalQuestions) * 100),
    byLevel,
  };
}

export function generateStudentId(): string {
  return "stu_" + Math.random().toString(36).slice(2, 10);
}
