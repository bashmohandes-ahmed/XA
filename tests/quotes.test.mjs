import test from "node:test";
import assert from "node:assert/strict";
import { QUOTES, LANDMARKS, CATEGORIES, quoteOfDay, filterQuotes, randomQuote, hashString, categoryLabel } from "../assets/js/quotes.js";

test("collection is complete and bilingual", () => {
  assert.ok(QUOTES.length >= 30, `expected >=30 quotes, got ${QUOTES.length}`);
  const ids = new Set(QUOTES.map((q) => q.id));
  assert.equal(ids.size, QUOTES.length, "quote ids must be unique");
  for (const q of QUOTES) {
    for (const field of ["ar", "en", "authorAr", "authorEn", "cat"]) {
      assert.ok(typeof q[field] === "string" && q[field].trim(), `quote ${q.id} missing ${field}`);
    }
    assert.ok(CATEGORIES.some((c) => c.id === q.cat), `quote ${q.id} has unknown category ${q.cat}`);
    if (q.landmark) assert.ok(LANDMARKS.some((l) => l.id === q.landmark), `quote ${q.id} unknown landmark`);
  }
});

test("all six original landmarks are preserved", () => {
  assert.deepEqual(LANDMARKS.map((l) => l.id), ["eiffel", "pyramids", "liberty", "pisa", "wall", "taj"]);
  for (const lm of LANDMARKS) assert.ok(lm.ar && lm.en && lm.factAr && lm.factEn);
});

test("quote of the day is deterministic within a day and rotates", () => {
  const morning = quoteOfDay(new Date(2026, 11, 21, 8, 0));
  const night = quoteOfDay(new Date(2026, 11, 21, 23, 59));
  assert.equal(morning.id, night.id);
  const seen = new Set();
  for (let d = 1; d <= 28; d++) seen.add(quoteOfDay(new Date(2026, 11, d)).id);
  assert.ok(seen.size > 10, `daily quote should rotate, saw ${seen.size} distinct in 28 days`);
  assert.equal(quoteOfDay(new Date(), []), null);
});

test("hashString is stable", () => {
  assert.equal(hashString("2026-12-21"), hashString("2026-12-21"));
  assert.notEqual(hashString("2026-12-21"), hashString("2026-12-22"));
});

test("filtering by category, landmark and search (ar + en)", () => {
  assert.equal(filterQuotes({}).length, QUOTES.length);
  assert.ok(filterQuotes({ category: "travel" }).every((q) => q.cat === "travel"));
  assert.ok(filterQuotes({ landmark: "pyramids" }).every((q) => q.landmark === "pyramids"));
  assert.ok(filterQuotes({ landmark: "pyramids" }).length >= 1);
  assert.ok(filterQuotes({ query: "twain" }).length >= 1);
  assert.ok(filterQuotes({ query: "المتنبي" }).length >= 1);
  assert.equal(filterQuotes({ query: "zzzz-no-match" }).length, 0);
  assert.ok(filterQuotes({ category: "travel", query: "world" }).every((q) => q.cat === "travel"));
});

test("randomQuote never repeats the excluded quote", () => {
  for (let i = 0; i < 200; i++) assert.notEqual(randomQuote(QUOTES, 1).id, 1);
  assert.equal(randomQuote([], null), null);
  assert.equal(randomQuote([QUOTES[0]], QUOTES[0].id).id, QUOTES[0].id);
});

test("category labels resolve in both languages", () => {
  assert.equal(categoryLabel("travel", "ar"), "سفر");
  assert.equal(categoryLabel("travel", "en"), "Travel");
  assert.equal(categoryLabel("unknown", "en"), "unknown");
});
