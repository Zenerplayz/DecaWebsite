import type { PracticeQuestion } from "@/data/types";
import { blueprints } from "./blueprints";
import { businessManagementQuestions } from "@/data/questions/business-management";
import { entrepreneurshipQuestions } from "@/data/questions/entrepreneurship";
import { financeQuestions } from "@/data/questions/finance";
import { hospitalityQuestions } from "@/data/questions/hospitality-tourism";
import { marketingQuestions } from "@/data/questions/marketing";

export const practiceQuestions: PracticeQuestion[] = [
  ...businessManagementQuestions,
  ...entrepreneurshipQuestions,
  ...financeQuestions,
  ...hospitalityQuestions,
  ...marketingQuestions,
];

export function getClusterQuestions(clusterId: string): PracticeQuestion[] {
  return practiceQuestions.filter((q) => q.clusterId === clusterId);
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export type ExamLevel = "district" | "state";

// Draw a random portion of a 100-question blueprint. If a difficulty filter
// exhausts an area, fill the remaining seats from unused matching questions.
export function drawSet(pool: PracticeQuestion[], count: number, level: ExamLevel) {
  if (count <= 0) return [];
  if (count >= pool.length) return shuffle(pool);
  const weights = blueprints[pool[0].clusterId];
  const slots: string[] = [];
  for (const [area, pair] of Object.entries(weights)) {
    const quota = pair[level === "district" ? 0 : 1];
    for (let i = 0; i < quota; i++) slots.push(area);
  }

  const groups = new Map<string, PracticeQuestion[]>();
  for (const q of shuffle(pool)) {
    const group = groups.get(q.category) ?? [];
    group.push(q);
    groups.set(q.category, group);
  }

  const selected: PracticeQuestion[] = [];
  for (const area of shuffle(slots)) {
    const group = groups.get(area);
    if (!group?.length) continue;
    // Keep a mix of difficulties, favoring applied items at state level.
    const index = level === "state" && Math.random() < 0.5
      ? group.findIndex(q => q.difficulty === "hard")
      : -1;
    selected.push(group.splice(index, 1)[0]);
    if (selected.length === count) return selected;
  }
  const remaining = shuffle(Array.from(groups.values()).flat());
  return shuffle([...selected, ...remaining.slice(0, count - selected.length)]);
}
