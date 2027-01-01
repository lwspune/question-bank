# V+: the upgrade of V (spec, 2027-01-01)

**Status: Stages 4 to 6 are built (2027-01-01), nothing is switched on. Stages 7 and 8 wait for the owner's OK.**
V's own rules stay in [V_SPEC.md](V_SPEC.md); this file says only what V+ adds.

## 1. What V+ is

A student already uses V. V answers when asked. **V+ is the same V, which now also leads:** it decides
what to learn today, teaches it in short steps, checks it, brings it back a week later, and keeps a plan up
to the exam.

One tutor, not two. The student never has to choose between "Ask V" and "V+".

## 2. Where we are

| Stage | What | State on 2027-01-01 |
|---|---|---|
| 1 | Picks one idea a day from the student's own answers; recall, checks, questions | built |
| 2 | Teaches in short steps; reads the student's working (paid AI, off) | built; the AI part never run on a real reply |
| 3 | Remembers mistakes; plan up to the exam by days a week | built |
| 4 | V is V+ for a member and knows the plan | built, off |
| 5 | Ask at every step of a lesson | built, off |
| 6 | What they say changes the plan | built, off |
| - | Teaching steps for MHT-CET Maths: 563 ideas, 108 topics | built |
| - | Teaching steps for Physics and Chemistry | not started |

**The gap Stages 4 and 5 closed:** outside `/plus` the student got ordinary V, which did not know the plan, and
inside a lesson there was no way to ask a free question.

What is already joined: V+ reads the student's mock and practice answers, and questions answered in a V+
lesson count in their normal activity.

## 3. What the student sees

| Moment | V today | With V+ |
|---|---|---|
| Opens the site | "Your day" card | the same card, leading with today's lesson: "Today: the angle between two lines. About 15 minutes" |
| Taps Ask V on a question | an explanation | the same explanation; if V+ taught the idea, V says so; if it is weak, V offers "Teach me this now" |
| Says "I don't get vectors" | an explanation | an explanation, and "Shall I put this in your plan?" |
| Is inside a lesson | no V | an "Ask" box: V answers about this step, then the lesson goes on from the same step |
| Wants the whole picture | progress card | the plan: done, next, and what came back wrong |

**It always shows which one they have (owner, 2027-01-01).** One tutor, but a member sees "V+" everywhere:

| Place | Free student | Member |
|---|---|---|
| Ask button | Ask V | Ask V+ (same place, same size) |
| V's face | V | V with a small plus |
| Top of the chat window | V | V+, with today's idea under it |
| Something only V+ does (teach me this, add to plan) | not shown | carries the V+ mark |
| Header | - | V+ link to the lesson and plan |
| After the pass ends | V | V again, with one line saying V+ has ended |

The mark is the word and the plus sign, never colour alone. Old chats stay as they were. A free student meets
the V+ name only at the offer (Stage 8).

**Does not change:** the place of the Ask button, old chats, and everything V does for other students.
V is never made worse to sell V+.

## 4. Stages to build

Each stage is useful alone, has its own switch, and is shown to the owner before it is merged.

### Stage 4: V knows the plan
- V's student brief (`lib/chat/studentBrief.ts`, already sent with every message) gets a V+ part for
  members: today's idea, the last ideas taught, the ideas that came back wrong, the exam date and days a week.
  Written by code from stored answers, never by AI.
- "Teach me this now" under V's answer when the question's idea is weak and has teaching steps. It opens that
  lesson. An unfinished lesson is kept, not thrown away.
- The V+ name and mark for members in every place listed in section 3, with the V+ link in the header.
- **Cost:** a few more lines in each message V already sends. Measured in the trial before it is switched on.
- **Good when:** V's answers to members name the right idea and never a fact that is not in the brief (V's own
  test cases, run only after the owner allows the spend).

**Built 2027-01-01** (branch `feat/v-plus-in-v`, migration 0406: in the test database; goes to production
before the push, off until `in_v` is set for a member). Files: ARCHITECTURE.md, the V+ line. The round button
keeps V's face with a small plus. V's window shows the part of an idea's name before the colon.

