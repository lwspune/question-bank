# Repeat review brief (MPSC: every exam, prelims and mains)

The rules for finding what MPSC asked again, for the homework plans and Top 10 PYQs of the
MPSC exams (2026-12-07). It joins the SSC GK brief (`REVIEW_BRIEF_SSC_GK.md`, what counts as a
GK repeat) with the CDS GAT one (`REVIEW_BRIEF_CDS_GAT.md`, for English and the language
sections). Read the SSC GK brief's "What to find" and "Output" first: everything there holds,
with the differences below. The first full review was done by hand by the main session (owner,
2026-12-07).

## Sittings

A sitting is one MPSC paper, named by its stored note: `Group B (STI) · 29 Jan 2017`,
`GS Paper I · 1 Dec 2024`, `ASO Mains 2013 · 15 Feb 2014` (`mpscSittingLabel` in
lib/homework/sittings.ts). Group B & C held up to six papers a year (post-wise papers before
2017, Group B and Group C apart after), so two papers of one year are two sittings. Count
repeats within ONE exam row only: never across exams (a State Services question that Group B
asked again is not a repeat in either plan).

The 2009 ASO and STI Mains were one joint paper stored under both exams; within each exam it is
one sitting.

## Prelims GS (History, Geography, Polity, Economics, General Science, Environment)

MPSC asks the same fact again in new words, as SSC does: the founder of a society, the Article
on a provision, the river a dam stands on, the district of a hill station. A statements item
repeats only when the statements test the same facts. Maharashtra facts (its rivers, forts,
reformers, districts) recur most. Rows are stored in English with Marathi as a translation: read
the English. A `notice` heading a solution means MPSC's key is doubtful; group it like any other.

**Current Affairs is not reviewed** (old news is not set as homework), as for SSC and CDS.

## Reasoning, aptitude and CSAT

A standard task with fresh numbers is a TYPE, never a repeat: a number series, a blood relation,
a clock angle, a coding rule, a profit and loss sum. A repeat needs the same numbers or the same
figure. CSAT comprehension: a passage and its questions are one slot (prep.ts keeps them
together); two different passages are never a repeat, and comprehension rarely has types beyond
"main idea of a passage". Decision Making items are situations scored per option: a type only
when the same situation comes back.

## Marathi and English (language sections and the Mains booklets)

Grammar asks the same TASK on fresh words: the सामासिक शब्द of a given compound, the प्रयोग of a
given sentence, the synonym of a given word, the correct spelling, the voice of a sentence. Those
are TYPES, and they are the backbone of these plans; keep each narrow (one grammar operation,
one worked example teaches every member). A repeat is the same word or the same sentence asked
again (the synonym of the same word, the same proverb's meaning, the same sentence to transform).
Marathi rows are Marathi-only: read the Marathi. Passages (उतारा) are one slot each and are not
repeats of each other.

## Output

As the SSC GK brief: `out/<chapter-file-name>.json`, then
`node scripts/homework/validate-review.mjs <evidence> <out>`.
