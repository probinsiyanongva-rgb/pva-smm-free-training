// Phase 3 Batch B: Lessons 5-7 on the locked Lesson 1 pattern.
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const Core = require("../../shared/pva-core/progress-core.js"), manifest = require("../../shared/smm/manifest.js"),
  rules = require("../../shared/smm/validators.js");
const root = path.join(__dirname, "..", "..");
const page = (n) => fs.readFileSync(path.join(root, "lesson-" + n, "index.html"), "utf8");
function storage(seed = {}) { const d = new Map(Object.entries(seed)); return { getItem: (k) => (d.has(k) ? d.get(k) : null), setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k) }; }
function open(s) { return Core.create({ storageKey: "pva-smm-ft-v2", courseId: manifest.courseId, manifest, rules, legacy: { key: "pva-smm-ft-progress" }, storage: s }); }

const calendar = Array.from({ length: 12 }, (_, i) => ["Week " + (1 + (i % 4)), i % 2 ? "Instagram" : "Facebook", "Pillar " + i, "Topic " + i, "Carousel", "", "Draft", "", "VA", "Mon wk " + (1 + (i % 4))]);
const pack = { hooksRows: Array.from({ length: 10 }, (_, i) => ["Hook " + i, ["Problem", "Question", "Benefit", "Observation", "Story", "Curiosity"][i % 6]]),
  captions: { capEdu: "a", capProduct: "b", capCommunity: "c", capBTS: "d", capVideo: "e" },
  ctaRows: Array.from({ length: 8 }, (_, i) => ["CTA " + i, ["Awareness", "Engagement", "Traffic", "Leads", "Conversion", "Retention"][i % 6]]),
  seoKeywords: "Filipino pantry gift box\n- how to store pantry staples\n3. regional Filipino food" };
const set = {}; ["csVisual1", "csVisual2", "csCarousel", "csVideo1", "csVideo2"].forEach((k) => { set[k] = "Concept " + k; set[k + "Access"] = "Alt text planned"; set[k + "Source"] = "Client-provided photo"; });

test("l05-ws: 12 rows with status, owner and due date; CTA and notes optional", () => {
  assert.equal(rules["l05-ws"](calendar).ok, true);
  assert.match(rules["l05-ws"](calendar.slice(0, 11)).missing[0], /at least 12/);
  assert.deepEqual(rules["l05-ws"](calendar.map((r, i) => (i === 2 ? [...r.slice(0, 8), "", r[9]] : r))).missing, ["Row 3: owner"]);
  assert.deepEqual(rules["l05-ws"](calendar.map((r, i) => (i === 0 ? [...r.slice(0, 9), "tbd"] : r))).missing, ["Row 1: due date"]);
  assert.deepEqual(rules["l05-ws"](calendar.map((r, i) => (i === 4 ? [...r.slice(0, 6), "Waiting", ...r.slice(7)] : r))).missing, ["Row 5: choose a status"]);
  // v1 rows (8 columns, no owner/due) are kept but must be completed
  assert.match(rules["l05-ws"](calendar.map((r) => r.slice(0, 8))).missing.join(), /owner.*due date/);
});

test("l06-ws: 10 typed hooks, 5 captions, 8 CTAs with objectives, 3+ keywords", () => {
  assert.equal(rules["l06-ws"](pack).ok, true);
  assert.match(rules["l06-ws"]({ ...pack, hooksRows: pack.hooksRows.slice(0, 9) }).missing[0], /at least 10 hooks/);
  assert.deepEqual(rules["l06-ws"]({ ...pack, hooksRows: pack.hooksRows.map((h, i) => (i === 3 ? [h[0], "Funny"] : h)) }).missing, ["Hook 4: choose a hook type"]);
  assert.deepEqual(rules["l06-ws"]({ ...pack, captions: { ...pack.captions, capBTS: " " } }).missing, ["Caption: Behind-the-scenes story"]);
  assert.deepEqual(rules["l06-ws"]({ ...pack, ctaRows: pack.ctaRows.map((c, i) => (i === 7 ? [c[0], ""] : c)) }).missing, ["CTA 8: choose an objective"]);
  assert.deepEqual(rules["l06-ws"]({ ...pack, seoKeywords: "one\ntwo\n\nn/a" }).missing, ["Search keywords: add at least 3, one per line"]);
});

