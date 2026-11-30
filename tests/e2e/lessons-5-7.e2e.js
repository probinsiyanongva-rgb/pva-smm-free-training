// Browser test, Phase 3 Batch B (Lessons 5-7): quiz available, completion guards, v1 import, v2-only writes,
// reload restore, the real approved pools (7/10 refused, retry, review, best score, 8/10 + work sample -> Done,
// completion persists after reload), Lesson 6.3 mapping + Engagement starter, blocked storage with backup,
// 375px layout and keyboard-only quiz.
// Usage: node tests/e2e/lessons-5-7.e2e.js <baseUrl serving dist/> <path-to-dist>
let pw; try { pw = require('playwright'); } catch (e) { pw = require(process.env.PLAYWRIGHT_PATH || 'playwright'); }
const { chromium } = pw;
const fs = require('fs');
const base = process.argv[2], site = process.argv[3];
let pass = 0, fail = 0;
function check(name, ok, extra) { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok || !extra ? '' : ' :: ' + extra)); }
async function goStep(p, k) {
  for (let guard = 0; guard < 10; guard++) {
    const cur = await p.$eval('.step-panel.is-active', (e) => Number(e.dataset.step));
    if (cur === k) return;
    await p.click(cur < k ? `.step-panel.is-active [data-goto="${cur + 1}"]` : `.step-panel.is-active [data-goto="${cur - 1}"]`);
  }
  throw new Error('could not reach step ' + k);
}
const fills = {
  5: async (p) => {
    const rows = await p.$$('#calendarRows tr');
    for (let i = 0; i < 12; i++) {
      const v = async (c, val) => { const el = await rows[i].$('[data-col="' + c + '"]'); await el.fill(val); };
      await v(1, i % 2 ? 'Instagram' : 'Facebook'); await v(2, 'Pillar ' + (i % 5)); await v(3, 'Topic ' + i); await v(4, 'Carousel');
      await (await rows[i].$('select')).selectOption('Draft'); await v(8, 'VA'); await v(9, 'Mon wk ' + (1 + (i % 4)));
    }
  },
  6: async (p) => {
    const hooks = await p.$$('#hooksRows tr');
    for (let i = 0; i < 10; i++) { await (await hooks[i].$('input')).fill('Hook ' + i); await (await hooks[i].$('select')).selectOption('Question'); }
    for (const id of ['capEdu', 'capProduct', 'capCommunity', 'capBTS', 'capVideo']) await p.fill('#polished-' + id, 'Caption ' + id);
    const ctas = await p.$$('#ctaRows tr');
    for (let i = 0; i < 8; i++) { await (await ctas[i].$('input')).fill('CTA ' + i); await (await ctas[i].$('select')).selectOption('Engagement'); }
    await p.fill('#seoKeywords', 'Filipino pantry gift box\nhow to store pantry staples\nregional Filipino food');
  },
  7: async (p) => {
    for (const id of ['csVisual1', 'csVisual2', 'csCarousel', 'csVideo1', 'csVideo2']) {
      await p.fill('#' + id, 'Concept ' + id); await p.fill('#' + id + 'Access', 'Alt text planned'); await p.fill('#' + id + 'Source', 'Client-provided photo');
    }
  }
};
const restoreCheck = {
  5: async (p) => (await p.$eval('#calendarRows tr', (tr) => [tr.querySelector('[data-col="8"]').value, tr.querySelector('[data-col="9"]').value, tr.querySelector('select').value].join('/'))) === 'VA/Mon wk 1/Draft',
  6: async (p) => (await p.inputValue('#seoKeywords')).includes('regional Filipino food') && (await p.$eval('#hooksRows tr select', (s) => s.value)) === 'Question',
  7: async (p) => (await p.inputValue('#csVideo2Source')) === 'Client-provided photo'
};

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome' });
  for (const n of [5, 6, 7]) {
    const url = base + '/lesson-' + n + '/';
    // ---------- A: work sample guards (quiz not yet passed) ----------
    let ctx = await browser.newContext(), p = await ctx.newPage(), errors = [];
    p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_TUNNEL_CONNECTION_FAILED')) errors.push(m.text()); });
    await p.goto(url);
    check(`L${n} loads without errors`, errors.length === 0, errors.join(' | '));
    check(`L${n} 8 step chips incl. Knowledge Check`, (await p.$$eval('#stepNav .step-chip', (x) => x.map((c) => c.textContent))).join('|') === '1. Start|2. Learn|3. Observe|4. Practice|5. Check|6. Knowledge Check|7. Apply|8. Done');
    await goStep(p, 5);
    check(`L${n} quiz available (start button shown, no pending message)`, !(await p.textContent('#quizStatus')).includes('content review') && !(await p.$eval('#startQuiz', (e) => e.hidden)));
    if (n === 6) {
      await goStep(p, 1);
      const items = await p.$$eval('[data-step="1"] li strong', (x) => x.map((e) => e.textContent));
      check('L6 6.3 shows the six objectives in Lesson 3 order', ['Awareness:', 'Engagement:', 'Traffic:', 'Leads:', 'Conversion:', 'Retention:'].every((w, i) => items.slice(-6)[i] === w), items.join(','));
      check('L6 6.3 approved Retention example visible', (await p.textContent('[data-step="1"]')).includes('Already ordered from Amihan? Keep us in mind for your next pantry restock.'));
      await goStep(p, 6);
      const starter = await p.$eval('#ctaRows tr', (tr) => [tr.querySelector('input').value, tr.querySelector('select').value].join(' | '));
      check('L6 starter CTA pre-labelled Engagement', starter === 'Save this for your next pantry order | Engagement', starter);
      await goStep(p, 5);
    }
    await goStep(p, 6);
    await p.click('#finishLesson');
    let st = await p.textContent('#finishStatus');
    check(`L${n} incomplete -> refused, names work-sample gaps`, st.startsWith('Not complete yet. Work sample:'), st);
    await fills[n](p);
    await p.click('#finishLesson');
    st = await p.textContent('#finishStatus');
    check(`L${n} complete sample + no quiz pass -> only quiz blocks`, st === 'Not complete yet. Knowledge check: pass with at least 8/10.', st);
    check(`L${n} not on Done`, !(await p.$eval('[data-step="7"]', (e) => e.classList.contains('is-active'))));
    await p.click('#buildExport');
    check(`L${n} export generated`, (await p.textContent('#exportBox')).includes('Amihan Kitchen'));
    const ls = await p.evaluate(() => ({ v1: localStorage.getItem('pva-smm-ft-progress'), v2: localStorage.getItem('pva-smm-ft-v2') }));
    check(`L${n} v1 key never written`, ls.v1 === null);
    check(`L${n} drafts in v2 under lesson-${n}:`, !!ls.v2 && ls.v2.includes('"lesson-' + n + ':'));
    await p.reload();
    check(`L${n} reload resumes at Apply`, (await p.textContent('#stepNav .is-current')) === '7. Apply');
    check(`L${n} reload restores new 2.0 fields`, await restoreCheck[n](p));
    await ctx.close();

    // ---------- B: v1 drafts imported, v1 key untouched ----------
    const v1 = { 'lesson-5': { lastStep: 5, drafts: { calendarRows: [['Week 1', 'Facebook', 'Food knowledge', 'V1 topic', 'Static post', 'Save this', 'draft', 'old note']] } },
                 'lesson-6': { lastStep: 5, drafts: { hooksRows: [['V1 hook', 'story']], ctaRows: [['V1 CTA', 'engagement-ish']], polished_capEdu: 'V1 polished' } },
                 'lesson-7': { lastStep: 5, drafts: { csVisual1: 'V1 visual' } } };
    ctx = await browser.newContext(); p = await ctx.newPage(); errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await ctx.addInitScript((v) => { if (!localStorage.getItem('pva-smm-ft-progress')) localStorage.setItem('pva-smm-ft-progress', v); }, JSON.stringify(v1));
    await p.goto(url);
    await goStep(p, 6);
    if (n === 5) {
      const r = await p.$eval('#calendarRows tr', (tr) => [tr.querySelector('[data-col="3"]').value, tr.querySelector('[data-col="5"]').value, tr.querySelector('[data-col="7"]').value, tr.querySelector('select').value, tr.querySelector('select').selectedOptions[0].textContent]);
      check('L5 v1 row imported; status "draft" maps to Draft; CTA and notes kept', r[0] === 'V1 topic' && r[1] === 'Save this' && r[2] === 'old note' && r[3] === 'Draft', JSON.stringify(r));
    }
    if (n === 6) {
      const h = await p.$eval('#hooksRows tr', (tr) => [tr.querySelector('input').value, tr.querySelector('select').value]);
      const c = await p.$eval('#ctaRows tr', (tr) => [tr.querySelector('select').value, tr.querySelector('select').selectedOptions[0].textContent]);
      check('L6 v1 hook imported, "story" maps to Story', h.join('/') === 'V1 hook/Story', h.join('/'));
      check('L6 v1 free-text objective kept visible, not lost', c[0] === 'engagement-ish' && c[1].includes('Earlier answer'), c.join('/'));
      check('L6 v1 polished caption imported', (await p.inputValue('#polished-capEdu')) === 'V1 polished');
    }
    if (n === 7) check('L7 v1 csVisual1 imported', (await p.inputValue('#csVisual1')) === 'V1 visual');
    await p.click('#finishLesson');
    check(`L${n} v1 key byte-identical after use`, (await p.evaluate(() => localStorage.getItem('pva-smm-ft-progress'))) === JSON.stringify(v1));
    if (n === 5) {
      const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('pva-smm-ft-v2')));
      const row = JSON.stringify(saved).includes('V1 topic');
      check('L5 Final Project columns 0-6 unchanged after save', row && JSON.stringify(saved).includes('"Week 1","Facebook","Food knowledge","V1 topic","Static post","Save this","Draft","old note"'));
    }
    check(`L${n} legacy page no errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();

    // ---------- C: the real approved pool ----------
    ctx = await browser.newContext(); p = await ctx.newPage(); errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(url);
    const pool = require(site + '/shared/smm/quizzes/lesson-' + n + '.js');
    const correct = new Map(pool.map((q) => [q.prompt, q.options.find((o) => o.correct).text]));
    const explain = new Map(pool.map((q) => [q.prompt, q.explanation]));
    const seenPrompts = [];
    async function attempt(k) {
      await goStep(p, 5);
      await p.click('#startQuiz');
      const fsets = await p.$$('#lessonQuiz fieldset');
      for (let i = 0; i < fsets.length; i++) {
        const prompt = (await (await fsets[i].$('legend')).textContent()).replace(/^\d+\.\s/, '');
        seenPrompts.push(prompt);
        for (const lb of await fsets[i].$$('label')) { const t = (await lb.textContent()).trim(); if ((t === correct.get(prompt)) === (i < k)) { await (await lb.$('input')).check(); break; } }
      }
      await p.click('#lessonQuiz .btn-primary');
      return p.textContent('#quizStatus');
    }
    async function reviewOk() {
      const legends = (await p.$$eval('#lessonQuiz legend', (x) => x.map((e) => e.textContent.replace(/^\d+\.\s/, ''))));
      const review = await p.$$eval('#quizReview p', (x) => x.map((e) => e.textContent));
      return review.length === 10 && review.every((r, i) => r.endsWith(explain.get(legends[i])) &&
        (r.startsWith((i + 1) + '. Correct. ') || r.includes('Correct answer: ' + correct.get(legends[i]) + '. ')));
    }
    const s7 = await attempt(7);
    check(`L${n} [real pool] 7/10 does not pass`, s7.startsWith('Score: 7/10') && s7.includes('need at least 8/10'), s7);
    check(`L${n} [real pool] review shows correct answers and explanations`, await reviewOk());
    check(`L${n} [real pool] inputs locked after submit`, await p.$$eval('#lessonQuiz input', (x) => x.every((i) => i.disabled)));
    await goStep(p, 6); await fills[n](p); await p.click('#finishLesson');
    check(`L${n} [real pool] sample + 7/10 refused`, (await p.textContent('#finishStatus')) === 'Not complete yet. Knowledge check: pass with at least 8/10.');
    const s8 = await attempt(8);
    check(`L${n} [real pool] retry: 8/10 passes, best 8`, s8.startsWith('Score: 8/10. Best: 8/10.') && s8.includes('Knowledge check passed.'), s8);
    const s5 = await attempt(5);
    check(`L${n} [real pool] later 5/10 keeps best 8 and passed status`, s5.startsWith('Score: 5/10. Best: 8/10.'), s5);
    const fixedPrompts = pool.filter((q) => q.fixed).map((q) => q.prompt);
    check(`L${n} [real pool] every attempt showed all 4 fixed questions`, [0, 10, 20].every((o) => fixedPrompts.every((fp) => seenPrompts.slice(o, o + 10).includes(fp))));
    check(`L${n} [real pool] every shown question is from the approved pool`, seenPrompts.length === 30 && seenPrompts.every((x) => correct.has(x)));
    await goStep(p, 6); await p.click('#finishLesson');
    check(`L${n} [real pool] both pass -> Done, says saved`, await p.$eval('[data-step="7"]', (e) => e.classList.contains('is-active')) && /progress saved/.test(await p.textContent('#finishStatus')), await p.textContent('#finishStatus'));
    await p.reload();
    const after = await p.evaluate(() => JSON.parse(localStorage.getItem('pva-smm-ft-v2')));
    check(`L${n} [real pool] completion persisted after reload`, !!(after.lessons && after.lessons[String(n)]) && after.records['l0' + n + '-quiz'].status === 'passed');
    check(`L${n} [real pool] reload shows best score`, (await p.textContent('#quizStatus')).includes('Best score: 8/10. Knowledge check passed.'), await p.textContent('#quizStatus'));
    check(`L${n} [real pool] no page errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();

    // ---------- D: storage blocked: honest messages, no Done, in-page backup ----------
    ctx = await browser.newContext({ acceptDownloads: true }); p = await ctx.newPage(); errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await ctx.addInitScript(() => { const f = () => { throw new DOMException('blocked', 'SecurityError'); }; Storage.prototype.setItem = f; });
    await p.goto(url);
    check(`L${n} storage blocked -> notice shown`, !(await p.$eval('#storageNotice', (e) => e.hidden)));
    {
      const pool = require(site + '/shared/smm/quizzes/lesson-' + n + '.js');
      const correct = new Map(pool.map((q) => [q.prompt, q.options.find((o) => o.correct).text]));
      await goStep(p, 5); await p.click('#startQuiz');
      for (const f of await p.$$('#lessonQuiz fieldset')) {
        const want = correct.get((await f.$eval('legend', (l) => l.textContent)).replace(/^\d+\.\s/, ''));
        for (const l of await f.$$('label')) if ((await l.textContent()).trim() === want) { await (await l.$('input')).check(); break; }
      }
      await p.click('#lessonQuiz .btn-primary');
      const q = await p.textContent('#quizStatus');
      check(`L${n} storage blocked -> quiz passed but says NOT saved`, q.includes('Knowledge check passed.') && q.includes('NOT saved'), q);
      await goStep(p, 6); await fills[n](p); await p.click('#finishLesson');
      const msg = await p.textContent('#finishStatus');
      check(`L${n} storage blocked -> finish does NOT show Done`, !(await p.$eval('[data-step="7"]', (e) => e.classList.contains('is-active'))));
      check(`L${n} storage blocked -> says NOT recorded, offers backup`, /NOT recorded as complete/.test(msg) && /Download a backup/.test(msg), msg);
      const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#storageBackup')]);
      const backup = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
      const keys = Object.keys(backup.state.drafts || {});
      check(`L${n} storage blocked -> backup holds this session's work`, backup.format === 'pva-progress-backup' && keys.some((k) => k.startsWith('lesson-' + n + ':')) && backup.state.records['l0' + n + '-quiz'].status === 'passed', keys.join(','));
    }
    check(`L${n} storage blocked -> no page errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();

    // ---------- E: 375px layout and keyboard-only quiz ----------
    ctx = await browser.newContext({ viewport: { width: 375, height: 800 } }); p = await ctx.newPage(); errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(url);
    let overflow = [];
    for (let k = 0; k <= 7; k++) {
      await p.evaluate((s) => { document.querySelectorAll('.step-panel').forEach((x) => x.classList.remove('is-active')); document.querySelector('[data-step="' + s + '"]').classList.add('is-active'); }, k);
      if (k === 5) await p.click('#startQuiz');
      const w = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (w > 1) overflow.push(k + ':' + w);
    }
    check(`L${n} 375px: no horizontal page overflow on any step`, overflow.length === 0, overflow.join(','));
    if (n === 6) {
      // Lesson 6 phone layout: hook and CTA cards fill the column (tbody stacked), starter CTA not clipped.
      const cards = await p.evaluate(() => ['#hooksTable', '#ctaTable'].map((sel) => { const t = document.querySelector(sel), tr = t.querySelector('tbody tr');
        return { table: Math.round(t.getBoundingClientRect().width), card: Math.round(tr.getBoundingClientRect().width), tbody: getComputedStyle(t.querySelector('tbody')).display }; }));
      check('L6 375px: hook and CTA cards fill the column', cards.every((c) => c.tbody === 'block' && Math.abs(c.table - c.card) <= 1), JSON.stringify(cards));
      const starter = await p.$eval('#ctaRows tr input', (i) => ({ v: i.value, clipped: i.scrollWidth > i.clientWidth }));
      check('L6 375px: starter CTA "Save this for your next pantry order" fully visible', starter.v === 'Save this for your next pantry order' && !starter.clipped, JSON.stringify(starter));
    }
    await p.evaluate(() => { document.querySelectorAll('.step-panel').forEach((x) => x.classList.remove('is-active')); document.querySelector('[data-step="5"]').classList.add('is-active'); });
    await p.focus('#startQuiz'); await p.keyboard.press('Enter');
    const first = await p.$('#lessonQuiz fieldset input'); await first.focus();
    let answered = 0;
    for (let i = 0; i < 10; i++) {
      await p.keyboard.press('Space');                       // select the focused option
      answered += await p.evaluate((i) => !!document.querySelectorAll('#lessonQuiz fieldset')[i].querySelector('input:checked'), i);
      if (i < 9) await p.keyboard.press('Tab');              // Tab moves to the next question's radio group
    }
    await p.keyboard.press('Tab'); await p.keyboard.press('Enter');
    const ks = await p.textContent('#quizStatus');
    check(`L${n} keyboard only: 10 answers chosen with Tab/Space and submitted with Enter`, answered === 10 && /^Score: \d+\/10\./.test(ks), answered + ' | ' + ks);
    check(`L${n} keyboard: focus is visible on quiz radio`, await p.evaluate(() => { const i = document.querySelector('#lessonQuiz input'); i.disabled = false; i.focus(); const cs = getComputedStyle(i); return document.activeElement === i && (cs.outlineStyle !== 'none' || cs.boxShadow !== 'none'); }));
    check(`L${n} layout/keyboard no page errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
  await browser.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
