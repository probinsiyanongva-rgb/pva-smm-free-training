# SMM Lessons 5–7 Knowledge Check Pools — Revision 3.1 (final)

Nov 30, 2026 · @Angelito

Revision 3.1 (final) of the Lessons 5–7 pools, after independent ChatGPT and Gemini reviews (overall verdict: pass with recommended revisions, no blockers). It includes Revision 3, ChatGPT's corrections of 25 and 30 Nov, and the final ChatGPT/Gemini revisions of 30 Nov (L6-Q10 required, L5-Q09 optional). Submitted for ChatGPT review. No pool is in the repository; Lessons 5–7 cannot be finished until the pools are approved and added. Revisions 1–2 are in the [earlier proposal](https://claude.ai/artifact/F2VGaC8hUwojhtCyARF22B).

## Quality checks

All three pools pass every check in this final revision (re-run on 30 Nov after the L6-Q10 and L5-Q09 changes). Structure is unchanged: 15 questions per lesson, four options with one correct answer, four fixed coverage questions plus six tag-balanced drawn questions, 10 per attempt, 80% to pass, unlimited retries, best score kept.

| Lesson | Coverage tags (fixed Q01–Q04, then fifth tag) | Correct option longest (limit 6/15) | Mean correct-to-other length ratio (limit 1.15) |
| --- | --- | --- | --- |
| 5 | workflow, capacity, approval, changes; fields | 4/15 | 0.99 |
| 6 | hooks, ctas, claims, seo; structure | 3/15 | 1.02 |
| 7 | hierarchy, accessibility, assets, video; scope | 4/15 | 1.03 |

Results of 1,000 simulated attempts per pool, using the real quiz engine:

| Lesson | Attempts with 10 questions | Attempts with exactly 2 questions per tag | Attempts including all 4 fixed questions | Times each drawn question appeared (min–max) | Correct answer position A / B / C / D |
| --- | --- | --- | --- | --- | --- |
| 5 | 1,000 | 1,000 | 1,000 | 482–679 | 2,530 / 2,469 / 2,514 / 2,487 |
| 6 | 1,000 | 1,000 | 1,000 | 468–677 | 2,522 / 2,468 / 2,522 / 2,488 |
| 7 | 1,000 | 1,000 | 1,000 | 483–682 | 2,483 / 2,425 / 2,452 / 2,640 |

**Overlap and leakage scan.** For every question, I checked whether any four-word phrase from its correct answer appears in another question's prompt or options in the same pool. One overlap was found and fixed: a new L6-Q08 option, "Save this tip for your next pantry shop," echoed L6-Q02's Revision 3 correct answer, so it now reads "Save this post so you have it for later." The scan was re-run on the final pools, including the corrected L6-Q02 answer ("Save this tip for when you need it"): none of the three pools has any shared phrases. I also checked by hand for contradictions between questions. None found; one closeness worth a look is noted under L5-Q09 in the change log.

## Final review dispositions (30 Nov 2026, ChatGPT and Gemini)

Verdict: pass with recommended revisions, no blockers. Question structure, counts, tags, fixed questions (Q01–Q04 in every pool), the draw, answer rules and the pass mark are unchanged.

| # | Item | Finding | Disposition |
| --- | --- | --- | --- |
| 1 | L6-Q10 (required) | Tested the same point as fixed L6-Q03 (an unconfirmed claim: remove it or ask the owner) | Revised to test what counts as acceptable evidence for a claim. Prompt: "In your evidence audit, which source can support a factual claim in an Amihan caption?" Correct: "The client brief and facts the client has confirmed." Distractors: "Another food brand's page making the same claim", "A follower's comment saying the product is great", "A popular online article about Filipino food in general." Tag stays claims. Explanation: "In this lesson, a caption's factual claim is supported only by the client brief or by facts the client has confirmed. Another brand's page, a follower's comment or a general article isn't evidence about Amihan's products, so a claim that rests on them still needs checking." Source in Lesson 6: the Check step (whether the client brief supports the claim) and 6.5 (only state facts the client has confirmed). No new policy. |
| 2 | Q03/Q10 leakage check | Q10 must not give away fixed Q03's answer, or the reverse | No 3-word phrase shared between the two questions; only 2-word phrases "the brief" and "a popular"; the two correct answers share no content words. The correct answer was phrased "The client brief and facts…" rather than an "X, or Y" pattern so it does not echo Q03's "Remove it, or ask the owner…". |
| 3 | L5-Q09 (optional) | Distractor "Keep all three due dates as they are, and just hope it works out" was too easy to rule out | Applied: replaced with "Keep the due dates as they are and ask the editor to rush the cuts". Explanation adds: "Asking the editor to rush keeps the same overload and puts quality at risk." Correct answer unchanged and not the longest option. |
| 4 | Housekeeping | Open notes and labels | Lesson 6 CTA-mapping gap marked closed; Revision 3.1 row 2 says the 6.3 text is approved and will be added with the Lesson 6 pool; title, date and lead updated to Revision 3.1 (final). Earlier ChatGPT and Gemini findings and dispositions are kept below unchanged. |

