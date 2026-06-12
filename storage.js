import { QUESTIONS } from "./questions.js";
import { supabase } from "./supabase.js";
const CURRENT_KEY = "csai353_current";
export async function saveSession(session) {
    await supabase.from("sessions").upsert({
        student_id: session.studentId,
        name: session.name,
        started_at: session.startedAt,
        finished_at: session.finishedAt ?? null,
        answers: session.answers,
        question_ids: session.questionIds ?? null,
    }, { onConflict: "student_id" });
}
export async function getAllSessions() {
    const { data, error } = await supabase
        .from("sessions")
        .select("*");
    if (error) {
        console.error("Error al obtener sesiones:", error);
        return [];
    }
    return (data ?? []).map((row) => ({
        studentId: row.student_id,
        name: row.name,
        startedAt: row.started_at,
        finishedAt: row.finished_at ?? undefined,
        answers: row.answers ?? [],
        questionIds: row.question_ids ?? undefined,
    }));
}
export function setCurrentSession(session) {
    localStorage.setItem(CURRENT_KEY, JSON.stringify(session));
}
export function getCurrentSession() {
    try {
        const raw = localStorage.getItem(CURRENT_KEY);
        return raw ? JSON.parse(raw) : null;
    }
    catch {
        return null;
    }
}
export function clearCurrentSession() {
    localStorage.removeItem(CURRENT_KEY);
}
export function scoreSession(session) {
    // Derive total from answers to ensure consistency (teacher dashboard
    // loads from DB which doesn't store questionIds; student gets 10 Qs)
    // Use || (not ??) because old DB rows have question_ids = [] → length = 0
    const totalQuestions = session.questionIds?.length ||
        new Set(session.answers.map((a) => a.questionId)).size ||
        QUESTIONS.length;
    const byLevel = {
        basic: { total: 0, correct: 0 },
        advanced: { total: 0, correct: 0 },
        professional: { total: 0, correct: 0 },
    };
    let correct = 0;
    for (const a of session.answers) {
        const q = QUESTIONS.find((q) => q.id === a.questionId);
        if (!q)
            continue;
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
export function generateStudentId() {
    return "stu_" + Math.random().toString(36).slice(2, 10);
}
