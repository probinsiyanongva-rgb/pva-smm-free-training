const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const lesson7 = fs.readFileSync(path.join(root, "lesson-7/index.html"), "utf8");
const lesson8 = fs.readFileSync(path.join(root, "lesson-8/index.html"), "utf8");

function between(source, start, end) {
  const a = source.indexOf(start);
  assert.notEqual(a, -1, "start marker exists");
  const b = source.indexOf(end, a);
  assert.notEqual(b, -1, "end marker exists");
  return source.slice(a, b + end.length);
}

test("Lesson 8 retains the shared Phase 3 runtime byte-for-byte", () => {
  const a = "// ==== PVA lesson runtime (shared pattern, locked in Phase 2) — part A: begin ====";
  const b = "// ==== PVA lesson runtime — part A: end ====";
  const c = "// ==== PVA lesson runtime (shared pattern, locked in Phase 2) — part B: begin ====";
  const d = "// ==== PVA lesson runtime — part B: end ====";
  assert.equal(between(lesson8, a, b), between(lesson7, a, b));
  assert.equal(between(lesson8, c, d), between(lesson7, c, d));
});

test("Lesson 8 retains original v1 draft field IDs and maps old Apply progress forward once", () => {
  for (const id of ["observeNotes", "errIssue", "errEvidence", "errImpact", "errAction", "errNextStep",
    "planApprovalRule", "planWhoApproves", "planSchedulingProcess", "planVerification", "planEscalation"]) {
    assert.ok(lesson8.includes('"' + id + '"') || lesson8.includes('id="' + id + '"'), "preserves " + id);
  }
  assert.match(lesson8, /readiness_choice_"\+i/);
  assert.match(lesson8, /readiness_why_"\+i/);
  assert.match(lesson8, /lesson8StepMapV2/);
  assert.match(lesson8, /previousStep\s*\+\s*1/);
});

test("Lesson 8 has the eight-step Learn-to-Apply flow and quiz gate", () => {
  for (const label of ["Start here", "Learn", "Observe", "Practice", "Check", "Knowledge Check", "Apply", "Done"]) {
    assert.ok(lesson8.includes('data-tab="' + label + '"'), "has step " + label);
  }
  assert.match(lesson8, /shared\/smm\/quizzes\/lesson-8\.js/);
  assert.match(lesson8, /id="finishStatus"/);
});

test("Lesson 8 inline scripts parse", () => {
  const scripts = [...lesson8.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1]).filter(source => source.trim());
  assert.equal(scripts.length, 2);
  scripts.forEach(source => assert.doesNotThrow(() => new Function(source)));
});
