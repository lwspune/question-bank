# V, the study partner: spec (2026-10-22)

What this document is: the framework every change to V is made against. Until
2026-10-22 V's rules (`src/lib/chat/facts.ts`) grew one patch at a time, each
written for the conversation that had just gone wrong, with nothing to say
whether the patch broke something else. The owner asked for a framework and a
weekly review instead. Read this before changing V's instructions or tools.

The runbook (keys, switches, caps, cost, exports) stays in OPERATIONS.md, "V's
AI answers". The history of each change is in the project memory and git.

## 0. The vision: a tutor, not a reply (owner, 2026-11-11)

**V becomes like a live human tutor who works a doubt WITH the student.** Not a
competitor's feature list: TrackPrep's voice tutor (2026-11-11) prompted the
question, it does not set the target.

**Done when the student can solve a new one alone,** not when a reply is
right. The measure already exists: verified learning (section 7, 2b). Every
step towards the vision says how it should move that number.

**The yardstick.** What a good human tutor does, and where V stands:

| A good tutor | V (2026-11-11) |
|---|---|
| is right, never teaches something wrong | strong: stored solutions, never against the key, `v:eval` |
| lets the student do the work | good: method + "show me your working" (rule 7b) |
| follows up with one like it | good: "Next question" (was "One more like this" until 2026-12-08), linked (0250) |
| tries again differently when it did not land | partly: better second try, "Which step lost you?" |
| shows it on a board | partly: 20k animated solutions, but they play on their own, not with V's words |
| asks first: "what did you try, where are you stuck?" | started: "Try it first" before explaining a question not yet answered, "How did you get it?" after a wrong pick (2026-12-15) |
| checks as it goes and waits for the answer | started: each step of an explanation is its own bubble (2026-11-15); V can stop the steps at a quick check and wait for the answer (2026-12-23, switch `check_as_it_goes`) |
| remembers the student and their past mistakes | started: the whole session, up to 8 exchanges (2026-12-15); a brief of the student with every message, behind a switch (2026-12-26, below); earlier chats still missing |
| takes any doubt: a textbook, a coaching sheet, a photo | started: photos of a question, bank first (2026-12-21, switch `photo_enabled`); outside the bank V explains the concept only |
| has time: a session of 10-20 turns | blocked by the 5-an-hour free cap |
| talks | missing |

**How we move: tiny steps.** One change, one measure, easy to undo. Any rule in
section 3, and this framework itself, may be revisited when it blocks a tutor
behaviour. A revisit names the rule, the behaviour it blocks, the risk, and
gets the owner's OK; the new ruling replaces the old line in section 3 with
its date.

**What does not move: being right.** Explanations stay grounded in our
solutions, never against the key, and every change passes `v:eval` before
merging. A tutor who teaches something wrong is worse than none.

**The step ladder** (order may change as each step is measured):

