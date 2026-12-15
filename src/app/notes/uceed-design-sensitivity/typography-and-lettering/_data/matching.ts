import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_TY_MATCHING_NOTE: SubtopicNote = {
  subtopicName: "Matching a Font",
  title: "Matching a Font",
  oneLineDefinition:
    "Telling typefaces apart by their details (serifs, stroke contrast, terminals, counters) so you can pick the letter, word or digit set in the same font, in English, Devanagari or another script.",
  whyItMatters:
    "This page has 13 questions, from 2015 to 2026, 7 of them MODERATE and 6 HARD. Almost every UCEED paper has one: the font is shown and four options look alike, so you need a checklist of details to compare, not a general impression.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucoty-latin-letters",
      name: "The parts of a letter, and comparing them",
      intuition:
        "Two fonts can look the same at a glance and differ in every detail. Compare the same feature letter by letter (where strokes end, how thick and thin they get, the shape of the holes), the way you compare two faces feature by feature.",
      definition:
        "- **Serif:** the small foot at the end of a stroke. **Serif** fonts have them (Times), **sans-serif** fonts do not (Helvetica); **slab** serifs are thick and square.\n" +
        "- **Stroke contrast:** the difference between thick and thin parts of a letter. High contrast (Bodoni) versus even strokes (Futura).\n" +
        "- **Terminal:** how a stroke ends that has no serif: flat, angled, rounded, or a **ball** (a round blob, as on the f or r of some serif fonts).\n" +
        "- **Counter:** the enclosed or partly enclosed white space inside a letter (in o, p, b, e). **Bowl:** the curved stroke that encloses it.\n" +
        "- **x-height:** the height of lower-case letters without ascenders, such as x. **Ascender** goes above it (b, d, h), **descender** below (g, p, y).\n" +
        "- **Styles:** **blackletter** (heavy, broken, angular strokes, Gothic), **script** (joined, handwritten), **monospaced** (every letter the same width).\n" +
        "- **How to compare:** pick two or three distinctive letters (a, g, e, s, R), and for each option check serif, contrast, terminals and counter shape. Weight (bold, light) can vary within one family; construction cannot.",
      table: {
        columns: ["Feature", "What to look at"],
        rows: [
          { cells: ["Serif", "Present or not, thin, bracketed or slab"] },
          { cells: ["Contrast", "Thick and thin strokes or even strokes"] },
          { cells: ["Terminal", "Flat, angled, rounded or ball ends"] },
          { cells: ["Counter", "Shape and tilt of the enclosed space"] },
          { cells: ["x-height", "Lower case tall or short against capitals"] },
          { cells: ["Construction", "How curves and stems join"] },
        ],
      },
      selfCheckExample: {
        prompt: "A word is set in letters with no serifs and strokes of the same thickness everywhere. An option shows an s with a thin middle and thick curves. Can it be the same font?",
        steps: ["The word's font has even strokes (low contrast).", "An s with a thin spine and thick curves has high contrast, so it is a different design."],
        answer: "No, the contrast does not match",
      },
      practiceSet: [
        { prompt: "What is the enclosed white space in a letter like o called?", answer: "The counter" },
        { prompt: "A font with heavy, broken, angular strokes is called what?", answer: "Blackletter (Gothic)" },
        { prompt: "Can bold and light versions belong to one font family?", answer: "Yes, if the letter construction is the same" },
      ],
      pyqExampleId: "9a55b146-213f-46d4-9e8b-a52247fdce92",
      traps: [
        {
          title: "Weight is not the font",
          body: "A bold word and a light word can be one family. Judge by construction (terminals, counters, joins), not by how heavy the strokes are.",
        },
        {
          title: "Look at the same letter",
          body: "Compare an option's a with the word's a, not with its e. Different letters cannot be compared detail for detail.",
        },
        {
          title: "Small differences decide",
          body: "Two capital As of the same height may differ only in how thin the left stroke is or where the crossbar sits. Check each detail.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucoty-other-scripts",
      name: "Fonts in other scripts",
      intuition:
        "UCEED also sets font questions in Devanagari and even Thai. You do not need to read the script: the same checklist of stroke ends, contrast and joins works on any letters.",
      definition:
        "- **Devanagari** letters hang from a horizontal **headline (shirorekha)**. Compare how the headline ends (flat, pointed, cut diagonally), how thick it is, and how each letter joins it.\n" +
        "- **Calligraphic** faces have sharp edges and thick-thin strokes from a broad pen; **geometric** faces have even strokes and round or square counters.\n" +
        "- **Scripts you cannot read** (Thai, Tamil, Bengali): treat each letter as a drawing and run the same checklist: stroke ends, contrast, how curves join, and any small mark the letters share.\n" +
        "- **Font family:** members share letter design and differ only in **weight** (thin to black) or **width** (condensed to extended). An option with a different construction is a different family, whatever its weight.",
      table: {
        columns: ["Compare", "Devanagari", "Any script"],
        rows: [
          { cells: ["Top", "Headline thickness and end shape", "Flags, serifs, tails"] },
          { cells: ["Stroke ends", "Pointed, flat or round", "Pointed, flat or round"] },
          { cells: ["Contrast", "Calligraphic or even", "Calligraphic or even"] },
          { cells: ["Slant", "Upright or sloped", "Upright or sloped"] },
        ],
      },
      selfCheckExample: {
        prompt: "A Devanagari word has a thin headline with rounded ends. Option A has a thick headline with square ends; option B has a thin headline with rounded ends. Which is more likely the same font?",
        steps: ["The headline's thickness and end shape are the clearest Devanagari clue.", "Only B matches both."],
        answer: "B",
      },
      practiceSet: [
        { prompt: "What is the horizontal line along the top of Devanagari letters called?", answer: "The headline (shirorekha)" },
        { prompt: "Do members of a font family differ in letter construction?", answer: "No, only in weight or width" },
        { prompt: "Do you need to read a script to match its font?", answer: "No, compare stroke details" },
      ],
      pyqExampleId: "074e2145-a47f-4033-97a1-b996e40c5f6f",
      traps: [
        {
          title: "Do not try to read it",
          body: "Matching a font in an unfamiliar script is a drawing comparison. Reading the word wastes time and does not help.",
        },
        {
          title: "Width is family, construction is not",
          body: "A condensed version of the same letters belongs to the family; a letter built differently does not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucoty-digits",
      name: "Matching digits",
      intuition:
        "Digits show a font's character as clearly as letters do. When numbers share some digits, compare the same digit across all of them: the one with a different 1 or 6 is in a different font.",
      definition:
        "- **Compare a digit with itself:** find digits that appear in every option (a 1, a 2, a 6) and line them up.\n" +
        "- **Details that differ between fonts:** a 1 with or without a flag and foot; a 4 open or closed at the top; a 7 straight or with a crossbar; the 6 and 9 curling into a closed loop or a tail; a 0 oval or rectangular.\n" +
        "- **Width and weight:** a change in stroke weight or proportion can mean a different font, unless the question says weights of one family count together.\n" +
        "- **Matching digits to letters:** a digit from the same font shares the letters' contrast and terminals (ball ends on letters mean ball ends on digits).",
      table: {
        columns: ["Digit", "Detail to compare"],
        rows: [
          { cells: ["1", "Flag at top, foot at base"] },
          { cells: ["4", "Open or closed top"] },
          { cells: ["6, 9", "Closed loop, curve of the tail"] },
          { cells: ["7", "Straight or curved stem, crossbar"] },
          { cells: ["0", "Oval or squarish"] },
        ],
      },
      selfCheckExample: {
        prompt: "Three numbers have a 4 whose top is open; the fourth has a 4 closed into a triangle. All else looks alike. Which is in a different font?",
        steps: ["Compare the same digit across all numbers.", "The closed 4 is built differently."],
        answer: "The number with the closed 4",
      },
      practiceSet: [
        { prompt: "Which digits show most clearly whether a font has a closed or open loop?", answer: "6 and 9" },
        { prompt: "Should you compare a 6 in one number with a 9 in another?", answer: "No, compare the same digit" },
        { prompt: "A word's letters have ball terminals. What should a digit from the same font have?", answer: "Ball terminals too" },
      ],
      pyqExampleId: "ef69932b-7c7e-46da-9d1f-f4303748e999",
      traps: [
        {
          title: "Same digit, not any digit",
          body: "Line up the digits every option shares. Comparing different digits tells you nothing about the font.",
        },
        {
          title: "The flag on the 1",
          body: "Many fonts differ most in the humble 1: a flag at the top, a foot at the bottom, or a plain stroke. Check it first.",
        },
      ],
    },
  ],
};
