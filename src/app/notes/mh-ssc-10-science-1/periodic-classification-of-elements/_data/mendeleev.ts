import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_PC_MENDELEEV_NOTE: SubtopicNote = {
  subtopicName: "Early Classification and Mendeleev's Periodic Table",
  title: "Dobereiner, Newlands and Mendeleev",
  oneLineDefinition:
    "Before the modern table, elements were grouped by atomic mass: Dobereiner's triads, Newlands' octaves, and Mendeleev's periodic table, whose law says properties are a periodic function of atomic masses.",
  whyItMatters:
    "13 questions, ten of them from board papers. The board asked for the atomic mass of sodium in the triad Li, Na, K (2019), Dobereiner's law with an example (2024), the word triad (2018), Newlands' law of octaves (2018), a column match of triad and octave (2024), Mendeleev's periodic law as an MCQ (2020), the merits of his table (2019) and its demerits (2022, 2026). The 2016 paper asked for the main features of Mendeleev's table from the older book.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1pc-triads",
      name: "Dobereiner's triads",
      intuition:
        "Dobereiner noticed that some families of three similar elements have a neat pattern: put them in order of mass, and the middle one weighs about the average of the other two.",
      definition:
        "- In **1817** the German scientist **Dobereiner** suggested that the properties of elements are related to their **atomic masses**.\n" +
        "- He made groups of **three** elements with **similar chemical properties** and called them **triads**.\n" +
        "- In a triad arranged in increasing order of atomic mass, the atomic mass of the **middle element** is approximately the **mean** of the atomic masses of the other two.\n" +
        "- The book's triads: Li, Na, K; Ca, Sr, Ba; Cl, Br, I.\n" +
        "- **Limitation:** all the known elements could not be classified into triads.",
      formula: {
        label: "Law of triads",
        latex: "\\text{Atomic mass of middle element} \\approx \\dfrac{a + c}{2}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "atomic mass of the first element" },
          { symbol: "\\(c\\)", meaning: "atomic mass of the third element" },
        ],
      },
      authoredExample: {
        prompt: "Calcium (40.1), strontium (87.6) and barium (137.3) form a Dobereiner triad. Show that strontium's atomic mass is close to the mean of the other two.",
        steps: [
          "Mean \\(= \\dfrac{a + c}{2} = \\dfrac{40.1 + 137.3}{2}\\).",
          "\\(= \\dfrac{177.4}{2} = 88.7\\).",
          "The actual atomic mass of strontium is 87.6, which is close to 88.7.",
        ],
        answer: "Mean = 88.7, close to 87.6, so Ca, Sr, Ba is a triad",
      },
      selfCheckExample: {
        prompt: "Chlorine (35.5), bromine (79.9) and iodine (126.9) have similar chemical properties. Do they form a triad?",
        steps: [
          "Mean of the first and third \\(= \\dfrac{35.5 + 126.9}{2} = \\dfrac{162.4}{2} = 81.2\\).",
          "Bromine's atomic mass, 79.9, is close to 81.2.",
        ],
        answer: "Yes; the mean 81.2 is close to bromine's 79.9",
      },
      practiceSet: [
        { prompt: "Which of these is a Dobereiner triad: Mg (24.3), Ca (40.1), Sr (87.6) or Be (9.0), Mg (24.3), Ca (40.1)?", answer: "Be, Mg, Ca (mean 24.55, close to 24.3); for Mg, Ca, Sr the mean is about 56, far from 40.1" },
        { prompt: "Do S (32.1), Se (79.0) and Te (127.6) form a triad?", answer: "Yes; the mean of S and Te is about 79.9, close to 79.0" },
        { prompt: "The arrangement of elements in a group of three is known as what?", answer: "A triad" },
      ],
      pyqExampleId: "127c69ff-7a16-44bc-8694-80cc4bc8ba07",
      traps: [
        {
          title: "Averaging all three masses",
          body: "Take the mean of the FIRST and THIRD elements only, and compare it with the middle one. Adding the middle mass in gives a wrong test.",
        },
        {
          title: "Any three elements in order of mass",
          body: "A triad needs three elements with similar chemical properties. Three unrelated elements whose masses happen to fit are not a triad.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-octaves",
      name: "Newlands' law of octaves and its limitations",
      intuition:
        "In music the eighth note sounds like the first, an octave higher. Newlands found the same kind of repeat when he lined up the elements by mass: the eighth element was like the first.",
      definition:
        "- In **1866** the English scientist **John Newlands** arranged the known elements in increasing order of atomic mass, from hydrogen to thorium.\n" +
        "- **Law of octaves:** every **eighth element** had properties similar to those of the **first**. Sodium is the eighth element from lithium; magnesium is like beryllium; chlorine is like fluorine.\n" +
        "- He compared this with the **octave** in music: Do, Re, Mi, Fa, So, La, Ti, then Do again at the eighth place (Sa, Re, Ga, Ma, Pa, Dha, Ni in the Indian saptak).\n" +
        "- **Limitations:** the law worked only **up to calcium**. He fitted all the elements into 56 boxes (7 × 8) by putting **two elements in some boxes** (Co and Ni, Ce and La). He put **unlike elements under one note**: the metals Co and Ni under 'Do' with the halogens, while Fe, similar to Co and Ni, went under 'Ti' with the nonmetals O and S. There was **no room for newly discovered elements**.",
      table: {
        columns: ["Point", "Newlands' octaves"],
        rows: [
          {
            cells: ["Law", "When elements are arranged in increasing order of atomic mass, every eighth element has properties similar to the first"],
            pyqExampleId: "ad557686-ee21-4532-ba6b-dda22f6cd23d",
            noteAmber: "Board 2018 asked to state the law of octaves.",
          },
          { cells: ["Year and scientist", "1866, John Newlands (English)"] },
          { cells: ["Example", "Sodium is the eighth element from lithium and is similar to it"] },
          { cells: ["Worked only up to", "Calcium"] },
          { cells: ["Two in one box", "Co and Ni; Ce and La"] },
          {
            cells: ["Matching pair", "Octave: properties of the eighth element similar to the first, Newlands; triad: average of the first and third atomic mass, Dobereiner"],
            pyqExampleId: "2d7e78cb-dd00-4fb5-8235-1713d1947ecf",
            noteAmber: "Board 2024 asked to match triad and octave with their meaning and scientist.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Give two limitations of Newlands' law of octaves.",
        steps: [
          "It was found to apply only up to calcium.",
          "Two elements had to be put in some boxes (Co and Ni, Ce and La), and unlike elements came under one note; new elements could not be fitted.",
        ],
        answer: "It worked only up to calcium; some boxes held two elements and unlike elements shared a note, with no room for new elements",
      },
      practiceSet: [
        { prompt: "Which element is the eighth from lithium in Newlands' arrangement?", answer: "Sodium" },
        { prompt: "Under which note did Newlands place iron, and with which nonmetals?", answer: "Under 'Ti', with oxygen and sulphur" },
        { prompt: "With what did Newlands compare the repeat of properties?", answer: "With the octave of notes in music" },
      ],
      pyqExampleId: "ad557686-ee21-4532-ba6b-dda22f6cd23d",
      traps: [
        {
          title: "The ninth element",
          body: "Counting lithium as the first, sodium is the eighth, not the ninth. The repeat is at every eighth element.",
        },
        {
          title: "Leaving out 'increasing order of atomic mass'",
          body: "State the condition first: the elements are arranged in increasing order of atomic mass. Without it the law has no meaning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-mendeleevlaw",
      name: "Mendeleev's periodic law and the merits of his table",
      intuition:
        "Mendeleev arranged the elements by mass but trusted their properties more than the numbers. Where the two clashed, he left a gap or corrected a mass, and his predictions came true.",
      definition:
        "- The Russian scientist **Dmitri Mendeleev** developed his table from **1869 to 1872**. He arranged the **63 elements** then known in increasing order of **atomic mass**, then grouped them by physical and chemical properties: the **formulae of hydrides and oxides**, melting points, boiling points and densities.\n" +
        "- **Mendeleev's periodic law:** properties of elements are a periodic function of their **atomic masses**.\n" +
        "- Vertical columns are **groups**; horizontal rows are **periods**. General formulae such as R₂O and R₂O₃ are written at the top of each group.\n" +
        "- **Merit 1:** some atomic masses were **revised**: beryllium's 14.09 was changed to **9.4** and beryllium was placed before boron.\n" +
        "- **Merit 2:** **vacant places** were left for undiscovered elements: **eka-boron, eka-aluminium, eka-silicon** with masses **44, 68 and 72**. They were later found as **scandium, gallium and germanium**, with the predicted properties (gallium: atomic mass 69.7 against 68, density 5.94 against 5.9 g/cm³).\n" +
        "- **Merit 3:** when the **noble gases** (helium, neon, argon) were discovered, he created the **zero group** without disturbing the table.\n" +
        "- **Older book (board 2016):** the features asked then were periods and groups with gradation of properties; the present book teaches the law, the merits and the demerits.",
      table: {
        columns: ["Merit", "What happened"],
        rows: [
          { cells: ["Atomic masses revised", "Beryllium's mass corrected from 14.09 to 9.4; placed before boron"] },
          { cells: ["Vacant places with predictions", "Eka-boron (44), eka-aluminium (68), eka-silicon (72) became scandium, gallium, germanium"] },
          {
            cells: ["Zero group", "Noble gases fitted in a new group without disturbing the table"],
            pyqExampleId: "ab5e4af6-a2aa-4ac2-a5d8-34c39944c5c3",
            noteAmber: "Board 2019 asked for the merits of Mendeleev's periodic table.",
          },
          {
            cells: ["Periodic law", "Properties of elements are a periodic function of their atomic masses"],
            pyqExampleId: "6f1694cc-a4a4-4696-ae85-59eab9e5d148",
            noteAmber: "Board 2020 MCQ: the answer is atomic masses, not atomic numbers.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Mendeleev predicted eka-aluminium. What was it later called, and how close was the prediction for its atomic mass?",
        steps: [
          "Eka-aluminium was discovered later and named gallium (Ga).",
          "Predicted atomic mass 68; actual 69.7.",
        ],
        answer: "Gallium; predicted 68, actual 69.7",
      },
      practiceSet: [
        { prompt: "How many elements did Mendeleev arrange in his table?", answer: "63" },
        { prompt: "Name the elements later found in the places of eka-boron and eka-silicon.", answer: "Scandium and germanium" },
        { prompt: "Which group did Mendeleev create for the noble gases?", answer: "The zero group" },
      ],
      pyqExampleId: "ab5e4af6-a2aa-4ac2-a5d8-34c39944c5c3",
      traps: [
        {
          title: "Atomic number in Mendeleev's law",
          body: "Mendeleev's law uses atomic MASSES. Atomic numbers belong to the modern periodic law.",
        },
        {
          title: "Merits without examples",
          body: "Each merit carries its example: beryllium's corrected mass, the three eka elements, the zero group. A bare list loses marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-demerits",
      name: "Demerits of Mendeleev's periodic table",
      intuition:
        "Building on atomic mass left four puzzles Mendeleev could not solve, because nobody then knew what was inside an atom.",
      definition:
        "- **Cobalt and nickel:** their whole-number atomic mass is the **same**, so their sequence was in doubt.\n" +
        "- **Isotopes:** discovered long after the table; they have the **same chemical properties** but **different atomic masses**, so placing them was a challenge. Chlorine has isotopes Cl-35 and Cl-37.\n" +
        "- **Uneven rise in mass:** atomic mass does not rise uniformly, so it was not possible to predict **how many elements** could be discovered between two heavy elements.\n" +
        "- **Hydrogen:** it is like the **halogens** (H₂ like F₂ and Cl₂) and like the **alkali metals** (its compounds with chlorine and oxygen have formulae like those of sodium), so its place, group I or group VII, could not be decided.",
      table: {
        columns: ["Demerit", "Why it was a problem"],
        rows: [
          { cells: ["Cobalt and nickel", "Same whole-number atomic mass, so their order was ambiguous"] },
          { cells: ["Isotopes", "Same chemical properties but different atomic masses"] },
          { cells: ["Uneven rise in atomic mass", "Could not predict how many elements lay between two heavy elements"] },
          {
            cells: ["Position of hydrogen", "Similar to both halogens (group VII) and alkali metals (group I)"],
            pyqExampleId: "12077047-ea32-4f3c-ab9c-1f4add78110e",
            noteAmber: "Board 2026 and 2022 asked for the demerits.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Chlorine has two isotopes, Cl-35 and Cl-37, with the same chemical properties. Why was placing them a problem in Mendeleev's table?",
        steps: [
          "Mendeleev's table was based on atomic mass, so different masses should mean different places.",
          "Their chemical properties are the same, so they belong in one place.",
          "The two demands clash.",
        ],
        answer: "Their masses differ but their properties are the same, so a mass-based table could not decide their place",
      },
      practiceSet: [
        { prompt: "Which two elements had the same whole-number atomic mass in Mendeleev's table?", answer: "Cobalt and nickel" },
        { prompt: "Write the molecular formulae that show hydrogen's similarity to the halogens.", answer: "H₂, F₂ and Cl₂" },
        { prompt: "Why could Mendeleev not predict how many elements lay between two heavy elements?", answer: "The rise in atomic mass from one element to the next is not uniform" },
      ],
      pyqExampleId: "12077047-ea32-4f3c-ab9c-1f4add78110e",
      traps: [
        {
          title: "Saying the noble gases had no place",
          body: "The zero group for noble gases is a MERIT: Mendeleev fitted them without disturbing the table. Do not list it as a demerit.",
        },
        {
          title: "Hydrogen with one side only",
          body: "Give both similarities, with the halogens and with the alkali metals; that double resemblance is the whole demerit.",
        },
      ],
    },
  ],
};