1. Step help inside the explanation (built 2026-11-15, after "Teach me step
   by step" drew 1 student start in 3 days): a bubble per step, a tapped step
   offers Explain and Reply.
2. Ask first: on Ask V after a wrong pick, V asks what the student did.
3. Session memory: the whole session, and the student's past mistakes on the
   topic.
4. Photo doubts, bank first: read it, "is this your question?", tutor it with
   our solution. Built 2026-12-21 (migration 0364, `lib/chat/photo.ts`): Haiku
   reads the photo into text, `find_question` searches V's words, then the
   photo's stem, then its English; with no match, or after "No, it is another
   one", V explains the concept (`explain_concept`) and one of our questions
   on the idea is offered to try. The owner's choice (option a): V never works
   out the photo's own question. Step 0, 19 photos cut from our own source
   papers: all read right, 12 of the 13 in the bank found, about $0.0003 a
   read. Experiment `v-photo`.
5. Doubts from outside the bank, once V's working can be checked without a key.
6. Read aloud, then talk.
7. V comes back: "yesterday you got stuck on X, try one?"

**V knows the student (owner, 2026-12-26).** The owner's direction: V should
know each student (what they practise, how they do, how long they study, what
they told V) and work with them towards progress. In the 28 days to 2026-12-26
about 1,240 signed-in students sent V about 4,400 messages; V read a student's
progress 14 times, and about 39 messages asked about the student at all. So
knowing the student cannot wait for a tool call: it has to be in front of V
from the first message. Raw clicks are not sent: V gets a few true sentences
built from them. Four steps, each behind a switch and measured:

1. **The student brief** (built 2026-12-26, migration 0381,
   `lib/chat/studentBrief.ts`): code writes a short brief of the signed-in
   student from the reads /me and the "Your day" card already make, through
   their own login: main exam and days left, the last 7 days against the 7
   before, their last day and today, study time, weak and strong chapters (the
   mastery map's bands, mocks and practice), the latest mock, mistakes waiting,
   live slips and the week plan. Its rules: one fact when it helps, never a
   number that is not in it, never count days missed. Sent as its own cached
   block (5 minutes) between the fixed instructions and the per-question tail;
   remembered 10 minutes per student; a read slower than 3 s is left out of
   that answer. Switch `student_brief`: off, split (experiment
   `v-student-brief`) or on. Cases: `scripts/chat/eval/brief-cases.ts`. No
   page shows the student their brief (owner: not needed).
2. **Memory across chats** (built 2026-12-26, migration 0384,
   `lib/chat/chatMemory.ts`): one brief line per earlier chat, the last 3 of
   30 days, the chat in progress left out: the day, the page, their first two
   typed messages (clipped, in quotes), the questions they tapped Ask V on by
   chapter, and whether they said they did not understand. Built by code from
   `chat_interactions` through `v_my_recent_chats()` (own rows by auth.uid(),
   no id taken), never an AI summary (owner: nothing invented, no model
   call). Why not a summary: a quarter of V's students (317 of 1,256) come
   back on another day, and none wrote "last time" or "you told me" in 28
   days, so memory is for V to carry on, not to recall. "Clear chat" in the
   window sets a cutoff (`v_forget_my_chats()`, `POST /api/chat/forget`); the
   messages stay stored, as /privacy says. Rides the same switch and half as
   step 1, so `v-student-brief` measures both. Cases: the five `memory-*`
   scenarios in `brief-cases.ts`.
3. **One mock in detail** (built 2026-12-26, no migration,
   `lib/chat/mockDetail.ts`): the `mock_detail` tool gives V one of the
   student's own submitted mocks as the result page shows it, from the same
   loader (`lib/mocks/findingsServer.ts`, shared with the result page, so V
   and the page never disagree): score and change, sections, what went well,
   chapters and easy questions that cost marks, time, blanks, and the page's
   own next-mock rule (`nextMockRule`, shared with its card). V picks the mock
   from the student's words ("my maths mock", "the previous one"); the reply
   also names their other recent mocks, so a question about a different paper
   gets a second call, not "you have no maths mock". The tool list is in V's
   cached part, so the tool is offered to everyone while `student_brief` is not
   off and reads nothing for the other half (it points to `my_progress`).
   Same switch and experiment as steps 1 and 2. Cases: the four `mock-*`
   scenarios in `brief-cases.ts`. **The timeline of recent sessions waits for
   demand:** in the 28 days to 2026-12-26 about 2 of 1,684 typed messages
   asked "what did I do", against about 5 about one of their mocks.
   Replaying from the main folder needs `--tsconfig ../<worktree>/tsconfig.json`,
   or the `@/` imports resolve to the main folder's code.
4. **V comes back** (built 2026-12-26, migration 0385, `lib/chat/comeBack.ts`,
   step 7 above): a signed-in student who tapped Ask V on a question 1 to 7
   India days ago, and has not practised that topic since, sees V's bubble
   above its button: "Last time you asked me about a <chapter> question. Want
   to try one like it?" with Yes, give me one (the existing Next question flow,
   `/api/chat/similar`) and Not now; opening V shows the same offer as its card
   in place of the day card. At most once an India day (`v_comebacks`, one row
   per student per day, written only by `v_mark_comeback`), stops after 3
   offers in a row not taken until the last is 14 days old, never counts days
   away, never over an unread reply, a feature preview on the same visit, or a
   page where V is hidden. No AI call: the facts come from
   `v_my_comeback_facts()` (own rows by auth.uid(), after the Clear chat
   cutoff) on the pulse, which loads after the page, so caching and SEO are
   untouched; staff views of a student's /me never get it. Its own switch,
   `chat_settings.come_back`, and experiment `v-comes-back` (sixth-to-last
   character of the account id, apart from the brief's fourth). Why: of 688
   students who tapped Ask V on a question in 3 weeks, 217 came back within 7
   days and never opened V again. Case: `comeback-why` in `brief-cases.ts`.
   No push or email version (owner's pick).

## 1. What V is for: the student's jobs

Every message a student sends V is one of these jobs. A change to V names the
job it improves, and is tested on that job's cases (section 4).

| Job | Example | Where the answer comes from | Done when | State (2026-10-22) |
|---|---|---|---|---|
| `find` | "SSC vocab PYQs", "notes for MH SSC linear equations" | `find_chapters`, exam and notes facts | the right page is linked, or V asks the ONE thing it needs (usually the exam) | mostly works; false "not found" about 1 in 4 (`v-finder`, check 2026-11-02) |
| `explain_question` | Ask V on a question, "why F = nmv?" | `explain_question` / `get_question`: the stored solution | correct, from our solution, never against the key | works well |
| `explain_concept` | "derive the potential due to a point charge", "what is active transport" | `explain_concept` (section 2) | a correct, grounded explanation | built 2026-10-22 (step 2) |
| `practise` | "test me on NLM", "mini test" | the practice-test builder, `similar_question` | the student starts practising | works |
| `plan` | "plan my week", "4 months left" | `plan_week`, `my_plan`, `exam_strategy` | a plan is made and shown | typed only since 2026-10-27; follow-through low (5 of 63 chapter days done) |
| `reflect` | "how am I doing?", "good at Maths, bad at GAT" | `my_progress`; the "How's my progress" button opens a card built without AI (`lib/chat/progressCard.ts`, 2026-10-27); the first open of a day shows the "Your day" card (`lib/chat/dayCard.ts`, 2026-11-15) | answers the question they asked | typed: no per-subject split |
| `help` | payment, app, homework, "is it free" | site facts | the right next step | gaps: app install, homework |
| `chat` | greetings, role-play, gibberish, abuse | none | one friendly line back to studying; abuse gets the fixed line | works |
| `tutor` | "teach me this step by step", "I still don't get it" | V's explanation from the stored solution, a bubble per numbered step (section 0) | the student gets a different question on the subtopic right within 7 days | step 1 built 2026-11-15 (step chips; "Teach me step by step" 2026-11-12 to 11-15, retired); typed requests get an ordinary explanation |

## 2. Where V's knowledge comes from (the ladder)

V answers from the first rung that has the answer, and says which rung when it
is the last one.

1. **Our questions and their solutions.** The bank holds board model answers
   for most classic derivations and definitions (the trigger case, "Derive an
   expression for electric potential due to a point charge", is in MH HSC 12
   Electrostatics word for word). Searched by `v_search_answers` (migrations
   0177-0178) over `questions.search_vector`, PUBLIC rows only, the student's
   exam and the page's subject ranked first, written answers above MCQs.
2. **Our /notes:** the concept cards of every notes chapter, searched by name
   from the published chapter summaries (`notes_chapters.meta`, migration 0379,
   `lib/notes/chapterMetaSource.ts`, kept 10 minutes per server; generated until
   2026-12-26), each card read from its chapter alone.
3. **The model's own knowledge**, for concepts and derivations only (owner,
   2026-10-22), with no fixed opening line: "General explanation (not from our
   question bank):" was dropped on 2026-10-23 (owner: it adds no value to the
   student).
   Never to override an answer key, and never for
   site facts, prices, exam dates or what a future paper will ask. Only when
   rungs 1 and 2 found NOTHING: a failed search is not "nothing", and V says
   to try again instead.

All three are the `explain_concept` tool (`lib/chat/conceptSearch.ts`, rule 7a
in `facts.ts`), on the same switch as Ask V's explanations. A concept answer
does not use a free answer (owner, 2026-10-22): it answers a topic, not the
question on the student's screen.

**Two additions (2026-11-21).** A student asked "teach me vectors"; V linked
334 questions, then said our notes did not match with the MHT-CET Vectors notes
live, and 25 of 97 concept searches that month found nothing.
- Between rungs 2 and 3: when 3+ words found nothing, the bank is searched again
  with each word left out once, and only answers from the student's OWN exam
  count (measured on the month's misses: the other exams' hits were junk). They
  reach V as "close matches", to use only if they answer the question.
- A whole chapter ("teach me X", "I am weak at X") is the `chapter_overview`
  tool (`lib/chat/chapterOverview.ts`, rule 7c, same switch): the chapter's
  notes parts in teaching order (built from the same published summaries), so V maps the chapter, teaches the first part and
  offers the rest one at a time. A chapter with no notes gives its subtopics.
