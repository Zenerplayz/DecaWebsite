// Run with node scripts/audit-questions.mjs. The banks are JSON arrays in typed TS files.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const banks = ["business-management", "entrepreneurship", "finance", "hospitality-tourism", "marketing"];
const levels = ["easy", "medium", "hard"];
const questions = new Map();
const prompts = new Map();
const normalize = text => text.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");

for (const bank of banks) {
  const path = new URL(`../src/data/questions/${bank}.ts`, import.meta.url);
  const source = readFileSync(path, "utf8");
  const data = source.match(/export const \w+: PracticeQuestion\[\]\s*=\s*(\[[\s\S]*\]);?\s*$/);
  assert(data, `Expected a typed JSON question bank in ${bank}`);
  const items = JSON.parse(data[1]);
  const topics = new Set();
  const counts = { easy: 0, medium: 0, hard: 0 };
  for (const q of items) {
    const label = `${bank} #${q.id}`;
    assert(Number.isSafeInteger(q.id) && q.id > 0 && !questions.has(q.id), `${label} invalid or duplicate ID`);
    assert.equal(q.clusterId, bank, label);
    assert(levels.includes(q.difficulty), `${label} invalid difficulty`);
    assert(Array.isArray(q.choices) && q.choices.length === 4, `${label} needs four choices`);
    for (const text of [q.prompt, q.category, q.explanation, ...q.choices]) {
      assert(typeof text === "string" && text.trim() && !text.includes("\uFFFD"), `${label} invalid text`);
    }
    assert(new Set(q.choices.map(normalize)).size === 4, `${label} repeated choice`);
    assert(Number.isInteger(q.correctIndex) && q.choices[q.correctIndex], `${label} invalid key`);
    assert(!q.choices.some(c => /\b(all|none) of the above\b|\bboth [a-d] and [a-d]\b/i.test(c)),
      `${label} choices must work in random order`);
    const prompt = normalize(q.prompt);
    assert(!prompts.has(prompt), `${label} duplicates prompt #${prompts.get(prompt)}`);
    prompts.set(prompt, q.id);
    questions.set(q.id, q);
    topics.add(q.category);
    counts[q.difficulty]++;
  }
  assert(items.length >= 100 && levels.every(level => counts[level] > 0), `${bank} incomplete coverage`);
  console.log(bank, items.length, "questions,", topics.size, "topics", counts);
}

// Check corrected keys by answer text so reordering options cannot hide a regression.
for (const [id, expected] of [
  [2376, "$" + (60000 / 300 * 0.9 * 380).toLocaleString("en-US")],
  [2411, "Succession planning"],
  [4289, "$" + (Math.ceil(22 / 0.30 * 100) / 100).toFixed(2)],
  [5160, "Quantity demanded equals quantity supplied"],
]) {
  const q = questions.get(id);
  assert(q, `Missing question #${id}`);
  assert.equal(q.choices[q.correctIndex], expected, `Wrong answer on #${id}`);
}
console.log(`Passed structural checks for ${questions.size} questions and four answer regressions.`);
