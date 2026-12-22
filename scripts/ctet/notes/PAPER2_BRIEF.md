# CTET Paper II /notes (Maths, Science, Social Studies, English, Hindi): the chapter agent's brief

Written 2026-12-22 (owner: notes wave 2; CTET Paper II has about 105 visitors in 14 days and only the
CDP notes; up to 10 agents, no push). **Read `scripts/ctet/notes/NOTES_BRIEF.md` first and follow
ALL of it** (it was written for CDP); this file lists only where the Paper II subjects differ, and
where they disagree THIS file wins. Also read `scripts/notes-pipeline/WAVE2_AGENT_TASK.md`.

## What is different

- **One paper, not two.** These notes are registered under `CTET Paper II` only. Every row in your
  dump is a Paper II row; feature any of them (not "a Paper I row"). The tag map's `"exam"` is
  `"CTET Paper II"`. You own the whole chapter, `chapter.ts` included.
- **Sittings:** August 2023, January 2024, July 2024, December 2024 (14 Dec and 15 Dec) and three of
  2026 (7 Feb, 8 Feb, 1 Mar). The `.md` dump carries each row's sitting. Count from the dump.
- **Names** (your task message gives the exact prefix, CONST and slug):

| Subject (DB) | Route | Title suffix | Page prefix | CONST |
|---|---|---|---|---|
| Mathematics | `ctet-paper-2-maths` | "CTET Paper II Maths" | `c2m-<code>` | `C2_MA_<CODE>` |
| Science | `ctet-paper-2-science` | "CTET Paper II Science" | `c2s-<code>` | `C2_SC_<CODE>` |
| Social Studies | `ctet-paper-2-social-studies` | "CTET Paper II Social Studies" | `c2x-<code>` | `C2_SS_<CODE>` |
| English Language | `ctet-paper-2-english` | "CTET Paper II English" | `c2e-<code>` | `C2_EN_<CODE>` |
| Hindi Language | `ctet-paper-2-hindi` | "CTET Paper II Hindi" | `c2h-<code>` | `C2_HI_<CODE>` |

  Page slug `<prefix>-<word>`, file `<word>.ts`, export `<CONST>_<WORD>_NOTE`, chapter export
  `<CONST>_CHAPTER`, concepts `<cprefix><2 letters of word>-<name>`. `title` = "<chapter name>:
  <title suffix>".
- **Content chapters** (Number System, Algebra, Geometry, Mensuration, Data Handling; The World of the
  Living, Materials, Natural Phenomena, Moving Things, Natural Resources, How Things Work; History,
  Geography, Social and Political Life): the syllabus is the NCERT Class 6 to 8 books, at
  `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\NCERT\Books\<6th|7th|8th>\<Maths | Science |
  History | Geography | Polity>\`. Read them; state only what they state. Maths concepts are
  `kind: "formula"` with a `formula` box and an authored worked example; Science and Social Studies
  are mostly `kind: "reference"` tables of facts, with `kind: "formula"` for a method or a relation.
  Model for depth: CBSE Class 10 notes of the nearest chapter, written down to a Class 6 to 8 level;
  format as the CDP notes.
- **Pedagogy chapters** (Pedagogy of Mathematics / Science / Social Studies / Language Development):
  the CDP notes are the exact model (classroom situations, the best teacher action, named ideas:
  van Hiele levels, inquiry and the 5E steps, NCF 2005 and NCF-SE 2023 points, CCE, the four language
  skills, the acquisition versus learning distinction, remedial teaching). CTET's distractors follow
  the CDP pattern (blame, drill, rote, "only the teacher"): teach it as traps.
- **Reading Comprehension** (English and Hindi): passage sets and poems. Teach HOW to answer (main
  idea, word meaning in context, the figure of speech, the grammar item set on the passage, the
  poet's tone), one method concept each. Feature at most ONE question per passage; quote a line at
  most, never a whole passage.
- **Hindi is written in Hindi.** The Hindi Language chapters' pages (every field the student reads:
  title, definitions, examples, reps, traps, intro) are in Hindi, in simple standard Hindi
  (Devanagari), with Hindi terms the paper uses (बोध, व्याकरण, भाषा अर्जन, उपचारात्मक शिक्षण).
  Slugs, concept slugs and exports stay in English letters. Model for Hindi notes:
  `src/app/notes/rms-cet-9-hindi/`. The English rule against dashes applies to Hindi too.
- **Big chapters** (100 to 240 rows): place rows on concepts with a small script keyed on each row's
  subtopic and words in the stem; read the stems a rule does not place cleanly. Every row is tagged.