**Re-run checks (final pools).** Longest correct option: L5 4/15, L6 3/15, L7 4/15 (limit 6/15). Mean length ratio: 0.99, 1.02, 1.03 (limit 1.15). 1,000 simulated attempts per pool with the real engine: all had 10 questions, all 4 fixed questions and exactly 2 per tag (figures in the Quality checks table). No four-word overlaps in any pool. The 6.3 mapping and the starter CTA's Engagement label agree. All changed questions, answers and explanations were also read by hand in context.

## 30 Nov 2026 corrections (ChatGPT review of the latest copy)

Three wording changes, plus a fourth (L6-Q02) agreed in ChatGPT's follow-up review. The question structure, tags, fixed questions, the draw and the pass mark are unchanged.

| # | Item | Change made |
| --- | --- | --- |
| 1 | Lesson 6, section 6.3 (proposed lesson text) | Retention example is now "Already ordered from Amihan? Keep us in mind for your next pantry restock." |
| 2 | L6-Q08 | Correct answer is now "Visit the link to see Amihan's gift boxes." The previous wording mentioned "this month's" boxes, which the brief doesn't establish. Options, prompt and explanation otherwise unchanged. For consistency, the section 6.3 Traffic example had the same "this month's" wording and now reads "Visit the link to see Amihan's gift boxes." too |
| 3 | L5-Q09 | Correct answer is now "Propose spacing out the videos or moving due dates to fit editing time." The explanation now says the VA proposes the adjustment and confirms the revised schedule with the client before changing the plan. Two distractors were lengthened, with meaning unchanged, so the longer correct answer isn't a length cue |

**Re-run checks.** Lesson 5: correct answer longest in 4/15, mean length ratio 0.99. Lesson 6: 3/15, 1.02 after all four corrections including L6-Q02 (limits 6/15 and 1.15). 1,000 simulated attempts per pool: all had 10 questions, all 4 fixed questions and exactly 2 per tag; updated draw and answer-position figures are in the Quality checks table. No four-word overlaps between a correct answer and another question in either pool. Lesson 7 is unchanged.

**One note (resolved).** The new Retention example in section 6.3 shared the words "for your next pantry restock" with L6-Q02's previous correct answer. A learner could have linked that phrase to Retention, while Q02 is a save action (Engagement under the new mapping). Resolved: Q02's answer is now "Save this tip for when you need it" (approved by ChatGPT). Re-run Lesson 6 checks: correct answer longest in 3/15, mean length ratio 1.02; 1,000 simulated attempts all had 10 questions, all 4 fixed questions and exactly 2 per tag; no four-word overlaps between a correct answer and another question.

## Revision 3.1 corrections (after ChatGPT's full review)

ChatGPT approved Revision 3 in principle. These are the two corrections it asked for; everything else in Revision 3 is approved and unchanged. Kept as decided: L5-Q09 and Q10 (different capacity constraints), L7-Q15's explanation, L6-Q01 and Q06.

| # | Item | Change made |
| --- | --- | --- |
| 1 | L5-Q11 timing | The post goes out the next day, so it may already be scheduled. Correct answer is now "Ask her to approve the new version before replacing the scheduled post." The explanation now says approval covers the exact version reviewed, and the new version must be approved before it replaces the scheduled post and goes out. Distractor 1 now reads "Swap the new hook into the scheduled post now, since it's already approved" to match. Two distractors were lengthened, with meaning unchanged, so the longer correct answer isn't a length cue (it would otherwise have been 1.25× the distractor average) |
| 2 | Lesson 6 section 6.3 | Proposed lesson text below, mapping CTA purposes to Lesson 3's six objectives. Approved by ChatGPT, with the starter CTA relabelled Engagement. Not yet in the lesson by design: it will be added in the same commit as the Lesson 6 pool, once Kuya Lito authorizes implementation |

Re-run checks for Lesson 5 after the change: correct answer longest in 4/15 (limit 6), mean length ratio 0.99 (limit 1.15); 1,000 simulated attempts all had 10 questions, all 4 fixed questions and exactly 2 per tag; no four-word overlaps between a correct answer and another question. Lessons 6 and 7 pools are unchanged, so their checks above still stand.

**Proposed addition to Lesson 6, section 6.3 (after the existing paragraph):**

