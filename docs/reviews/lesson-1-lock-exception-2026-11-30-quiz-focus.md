# Lesson 1 lock: approved accessibility exception (30 Nov 2026)

**Approved by:** Kuya Lito (project owner), 30 Nov 2026.

**What changed:** the knowledge-check keyboard focus correction. The same three lines were added to Lesson 1's own quiz runtime and to the shared quiz UI block in Lessons 2–7.
- **After Start:** question 1's fieldset gets `tabindex="-1"` and receives focus. This brings it into view.
- **After Submit:** `#quizStatus` gets `tabindex="-1"` and receives focus once the score is written. The review follows it directly.

**Why:** the questions render above the Start button, so focus was left below them, off-screen. The Submit button disables itself while it has focus, so focus fell back to the page body (WCAG 2.2 SC 2.4.3 Focus Order and SC 2.4.11 Focus Not Obscured). The investigation is in the Phase 3 audit package, `11-focus-issue/FOCUS-ISSUE-PROPOSAL.md`.

**Scope of the exception:** only this accessibility correction and its tests. Nothing else in Lesson 1 changed:
- instructional content
- quiz questions or answers
- quiz scoring or selection rules
- progress requirements
- work-sample validation
- completion behaviour
- storage or migration behaviour

All other Phase 2 decisions and the rest of the Lesson 1 lock still apply.

**Guarded by:**
- `tests/unit/quiz-focus.test.js`:
  - the three lines are present, in place, in Lessons 1–7
  - Lessons 2–7 keep one byte-identical quiz block
  - Lesson 1's variant differs from it only in its known Lesson 1 specifics
- `tests/e2e/quiz-focus.e2e.js`: keyboard, mouse, 375px, passing and failing attempts, and storage failure, in all seven lessons.
- The existing Lesson 1 regression suites are unchanged and still pass.

**Not verified:** screen-reader output. No screen reader was available for testing.