test("l07-ws: 5 pieces, each with concept, accessibility check and asset source", () => {
  assert.equal(rules["l07-ws"](set).ok, true);
  assert.deepEqual(rules["l07-ws"]({ ...set, csCarouselAccess: "" }).missing, ["Carousel concept: accessibility check"]);
  assert.deepEqual(rules["l07-ws"]({ ...set, csVideo1Source: "?" }).missing, ["Video storyboard 1: asset source"]);
  assert.equal(rules["l07-ws"]({}).missing.length, 15);
});

test("Lessons 5-7 need BOTH the work sample and a passed (8/10) quiz", () => {
  const store = open(storage());
  [["l05-ws", calendar, 5], ["l06-ws", pack, 6], ["l07-ws", set, 7]].forEach(([id, ans, n]) => {
    const quizId = "l0" + n + "-quiz";
    assert.equal(store.markLessonComplete(n).ok, false, "nothing done");
    store.recordAttempt(id, { answer: ans });
    assert.equal(store.requirementStatus(id).passed, true);
    assert.equal(store.markLessonComplete(n).ok, false, "work sample only");
    // The quiz engine records { passed } using the 80% pass mark (engine thresholds are tested below and in Phase 2).
    store.recordAttempt(quizId, { passed: false, answer: { score: 7 } });
    assert.equal(store.markLessonComplete(n).ok, false, "7/10");
    store.recordAttempt(quizId, { passed: true, answer: { score: 8 } });
    assert.equal(store.markLessonComplete(n).ok, true, "both");
  });
  const s2 = open(storage());
  s2.recordAttempt("l06-quiz", { passed: true, answer: { score: 10 } });
  s2.recordAttempt("l06-ws", { answer: { ...pack, hooksRows: pack.hooksRows.slice(0, 9) } });
  assert.equal(s2.markLessonComplete(6).ok, false, "quiz only, incomplete work sample");
});

test("the real Lesson 5-7 pools: 7/10 fails, 8/10 passes, best score kept, through the quiz engine", () => {
  const Quiz = require("../../shared/smm/quiz.js");
  for (const n of [5, 6, 7]) {
    const pool = require("../../shared/smm/quizzes/lesson-" + n + ".js"), s = storage(), store = open(s);
    const q = Quiz.create({ pool, store, requirementId: "l0" + n + "-quiz", historyKey: "lesson-" + n + ":quiz-history", questionsPerAttempt: 10, passMark: manifest.passMark });
    const ans = (set, k) => set.map((x, i) => (i < k ? x.options.findIndex((o) => o.correct) : x.options.findIndex((o) => !o.correct)));
    assert.equal(q.submit(ans(q.start(), 7)).passed, false);
    assert.equal(store.requirementStatus("l0" + n + "-quiz").passed, false);
    assert.equal(q.submit(ans(q.start(), 8)).passed, true);
    q.submit(ans(q.start(), 2));
    assert.equal(open(s).requirementStatus("l0" + n + "-quiz").passed, true);
    assert.equal(open(s).getDraft("lesson-" + n + ":quiz-history", null).best, 8);
  }
});

test("every Lesson 5-7 question, option and explanation matches the approved Revision 3.1 document", () => {
  const doc = fs.readFileSync(path.join(root, "docs/reviews/smm-lessons-5-7-quiz-pools-rev3.1.md"), "utf8").replace(/\\/g, "");
  let n = 0;
  for (const L of [5, 6, 7]) for (const q of require("../../shared/smm/quizzes/lesson-" + L + ".js")) {
    for (const str of [q.prompt, q.explanation, ...q.options.map((o) => o.text)]) { n++; assert.ok(doc.includes(str), "L" + L + " " + q.id + ": " + str); }
    // Within the lesson's section of the document: header (id, tag, fixed), prompt, correct option, distractors, explanation.
    const sec = doc.slice(doc.indexOf("## Lesson " + L + ":"), L < 7 ? doc.indexOf("## Lesson " + (L + 1) + ":") : undefined);
    const head = "**Q" + q.id.slice(1) + "** · `" + q.tag + "`", all = sec.split("\n");
    const at = all.findIndex((x) => x === head || x.startsWith(head + " · "));
    assert.ok(at >= 0, "header " + head);
    assert.equal(/ · fixed\b/.test(all[at]), q.fixed, q.id + " fixed flag");
    const lines = all.slice(at + 1, at + 12).filter((x) => x.trim());
    assert.equal(lines[0], q.prompt, q.id + " prompt");
    assert.equal(lines[1], "- **Correct:** " + q.options[0].text, q.id + " correct option");
    assert.deepEqual(lines.slice(2, 5), q.options.slice(1).map((o) => "- " + o.text), q.id + " distractors");
    assert.equal(lines[5], "*Explanation:* " + q.explanation, q.id + " explanation");
    assert.equal(q.options[0].correct, true);
  }
  assert.equal(n, 270);
});