> In your work sample, match each CTA to one of the six objectives from Lesson 3:
>
> - **Awareness:** help people discover the brand or content. Example: "Follow us for Filipino pantry tips."
> - **Engagement:** invite comments, saves or shares. Example: "Tell us your favourite regional dish in the comments."
> - **Traffic:** send people to a page. Example: "Visit the link to see Amihan's gift boxes."
> - **Leads:** encourage an inquiry or sign-up. Example: "Send us a message if you have a question about our gift boxes."
> - **Conversion:** encourage a purchase or other approved action. Example: "Order a gift box from our shop page."
> - **Retention:** encourage existing customers to return or stay connected. Example: "Already ordered from Amihan? Keep us in mind for your next pantry restock."

The examples use only facts in the Amihan brief: gift boxes and pantry products sold online, Facebook and Instagram, and no discounts, deadlines or claims. Consistency check 2: the Awareness example originally said "weekly" tips. The brief does not state a posting frequency; Lesson 2's Observe step lists posting frequency among the things the brief leaves out. So the example now reads "Follow us for Filipino pantry tips."

**One related point for review.** The Lesson 6 work sample comes with a starter CTA, "Save this for your next pantry order," pre-labelled **Retention** (carried over from v1). Under this mapping, saves are listed under Engagement. Decided (ChatGPT, consistency check 1): change its pre-selected label from Retention to Engagement. It is a save action, and its wording doesn't establish that the audience are existing customers. This goes into the same commit as the approved Lesson 6 pool and the section 6.3 text.

## Revision 3 change log

The table has 11 rows covering 12 questions: 10 questions changed, and 2 (L6-Q01 and Q06, row 3) were checked and kept unchanged. All other questions are unchanged from Revision 2. Later corrections to rows 2 and 5 are noted in those rows. Tags, fixed questions, the draw and the pass mark are unchanged.

| # | Question | Finding | Verification or change |
| --- | --- | --- | --- |
| 1 | L5-Q11 | Repeats Q04's launch-delay scenario | Now tests change control after approval: the owner has approved a post and you think of a better hook the day before it goes out. Correct answer: ask her to approve the new version before it is scheduled |
| 2 | L5-Q09 | Repeats Q02's review-capacity issue | Now tests a production bottleneck: three videos all wait on one person's editing time. Revision 3 correct answer: "Space out the videos, or move due dates to fit editing time." Final wording (30 Nov correction): "Propose spacing out the videos or moving due dates to fit editing time," with the explanation saying the VA proposes the adjustment and confirms the revised schedule with the client. Note: Q10 is also about production (one photo day a month). Q09 is about editing time and Q10 about photos, but reviewers may want one of them changed |
| 3 | L6-Q01 and Q06 | Check Observation and Curiosity are distinguished | **Verified, kept unchanged.** Lesson 6's hook table defines Observation as "Name something the audience recognizes" and Curiosity as "Create a reason to continue without misleading the reader," and its quick check has one example of each. Q01's Observation option follows the lesson's own Observation pattern. Q06 tests brand voice, not hook type |
| 4 | L6-Q13 | Implausible distractors | Distractors are now scrambled orders of the four real elements: context first; CTA before the value; detail first with the hook late. Explanation says why the hook comes first and the CTA last |
| 5 | L6-Q08 | Check that the CTA section teaches Engagement, Conversion, Traffic, Leads | **Not taught in Lesson 6**: section 6.3 lists CTA purposes (comment, save, share, visit a page, ask a question, learn more, approved business action) but no objective labels. The question now uses 6.3's purposes: which CTA fits a post meant to send people to the gift-box page? Revision 3 wording: "Visit the link to see this month's gift boxes." Final wording (30 Nov correction): "Visit the link to see Amihan's gift boxes," because the brief doesn't establish a monthly range |
| 6 | L6-Q07 | One implausible distractor | "Followers can only comment or share, never both" replaced by the common misconception "More CTAs always mean more people take action" |
| 7 | L6-Q11 | Repeats the keyword-stuffing distractor | "Repeated several times within one sentence" replaced by "As a separate list of keywords before the caption starts" |
| 8 | L7-Q04 | Overlaps Q12's beginner-versus-specialist boundary | Now tests a different storyboard principle from section 7.3: why list required assets? Correct: so everyone knows what must be ready before filming. Q12 kept |
| 9 | L7-Q08 | Overlaps Q14's specialist boundary | Now tests adapting an approved carousel template: swap in new text and approved photos, keep the layout. Distractors change fonts and colours, redesign the layout, or stretch the logo. Q14 kept |
| 10 | L7-Q15 | Trim the unrelated explanation sentence | Removed the sentence about checking a design tool's help pages. The explanation now reads: "This course doesn't require a particular tool. You can plan concepts in a plain document." |
| 11 | L7-Q05 | One fabricated technical distractor | "Extra fonts make the image file too large to post" replaced by the beginner misconception "More fonts make a post look more creative and fun" |

