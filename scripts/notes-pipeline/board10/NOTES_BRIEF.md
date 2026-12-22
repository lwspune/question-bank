# Board /notes (Bihar, Karnataka and Rajasthan Class 10): what differs from MP Board Class 10

Written 2026-12-22 (owner: notes for the three Class 10 state boards with the most visitors and no
notes, all three subjects, up to 10 agents, no push). **Read `scripts/notes-pipeline/cbse/NOTES_BRIEF.md`,
`scripts/notes-pipeline/up/NOTES_BRIEF.md` (including its "UP Board Class 10" section) and
`scripts/notes-pipeline/mp10/NOTES_BRIEF.md` first and follow all three.** This file lists only where
these boards differ; where they disagree THIS file wins.

## Exams, names, prefixes

| Board | DB exam | Routes | Title suffix | Prefixes | CONST |
|---|---|---|---|---|---|
| Bihar | `Bihar Board Class 10` | `bihar-10-science`, `bihar-10-maths`, `bihar-10-social-science` | "Bihar Board Class 10 Science / Maths / Social Science" | `bts-` `btm-` `btx-` | `BT_SC_` `BT_MA_` `BT_SS_` |
| Karnataka | `Karnataka SSLC` | `karnataka-10-science`, `-maths`, `-social-science` | "Karnataka SSLC Science / Maths / Social Science" | `kts-` `ktm-` `ktx-` | `KT_SC_` `KT_MA_` `KT_SS_` |
| Rajasthan | `Rajasthan Board Class 10` | `rajasthan-10-science`, `-maths`, `-social-science` | "Rajasthan Board Class 10 Science / Maths / Social Science" | `rts-` `rtm-` `rtx-` | `RT_SC_` `RT_MA_` `RT_SS_` |

`title` is "<chapter name>: <title suffix>"; the tag map's `"exam"` is the DB exam. Your task message
gives the page prefix (`<stem>-<code>`), concept prefix (`<stem><code>`) and CONST. Write for a
Class 10 student: short sentences, simple words.

## The model and the source

- **Science and Maths (NCERT chapters):** MP Board Class 10 (`src/app/notes/mp-10-<subject>/<slug>/`)
  is the nearest model, UP Board Class 10 and CBSE Class 10 the next. Other agents are writing the
  other two boards' page of the same chapter right now. **Write every definition, example,
  self-check, rep and trap fresh, with new numbers, new compounds and new organisms.** Never reuse a
  slug. NCERT Class X books: `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\NCERT\Books\10th\<Science
  | Maths>\NN. <Chapter>.pdf`.
- **Pre-2023 chapters** (Periodic Classification of Elements, Sources of Energy, Management of
  Natural Resources): the rationalised NCERT book dropped them; these boards still ask them. A model
  for Periodic Classification is `src/app/notes/mh-ssc-10-science-1/periodic-classification-of-elements/`.
  Teach from the rows and standard Class 10 facts you are sure of; say in the intro which years asked
  the chapter and that the present NCERT book drops it.
- **Social Science, NCERT chapters** (all Rajasthan chapters; most Bihar ones): the model is MP Board
  Class 10 Social Science (`src/app/notes/mp-10-social-science/<slug>/`), the only SST notes on the
  site. The NCERT Class X books: `...\Books\10th\<History | Geography | Polity | Economics>\NN. <Chapter>.pdf`.
  Read the book; state only what it states. Dates, names and figures are the commonest wrong facts.
- **Social Science, board-only chapters with NO book on disk:** Bihar's own (Disaster Management,
  State and National Income, Geography of Bihar, Our Financial Institutions, Socialism and Communism,
  Nationalist Movement in Indo-China, Urbanisation and Urban Life, Popular Struggles and Movements) and
  ALL of Karnataka's Social Science (KTBS's own book: History, Political Science, Sociology,
  Geography, Economics, Business Studies). Teach from the rows, their model answers and standard facts
  you are certain of (the old NCERT chapters these come from, the Constitution, RBI basics). Never
  invent a figure, a date or a name: if you are not sure, leave it out and list it in the report
  under "facts not confirmed". Keep these pages shorter rather than padded.

## The papers (count years and formats from YOUR dump with a script)

- **Bihar (BSEB Matric, 2024 to 2026, one set a year):** Section A is MCQs on an OMR sheet, "answer
  any half" (Science and Social Science 80 printed, Maths 100); Section B short and long answers,
  "answer any N". Q# carries the section (`A12`, `B5`). Most rows are MCQs: teach the facts and the
  option traps the MCQs set, and lay out a written answer for the Section B rows.
- **Karnataka (KSEAB SSLC Exam 1, 2023 to 2026, Set A):** 80 marks, 38 questions under Roman
  sections by marks; Q1 to Q8 MCQs (Science: three parts A Physics, B Chemistry, C Biology, each with
  its own MCQs); 1, 2, 3, 4 and 5 mark answers, some with an internal OR (its own row, `25 (OR)`).
- **Rajasthan (RBSE Secondary, 2023 to 2026):** 80 marks, Sections A to D, every question compulsory.
  Section A: MCQs, fill in the blanks and very short answers of 1 mark, each part its own row; then 2,
  3 and 4 mark answers, the later ones with an OR.
- No assertion-reason, no case study unless your dump has one: do not teach either otherwise.

## Answers

None of the three boards publishes a key. Every answer is ours (MCQs solved twice; Bihar scans
carry a reader's pen ticks as a second reading). Solve EVERY row first and list each difference with
your working and confidence (HIGH / MED / LOW). A solution that opens with **Note:** is deliberate.
A key or answer change is never yours to make: report it.

## Counts and the intro

The intro's first sentence states the bank fact: the total questions, all from <board> Class 10
papers of <years> (check the years in your dump). `whyItMatters` gives the page's count and what the
paper asked, with years.

## Workspace

Up to twenty agents write in the same `generated-papers/` folder, each on its own prefix. Keep tool
output small. Typecheck only your own files.