const contract = {
  5: ["observeNotes", "practiceCalRows", "calendarRows", "weeklyChecklist"],
  6: ["observeNotes", "capEdu", "capProduct", "capCommunity", "capBTS", "capVideo", "polished_", "evidenceAudit", "hooksRows", "ctaRows"],
  7: ["observeNotes", "pracStatic1", "pracStatic2", "pracVideo1", "pracVideo2", "accessChecklist", "accessibilityGaps", "csVisual1", "csVisual2", "csCarousel", "csVideo1", "csVideo2"]
};
for (const n of [5, 6, 7]) {
  test(`Lesson ${n}: v1 field ids preserved; v2 store only; 8 steps; approved quiz pool loads`, () => {
    const t = page(n);
    contract[n].forEach((id) => assert.ok(t.includes('"' + id), "missing field id " + id));
    assert.ok(!t.includes("progress-smm.js"));
    assert.ok(!/setItem\(\s*["']pva-smm-ft-progress/.test(t));
    const steps = [...t.matchAll(/class="step-panel[^"]*" data-tab="([^"]+)" data-step="(\d+)"/g)].map((m) => m[2] + ":" + m[1]);
    assert.deepEqual(steps, ["0:Start here", "1:Learn", "2:Observe", "3:Practice", "4:Check", "5:Knowledge Check", "6:Apply", "7:Done"]);
    [...t.matchAll(/data-goto="(\d+)"/g)].forEach((m) => assert.ok(Number(m[1]) <= 7));
    assert.ok(t.includes('id="storageNotice"') && t.includes('id="finishStatus"') && t.includes("Check requirements and finish Lesson " + n));
    assert.ok(!t.includes("This site does not store your written work"));
    assert.ok(t.includes('<script src="../shared/smm/quizzes/lesson-' + n + '.js"></script>'), "approved quiz pool must load");
    assert.ok(t.includes("<title>Lesson " + n + ": " + manifest.lessons[n - 1].title.replace(/&/g, "&amp;") + " |"));
  });
}

test("Lesson 5 keeps the calendar column order the Final Project reads (0-6), owner and due appended", () => {
  const t = page(5);
  assert.ok(t.includes("[date, platform, pillar, topic, format, cta, status, notes, owner, due]"));
  assert.ok(t.includes('data-col="8"') && t.includes('data-col="9"'));
});

test("Lesson 6 teaches social search keywords; Lesson 7 is tool-neutral with WCAG and asset sources", () => {
  assert.ok(page(6).includes("6.4 Social SEO") && page(6).includes('id="seoKeywords"'));
  const t = page(7);
  assert.ok(!t.includes("Canva currently provides"));
  assert.ok(t.includes("https://www.w3.org/WAI/standards-guidelines/wcag/") && t.includes("7.4 Know where every asset comes from"));
});

test("Lesson 6.3 maps CTAs to Lesson 3's six objectives (approved Revision 3.1 wording); starter save CTA is Engagement", () => {
  const t = page(6), l3 = page(3);
  assert.ok(t.includes("<p>In your work sample, match each CTA to one of the six objectives from Lesson 3:</p>"));
  const items = [...t.matchAll(/<li><strong>(\w+):<\/strong> ([^<]+)<\/li>/g)].map((m) => m[1] + ": " + m[2]);
  assert.deepEqual(items, [
    'Awareness: help people discover the brand or content. Example: "Follow us for Filipino pantry tips."',
    'Engagement: invite comments, saves or shares. Example: "Tell us your favourite regional dish in the comments."',
    'Traffic: send people to a page. Example: "Visit the link to see Amihan\'s gift boxes."',
    'Leads: encourage an inquiry or sign-up. Example: "Send us a message if you have a question about our gift boxes."',
    'Conversion: encourage a purchase or other approved action. Example: "Order a gift box from our shop page."',
    'Retention: encourage existing customers to return or stay connected. Example: "Already ordered from Amihan? Keep us in mind for your next pantry restock."']);
  const six = '["Awareness", "Engagement", "Traffic", "Leads", "Conversion", "Retention"]';
  assert.ok(t.includes("var objectives = " + six) && l3.includes(six), "same six labels as Lesson 3");
  assert.ok(t.includes('["Save this for your next pantry order", "Engagement"]') && !t.includes('"Save this for your next pantry order", "Retention"'));
  // saved CTA drafts still win over the starter rows
  assert.ok(t.includes("(savedCtas && savedCtas.length ? savedCtas : starterCtas"));
});