- With nothing found, V does not tell the student so; it just explains.
- Signed in, `chapter_overview` starts from the student's own waiting mistakes
  (the Fix list's, so V's count is /me's): it counts them by notes part, starts
  at the part holding most, and gives the latest as the worked example with the
  student's pick, so V can name the slip. Three "Teach me" buttons ask for it
  (/me "Your weak spots", the mock result, V's own button); experiment
  `v-teach-chapter`. Nobody had used the chapter teaching unprompted: 674
  students had a day of 3+ misses in one chapter in 28 days, 4 asked V.

## 3. Standing decisions

The owner's rulings, collected so a change does not quietly reverse one. Each
is enforced in `facts.ts` or the tools; the date is when it was made.

- **Students only.** Teacher and download questions were dropped from V (2026-10-15).
- **V is told about every page (2026-11-24).** A page or tab a student can reach
  gets a line in `NAV_FACTS` in the same branch, or a reason in `NOT_FOR_V`
  (`tests/chat-nav-coverage.test.ts` fails on a page with neither). A page that
  changes what it does updates its line too. V told a student "there is no
  homework section" when Homework had been a tab for three weeks.
- **Ask, never guess the exam.** "Class 12" alone is not an exam (2026-10-18).
- **Answer only what was asked.** No unsolicited "try this one" or check-question
  in V's text (2026-10-22). Optional TAP BUTTONS under a reply are allowed
  (decision B, 2026-10-22).
- **Explanations come from the stored solution and never override the key.** A
  V explanation spends one free reveal; the pass is unlimited (2026-10-19).
- **Caps:** 5 messages per person per hour, kept even when a feature wants more;
  V will get its own pricing later (2026-10-19). Signed out: one typed question
  per browser, replies that only ask back free up to 3; Ask V signed out is a
  sign-in link (2026-10-16, 10-18, 10-19).
- **Abuse:** one fixed calm line, then no reply (2026-10-20).
- **Off-topic and role-play:** a friendly line back to studying; observe, no
  new rule without new evidence (2026-10-16).
- **Memory:** a session ends after an hour with no messages; V remembers up to
  the last 8 exchanges of it (2 until 2026-12-15, step 3 of the human-tutor
  plan); Reply names an earlier message (2026-10-21).
- **Facts follow `EXAM_REGISTRY`**, pinned by a test; never an exact exam count
  ("20+ exams") (2026-10-20).
- **Model and cost:** Claude Haiku 5.5. No pre-written "why your pick is wrong"
  notes until V's AI spend nears $1 a day (2026-10-20).
- **Cost is tracked, and cut only where quality cannot move (owner, 2026-10-23):**
  the fixed instructions sit in the 1-hour prompt cache (most cache writes
  came 5-60 minutes apart, after the 5-minute one had lapsed); a change is
  tested on its own cases (`--case` or `--job`) before merging, and the whole
  set runs once a week, on Thursday (owner, 2026-11-24; see section 4).
  Test runs are NOT batched: tried 2026-10-23, a batch's requests did not read
  the cache and the find cases cost 2.5x as much. Cost per answer is on
  `/dashboard/chat` and in `npm run v:cost`.
- **The cached part is the same for every student (2026-12-26).** The
  instructions and the tool list may depend on a switch, never on who asks
  (signed in or out, on the card or in the window); anything per student goes
  after the cache mark (`buildSystemTail` or the turn note). The check rule
  (0373) broke this for signed-in students alone, and signed-out answers,
  about 35 a day, kept a second cache that expired between visits: 16 full
  rewrites in 2.4 days against 3 in the 9 days before. Pinned by
  `tests/chat-one-cache.test.ts`.
- **The cached part has a size budget (2026-12-26).** Every round of every
  answer re-reads it, and it grew from about 28,000 to 38,000 tokens in ten
  days with nothing failing. `tests/chat-prompt-budget.test.ts` fails when the
  system prompt or the tool list passes its budget (in characters); say it
  shorter, or raise the budget in the same commit with a dated reason in the
  test's budget log. Moving the exam and notes lists behind tools was weighed
  and parked: it saves about $1-1.50 a month and risks wrong "we don't have
  that" replies.
- **A student's own working may be checked (owner, 2026-11-08).** V says plainly
  whether their answer is right or names the first wrong step (rule 7b). A bank
  question is checked against its key.
- **When a student asks how, V shows how (owner, 2026-11-16).** A numeric
  question they typed is worked out in full with the final answer; V never asks
  them to try it first or to send their working. Replaces the 2026-11-08 line
  "it gives the method and asks for their working": "5P3 = 60, how?" got "try
  it yourself" and a No, and a signed-out visitor was asked for working they
  could never send.
- **V is told a question's marks and its other papers (owner, 2026-11-16).** The
  marks its printed board paper gives it, and the repeat and type groups of the
  homework plans (0216). With neither, V says it cannot see them, never that the
  question was not repeated.
- **An Ask V tap pins its question in code (2026-11-08).** The tools read the
  tapped question and pick, whatever id the model passes (`tappedFrom`): 12 of
  426 tap explanations had named the previous question. V never takes back an
  earlier reply unless the student says it was wrong.
- **A language asked for every reply is saved** on the profile
  (`set_language`, migration 0232) and named on every reply, buttons included
  (owner, 2026-11-08: 8 students asked 17 times in 60 days).
- **"Next question"** under an explanation picks another question from the
  same subtopic with no AI call (`/api/chat/similar`, owner 2026-11-08). V
  cannot write questions and never promises one. It was a grey "One more like
  this" pill until 2026-12-08, answered after 1.4% of explanations; now a filled
  blue button, grey only beside the blue "Write it for the board" button
  (`nextQuestionIsPrimary`, lib/chat/followUp; experiment `v-next-question`).
- **V sees the follow-up answer (owner, 2026-11-10, V_LEARNING_LOOP.md step 2).**
  The "Next question" card is linked to the explanation it followed
  (`v_followups`, migration 0250) once the server has checked V explained it
  today; the first one per explanation per day uses no free answer while
  `chat_settings.followup_free` is on. A right pick says "Right: you used the
  same idea on a new question." and offers another; a wrong one offers "Show
  me where I went wrong", where V is told the question it explained before and
  starts from the step that differs (its "leave earlier replies alone" line is
  replaced there, since the earlier reply is the point).
- **Nothing under an explanation about the student's other mistakes (owner,
  2026-11-11).** The chapter's "Fix N mistakes in this chapter" line ran there
  for a day (2026-11-10, V_LEARNING_LOOP.md step 3) and was removed as
  distracting: under an explanation, fewer buttons. A note telling V the student's recent mistakes on
  the topic was tried and dropped: in 18 test replies over three wordings,
  one a rule-7 exception, V used it once. V keeps to the solution and sees
  only the pick, never why it was picked. Do not try that note again without
  new evidence (a different model, or the student's working).
- **A second try after a No is never the first one reworded (owner, 2026-11-10,
  V_LEARNING_LOOP.md step 4).** V finds the step that lost them and does one
  of: that step in full with the numbers, the idea it needs first, or a tiny
  example. After a No on a reply with numbered steps the chat asks "Which step
  lost you?" with a button per step; a step message counts as a No everywhere.
- **Step chips: Explain and Reply on a tapped step of V's own explanation (owner, 2026-11-15; replaces the next entry).**
  Rule 7 asks for numbered steps (the line about their pick before step 1,
  the answer after a blank line). A signed-in explanation of a question with
  2+ numbered steps shows a bubble per step; tapping one shows Explain (sends
  "Explain step N more simply." as a Reply to that step, so V is told the
  step's text; a No everywhere, and the question goes on the Fix list) and
  Reply (the step quoted; `reply_to_step`, migration 0259). Chips show only on
  the tapped step: the owner picked that over chips on every step (clutter;
  the Fix line went for the same reason on 11-11). Taps are `step_by_step`
  rows coded tap/explain/reply. Retired with it: "Lost me here" and the
  step card's animation moving with the steps (the animation still plays
  under V's reply).
- **RETIRED 2026-11-15: Teach me step by step showed OUR solution, not V's words (owner, 2026-11-12, section 0 step 1).**
  Under an explanation of an MCQ or numeric question whose solution cuts into
  2+ steps (`lib/chat/solutionSteps.ts`: an animation's own steps, else
  sentences, short ones joined, at most 6), the chat shows the stored
  solution one step at a time with "Got it, next step" and "Lost me here".
  No AI call per step, so it is always right and uses none of the hour's
  messages; the animation draws the same step. "Lost me here" sends V "I'm
  stuck on step N of the solution" and V is told that step's text
  (`stepTailLine`); it counts as a No everywhere and puts the question on
  the Fix list. Not offered to a student who asked V for another language
  (the solutions are English), nor on written answers (MCQ first). Every
  tap is a `step_by_step` row (migration 0252), read on /dashboard/chat.
  Experiment `v-step-by-step`, read 2026-12-10.
- **Try it first before an explanation (owner, 2026-12-15; changes the 2026-10-20
  "explain straight away").** An Ask V tap on a bank question with nothing done
  to it gets "Want to have a go first? A hint might be all you need." and Give
  me a hint · Let me try first · Just explain, once per question per chat. The
  window makes the offer (no message used); the hint is "Give me a hint.",
  answered with get_question's first idea and no answer, then I'll try it now and
  Just explain. V itself still never asks hint-or-solution (rule 7). Switch
  `try_first` (0353), experiment `v-try-first`, V_LEARNING_LOOP.md step 6.
- **How did you get it? after a wrong pick (owner, 2026-12-15).** An Ask V tap
  on a bank question answered wrong (mock reviews included) asks for the
  working first, with I guessed · Just explain, once per question per chat.
  The window asks (no message used). The working is sent with `working: true`
  and V names the first step that went wrong, then explains from it. V itself
  still never asks for working (rule 7b): the window does. Switch `ask_first`
  (0354), experiment `v-ask-first`, V_LEARNING_LOOP.md step 6. Eval cases
  with working carry `asked_working: true` (a column since 0369).
- **V remembers the slip (owner, 2026-12-15).** V's answer to the working
  ends with a hidden `Slip: you ...` line, taken off and kept per topic
  (`v_slips`, 0355). A later wrong pick in that topic opens with a line built
  by code ("Last week, in <topic>, you ... Is it the same thing here?") with
  Yes, same · No, something else · Just explain · Forget this. Gone after a
  right answer in the topic (practice or a mock) or 30 days. Switch
  `remember_slip` (needs `ask_first`), experiment `v-remember-slip`. Eval
  cases: `ask_slip: true` asks for the Slip line on the working and
  `expect.slip` (`kept` or `none`) checks it; `asked_slip: "<slip>"` with
  message `Yes, same.` replays the reminder (all three columns since 0369).
  **A slip needs working (2026-12-23):** of the first 19 messages typed into
  "How did you get it?", 13 were requests ("In Marathi explain", "Short
  trick for average") and V named a slip on nearly all of them. V now writes
  `Slip: none` when the message does not say how they worked it out. One
  sentence in `tapTurnNote`, no code guard: a code guard cannot tell
  "I count only 13" from working. 19 cases (`seed.ts --out` then
  `v:eval -- --from`): before, 17 of 19 kept a slip and the integral's real
  working got none; after, 18 of 19 right, the one miss passing on 2 reruns.
- **How did you get it? on the card (owner, 2026-12-23).** V's ask-first
  question reached students only after a wrong pick AND an Ask V tap: 56
  times in 7 days, against 3,818 wrong bank answers. Now a wrong pick on a
  bank card can show the question under the answer ("You picked (X). How did
  you get it?", Tell V how · Not now), the last of the one line's moments
  (lib/questions/teachingMoment). Tell V how sends the same Ask V tap with
  `wrong: true` and `from: "card_line"`, so V's window asks as before and its
  `v_ask_first` events say where they came from. Once per question per
  student, ever (the shown row's dedupe key has no day). `ASK_FIRST_V_FACT`
  names the line and its buttons. The same day V's try card started passing
  `wrong`, so ask-first can reach it too. Switch `ask_how_card` (0371, needs
  `ask_first`), experiment `ask-how-line`. No new AI spend until a student
  types: step 2 of the no-dollars tutor plan. **Replaced 2026-12-26** (next).
- **How did you get it? as a box on the card (owner, 2026-12-26).** The line
  got 4.5% taps and lost 43% of those at V's second ask, and the solution had
  already opened. Now a signed-in wrong first pick on a bank MCQ holds the
  solution and the card asks itself (lib/questions/askBox): Calculation error ·
  Guessed · Didn't know (no AI call; each opens the solution with its line), a
  box with Send to V, and Show solution. The working goes to `/api/chat/typed`
  with `question.onCard` (no check line on that reply, `replyChecksOn`); V's
  reply shows on the card with Did that help? and Ask V more about this, which
  opens the window holding the exchange (`AskVDetail.carry`, `adoptCarried`).
  Same switch `ask_how_card`; experiment `ask-box-card`; events
  `surface_viewed` ask_box.
- **A message typed after an Ask V tap (owner, 2026-12-23).** When the
  window offers Try it first and the student types instead ("Bata bhai",
  "Ha", "Show graph properly"), the message still carries the tapped
  question, but V was told about it only for button messages, so it anchored
  on the chat's earlier question: from 2026-12-16, 44 of 95 such messages
  never had the tapped question looked up. Now `tapTurnNote` adds one
  sentence when the chat's last labelled question (`lastQuestionAbout`) is a
  different one and the message is not a reply: read it as about the tapped
  question unless it clearly asks about something else, look it up first,
  never answer from an earlier question, never show the id. 10 cases from
  real messages (`--from`, not saved): 2 of 10 before, 10 of 10 after.
  Readout `scripts/chat/tap-note-readout.sql`.
- **Checks as it goes (owner, 2026-12-23).** A good tutor stops after a step
  and asks; V only ever showed all the steps. Now, in an explanation of 3 or
  more steps (and under a hint), V may end its reply with hidden lines: a
  short question whose answer the NEXT step works out, the right answer and
  two likely wrong ones, each with a line on why it is wrong. Code
  (lib/chat/checkLine) takes the lines off the reply and refuses a check that
  is too long, has broken maths, repeats an option, or whose answer is
  already on screen (the opening line and the steps before it, or the hint).
  The steps then stop at a Quick check card (three buttons and Skip); a tap
  marks the right answer and the pick in words, shows the why line on a
  wrong pick, then lets the rest of the steps out. A wrong first pick puts
  the question on Review ("You missed a check in V's explanation"). The
  check is stored with the reply (`chat_interactions.reply_check`), the first
  tap wins (`check_pick`, `check_at`, POST /api/chat/check), and V's later
  turns are told how the check went. Signed-in students only. No reuse
  across students: only 15% of explained questions were asked about again,
  so a stored check would rarely be read twice. 8 real cases: 6 of 8 as
  labelled, the other two right on reading (a recall question with no check,
  and a check refused because the opening line gave its answer). Switch
  `check_as_it_goes` (0373), experiment `v-check-as-it-goes`, readout
  `scripts/chat/check-readout.sql`. A few more output tokens a reply, no new
  AI call: step 3 of the no-dollars tutor plan.
  **Where a Step by step set exists (0374, HSC 12 + CBSE 12 PCM), V reuses
  its checks:** V is shown the set's verified checks and writes "Check after
  N: stored K" to ask one instead of writing its own (`storedStepsNote`,
  `resolveStoredCheck`), so V and the card ask the same blind-checked check.
- **What V noticed about you (owner, 2026-12-22).** Home shows up to three
  lines built by code, never by the AI: a live slip, the same slip marked
  Fixed for 7 days, and Getting better (2+ past mistakes fixed in a chapter
  in 14 days). Each has Why? with the proof, including the student's own
  working, now kept beside the slip (`v_slips.working`, 0367). V is told
  about the card while it is on (`NOTICED_V_FACT`). Switch `noticed_card`,
  experiment `v-noticed`. No new AI spend: step 1 of the owner's
  "no dollars" tutor plan.
- **V knows what is on the screen, and never assumes (owner, 2026-12-31).** The
  tab remembers the question last answered. Opening V within 3 minutes of an
  answer adds one button, "Ask about the question I just answered"; V opens as
  before otherwise. "Why did I get it wrong?" is explained for that question,
  with Not this question under it; an unclear message gets "Is this what you
  are trying to look for?" once per question; anything else is just answered.
  The button, the question and the lists use no message. On a notes topic page
  V knows the topic, and reads its text only when asked about it. The rules are
  code, not AI (`lib/chat/onScreen.ts`). Switch `knows_screen` (0400),
  experiment `v-knows-screen`, readout `scripts/chat/knows-screen-readout.sql`.
- **Study with V (owner, 2026-12-31).** A lesson of 20 or 10 minutes at
  `/study` on a chapter where mistakes are waiting: Check, Learn, Practise, Fix,
  and one question on a later day. Offered on Home and by a button in V. The
  lesson itself makes no AI call and uses no message; a typed doubt does. V
  says a student can do something only after they got it right twice in
  practice. Rules in `lib/study/core.ts`; switch `study_lesson` (0401, needs
  Step by step on), experiment `study-with-v`, readout
  `scripts/chat/study-readout.sql`.
- **Parked:** withdrawn UPSC questions (V says the pick "is marked wrong"; 10
  such questions; re-raise only when the owner does); the mock result page
  being wider than a phone.

## 4. Testing: real conversations, replayed

**Cases** live in `v_eval_cases` (migration 0176), not in git, because they are
student messages and the repository is public. Each is one real message with
everything needed to replay it (page, signed in or not, the student's exams,
the question Ask V was tapped on, V's memory at the time, a Reply's context),
its job, the automatic checks it must pass (`expect`) and, in words, what a good
reply does (`good_reply`). `original_verdict` marks the reply V actually gave,
the baseline the framework started from.

**Every failure found becomes a case before it is fixed.** That is what stops
the next fix from undoing this one.

**Runner:** `npm run v:eval` replays every active case through
`lib/chat/answer.ts`, the same function the live route calls, with V's live
settings and the real model. What it cannot replay it stands in for, writing
nothing: a reveal is always allowed, a plan or a save stays in memory, the
student has no results yet. So a `reflect` case tests that V reads the
results, not what it says about them. `-- --case=<id start,...>`,
`-- --job=find`, `-- --limit=N`, `-- --label="..."`, `-- --dry`. About
$0.0005 a case, roughly $0.10 a run. In the week to 2026-10-22, test runs cost
$0.31 and students' answers $0.16, so test spend is watched too: before
merging, re-test a change on its own cases (`--case`, or `--job` for every job
the change can move); the whole set runs once a week, on Thursday, and that run
catches a regression in a job the change was not expected to touch.
**Why (owner, 2026-11-24):** running the whole set before every merge made the
test runs the spikes on the Anthropic Console. 26 Oct to 24 Nov: 4,283 cases
replayed (16 passes through a ~250-case suite, up to 3 a day), about 91M of
the month's 129M Haiku tokens and $2.54 against students' $1.53. Each case is
about 20k input tokens, the same as a student's answer.

**Checks** (`scripts/lib/vEval.ts`, spec `tests/v-eval.test.ts`): tools called
or not, tappable links, wording that must or must not appear, length, plus
three on every case (a reply at all, no markdown link, no em dash). `judge: true`
asks a person to read the reply (is the explanation right, the tone kind).

**Marking** is done in a Claude Code session reading the run's report
(`generated-papers/v-eval/`, gitignored), never by a paid grader model (owner,
2026-10-22). Marks go back with `npm run v:eval:mark -- <marks.json>`, which
prints the score per job.

**Adding cases:** label messages in a JSON file kept OUT of the repo, then
`npm run v:eval:seed -- <file>` (dry run) and `-- <file> --apply`. The script
reads everything else from the stored row.

## 5. How a change is made

1. Name the job and the cases that show the problem (add them if missing).
2. Change `facts.ts` or a tool.
3. `npm run v:eval -- --case=<ids>` (or `--job=<job>`) while working and once
   more before merging. Not the whole set: that is Thursday's run.
4. Read the report: no case that passed before may now fail without a reason
   written down; mark the `judge` cases.
5. Ship, and say in the commit which job and cases it moved.

## 6. Build order

1. **This framework** (2026-10-22): spec, cases, runner, baseline score. V's
   behaviour unchanged.
2. **`explain_concept`:** a tool that searches question text, then /notes; then
   rung 3, labelled. Measured against the baseline.
3. **`facts.ts` rewritten by job**, each rule pointing at the cases that justify
   it; the pending fixes from the 2026-10-22 review go through the test loop.
4. **The learning loop** (2026-11-10, planned, not built): V sees whether its
   explanation worked and remembers the student. Audit, baseline and build
   order in [V_LEARNING_LOOP.md](V_LEARNING_LOOP.md).
5. **The tutor** (2026-11-11, vision agreed; step 1 built 2026-11-12): the step ladder in
   section 0, one step at a time.

## 7. The weekly review (Thursdays, first 2026-10-29)

1. **Scorecard of last week's real chats:** messages and people, the share per
   job, failures by kind (false not-found, ungrounded, wrong, refused something
   answerable, made-up apology), thumbs, and practice within 30 minutes of a
   reply. Read-only, free.
1a. **Gap list:** `npm run v:denials` (2026-11-27): the week's replies where V
   denied a feature or said it had no information about the product
   (`scripts/lib/vDenials.ts`). Each real one is a fact V lacks: add it (a
   `V_FACT` beside the code it describes where there is one, else
   `facts.ts`) and make the message a case. About half the hits are true or
   off-topic (a "no" to a pass length we do not sell, a physics "there is no
   buoyancy"); read, do not count. On its first run it found 23 in 30 days,
   ~11 of them real gaps.
2. **New failures become cases** (`v:eval:seed`).
2a. **Follow-up line:** `npm run v:followups`: the share of V's replies the
   student followed up within 30 minutes, a week at a time (repeat Ask V taps
   on the same question left out). The owner's measure of V as a study partner.
2b. **Verified learning:** `npm run v:learning` (2026-11-10, V_LEARNING_LOOP.md).
   A NEED is a graded miss, or an Ask V explanation of a bank question; it is
   VERIFIED when the same student gets a DIFFERENT question in the same
   subtopic right within 7 days. Counted per week by student and by need, each
   student once; one need per student, question and India day. Graded answers
   are bank, board, guide and daily taps, V's try card, the drill and mock
   picks; self-marks are left out (nobody checked them). Beside each week, the
   student's accuracy on other questions in that subtopic in the 30 days
   before the week against the 7 days after their first need: a check on
   "they already knew it", thin while few students have a history there. A
   week stays open 7 days after it ends. Staff left out. Baseline 2026-11-10:
   after a miss 54-57% of students; after an Ask V explanation 26-43%.
3. **Cost line:** `npm run v:cost`: cost per answer over the last 7 days
   against the 7 before (flagged above a 20% rise, once both weeks have 20+
   answers), and what the week's test runs cost. A flagged rise is looked into
   before any new change.
4. **Pick at most one or two changes** for the week, by job.
5. **Test and ship** as in section 5.
6. **Note the outcome here** in the log below, one line.

### Log

- 2026-10-22: framework agreed; decisions A (own knowledge for concepts,
  labelled) and B (buttons only) made. 192 cases from every message students
  had typed (4 inactive: the row never recorded the question tapped, and 3
  depend on a day's free answers). **Baseline run a605009e: 153 of 185 pass
  (83%), $0.08.** By job: find 35/41 · explain_question 46/54 ·
  explain_concept 5/12 · practise 2/4 · plan 31/33 · reflect 3/3 · help 15/22
  · chat 16/16. Every stored-solution explanation read was right. The failures
  cluster in: no answer to a concept or derivation (step 2); false "not found"
  or the wrong exam for a Maharashtra student; the app ("add to home screen")
  and homework facts; V pointing at "Build a practice test" for a test;
  withdrawn UPSC questions (parked); a made-up apology after "??".
- 2026-10-22, step 2 built: `explain_concept` (bank model answers, then notes
  concept cards, then a labelled general explanation), rule 7a, and rules 7
  and 9 adjusted (a written question without options and a word to define
  are concepts; a topic name alone is still a chapter search). **Run ad54f6ec:
  167 of 185 pass (90%), was 153 (83%).** explain_concept 12/12 (was 5/12);
  no job below its baseline. The search first read ~80,000 buffers per call
  (2 s): 0178 made it GIN-first, ~3,500 buffers. Open for the owner: questions
  with no stored solution (rule 7 forbids V's own working, so V cannot explain
  them); and explain_concept once answered a "how do I study X" ask with a
  lecture (watch it in the weekly review).
- 2026-10-23: the "General explanation (not from our question bank):" opening
  line dropped (owner: it adds no value to the student); the permission to
  explain a concept from V's own knowledge when the bank and notes have nothing
  is unchanged. Run 21b31d5a: explain_concept 12/12, every reply read; new case
  711820ea (Hemant's "why cos c is 0", a follow-up that had opened with the
  label) passes. Same day: the 1-hour prompt cache, `--case`, and the cost line
  (`npm run v:cost`); Message Batches tried for test runs and dropped (dearer).
- 2026-10-23: a new reply grows in its bubble a line at a time (owner: one
  block is heavy to take in; it is how students read chats). Pure core
  `lib/chat/reveal.ts`; a tap shows the rest; reduced motion shows it whole;
  replies from history show whole. Judged on follow-up questions (growth
  experiment `v-reveal`): 48% of AI replies followed up within 30 minutes
  before it (111 of 233, 15 to 23 Oct). Thumbs are too few to read.
- 2026-10-23: an Ask V tap on a notes question stores which one it was
  (`asked_notes_item`, migration 0181), and V's memory labels it like a bank
  question's id. Two taps on two notes questions had sent the identical
  "Explain this question." unlabelled, and V apologised that its first reply
  "explained a different problem". The same key rebuilds the card above the
  tap and lets the runner replay notes taps. Case cd661fa2 (Mx Amit's second
  tap, its memory labelled as V now sees it): no apology in 2 runs.
- 2026-10-23: "Did you understand? Yes / No" replaces the thumbs under
  explanations (a reply that used explain_question or explain_concept, or
  answered a No); other replies keep the thumbs. Yes shows "Great!"; No sends
  "I didn't understand. Please explain it more simply." and V explains again
  in smaller steps (rule 7), then asks again. Kept per reply (migration 0182).
  Read weekly: the share of explanations understood, and of No turned into
  Yes. Case 76a45899 (a No after a real explanation): simpler and the same
  answer in 2 runs.
- 2026-10-23: V says "the solution" and "the answer", never "stored" (owner:
  "why not just soln?"). The word was ours, in rule 7 and the tools' labels,
  and V repeated it in 39 of 218 replies. Every case now fails a reply that
  says it. Run da51bf83 (explain_question): 55 of 57 clean; the 2 that said it
  copied it from V's older replies in their memory.
- 2026-10-23: V reports a slip in OUR solution (`report_solution_issue`):
  a typo or a wrong step while the answer is right becomes a question report
  ("V, while explaining: ...", category incorrect-solution, one open per
  question, migration 0183) for /dashboard/reports, and the student gets the
  correct working plus at most one short line. Trigger: a JEE solution listed
  -1 twice and V told only that student. Run 1757d4e4 (57 explanations): one
  report, and it was right (q2 written as +4, not -4, with the direction also
  flipped; the answer stands); none on a correct solution.
- 2026-10-24: on notes questions V just explains: nothing about where the
  question comes from or what it lacks, and Report only when the student says
  the answer is wrong (Soham: "This is a notes item, so I can't use the stored
  solution steps", then Report unasked). Case 3417df59: clean in 2 runs. The
  root cause, questions with only an answer, goes to the solutions backfill
  (`SOLUTIONS_BACKFILL_SPEC.md`).
- 2026-10-27: the "Plan my week" button became "How's my progress" (owner). 20
  students tapped the plan button in a week, but 5 of the 63 chapter days in
  their plans were done and one asked to see a plan again. The card is built
  from the student's numbers by `lib/chat/progressCard.ts` with no model call
  (so no v:eval case moves: V's text is not involved), its own switch at
  /dashboard/chat (0191). Typed plan asks still reach `plan_week`. Growth
  experiment `v-progress`.
- 2026-11-07: gaps from the first review since 10-27 (V's tone and explanations
  unchanged, owner: "keep it that way"). (1) A second Ask V tap on a question V
  already explained in the session reopens that explanation, no new answer
  (`explainedTap`): 104 of 440 taps were the same student re-tapping the same
  question within a minute. (2) Follow-ups are counted without those repeats
  (`npm run v:followups`); counted, they had held the share at 48%; without
  them it is 39% before the reveal and 36%, 35%, 27% over the last three
  weeks, while Ask V taps grew to most messages. (3) V answers "is there an
  app?" with Add to Home screen (10 asks since October). (4) "maths" finds
  Quantitative Aptitude (SSC) and Numerical Ability (AFCAT). Run d7a3b608: the
  3 app cases that failed now pass, plus 2 new cases (bbae8896, 82b9f130), 5/5
  read, $0.0096.
- 2026-11-07: Premium Pass holders may ask V 50 messages an hour, everyone
  else 5 (owner; migration 0226, `lib/chat/hourlyLimit.ts`). The ₹199
  Practice Pass keeps V's explanations (it promises unlimited answers). At the
  limit V says when to ask again in its own bubble, and a free student gets the
  Premium card; a Practice holder only the line, until an upgrade price exists
  (owner: prorated by days left, to think through). Stopped messages are now
  kept (`hourly_limit`). No change to V's text, so no v:eval case moves.
  Growth experiment `v-premium-hourly`.
- 2026-11-10: "Price" and "How to buy" (two students, 2026-11-09) each got a
  paragraph of free limits and no way to buy, because rule 6 said to lead
  with what is free. Rule 6 now gives each pass's price and length, then the
  steps (open /pricing, sign in, tap Buy, pay by UPI, card or netbanking),
  even when unsure they mean our pass; "what is free" (6b) and "which pass"
  (6c) keep their own answers. V had also been told free accounts get "5
  whole past-paper downloads a day": that is the pass holders' cap (0137); a
  free account gets one free paper with its key and one free formula sheet.
  Full run a11e8f22 188/204; the pricing cases 5/5 after the last edit (run
  9f0beac5). "Notes for cbse" (7ab00300) failed on the branch and once on
  main too: 9 of 19 runs ever, a coin flip, not this change. The two new
  messages are not cases yet: seeding writes to production and was not run.
- 2026-11-11: a tap on a notes practice question could make V explain a
  DIFFERENT question. One real chat: the student asked V about a mock's
  trigonometry question, then 45 minutes later tapped Ask V on a definite
  integral in the notes; V called `explain_question` with the old question's
  id and explained the trigonometry one (1 of 25 notes taps in 30 days). A
  bank tap was already pinned in code (2026-11-08); a notes tap now is too
  (`notesTappedFrom`, `lib/chat/questionToolSet.ts`): when its question and
  solution loaded, the three question tools answer "explain the one at the
  end of your instructions" instead of looking anything up. Replayed 4 times
  through V: 4/4 explained the integral, none mentioned the old question.
  Full run 1f78474b 210/220. "??" after an explanation (494dbce4) fails about
  3 runs in 4 on main as well (V calls its earlier reply a mistake and echoes
  "stored" from the old reply in the history): a separate slip, not this
  change.
- 2026-11-15: the "Your day" card (owner, migration 0262): the first time a
  student opens V on a new India day, a card stands in for the greeting (last
  day, fixes, chapters moved up, one step for today), with a dot on V's
  button. Built from numbers, no model call, so no v:eval case moves. How's my
  progress kept (31 openers, 55% next step, 7 on a second day). Growth
  experiment `v-day-card`.
- 2026-11-11: vision agreed (section 0): V becomes like a live human tutor,
  done when the student can solve a new one alone (verified learning), in tiny
  steps; any rule in section 3 may be revisited with the owner's OK. New job
  `tutor` (not built). Next: a mockup of step 1, "Teach me step by step".
- 2026-11-16: review of every V reply of 14 days (659 messages, 168 students).
  Every explanation that reached a student was right against the key; the
  wrong ones were wrong-QUESTION explanations, none since the 11-11 pin.
  Owner kept the 5-an-hour cap and the 15-a-day wall as they are. Shipped:
  (1) a typed numeric question or "how?" is worked out in full with the
  answer (rule 7b; "5P3 = 60, how?" had got "try it yourself"); (2) V is told
  a question's board-paper marks and the other papers that asked it, and
  paper_repeats counts a past paper's repeats; (3) notes taps and pinned taps
  count as explanations, so they ask "Did you understand?" and a repeat tap
  reopens them. Full run c899afcb 205/220: b4c50ae1 still encodes the old 7b
  (expects no 7%) and bc8c0da3 expects "no CLAT" (live since 11-11); the
  other new failures pass on rerun (run 7ea48498, 5/5). Invented apologies
  ("correct my earlier reply") are rare since 11-08 but not gone: 2 in a week.
- 2026-11-27: V knowledge gaps. A Practice Pass holder asked about the ₹300
  /pricing showed them for Premium (their upgrade price); V said "PYQ Vault
  has no ₹300 pass" and warned them not to pay anyone. In 30 days V had
  denied or "had no information" about 8 real features. Shipped: rule 1a
  (a fact V lacks is never a "no", save PASSES ON SALE and EXAMS), rule 6d (a
  lower price is the student's own), THEIR PASS in the tail
  (`lib/chat/ownPass.ts`, checkout's own upgrade price), and V_FACT sentences
  beside the billing code (upgrade, Vault Points, invites, renewal), plus the
  gap list (step 1a). 8 new cases; run b9750dc5 11/11 on the touched cases.
  The replay cannot carry a student's pass, so the exact ₹300 was checked by
  hand with a made-up Practice Pass: V quoted ₹300 and the same end date.
- 2026-12-21: review of every V chat of 14 days (1,323 chats, 716 signed-in
  students; flagged ones read by hand). Working: explanations (none against
  the key), the Learn card (41% open a lesson within 15 min), the free-answer
  wall (182 hit it, 10 paid, 18 trials). Open, in the owner's order: false
  "not found" from the chapter search (every word must be in the name;
  biggest chapter wins), unchecked counts and links, "No" answers 41 of 96,
  language asks, boards with no Top 10, the hourly cap mid-lesson. Shipped:
  the sign-in reply to a signed-out visitor carries a Sign in button, and
  "Teach me a chapter" tapped once sign-in is needed shows it at once with
  nothing sent (58 walls, up to 4 in a row in one chat). No change to V's
  text, so no v:eval case moves.
- 2026-12-21 (second): the chapter search's false "not found". Of 33
  searches that found nothing in 14 days, about 17 were chapters we have.
  Now: a plural matches ("lines and planes"), maths and mathematics are one
  whole word, a few spellings are one (mediaeval), "diagrams" is filler,
  physics/chemistry/biology find a subject called Science, other names are
  tried when the words find nothing (GOC, para jumbles, modern physics), a
  chapter named exactly what was asked comes first (HSC 12 "Thermodynamics"
  is Physics), the page's subject breaks a tie, and inside a named exam the
  closest chapters are offered when none has every word: a distinctive word
  must be in the chapter's own name (a word in a topic alone found Acids,
  Bases and Salts for "water resources"). find_chapters' result says
  "Closest matches"; chapter_overview asks when the top two are level.
  Replayed on all 392 distinct searches of the 14 days: 36 changed, each
  read by hand. No change to V's own rules, so no v:eval case moves.
- 2026-12-21 (third): V's facts gain each exam's years, and its tool results
  are kept in full. In 14 days V told a student "SSC CGL has only 2025"
  (it has 2023-2026) and named Kannada as a question language (none exists):
  V's facts carried no years, and the languages rule did not say which
  languages do not exist. Each exam line now says "past questions from
  2023-2026" (public_pyq_year_counts through the day-cached
  getPyqYearRows; the eval runner reads it uncached, outside Next), the
  EXAMS section says to give those years and never others, and rule 10a
  says no other language is offered. Separately, a logged tool's result was
  kept at 300 characters, too short to tell later whether a count or link
  in a reply came from a tool. Migration 0363 adds chat_interactions.
  tool_results (up to 10 results of 2,000 characters, capped at 32 KB),
  written beside tool_calls; tool_calls stays small because every typed
  message and every chat open read it. Cases 54b37f84 (years) and 438f5775
  (Kannada) added; the help job passed 48/49 (the one miss, a price question,
  passed on a re-run), both new cases read right by hand.
- 2026-12-21 (fourth): a question that disagrees with its solution is reported.
  In a month V spotted the stem and the solution disagreeing in 6 chats on 5
  questions and filed nothing. 3 were printed misprints the solution's opening
  note already explains (JEE's a18/a78); 2 were not: a stray space read
  "f'(1) = 2g'(1) = 4" as "f'(1) = 2, g'(1) = 4" (V told the student no option
  fits), and a pasted question read n/sqrt2 where ours says n/2.
  report_solution_issue gains kind "mismatch" (files as typo or formatting,
  "the question and its solution disagree: ..."); a solution opening with a
  note (**Note:**, **Notice:**, [Textbook...], about 1,000 PUBLIC rows) files
  nothing, in code. Rule 7 gains the line, and "never say you passed something
  to the team unless you called the tool in this reply": the first run wrote
  "I've passed that to the team" with no call. Cases 32b7903c (reports, 3/3
  after the fix), 4361df38 (the paste, 1/3, unclear by design) and a32a221a
  (noted: claims no report). explain_question job 73/84, the 9 old failures
  the same on main, the rest dropped network calls.
- 2026-12-21 (fifth): chapter numbers, exam dates and facts V lacked (review
  items #8 and #9). Students ask for "chapter 6" or "2nd chapter" and V said it
  keeps no chapter numbers; now find_chapters takes chapter_number and puts the
  book's chapter first where the numbering is known (lib/chat/bookChapters.ts:
  32 hand-checked books, CBSE 10/11/12, HSC 12, MH 9/10/11; a prod-contract
  test checks every name is live). For any other book V lists the names and
  asks, never guessing from list order. New tool exam_dates reads the exam
  calendar and gives dates with day counts (V counted days itself before), and
  the tail now names today's date. Each chapter line and chapter card carries
  its /formula page; when a student asks a chapter card for more (formulas,
  kinds of questions, how to study) V answers that too in three lines. Facts
  added: changing the profile's exams (/account), notes as PDF, why the PYQs
  tab changed. Cases 78b6c5db, 3972d898 (dates), e19b449d, 17f49a9d, 1e0c14d3,
  5664423f, ee0eed1f (numbers), c15e1e48, 681aa87c, 48eaca10 (formulas),
  eda1a6db, bb6d3c33 (more than the card), a28b2035, 97ea1719, 216058e0
  (facts): 15/15 marked pass. Item #10 (requests that went live after V said
  no; 7 of 13 are live now) is parked.
- 2026-12-28: V shows a real drawing (show_diagram, `lib/chat/showDiagram.ts`,
  www only). About 30 asks in 45 days got a keyboard sketch, "I can't draw" or a
  /visuals page that does not exist. The tool looks for: the question's own
  printed figure (a solution's figure stays behind explain_question, which counts
  the free answer); then a notes picture or the answer figure of a past question
  that asked for that drawing (about 700 "draw a labelled diagram" answers on the
  board exams), the student's exam first, every topic word required, never across
  subjects. No full match: up to 6 close drawings are offered as `pick: <key>`,
  and V takes one or says `pick: none` (tested by Haiku agents playing V with the
  real prompt and tools, no API). None: a "Diagram wanted: ..." feature request in user_feedback, once
  per student, and V describes the drawing in words. The window reads what was
  shown from the tool's result (`shownDiagram`), so nothing new is stored and the
  history shows it too. The /visuals fact now lists only galleries that exist
  (5+ pictures, from the generated list). Next: V draws simple figures from
  numbers with our own code, only where this finds nothing.
- 2026-12-28: V draws a simple figure itself (`draw` on show_diagram,
  `lib/visuals/figure.ts`), only where the search above finds nothing, never in
  biology, geography, history or computer science. The tool's answer carries the
  format and the question's text, so an ordinary reply never pays for it. A figure
  whose labels or stated checks disagree with the drawing is refused; V corrects it
  once, then describes it in words and the request goes to the team. A question's
  own figure, or one with the student's own numbers (`own_numbers`), is not taken
  from a general picture: V picks one or draws. Tool rounds 3 to 4, and the last
  round must answer (`tool_choice` none), since a call there lost the reply. Tested
  by Haiku agents playing V, no API. Weekly read: `select left(c->>'result', 60),
  count(*) from chat_interactions, jsonb_array_elements(tool_calls) c where
  c->>'name' = 'show_diagram' and created_at > now() - interval '7 days' group by 1`
  ("Drawn by V", "Not drawn", "Shown", "We have no drawing").
- 2026-12-29: **V talks about passes, but only at two moments (owner).** At
  the day's free answers, for half of accounts (experiment `v-pass-talk`,
  `lib/chat/passTalk.ts`): what the student did today, that the pass on the
  card opens this question, and always a free way on (teach the chapter, or a
  hint). And when the STUDENT brings up a pass, for everyone on www (rule 6e):
  one suggestion with a reason, why there is a fee (servers, hosting, the people
  who build and check the site), the month and day figures as one payment spread
  out, their own Vault Points price, and what they did on an ended pass. Never in
  an explanation or ordinary chat, no repeat after a no, no hurry, fear, guilt
  or promise of marks. V had read our own card's "about ₹33 a month" as a
  discount. No switch: turning it off is a code change. Also: words V writes
  beside a tool call are kept, so a reply after send_feedback is never blank.
