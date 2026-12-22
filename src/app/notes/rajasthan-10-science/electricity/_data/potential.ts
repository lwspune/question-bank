import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EL_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Potential Difference",
  title: "Potential Difference, the Volt and the Voltmeter",
  oneLineDefinition:
    "Potential difference between two points is the work done to move a unit charge from one to the other; it is measured in volt with a voltmeter joined in parallel.",
  whyItMatters:
    "2 questions. A 2025 one-line answer asked which instrument measures potential difference. The 2024 written answer asked the definition with its SI unit, the instrument and how it is joined, and the V-I graph of Ohm's law. The definition of potential difference was asked once more in 2023, inside a question on Joule heating.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsel-work-per-coulomb",
      name: "Potential difference as work per unit charge",
      intuition:
        "Water flows in a pipe only when one end is higher than the other. Charge also needs a push to move along a wire. The cell supplies that push, and potential difference measures how much work the push does on each coulomb.",
      definition:
        "- **Electric potential difference (V)** between two points: the work done to move a unit charge from one point to the other.\n" +
        "- If work W moves charge Q, then \\(V = \\frac{W}{Q}\\).\n" +
        "- SI unit: the **volt (V)**. 1 volt is the potential difference when 1 joule of work moves 1 coulomb of charge, so 1 V = 1 J/C.\n" +
        "- Charge flows in a conductor only if there is a potential difference across it. A cell keeps up this difference by chemical action.",
      formula: {
        label: "Potential difference",
        latex: "V = \\frac{W}{Q}",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(W\\)", meaning: "work done, in joule" },
          { symbol: "\\(Q\\)", meaning: "charge moved, in coulomb" },
        ],
      },
      authoredExample: {
        prompt: "36 J of work is done in moving 4 C of charge between two points of a wire. Find the potential difference between the points.",
        steps: [
          "Given: \\(W = 36\\) J, \\(Q = 4\\) C.",
          "Formula: \\(V = \\frac{W}{Q}\\).",
          "Substitution: \\(V = \\frac{36}{4}\\).",
          "Answer: \\(V = 9\\) V.",
        ],
        answer: "9 V",
      },
      selfCheckExample: {
        prompt: "How much work is done in moving 15 C of charge across the two ends of a 6 V battery?",
        steps: [
          "Given: \\(V = 6\\) V, \\(Q = 15\\) C.",
          "From \\(V = \\frac{W}{Q}\\), \\(W = VQ\\).",
          "\\(W = 6 \\times 15 = 90\\) J.",
        ],
        answer: "90 J",
      },
      practiceSet: [
        { prompt: "Write the volt in terms of the joule and the coulomb.", answer: "1 V = 1 J/C" },
        { prompt: "What keeps up the potential difference across the ends of a cell?", answer: "The chemical action inside the cell" },
        { prompt: "50 J of work moves 10 C between two points. Find the potential difference.", answer: "5 V", method: "\\(V = \\frac{50}{10}\\)" },
      ],
      pyqExampleId: "aaa0b04a-45be-4207-be79-56e01fbddd13",
      traps: [
        {
          title: "Definition without unit charge",
          body: "\"Work done to move a charge\" is not enough. Potential difference is the work done per UNIT charge, \\(V = \\frac{W}{Q}\\). Leave out the word unit and the definition is wrong.",
        },
        {
          title: "W and Q swapped",
          body: "Work goes on top: \\(V = \\frac{W}{Q}\\). Dividing charge by work gives a number with no meaning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsel-meter-placement",
      name: "Ammeter and voltmeter: where each goes",
      intuition:
        "To count the people walking down a lane you stand IN the lane, so everyone passes you. To compare the height of two hilltops you look ACROSS from one to the other. An ammeter stands in the lane; a voltmeter looks across.",
      definition:
        "- An **ammeter** measures current. All the current must pass through it, so it is joined in **series**.\n" +
        "- A **voltmeter** measures potential difference. It is joined in **parallel**, across the two points whose potential difference is wanted.\n" +
        "- On both meters the + terminal is joined to the side nearer the + terminal of the cell.",
      table: {
        columns: ["Point", "Ammeter", "Voltmeter"],
        rows: [
          { cells: ["Measures", "Electric current", "Potential difference"] },
          { cells: ["Unit read", "Ampere (A)", "Volt (V)"] },
          { cells: ["How it is joined", "In series", "In parallel, across the component"] },
          { cells: ["Symbol", "A circle with A inside", "A circle with V inside"] },
        ],
      },
      practiceSet: [
        { prompt: "How is a voltmeter joined to measure the potential difference across a bulb?", answer: "In parallel, across the two ends of the bulb" },
        { prompt: "Which meter must be joined in series?", answer: "The ammeter" },
        { prompt: "In what unit does a voltmeter read?", answer: "Volt" },
      ],
      pyqExampleId: "42354440-ba0f-476d-8f6d-d49d644cf668",
      traps: [
        {
          title: "Voltmeter put in series",
          body: "A voltmeter compares two points, so it is always joined ACROSS them, in parallel. Placing it in series is the most common slip in the Ohm's law circuit.",
        },
        {
          title: "Instrument named without how it is joined",
          body: "When the board asks the instrument \"and in which order is it connected\", name it AND say series or parallel. Half the answer is the connection.",
        },
      ],
    },
  ],
};