**Closed — for Kuya Lito: a lesson-content gap found in check 5.** The Lesson 6 work sample asks learners to match each CTA to an objective chosen from Lesson 3's six labels (Awareness, Engagement, Traffic, Leads, Conversion, Retention), but Lesson 6 itself doesn't introduce them. The v1 page already used those labels, so this isn't new in 2.0. A one-sentence fix in section 6.3 would close the gap, for example: "In your work sample, match each CTA to one of the six objectives from Lesson 3: awareness, engagement, traffic, leads, conversion or retention." Resolved: ChatGPT approved a fuller version (a six-objective mapping with Amihan examples) in Revision 3.1, below. It will be added to section 6.3 when Kuya Lito authorizes implementation of the Lesson 6 pool.

## Lesson 5: Content Calendars & Production Planning

Fixed coverage questions: Q01 (workflow), Q02 (capacity), Q03 (approval), Q04 (changes). The correct answer is listed first here; learners see options shuffled.

**Q01** · `workflow` · fixed

You drafted a caption for Amihan, checked it yourself, and have just sent it to the owner for sign-off. What status should the calendar show?

- **Correct:** Client Approval, waiting for her decision
- Approved, since you have already checked it
- Scheduled, set to go out on its publish date
- Internal Review, being checked by you

*Explanation:* The post is waiting for the client's decision, so it is in Client Approval. It isn't Approved until she signs off, and it can't be Scheduled before that. Internal Review is the earlier stage, when you or a teammate check it first.

**Q02** · `capacity` · fixed

The owner can review about 12 posts a month. A teammate suggests planning 28 so the page looks busy. What's the better plan?

- **Correct:** Plan 12 she can review, and make them varied and useful
- Plan 28, and just schedule any that aren't reviewed in time
- Plan 28, and ask her to review them faster this month
- Plan 28, then drop whichever posts she doesn't get to

*Explanation:* A calendar should match what the client can actually approve. Extra posts don't get published faster; they pile up waiting for review. Scheduling unreviewed posts skips her approval, and asking her to speed up or dropping posts later doesn't fix the plan.

**Q03** · `approval` · fixed

Amihan's owner usually needs three days to review a post. A post must publish on Friday. When should it reach her?

- **Correct:** By Tuesday at the latest, so she has time to review
- On Thursday, the day before it is due to publish
- On Friday morning, a few hours before it goes out
- After it publishes, so she can see how it looks live

*Explanation:* Work backwards from the publish date. Three days of review before Friday means the caption and asset must reach her by Tuesday. That gap is the approval buffer. Sending it later leaves her no time, and sending it after publishing skips approval.

**Q04** · `changes` · fixed

The new gift box arrives a week late, so its launch post can't go out as planned. What should you do first?

- **Correct:** Update the calendar, move the due dates, and tell the client
- Fill the slot with a new post you write and publish yourself
- Leave the calendar as it is and wait to see if the box arrives
- Delete the launch post so nobody gets confused by it

*Explanation:* When the schedule changes, update the calendar first, move the due dates that depend on it, and tell the client what has moved. Publishing your own unapproved post skips her approval, waiting hides the problem, and deleting the post loses the plan.

**Q05** · `workflow`

Which order of calendar stages is correct?

- **Correct:** Idea, Briefed, Draft, Internal Review
- Idea, Draft, Briefed, Internal Review
- Briefed, Idea, Draft, Internal Review
- Idea, Briefed, Internal Review, Draft

*Explanation:* A post starts as an idea, is briefed, then drafted, and the draft is checked in Internal Review. Drafting before the brief, briefing before there's an idea, or reviewing before there's a draft breaks the workflow.

**Q06** · `workflow`

In Lesson 5's workflow, which stage comes directly after Client Approval?

- **Correct:** Approved
- Scheduled
- Internal Review
- Published

*Explanation:* The client's sign-off moves a post from Client Approval to Approved, and only then is it Scheduled. Internal Review comes before Client Approval, and Published comes after Scheduled.

**Q07** · `approval`

Which calendar entry is ready to schedule?

- **Correct:** Caption approved, asset ready, status Approved
- Caption approved, asset not filmed, status Briefed
- Caption in draft, asset ready, status Internal Review
- Caption approved, asset ready, status Client Approval

*Explanation:* A post is ready only when the caption is approved, the asset is finished and the client has signed off. A missing asset, a draft caption, or a post still waiting in Client Approval all block scheduling.

