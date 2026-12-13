// Lesson 8 browser verification: v1 draft migration, work-sample guard, quiz pass, completion and reload.
// Usage: node tests/e2e/lesson-8.e2e.js <baseUrl serving dist/> <path-to-dist>
let pw; try { pw = require("playwright"); } catch (e) { pw = require(process.env.PLAYWRIGHT_PATH || "playwright"); }
const { chromium } = pw;
const pool = require("../../shared/smm/quizzes/lesson-8.js");
const Quiz = require("../../shared/smm/quiz.js");
const base = process.argv[2], site = process.argv[3];
let pass = 0, fail = 0;
function check(name, ok, extra) { if (ok) pass++; else fail++; console.log((ok ? "PASS " : "FAIL ") + name + (ok || !extra ? "" : " :: " + extra)); }
async function goStep(p, k) {
  for (let guard = 0; guard < 10; guard++) {
    const cur = await p.$eval(".step-panel.is-active", e => Number(e.dataset.step));
    if (cur === k) return;
    await p.click(cur < k ? `.step-panel.is-active [data-goto="${cur + 1}"]` : `.step-panel.is-active [data-goto="${cur - 1}"]`);
  }
  throw new Error("could not reach step " + k);
}
function seeded(seed) {
  return function() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
}
function expectedAnswers(seed) {
  const original = Math.random;
  Math.random = seeded(seed);
  try {
    const store = { recordAttempt: () => ({ saved: true }), getDraft: (k, f) => f, saveDraft: () => true };
    return Quiz.create({ pool, store, requirementId: "test", historyKey: "test-history", questionsPerAttempt: 10, passMark: 0.8 })
      .start().map(q => q.options.findIndex(o => o.correct));
  } finally { Math.random = original; }
}
async function fillPack(p) {
  const plan = {
    planApprovalRule: "Only the approved caption and asset versions may be scheduled.",
    planWhoApproves: "Client approver (fictional training role); client confirms factual and rights questions.",
    planSchedulingProcess: "Schedule in the agreed publishing tool only after approval and all pre-publish checks (fictional procedure).",
    planVerification: "Compare the live post with the approved version; test links and check tags, formatting and visibility.",
    planEscalation: "Pause for unresolved blockers, record evidence, and ask the authorized client contact for direction."
  };
  for (const [id, value] of Object.entries(plan)) await p.fill("#" + id, value);
  const fields = ["postId","platform","captionVersion","assetVersion","approver","approvalStatus","approvalDate","evidence","conditions","publishingStatus"];
  for (let row = 1; row <= 5; row++) {
    const values = ["AK-" + String(row).padStart(3,"0"), "Instagram / Amihan Kitchen", "Caption v1", "Asset v1",
      "Client approver (fictional)", row === 1 ? "Approved" : "Client Approval", row === 1 ? "2026-12-01" : "Pending",
      "Approval record " + row, row === 1 ? "No conditions" : "Await client response", row === 1 ? "Scheduled" : "Not scheduled"];
    for (let i = 0; i < fields.length; i++) await p.fill("#log" + row + "_" + fields[i], values[i]);
  }
  for (let i = 0; i < 10; i++) await p.check("#precheck_" + i);
  const verification = {
    verificationPostId:"AK-001", verificationPlatform:"Instagram / Amihan Kitchen",
    verificationCheckedAt:"2026-12-01 10:00", verificationCaptionCreative:"Live caption and image match approved versions.",
    verificationLinksTags:"Product link opens correctly; tags checked.", verificationFindings:"No discrepancies observed.",
    verificationStatus:"Reviewed", verificationEvidence:"Screenshot reference AK-001"
  };
  for (const [id, value] of Object.entries(verification)) await p.fill("#" + id, value);
  const exception = {
    errIssue:"Wrong product image appeared in the live post.",
    errEvidence:"Screenshot shows the gift-box image instead of the approved single-jar image.",
    errImpact:"Customers may be confused about the product being promoted.",
    errAction:"Recorded the discrepancy and notified the client; did not edit or delete the live post.",
    errNextStep:"Await client direction and follow the approved correction procedure."
  };
  for (const [id, value] of Object.entries(exception)) await p.fill("#" + id, value);
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome" });
  const seed = 8122026, answers = expectedAnswers(seed);
  let ctx = await browser.newContext(), p = await ctx.newPage(), errors = [];
  await p.addInitScript(s => {
    let seed = s;
    Math.random = function(){ seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  }, seed);
  p.on("pageerror", e => errors.push(e.message));
  p.on("console", m => { if (m.type() === "error" && !m.text().includes("ERR_TUNNEL_CONNECTION_FAILED")) errors.push(m.text()); });
  await p.goto(base + "/lesson-8/");
  check("L8 loads without browser errors", errors.length === 0, errors.join(" | "));
  check("L8 has eight step chips", (await p.$$eval("#stepNav .step-chip", x => x.map(c => c.textContent))).join("|") === "1. Start|2. Learn|3. Observe|4. Practice|5. Check|6. Knowledge Check|7. Apply|8. Done");
  await goStep(p, 5);
  check("L8 knowledge check is available", !(await p.$eval("#startQuiz", e => e.hidden)) && !(await p.textContent("#quizStatus")).includes("content review"));
  await goStep(p, 6);
  await p.click("#finishLesson");
  let status = await p.textContent("#finishStatus");
  check("L8 refuses incomplete work sample and unpassed quiz", status.startsWith("Not complete yet. Work sample:") && status.includes("Knowledge check: pass with at least 8/10."), status);
  await fillPack(p);
  await p.click("#buildExport");
  const exportText = await p.textContent("#exportBox");
  check("L8 exports all five sections", ["1. PUBLISHING WORKFLOW SUMMARY","2. APPROVAL LOG","3. PRE-PUBLISH CHECKLIST","4. POST-PUBLISH VERIFICATION RECORD","5. EXCEPTION / ESCALATION NOTE"].every(x => exportText.includes(x)));
  await p.click("#finishLesson");
  status = await p.textContent("#finishStatus");
  check("L8 complete work sample still requires quiz pass", status === "Not complete yet. Knowledge check: pass with at least 8/10.", status);
  await goStep(p, 5);
  await p.click("#startQuiz");
  const fieldsets = await p.$$("#lessonQuiz fieldset");
  check("L8 draws ten questions", fieldsets.length === 10);
  for (let i = 0; i < fieldsets.length; i++) await fieldsets[i].$eval('input[value="' + answers[i] + '"]', el => el.click());
  await p.click("#lessonQuiz button");
  check("L8 quiz passes at 10/10", (await p.textContent("#quizStatus")).includes("Score: 10/10") && (await p.textContent("#quizStatus")).includes("Knowledge check passed"));
  await goStep(p, 6);
  await p.click("#finishLesson");
  check("L8 reaches Done only after both requirements pass", await p.$eval('[data-step="7"]', e => e.classList.contains("is-active")), await p.textContent("#finishStatus"));
  const keys = await p.evaluate(() => ({v1:localStorage.getItem("pva-smm-ft-progress"),v2:localStorage.getItem("pva-smm-ft-v2")}));
  check("L8 does not write to the v1 progress key", keys.v1 === null);
  check("L8 records drafts and requirements in v2", !!keys.v2 && keys.v2.includes('"lesson-8:') && keys.v2.includes('"l08-ws"') && keys.v2.includes('"l08-quiz"'));
  await p.reload();
  check("L8 completed lesson resumes at Apply rather than assuming Done", (await p.textContent("#stepNav .is-current")) === "7. Apply");
  await ctx.close();

  // Independent legacy migration check: old Apply step 5 maps to new Apply step 6, old drafts remain.
  ctx = await browser.newContext(); p = await ctx.newPage();
  await p.addInitScript(v => localStorage.setItem("pva-smm-ft-progress", JSON.stringify(v)), {
    "lesson-8": { lastStep:5, drafts:{observeNotes:"Imported Observe note",errIssue:"Imported issue",planWhoApproves:"Imported approver"} }
  });
  await p.goto(base + "/lesson-8/");
  check("L8 v1 Apply progress maps to new Apply step", (await p.textContent("#stepNav .is-current")) === "7. Apply");
  check("L8 imports original v1 plan draft", await p.inputValue("#planWhoApproves") === "Imported approver");
  await goStep(p, 2);
  check("L8 imports original v1 Observe draft", await p.inputValue("#observeNotes") === "Imported Observe note");
  await goStep(p, 4);
  check("L8 imports original v1 exception draft", await p.inputValue("#errIssue") === "Imported issue");
  const v1 = await p.evaluate(() => localStorage.getItem("pva-smm-ft-progress"));
  check("L8 leaves the original v1 key untouched", v1 !== null && v1.includes("Imported Observe note"));
  await ctx.close();
  await browser.close();
  console.log("\nLesson 8 E2E: " + pass + " passed, " + fail + " failed.");
  if (fail) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
