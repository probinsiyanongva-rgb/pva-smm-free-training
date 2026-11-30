// Browser test: knowledge-check keyboard focus in Lessons 1-7 (approved accessibility correction, Nov 30, 2026).
// After Start, focus moves to question 1's fieldset; after Submit, focus moves to #quizStatus (the score),
// with the review following. Covers keyboard and mouse use, passing and failing attempts, a 375px viewport,
// browser storage failure, and page errors. Screen-reader output is NOT tested here.
// Usage: node tests/e2e/quiz-focus.e2e.js <baseUrl serving dist/> <path-to-dist>
let pw; try { pw = require('playwright'); } catch (e) { pw = require(process.env.PLAYWRIGHT_PATH || 'playwright'); }
const { chromium } = pw;
const base = process.argv[2], site = process.argv[3];
const SETTLE = 700; // pages use scroll-behavior: smooth; measure after scrolling settles
let pass = 0, fail = 0;
function check(name, ok, extra) { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok || !extra ? '' : ' :: ' + extra)); }

async function goStep(p, k) {
  for (let g = 0; g < 10; g++) {
    const cur = await p.$eval('.step-panel.is-active', (e) => Number(e.dataset.step));
    if (cur === k) return;
    await p.click(`.step-panel.is-active [data-goto="${cur < k ? cur + 1 : cur - 1}"]`);
  }
  throw new Error('could not reach step ' + k);
}
// State of the focused element, measured in the page.
const focusState = () => {
  const a = document.activeElement, r = a.getBoundingClientRect(), cs = getComputedStyle(a);
  const firstFs = document.querySelector('#lessonQuiz fieldset');
  return { tag: a.tagName, id: a.id, name: a.name || '', isFirstFieldset: a === firstFs, tabindex: a.getAttribute('tabindex'),
    inViewport: r.top >= 0 && r.top < innerHeight && r.height > 0, focusVisible: a.matches(':focus-visible'),
    ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2, text: (a.textContent || '').trim().slice(0, 80) };
};
async function settle(p) { await p.waitForTimeout(SETTLE); }
async function selectAnswers(p, correct, k) { // k correct answers, the rest wrong (mouse-free: sets the radios directly)
  const fsets = await p.$$('#lessonQuiz fieldset');
  for (let i = 0; i < fsets.length; i++) {
    const prompt = (await (await fsets[i].$('legend')).textContent()).replace(/^\d+\.\s/, '');
    for (const lb of await fsets[i].$$('label')) { if (((await lb.textContent()).trim() === correct.get(prompt)) === (i < k)) { await (await lb.$('input')).check(); break; } }
  }
}
async function resultChecks(p, label, n, expectPass) {
  await settle(p);
  const f = await p.evaluate(focusState);
  check(`L${n} ${label}: after Submit, focus is on #quizStatus (tabindex -1)`, f.id === 'quizStatus' && f.tabindex === '-1', JSON.stringify(f));
  check(`L${n} ${label}: score is in the viewport`, f.inViewport, JSON.stringify(f));
  const st = await p.textContent('#quizStatus');
  check(`L${n} ${label}: status shows the ${expectPass ? 'passing' : 'failing'} score`, /^Score: \d+\/10\. Best: \d+\/10\./.test(st) && (expectPass ? st.includes('Knowledge check passed.') : st.includes('You need at least 8/10.')), st);
  const order = await p.evaluate(() => { const s = document.getElementById('quizStatus'), r = document.getElementById('quizReview');
    return { follows: !!(s.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING), adjacent: s.nextElementSibling === r, items: r.querySelectorAll('p').length,
      submitDisabled: document.querySelector('#lessonQuiz .btn-primary').disabled, roleStatus: s.getAttribute('role') === 'status' }; });
  check(`L${n} ${label}: 10-item review directly follows the score in reading order`, order.follows && order.adjacent && order.items === 10 && order.submitDisabled && order.roleStatus, JSON.stringify(order));
  return f;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome' });
  const lessons = process.env.LESSONS ? process.env.LESSONS.split(',').map(Number) : [1, 2, 3, 4, 5, 6, 7]; // optional subset, e.g. LESSONS=3
  for (const n of lessons) {
    const url = base + '/lesson-' + n + '/';
    const pool = require(site + '/shared/smm/quizzes/lesson-' + n + '.js');
    const correct = new Map(pool.map((q) => [q.prompt, q.options.find((o) => o.correct).text]));

    // ---------- A: keyboard, desktop: failing attempt, then passing retry ----------
    let ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }), p = await ctx.newPage(), errors = [];
    p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => {
      // Ignored: the sandbox blocking Google Fonts, and Chrome's automatic /favicon.ico request (the site has no favicon).
      if (m.type() === 'error' && !m.text().includes('ERR_TUNNEL_CONNECTION_FAILED') && !/\/favicon\.ico$/.test((m.location() || {}).url || '')) errors.push(m.text());
    });
    await p.goto(url); await goStep(p, 5);
    await p.focus('#startQuiz'); await p.keyboard.press('Enter'); await settle(p);
    let f = await p.evaluate(focusState);
    check(`L${n} keyboard: after Start, focus is on question 1's fieldset (tabindex -1)`, f.isFirstFieldset && f.tag === 'FIELDSET' && f.tabindex === '-1', JSON.stringify(f));
    check(`L${n} keyboard: question 1 is in the viewport after scrolling settles`, f.inViewport, JSON.stringify(f));
    check(`L${n} keyboard: visible focus indicator on question 1 (:focus-visible + outline)`, f.focusVisible && f.ring, JSON.stringify(f));
    const otherFs = await p.$$eval('#lessonQuiz fieldset', (x) => x.slice(1).every((e) => !e.hasAttribute('tabindex')));
    check(`L${n} keyboard: only question 1 gets tabindex (questions are not added to the Tab order)`, otherFs);
    await p.keyboard.press('Tab');
    f = await p.evaluate(focusState);
    check(`L${n} keyboard: next Tab moves to question 1's first answer option`, f.tag === 'INPUT' && f.name === 'pva-l' + n + '-q0' && f.focusVisible, JSON.stringify(f));
    await selectAnswers(p, correct, 7);
    await p.focus('#lessonQuiz .btn-primary'); await p.keyboard.press('Enter');
    await resultChecks(p, 'keyboard fail 7/10', n, false);
    await p.keyboard.press('Shift+Tab'); f = await p.evaluate(focusState);
    check(`L${n} keyboard: Shift+Tab from the score reaches Start / retry`, f.id === 'startQuiz', JSON.stringify(f));
    await p.keyboard.press('Enter'); await settle(p); f = await p.evaluate(focusState);
    check(`L${n} keyboard: retry moves focus to the new question 1`, f.isFirstFieldset && f.inViewport, JSON.stringify(f));
    await selectAnswers(p, correct, 10);
    await p.focus('#lessonQuiz .btn-primary'); await p.keyboard.press('Enter');
    f = await resultChecks(p, 'keyboard pass 10/10', n, true);
    check(`L${n} keyboard: visible focus indicator on the score`, f.focusVisible && f.ring, JSON.stringify(f));
    check(`L${n} keyboard: no page errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();

    // ---------- B: mouse, desktop ----------
    ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); p = await ctx.newPage(); errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(url); await goStep(p, 5);
    await p.click('#startQuiz'); await settle(p); f = await p.evaluate(focusState);
    check(`L${n} mouse: Start brings question 1 into view (focused, no ring for pointer use)`, f.isFirstFieldset && f.inViewport && !f.focusVisible, JSON.stringify(f));
    const fsets = await p.$$('#lessonQuiz fieldset');
    for (const fs of fsets) {
      const prompt = (await (await fs.$('legend')).textContent()).replace(/^\d+\.\s/, '');
      for (const lb of await fs.$$('label')) if ((await lb.textContent()).trim() === correct.get(prompt)) { await lb.click(); break; }
    }
    const chosen = await p.$$eval('#lessonQuiz fieldset', (x) => x.filter((e) => e.querySelector('input:checked')).length);
    check(`L${n} mouse: all 10 answers chosen by clicking`, chosen === 10, String(chosen));
    await p.click('#lessonQuiz .btn-primary');
    await resultChecks(p, 'mouse pass', n, true);
    check(`L${n} mouse: no page errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();

    // ---------- C: keyboard at 375px ----------
    ctx = await browser.newContext({ viewport: { width: 375, height: 812 } }); p = await ctx.newPage(); errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(url); await goStep(p, 5);
    await p.focus('#startQuiz'); await p.keyboard.press('Enter'); await settle(p); f = await p.evaluate(focusState);
    check(`L${n} 375px: after Start, question 1 focused and in view`, f.isFirstFieldset && f.inViewport && f.focusVisible, JSON.stringify(f));
    await selectAnswers(p, correct, 8);
    await p.focus('#lessonQuiz .btn-primary'); await p.keyboard.press('Enter');
    await resultChecks(p, '375px pass 8/10', n, true);
    check(`L${n} 375px: no horizontal page overflow with the result shown`, await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    check(`L${n} 375px: no page errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();

    // ---------- D: browser storage fails on every write ----------
    ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await ctx.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException('quota', 'QuotaExceededError'); }; });
    p = await ctx.newPage(); errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(url); await goStep(p, 5);
    await p.focus('#startQuiz'); await p.keyboard.press('Enter'); await settle(p); f = await p.evaluate(focusState);
    check(`L${n} storage failing: after Start, question 1 focused`, f.isFirstFieldset && f.inViewport, JSON.stringify(f));
    await selectAnswers(p, correct, 10);
    await p.focus('#lessonQuiz .btn-primary'); await p.keyboard.press('Enter');
    await resultChecks(p, 'storage failing', n, true);
    const st = await p.textContent('#quizStatus');
    check(`L${n} storage failing: status still says the result is NOT saved`, st.includes('This result is NOT saved in this browser'), st);
    const notice = await p.$eval('#storageNotice', (e) => ({ hidden: e.hidden, role: e.getAttribute('role') }));
    check(`L${n} storage failing: storage alert shown (role=alert)`, !notice.hidden && notice.role === 'alert', JSON.stringify(notice));
    check(`L${n} storage failing: no page errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
  await browser.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