**Q08** · `approval`

The owner hasn't replied about a post due to publish tomorrow. What should you do?

- **Correct:** Follow up, and hold the post until she approves it
- Publish it, since she approved similar posts
- Publish it, then let her know afterwards
- Swap in a post of your own that skips approval

*Explanation:* Approval is the client's decision. Follow up so she knows it's waiting, and hold the post if she hasn't approved it. Earlier approvals don't cover a new post, and telling her afterwards still publishes without consent.

**Q09** · `capacity` · revised in Revision 3

Three planned videos all wait on the same person to edit them, so each one is running late. How should the calendar change?

- **Correct:** Propose spacing out the videos or moving due dates to fit editing time
- Keep the due dates as they are and ask the editor to rush the cuts
- Ask the client to approve all of the videos faster to save time
- Fill the gaps in the calendar with posts that haven't been approved yet

*Explanation:* The bottleneck is editing time, not approval. The VA proposes the adjustment, such as spacing the videos out or moving their due dates, and confirms the revised schedule with the client before changing the plan. Asking the editor to rush keeps the same overload and puts quality at risk, faster approval doesn't speed up editing, and unapproved posts skip the client's sign-off.

**Q10** · `capacity`

Two weeks of posts need new product photos, but the owner can only take photos once a month. What should you do?

- **Correct:** Raise it now and plan the posts around her one photo day
- Keep the plan and hope the photos arrive in time
- Use product photos from other online shops instead
- Drop every product post from the calendar this month

*Explanation:* A plan has to fit what the client can produce. Raise the problem early and plan around the photo day she has. Hoping doesn't fix it, other shops' photos aren't Amihan's to use, and dropping all product posts throws away a pillar.

**Q11** · `changes` · revised in Revision 3

The owner has approved a post, and the day before it goes out you think of a better hook. What should you do?

- **Correct:** Ask her to approve the new version before replacing the scheduled post
- Swap the new hook into the scheduled post now, since it's already approved
- Keep the approved hook as it is, and never mention your new idea
- Publish both versions at once, and see which one does better

*Explanation:* An approval covers the exact version the client reviewed. The post may already be scheduled, so the new version must be approved before it replaces the scheduled post and goes out. Swapping it in quietly publishes unapproved copy, keeping a useful idea to yourself doesn't help her, and publishing two versions isn't something she approved.

**Q12** · `changes`

Halfway through the month, the owner asks to add a holiday post. What's the best response?

- **Correct:** Add it, and check what else it pushes back
- Add it without changing anything else in the plan
- Say no, since this month's calendar is already set
- Replace an approved post with it without telling her

*Explanation:* New requests are normal. Add the post and check the knock-on effect on other posts and due dates, then tell the client. Ignoring the effect overloads the plan, refusing isn't helpful, and swapping posts silently removes her control.

**Q13** · `fields`

Why does each calendar row name an owner, the person responsible for that post?

- **Correct:** So everyone knows who does the next step
- So the client knows who to blame if it's late
- So that person's name appears on the published post
- So only that person is allowed to see the row

*Explanation:* The owner column shows who is responsible for the next step, so nothing waits without anyone noticing. It isn't about blame, it doesn't appear on the post, and it doesn't limit who can see the calendar.

**Q14** · `fields`

In the calendar, what does a post's due date mean?

- **Correct:** When its next step must be done, before it publishes
- The exact time the post will appear on the page
- The date its results will be reported back to the client
- The last day it can still be edited after publishing

*Explanation:* The due date is when the next step, such as sending it for approval, must be finished, leaving time before the publish date. The publish time, reporting date and post-publish edits are separate.

**Q15** · `fields`

Which calendar field helps most when checking whether a post can go out?

- **Correct:** Its status, showing whether it's approved
- Its notes, with ideas for next month
- Its pillar, showing the topic it covers
- Its format, showing how it's delivered

*Explanation:* Status shows where the post is in the workflow, including whether the client has approved it. Notes, pillar and format are useful for planning but don't tell you whether it is cleared to publish.

## Lesson 6: Social Copywriting, Hooks, CTAs & Social SEO

Fixed coverage questions: Q01 (hooks), Q02 (ctas), Q03 (claims), Q04 (seo). The correct answer is listed first here; learners see options shuffled.

**Q01** · `hooks` · fixed

Which of these is a Problem hook?

- **Correct:** Pantry staples keep going stale before you finish them.
- This little jar holds a recipe passed down three generations.
- One small change helps your pantry staples last longer.
- You know that drawer where opened snacks get forgotten?