**Tested for free first (owner, 2027-01-01).** A helper agent plays V+ on the exact prompts, no API:
`scripts/plus/trial.ts --replies=<dir>` (lessons) and `scripts/plus/chat-trial.ts` (Ask V+). Lessons: the wrong
line found in 9 of 9, none invented in the other 3, no answer given away. Chat: two faults found and fixed
("my plan" offered a second weekly plan; V+'s own links were not tappable). The agent is not the live model, so
this tests our wording, not the model: a short paid run comes before the switch. Run it after any change to
V+'s prompts.

**Build plan (from reading the code, 2027-01-01).** In this order, each with its tests first:

1. **Migration 0406.** `v_plus_members.in_v` (the switch, per member, off by default: never on `chat_settings`,
   where a missing column turns V off for everyone). `v_plus_lessons.paused_at`, with the one-open rule changed
   to "one open and not paused". New columns only, so the deployed app is not affected.
2. **Who is a member, in the browser.** One more field in the header's own answer (`/api/me/header`), read by
   `useViewerSession`. No second request, signed-out visitors ask for nothing, and cached pages stay cached.
   If the read fails the student sees plain V.
3. **The name and mark.** One small component used in `AskVButton`, the chat window's header, its loading
   frame, V's name above a reply and the round button. Exam circles keep "Ask V": that reply is public.
4. **V knows the plan.** `lib/plus/brief.ts`, pure: today's idea and why, lessons done this week, weeks to the
   exam, the last 3 ideas taught and how each stands now, ideas that came back wrong. Added to the brief the
   typed route already sends, under its 3-second limit and its 10-minute memory. Members get the whole brief
   whichever half of `v-student-brief` they are in, and are left out of that experiment's numbers.
5. **"Teach me this now".** After an explanation the window asks `/api/plus/idea?question=`: the question's
   idea, how it stands, and whether we have steps for it. The button shows only for a weak idea with steps.
   Worked out from stored answers, so it adds no AI cost.
6. **An unfinished lesson is kept.** Starting an asked lesson pauses the open one; finishing it brings the
   paused one back at the same step. One started more than 3 days ago is dropped, paused or not.
7. **The header link** to `/plus`, members only, and one fact so V can answer "what is V+?" for a member.

**Tests:** the brief never states a number it was not given; not a member = no mark, no link, no extra text in
the prompt; the button is absent for a known idea and for one without steps; pausing and coming back; two taps
at once make one lesson; the header answer without the table.
**Screens for the owner:** a question card, the chat window, the button under a reply, the header, and a lesson
after coming back: phone and computer, light and dark, a free student beside a member.
**Not run without a yes:** V's own test cases, which use the paid AI.

### Stage 5: ask inside a lesson
- An "Ask" box on every step. V gets the step, its correct answer and what the student picked. It stays on
  that step and cannot give away the next question.
- It replaces the two fixed "show your working" moments with one way to talk.
- Counts inside one daily limit shared with Ask V, so there is one number to explain.
- **Cost:** new AI use. Built and tested on made-up replies first, at no cost.

**Built 2027-01-01** (branch `feat/v-plus-ask`, migration 0407: in the test database; goes to production with
0406 before the push; off until `live` is set for a member). What was decided while building:

- **The page says where the student is; the server decides what may be said.** Five moments: a quick question,
  a teaching step, a question still open, missed twice, and a finished question. While an answer is hidden, V+
  is told to keep it, and every reply is checked before it is shown.
- **A quick question only finds out what they know**, so there V+ explains what is asked, never the idea.
- **Help before the first answer counts as help.** A right answer after it is half a proof, never "right first
  time", so the picture of what they know stays true.
- **One limit: 40 messages a day**, lessons and Ask V+ together, in place of V's hourly limit for members. Five
  replies a step, three when missed twice. The month's limit for all members stays $15.
- **Report** is on every step.
- **A picture under V+'s words, when one helps (owner, 2027-01-01).** Three judges, none of them the tutor that
  wants to draw:
  1. *Before:* every idea is marked helps, some or never by two reviewers who write no replies (581 ideas: they
     agreed on 515, the other 66 were settled by hand; 126 helps, 99 some, 356 never). `lib/plus/pictureMarks.ts`.
  2. *During:* V+ must say what the picture shows that its words do not. Our code drops a picture on a "never"
     idea, one with no reason, one that is not true to its own labels, a crowded one, one already on the screen,
     and one that carries the answer or the question's numbers while the answer is hidden. The words still go out.
     `lib/plus/picture.ts`. The owner's page shows each picture, its reason, or why it was dropped.
  3. *After:* `scripts/plus/pictures-readout.sql`: are they right more often after a reply with a picture? Read
     it at about 30 replies on each side, and re-mark ideas from it.
  Cost: an estimated 1 cent more a reply; the paid trial gives the real figure.

### Stage 6: what they say changes the plan
- When a student says they are stuck on an idea, V asks "Shall I put this in your plan?" One tap adds it.
  Never added silently.
- Only the idea and the day are stored, not their words.
- Two quick taps to remove anything from the plan.

**Built 2027-01-01** (branch `feat/v-plus-add-to-plan`, migration 0408: in the test database; goes to production
before the push; seen only by a member with `in_v` on). What was decided while building:

- **Our code decides when to ask, not the AI**, so it costs nothing: the message says they are stuck (English,
  Hindi, Marathi, or No under "Did you understand?"). The idea is the one behind the question V explained, else
  the topic V looked up. When more than three ideas could be meant, or none has teaching steps, it does not ask.
- **An idea they put in comes before all the others** and opens straight into teaching: they said they do not
  have it, so there is nothing to find out first. It leaves when a lesson on it has ended.
- **What they take out stays out until they put it back**, one idea or a whole chapter. The second tap says how
  many marks go with it. "You took out" on the plan page lists it all.
- **Not inside a lesson:** the idea there is already being taught.
- **V never says it changed the plan.** It is told that only the student's tap can.

### Stage 7: Physics and Chemistry
- The same short steps for MHT-CET Physics and Chemistry, by the same method: written, solved blind twice,
  drawings looked at one by one.
- No AI cost to students. It can run beside Stages 4 to 6.
- **Needed before anything is sold:** a CET student sits three subjects.

### Stage 8: offering V+
- **When:** at the moment the same idea goes wrong again, or after V explains it a second time. Not a banner,
  and not over an unread reply.
- **What they see:** their own facts ("You have got these 6 ideas wrong more than once"), then one real lesson
  free. The lesson is the advert.
- **Who pays and how much:** a new pass next to the Practice and Premium passes. Price set after the trial.
- **When it ends:** the student goes back to ordinary V. Progress, history and the finished plan stay visible;
  new lessons and plan changes stop. Said before they pay.
- No pressure: no streaks, no countdowns, no "you will fall behind".

### Later: voice
Parked until the written version is shown to work (the owner's spoken-lessons plan).

## 5. Order, and what must be true before the next step

1. **Push what is built** and try one lesson on a phone.
2. **Paid trial** of the reading-your-working part (about $1). Gives the real cost of a student a day.
3. **The first student uses V+ for 3 weeks.** Stage 4 goes in during this time.
4. **Read the result.** V+ goes on only if it works by the measures below.
5. Stages 5 and 6. Stage 7 beside them.
6. Stage 8, to a small group first.

## 6. How we know it works

Measured against the student's own earlier answers, not against other students.

| Measure | Why | Bar after 3 weeks |
|---|---|---|
| A taught idea still right 7 or more days later, on a question never seen | the only proof of learning | to be set from the first two weeks |
| New questions right on the first try | not from trying each option | up from their own start |
| Answers found by trying options one by one | the habit V+ was built to change | down |
| Lessons finished of lessons started | is it too long or too hard? | 7 in 10 |
| AI cost of a student a month | sets the price | known, no bar yet |

One student proves that it can work, not that it works for everyone. Before selling, repeat with about
10 students of different levels.

## 7. Risks

| Risk | What we do |
|---|---|
| Ordinary V gets worse for everyone | V+ parts load for members only; V's own tests run before each merge |
| Cost per student is too high | one daily limit; steps are written by us, not by AI; the price comes after the trial |
| V says something about the student that is not true | only facts built by code; a fact with no data is left out |
| It feels like homework | one idea a lesson; missed days are never counted or mentioned |
| A mistake in our steps | each was solved blind twice; "Report" on every step |
| Four steps an idea are not enough for hard questions | watch which ideas come back wrong, add steps there first |

## 8. Decisions for the owner

1. **Name.** DECIDED 2027-01-01: V+ is visible to members, so they always know which one they are using (section 3).
2. **Chats.** May V+ use what a student tells V? *Suggested: yes, only through the "put this in your plan?" tap.*
3. **Order.** Stage 7 (Physics, Chemistry) beside Stage 4, or after the 3 weeks? *Suggested: Stage 4 now,
   Stage 7 after the first two weeks, so what we learn goes into it.*
