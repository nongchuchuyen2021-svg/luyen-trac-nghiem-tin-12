import { CK1_MC, CK1_TF, CK1_ESSAYS, CK1_VERSION } from "@/data/review-cuoi-ki-1";
import type { ReviewAnswers } from "@/lib/review-1-8";

export type CK1Answers = ReviewAnswers;
export const emptyCK1Answers = (): CK1Answers => ({ mc: {}, tf: {}, essays: {} });

export function validateCK1Answers(input: unknown): CK1Answers | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const b = input as Record<string, unknown>;
  const result = emptyCK1Answers();
  for (const kind of ["mc", "tf", "essays"] as const) {
    if (!b[kind] || typeof b[kind] !== "object" || Array.isArray(b[kind])) return null;
  }
  const mc = b.mc as Record<string, unknown>;
  const tf = b.tf as Record<string, unknown>;
  const essays = b.essays as Record<string, unknown>;

  if (
    Object.keys(mc).some((id) => !CK1_MC.some((q) => q.id === id)) ||
    Object.keys(tf).some((id) => !CK1_TF.some((q) => q.id === id)) ||
    Object.keys(essays).some((id) => !CK1_ESSAYS.some((q) => q.id === id))
  ) {
    return null;
  }

  for (const [id, value] of Object.entries(mc)) {
    if (!value || typeof value !== "object") return null;
    const a = value as { choice: unknown; checked: unknown };
    if (
      typeof a.checked !== "boolean" ||
      !(a.choice === null || (typeof a.choice === "number" && Number.isInteger(a.choice) && a.choice >= 0 && a.choice < 4)) ||
      (a.checked && a.choice === null)
    ) {
      return null;
    }
    result.mc[id] = { choice: a.choice as number | null, checked: a.checked };
  }

  for (const [id, value] of Object.entries(tf)) {
    if (!value || typeof value !== "object") return null;
    const a = value as { choices: unknown; checked: unknown };
    if (
      typeof a.checked !== "boolean" ||
      !Array.isArray(a.choices) ||
      a.choices.length !== 4 ||
      a.choices.some((v) => v !== null && typeof v !== "boolean") ||
      (a.checked && a.choices.includes(null))
    ) {
      return null;
    }
    result.tf[id] = { choices: a.choices, checked: a.checked };
  }

  for (const [id, value] of Object.entries(essays)) {
    if (!value || typeof value !== "object") return null;
    const a = value as { text: unknown; rubric: unknown; reviewed: unknown };
    if (
      typeof a.text !== "string" ||
      a.text.length > 2000 ||
      typeof a.reviewed !== "boolean" ||
      !Array.isArray(a.rubric) ||
      a.rubric.length !== 4 ||
      a.rubric.some((v) => typeof v !== "boolean") ||
      (a.reviewed && a.text.trim().length < 20)
    ) {
      return null;
    }
    result.essays[id] = { text: a.text, rubric: a.rubric, reviewed: a.reviewed };
  }
  return result;
}

export function ck1Summary(a: CK1Answers) {
  const mcDone = CK1_MC.filter((q) => a.mc[q.id]?.checked).length;
  const mcCorrect = CK1_MC.filter((q) => a.mc[q.id]?.checked && a.mc[q.id].choice === q.answer).length;
  const tfDone = CK1_TF.filter((q) => a.tf[q.id]?.checked).length;
  const tfCorrect = CK1_TF.reduce(
    (sum, q) => sum + (a.tf[q.id]?.checked ? q.statements.filter((s, i) => s.answer === a.tf[q.id].choices[i]).length : 0),
    0
  );
  const es = CK1_ESSAYS.filter((q) => a.essays[q.id]?.reviewed);
  const essayDone = es.length;
  const essaySelf = essayDone
    ? Math.round((es.reduce((sum, q) => sum + (a.essays[q.id].rubric.filter(Boolean).length / 4) * 10, 0) / essayDone) * 100) / 100
    : null;
  const totalQ = CK1_MC.length + CK1_TF.length + CK1_ESSAYS.length; // 85
  const totalObjective = CK1_MC.length + CK1_TF.length * 4; // 60 + 60 = 120
  const completed = mcDone + tfDone + essayDone;
  const correct = mcCorrect + tfCorrect;
  return {
    mcDone,
    mcCorrect,
    tfDone,
    tfUnits: tfDone * 4,
    tfCorrect,
    essayDone,
    essaySelf,
    completed,
    totalQ,
    totalObjective,
    completion: Math.round((completed / totalQ) * 100),
    correct,
    objectiveScore: Math.round((correct / totalObjective) * 10 * 100) / 100,
  };
}

export function ck1StorageKey(name: string, cls: string) {
  return (
    "ltn12:" +
    CK1_VERSION +
    ":" +
    encodeURIComponent(cls.trim().toUpperCase() + ":" + name.trim().replace(/\s+/g, " ").toLocaleLowerCase("vi"))
  );
}

export const validateReviewAnswers = validateCK1Answers;
export const reviewSummary = ck1Summary;