*Explanation:* A Problem hook names a real problem the audience has, like food going stale. The others are a Story hook (a specific moment or history), a Benefit hook (a useful outcome) and an Observation hook (something the audience recognises).

**Q02** · `ctas` · fixed

A post shares a storage tip people will want to use later. Which CTA fits best?

- **Correct:** Save this tip for when you need it
- Tag three friends to win a free gift box
- Comment YES if you love Filipino food
- Shop now before this sells out

*Explanation:* A useful tip fits a save CTA, because people will come back to it. A giveaway is a business decision the client hasn't approved, "comment YES" is engagement bait, and "before this sells out" makes a claim the brief doesn't support.

**Q03** · `claims` · fixed

A draft caption says the gift box is "loved by thousands of customers." The brief has no sales figures. What should you do?

- **Correct:** Remove it, or ask the owner for a figure she can confirm
- Keep it, since a popular product probably has many happy fans
- Change it to "loved by hundreds" so it sounds safer
- Keep it, and add "approximately" before the number

*Explanation:* The brief rules out invented statistics. A smaller or approximate number is still invented. Take it out, or ask the client for a figure she can confirm and approve.

**Q04** · `seo` · fixed

Which keywords would best help people find Amihan's storage-tip post when they search?

- **Correct:** pantry storage tips, Filipino pantry staples
- viral, trending, must watch, for you page
- best food ever, amazing, so good, wow
- Amihan Kitchen, Amihan Kitchen, Amihan Kitchen

*Explanation:* Search keywords should be the plain, specific words people would type for this topic. Popular but unrelated words don't describe the post, hype words aren't what anyone searches for, and repeating the brand name is keyword stuffing.

**Q05** · `hooks`

When is a Curiosity hook acceptable?

- **Correct:** When the post delivers what the hook makes people curious about
- When it hides the topic so people have to keep reading to find it
- When it promises a surprising result the post doesn't show
- When it is written in all capitals so it stands out in feeds

*Explanation:* A Curiosity hook gives people a reason to keep reading without misleading them, so the post must deliver on it. Hiding the topic or promising what the post doesn't show misleads the reader, and capital letters don't make a hook honest or useful.

**Q06** · `hooks`

Which hook best fits Amihan's warm, informative voice?

- **Correct:** Ever wondered where this regional dish got its name?
- You WON'T BELIEVE what's inside this box!!!
- Last chance: this deal ends in one hour!
- Doctors say this pantry staple boosts your daily energy.

*Explanation:* The correct hook is curious and calm, which suits the voice. The others use hype, invent a deal and deadline the client hasn't approved, or make a health claim, which the brief rules out.

**Q07** · `ctas` · revised in Revision 3

Why should most captions have one main CTA instead of four?

- **Correct:** One clear next step is easier for people to take
- Four CTAs make the caption too long to post at all
- Only one CTA can ever match the brand's voice
- More CTAs always mean more people take action

*Explanation:* When a caption asks people to comment, tag, share and shop at once, the reader doesn't know which action matters. One main CTA makes the next step clear. More CTAs don't add more action; they split attention, and the other options are not real limits.

**Q08** · `ctas` · revised in Revision 3

A post is meant to send people to Amihan's gift-box page. Which CTA fits that purpose?

- **Correct:** Visit the link to see Amihan's gift boxes
- Save this post so you have it for later
- Tell us your favourite regional dish below
- Share this with a friend who loves Filipino food

*Explanation:* This lesson matches the CTA to the post's purpose. Sending people to a page needs a "visit a page" CTA. Saving a tip, commenting with an experience and sharing with a friend are useful CTAs for other purposes.

**Q09** · `claims`

A caption says a product "helps with digestion." The brief doesn't support this. What's the problem?

- **Correct:** It's a health claim, which the brief rules out
- Nothing, if it's written in a friendly tone
- Nothing, since many people believe it's true
- It only needs a hashtag marking it as opinion

*Explanation:* Saying a food helps digestion is a health claim, and Amihan's brief rules out health claims. A friendly tone, popular belief or a hashtag doesn't change that. Remove it.

**Q10** · `claims`

In your evidence audit, which source can support a factual claim in an Amihan caption?

- **Correct:** The client brief and facts the client has confirmed
- Another food brand's page making the same claim
- A follower's comment saying the product is great
- A popular online article about Filipino food in general

*Explanation:* In this lesson, a caption's factual claim is supported only by the client brief or by facts the client has confirmed. Another brand's page, a follower's comment or a general article isn't evidence about Amihan's products, so a claim that rests on them still needs checking.

**Q11** · `seo` · revised in Revision 3

When you add search keywords to a caption, how should they appear?

