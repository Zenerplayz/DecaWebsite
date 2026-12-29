import { test } from "node:test";
import assert from "node:assert/strict";
import { drawSet, getClusterQuestions, practiceQuestions } from "../src/data/questions";
import { blueprints } from "../src/data/questions/blueprints";
import { CLUSTER_TRACKS } from "../src/data/chapter";

for (const { slug } of CLUSTER_TRACKS) {
  const bank = getClusterQuestions(slug);
  for (const level of ["district", "state"] as const) {
    test(`${slug} · ${level} blueprint and filtered sessions`, () => {
      const weights = blueprints[slug];
      for (const q of bank) assert(q.category in weights, q.category);
      for (let repeat = 0; repeat < 10; repeat++) {
        const full = drawSet(bank, 100, level);
        assert.equal(new Set(full.map(q => q.id)).size, 100);
        for (const [area, counts] of Object.entries(weights)) {
          assert.equal(full.filter(q => q.category === area).length,
            counts[level === "district" ? 0 : 1], area);
        }
      }
      for (const difficulty of ["all", "easy", "medium", "hard"]) {
        const pool = bank.filter(q => difficulty === "all" || q.difficulty === difficulty);
        for (const n of [10, 25, 100, pool.length]) {
          const selected = drawSet(pool, Math.min(n, pool.length), level);
          assert.equal(selected.length, Math.min(n, pool.length));
          assert.equal(new Set(selected.map(q => q.id)).size, selected.length);
          assert(selected.every(q => pool.includes(q)));
        }
      }
    });
  }
}

test("calculation keys use the correct denominator and incremental amounts", () => {
  const keys = new Map(practiceQuestions.map(q => [q.id, q.choices[q.correctIndex]]));
  assert.equal(keys.get(1319), `${18000 / 240000 * 100}%`);
  assert.equal(keys.get(1610), "$3,000 unfavorable");
  assert.equal(keys.get(2613), `Decrease by $${960 - (180 - 75) * 8}`);
  assert.equal(keys.get(3619), "$" + (75000 * .6 + 90000 * .4).toLocaleString("en-US"));
  assert.equal(keys.get(4610), `$${120 * 144 / 160}`);
  assert.equal(keys.get(5610), `Increase of $${900 * 3 - 600 * 4}`);
  assert.equal(keys.get(5613), `$${(48 / .6).toFixed(2)}`);
});
