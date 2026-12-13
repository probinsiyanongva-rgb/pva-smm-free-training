const test = require("node:test");
const assert = require("node:assert/strict");
const rules = require("../../shared/smm/validators.js");

function completeSample() {
  return {
    workflow: {
      planApprovalRule: "Only approved caption and asset versions may be scheduled.",
      planWhoApproves: "Client approver (fictional training role).",
      planSchedulingProcess: "Schedule in the agreed tool after all checks (fictional procedure).",
      planVerification: "Compare the live post with the approved version.",
      planEscalation: "Pause and escalate unresolved issues to the client."
    },
    approvalLog: Array.from({ length: 5 }, (_, i) => [
      "AK-" + (i + 1), "Instagram / Amihan Kitchen", "Caption v1", "Asset v1",
      "Client approver (fictional)", "Approved", "2026-12-01",
      "Approval record " + (i + 1), "No conditions", "Scheduled"
    ]),
    prepublishChecklist: Array(10).fill(true),
    verification: {
      verificationPostId: "AK-01",
      verificationPlatform: "Instagram / Amihan Kitchen",
      verificationCheckedAt: "2026-12-01 10:00",
      verificationCaptionCreative: "Matches approved caption and creative.",
      verificationLinksTags: "Product link tested; tags checked.",
      verificationFindings: "No discrepancies observed.",
      verificationStatus: "Reviewed",
      verificationEvidence: "Screenshot reference 01"
    },
    exception: {
      errIssue: "Wrong image appeared in the live post.",
      errEvidence: "Screenshot of the live post.",
      errImpact: "Customers may be confused about the product.",
      errAction: "Recorded the discrepancy and notified the client.",
      errNextStep: "Await client direction and follow the approved correction procedure."
    }
  };
}

test("Lesson 8 Publishing & Approval Pack passes when all five sections are present", () => {
  const result = rules["l08-ws"](completeSample());
  assert.deepEqual(result, { ok: true, missing: [] });
});

test("Lesson 8 validator rejects an incomplete approval log", () => {
  const sample = completeSample();
  sample.approvalLog[2][7] = " ";
  const result = rules["l08-ws"](sample);
  assert.equal(result.ok, false);
  assert.ok(result.missing.some(x => x.includes("Approval log row 3: evidence/reference")));
});

test("Lesson 8 validator requires all ten pre-publish checks to be reviewed", () => {
  const sample = completeSample();
  sample.prepublishChecklist[4] = false;
  const result = rules["l08-ws"](sample);
  assert.equal(result.ok, false);
  assert.ok(result.missing.includes("Pre-publish checklist: confirm all 10 checks have been reviewed"));
});

test("Lesson 8 validator checks completion only and does not grade writing quality", () => {
  const sample = completeSample();
  sample.workflow.planApprovalRule = "A short but nonblank training note.";
  sample.exception.errImpact = "Risk noted.";
  assert.equal(rules["l08-ws"](sample).ok, true);
});