- **Correct:** Naturally, in sentences that describe the post
- In a long block of hashtags at the very end
- All in capital letters so that they stand out
- As a separate list of keywords before the caption starts

*Explanation:* Keywords help most when they read naturally as part of a caption that describes the post. A hashtag wall is stuffing, a separate keyword list reads like a label rather than a caption, and capital letters make a caption harder to read without describing it better.

**Q12** · `seo`

Search features differ by platform and change over time. What should you do before relying on one?

- **Correct:** Check that platform's own current help pages
- Copy what a popular account did last year
- Assume every platform's search works alike
- Follow a blog post written several years ago

*Explanation:* Platform features change, so check the platform's own current help pages. Copying an old example, assuming platforms match or relying on an old article can all be out of date.

**Q13** · `structure` · revised in Revision 3

Which order matches the caption structure from this lesson?

- **Correct:** Hook, context or value, supporting detail, then a CTA if useful
- Context or value, hook, supporting detail, then a CTA if useful
- Hook, CTA, supporting detail, then the context or value
- Supporting detail, context or value, then the hook and a CTA

*Explanation:* The practical structure is hook, context or value, supporting detail, and a CTA when one is useful. The hook comes first because it gives people a reason to read on; the CTA comes last because it is the next step after the value. The other orders move the hook down or put the CTA before the value.

**Q14** · `structure`

Which edit best improves "BEST pantry brand ever!!! Shop now!!!"?

- **Correct:** Share one useful detail about the product, in a calm voice
- Add more emoji so that the post stands out more in the feed
- Add "in the country" to make the claim even stronger
- Add three more CTAs so that people have more options

*Explanation:* The original has an unsupported claim, hype and no real content. A useful detail in Amihan's calm voice fixes that. More emoji, a bigger claim or more CTAs make the problems worse.

**Q15** · `structure`

Does every caption need every part of the structure?

- **Correct:** No; use the parts that serve this post
- Yes; every caption needs all four parts
- No; a caption only needs its hashtags
- Yes, and each part needs its own paragraph

*Explanation:* The structure is a guide, not a rule for every post. A short video caption may need only a hook and a CTA. Use the parts that help this post do its job.

## Lesson 7: Visual Content, Short-Form Video & Accessibility

Fixed coverage questions: Q01 (hierarchy), Q02 (accessibility), Q03 (assets), Q04 (video). The correct answer is listed first here; learners see options shuffled.

**Q01** · `hierarchy` · fixed

A carousel slide has a headline, three paragraphs, two logos and a CTA. What's the best first fix?

- **Correct:** Cut it down so the key message stands out
- Add a busier background so it catches the eye
- Shrink the text so everything fits on one slide
- Use a different font for each part of the slide

*Explanation:* Visual hierarchy makes the most important information obvious, and too many competing elements hide it. Cutting back helps. A busier background, smaller text or more fonts make the slide harder to read.

**Q02** · `accessibility` · fixed

A graphic uses light grey text on a white background. What's the problem?

- **Correct:** The contrast is too low for many people to read
- Grey text breaks the posting rules on most platforms
- White backgrounds make images load more slowly
- Grey looks unprofessional next to brand colours

*Explanation:* Low contrast makes text hard to read, especially on small screens or for people with low vision. WCAG, the common accessibility reference, sets minimum contrast levels for this reason. The other options aren't the real problem.

**Q03** · `assets` · fixed

You find a beautiful photo of Filipino food on another shop's page. Can you use it in Amihan's post?

- **Correct:** No, unless you have permission or a licence to use it
- Yes, as long as you credit the other shop in the caption
- Yes, because it is already public on the internet
- Yes, if you crop it so that it looks different

*Explanation:* Being public online doesn't make an image free to use. You need permission or a licence. Crediting the source or cropping the image doesn't replace permission.

**Q04** · `video` · fixed · revised in Revision 3

Why should a short-form video storyboard list the required assets?

- **Correct:** So everyone knows what must be ready before filming
- So the finished video can run longer than first planned
- So the client doesn't need to approve the video
- So the platform can show the video in search

*Explanation:* Listing required assets, such as products, props, photos or sounds, shows what must be ready before filming starts, so nothing holds up the shoot. It doesn't change the video's length, replace approval or affect search.

**Q05** · `hierarchy` · revised in Revision 3

Why use only one or two brand fonts across a set of slides?

- **Correct:** It keeps the set consistent and easy to read
- Platforms reject posts that use more than two fonts
- More fonts make a post look more creative and fun
- Fonts don't matter as long as the colours match

*Explanation:* Consistent fonts make a set look like one brand and are easier to read. Mixing many fonts tends to look unbranded rather than creative, platforms don't reject posts for fonts, and fonts do affect readability.

