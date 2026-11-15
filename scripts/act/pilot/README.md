# ACT Maths pilot (2026-11-15)

Twenty original practice questions for the ACT Mathematics test, written to see
whether we can make ACT content worth putting on intl.pyqvault.com. Nothing here
is in the database or on the site. Owner's choice of ACT and the reasons (fully
MCQ, our strongest subject, no reviewer cost): see the intl focus plan.

## What is here

| File | What it is |
|---|---|
| `topics.json` | Our own topic map of US high-school maths, in two groups ("preparing for higher math": number, algebra, functions, geometry, statistics; "integrating essential skills": rates and percentages, measurement, linear models). Written from general knowledge. |
| `questions.json` | The 20 questions in the bank's own format (`\( \)` maths, money as `\$`): topic, modeling flag, difficulty guess, four options, key, and a solution that names the trap behind the main wrong options. |
| `check.py` | `python scripts/act/pilot/check.py`: structure (4 distinct options, 5 keys per letter, numeric options in ascending order), rendering (no bare `$`, balanced `\( \)`), and an **independent recomputation of every answer** with sympy, which must equal the keyed option. |

Spread: 13 "higher math" + 7 "essential skills"; 6 easy, 9 moderate, 5 hard; 7 modeling.

## What the check proves, and what it does not

The checker works each answer out again from the question's numbers and compares
it with the key; changing a key or an option makes it fail (tested). It does NOT
read the question's wording: it carries its own copy of the numbers, so a typo
in a stem (say "6 blue" written "7 blue") would pass. A person reading the 20
stems against their solutions is still the last check.

## Copyright rules these were written under

- No ACT material was opened or used as a model: no official practice test,
  prep book, online prep, or past paper. The topic map is general knowledge of
  the US maths curriculum, and the exam's shape (45 questions, 4 options,
  calculator allowed) is public fact.
- No competitor's questions (Kaplan, Magoosh, UWorld, PrepScholar and others),
  no exam-recall posts.
- Numbers, names and situations are invented. The questions are ordinary
  school-maths computations, so similar textbook exercises exist; none was
  copied, and no web search for published matches was run (MCAT did one,
  because its passages are distinctive prose; these are not).
- On the site: "ACT®" names the exam only to describe what we cover, with a
  not-affiliated footnote and no ACT logo; never "official".

## Not done yet (the owner decides)

- Whether ACT goes on intl.pyqvault.com at all: registry entry (`site: "intl"`,
  its own pass scope), a chapter map, and then about 300 questions and two full
  45-question practice tests.
- The real test letters options A-D on odd questions and F-J on even ones; we
  use A-D throughout.
- Difficulty: these lean easy to moderate. The real test's last questions
  (logarithms, trigonometry, matrices, sequences) need more weight in Phase 1.
