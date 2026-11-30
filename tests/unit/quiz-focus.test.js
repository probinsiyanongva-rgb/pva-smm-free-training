// Knowledge-check keyboard focus correction (approved Nov 30, 2026) is present in Lessons 1-7,
// in the right place, and Lessons 2-7 keep one byte-identical quiz UI block.
// Behaviour in the browser is tested by tests/e2e/quiz-focus.e2e.js.
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const root = path.join(__dirname, "..", "..");
const page = (n) => fs.readFileSync(path.join(root, "lesson-" + n, "index.html"), "utf8");
const START_FOCUS = 'var firstQ = quizHost.querySelector("fieldset"); firstQ.setAttribute("tabindex", "-1"); firstQ.focus();';
const STATUS_TABINDEX = 'quizStatus.setAttribute("tabindex", "-1");';
const STATUS_FOCUS = "quizStatus.focus();";
const quizBlock = (t) => t.slice(t.indexOf("function renderQuiz"), t.indexOf("// ---- Finish lesson"));

for (const n of [1, 2, 3, 4, 5, 6, 7]) {
  test(`Lesson ${n}: quiz focus moves to question 1 after Start and to the score after Submit`, () => {
    const b = quizBlock(page(n));
    for (const line of [START_FOCUS, STATUS_TABINDEX, STATUS_FOCUS]) assert.equal(b.split(line).length - 1, 1, line);
    // after Start: focus only once the questions are rendered
    assert.ok(b.indexOf('quiz.start(); renderQuiz(); quizStatus.textContent = "Choose one answer for each question.";') < b.indexOf(START_FOCUS));
    // after Submit: tabindex set before the focused Submit button is disabled; focus moves once the score text is written
    const sub = b.slice(b.indexOf("var r = quiz.submit(answers);"));
    assert.ok(sub.indexOf(STATUS_TABINDEX) < sub.indexOf("submit.disabled = true;"));
    assert.ok(sub.indexOf('quizStatus.textContent = "Score: "') < sub.indexOf(STATUS_FOCUS));
    assert.ok(sub.indexOf("if (!r.saved) showStorageNotice();") < sub.indexOf(STATUS_FOCUS), "NOT-saved alert still shown first");
  });
}

test("Lessons 2-7 share one byte-identical quiz UI block (focus correction included)", () => {
  const ref = quizBlock(page(2));
  [3, 4, 5, 6, 7].forEach((n) => assert.equal(quizBlock(page(n)), ref, "Lesson " + n + " quiz block drifted"));
});

test("Lesson 1's own quiz variant differs from Lessons 2-7 only in its known Lesson 1 specifics", () => {
  const l1 = quizBlock(page(1)), shared = quizBlock(page(2));
  const norm = (s) => s
    .replace('input.name = "pva-l1-q" + i;', 'input.name = "pva-l" + LESSON_N + "-q" + i;')
    .replace('requirementStatus("l01-quiz")', 'requirementStatus("l" + NN + "-quiz")')
    .replace(/  var startQuiz = document\.getElementById\("startQuiz"\);\n  if \(quizPending\) \{[\s\S]*?\n  \}\n  startQuiz\.addEventListener/, '  document.getElementById("startQuiz").addEventListener');
  assert.equal(norm(l1), norm(shared));
});