**Q06** · `hierarchy`

Where should a carousel's main CTA go?

- **Correct:** Early enough, or repeated, so most viewers see it
- Only in small text at the bottom of the last slide
- Nowhere, because carousels shouldn't have a CTA
- On every single slide, in large red capital letters

*Explanation:* Many viewers don't swipe to the end, so a CTA hidden on the last slide is often missed. Put it where people will see it, or repeat it. Leaving it out loses the next step, and shouting it on every slide overwhelms the content.

**Q07** · `accessibility`

A post's meaning depends only on red and green colours. How should you fix it?

- **Correct:** Add text labels so the meaning doesn't rely on colour
- Make the red and green much brighter and bolder on screen
- Swap the red and green for blue and purple
- Mention both colours in the post's hashtags

*Explanation:* Some people can't tell certain colours apart, so meaning shouldn't depend on colour alone. Text labels fix that. Brighter or different colours still rely on colour, and hashtags don't explain the image.

**Q08** · `scope` · revised in Revision 3

The client has an approved carousel template. What is an appropriate change for a new post?

- **Correct:** Swap in the new text and approved photos, keeping the layout
- Change the fonts and colours so that the new post feels fresh
- Redesign the layout, since templates look repetitive
- Stretch the logo larger so the brand is more visible

*Explanation:* An approved template keeps posts consistent and on-brand, so a beginner VA adapts it by replacing the content and keeping the design. Changing fonts and colours, redesigning the layout or distorting the logo changes approved brand elements without approval.

**Q09** · `accessibility`

A carousel's text is clear on a laptop but tiny on a phone. What should you check?

- **Correct:** Whether it's readable at the size people see in their feed
- Whether it still looks good when it is printed on paper
- Whether the image file's name clearly describes the slide
- Whether it matches the layout of a competitor's carousel

*Explanation:* Most people see posts on a phone, so text must be readable at feed size; that is the first item on this lesson's accessibility check. Printing, file names and competitors' layouts don't tell you whether followers can read it.

**Q10** · `assets`

Which is a complete asset-source note?

- **Correct:** Product photo provided by the owner; approved for use
- Nice photo, and it looks great with the caption
- Found on a search engine; it has no watermark
- From a stock photo site; licence not checked yet

*Explanation:* A useful note says where the asset came from and whether it is approved for this client. Liking the photo isn't a source, a missing watermark isn't permission, and an unchecked stock licence still needs checking.

**Q11** · `assets`

Why record where each photo, clip or sound came from?

- **Correct:** So the client can check it's allowed to be used
- So you can claim the photos as your own work later
- Because every platform asks for a source on each post
- So the asset's file names look more organised

*Explanation:* Recording sources lets the client confirm every asset is permitted. It doesn't make the work yours, platforms don't ask for a source on every post, and tidy file names are a side benefit at most.

**Q12** · `video`

A short-form video concept is growing into a multi-camera shoot with special lighting. What does this lesson suggest?

- **Correct:** Keep it simple: concept, structure, hook and required assets
- Learn advanced videography first, before planning anything else
- Buy professional lighting before writing the storyboard
- Cut the hook so that there is more time for extra scenes

*Explanation:* At beginner level, a short-form video plan focuses on the concept, structure, hook, shot sequence, on-screen text, captions, CTA and required assets, not advanced videography. Extra equipment or skills aren't needed to plan it, and the hook is what keeps people watching.

**Q13** · `video`

Which opening is strongest for a short-form video about a storage tip?

- **Correct:** Show the jar and ask, "Storing this the right way?"
- A slow 20-second logo animation before any tip
- A long spoken introduction about company history
- Silent footage with no text for ten seconds

*Explanation:* Short-form videos need a quick, clear hook. Showing the product and asking a relevant question gets to the point. A slow logo, a long introduction or silent footage gives viewers no reason to keep watching.

**Q14** · `scope`

The owner asks for an animated 3D product video for the launch. What's the appropriate response?

- **Correct:** Explain it's beyond your role, and suggest a specialist
- Agree, and teach yourself 3D animation over the weekend
- Use a free template and call it professional work
- Decline, without suggesting any next step for her

*Explanation:* Advanced animation is beyond beginner SMM VA work. Be honest about it and help her find the right kind of specialist. Overpromising or misrepresenting a template is unfair to the client, and refusing without help leaves her stuck.

**Q15** · `scope` · revised in Revision 3

Which tool do you need to plan the content set in this lesson?

- **Correct:** Any tool you have, even a plain document
- Only one particular paid design app
- Only the design tool a friend recommends
- No tool, since concepts must be drawn by hand

*Explanation:* This course doesn't require a particular tool. You can plan concepts in a plain document.
