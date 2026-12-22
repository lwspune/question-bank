import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_CE_POTENTIOMETER_NOTE: SubtopicNote = {
  subtopicName: "Meter Bridge and Potentiometer",
  title: "Meter Bridge and Potentiometer",
  oneLineDefinition:
    "A potentiometer is a long uniform wire carrying a steady current, so the fall of potential along it is proportional to length; at the balance point it draws no current from the cell under test, which is why it measures emf more truly than a voltmeter.",
  whyItMatters:
    "1 question, a 2023 true-or-false part claiming a voltmeter is superior to a potentiometer (false). The present NCERT book has dropped the potentiometer and only 2023 asked it, so learn the one reason and move on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppce-potentiometer-voltmeter",
      name: "Why a potentiometer beats a voltmeter",
      intuition:
        "A voltmeter needs a little current to work, and the moment a cell gives current its terminal voltage drops below its emf. A potentiometer instead balances the cell against the fall of potential along a wire. At balance the galvanometer reads zero: no current leaves the cell, so the reading is its full emf.",
      definition:
        "- **Old syllabus:** the 2023 paper asked this; the present NCERT book has dropped the potentiometer, so give it little time.\n" +
        "- **Principle:** a steady current flows through a long wire of uniform cross-section, so the p.d. across a length l of it is \\(V = kl\\), where k (volt per metre) is the potential gradient.\n" +
        "- **Balance (null) point:** the cell under test is joined against the wire through a galvanometer. Where G reads zero, \\(\\varepsilon = kl\\).\n" +
        "- At balance no current is drawn from the cell, so the potentiometer measures the **true emf**. A voltmeter draws some current, so it reads the terminal voltage \\(V = \\varepsilon - Ir\\), a little less than ε.\n" +
        "- **Comparing two emfs:** \\(\\dfrac{\\varepsilon_1}{\\varepsilon_2} = \\dfrac{l_1}{l_2}\\).\n" +
        "- The **metre bridge** is a Wheatstone bridge built on a 1 m wire; the present NCERT book names it only as a use of the bridge.",
      formula: {
        label: "Potentiometer",
        latex: "V = kl, \\qquad \\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}",
      },
      authoredExample: {
        prompt: "On a potentiometer wire a cell of emf 2 V balances at a length of 250 cm. A second cell balances at 185 cm on the same wire. Find the potential gradient and the emf of the second cell.",
        steps: [
          "\\(k = \\dfrac{\\varepsilon_1}{l_1} = \\dfrac{2\\ \\text{V}}{2.5\\ \\text{m}} = 0.8\\) V/m.",
          "\\(\\varepsilon_2 = kl_2 = 0.8 \\times 1.85 = 1.48\\) V.",
        ],
        answer: "0.8 V/m; 1.48 V",
      },
      selfCheckExample: {
        prompt: "A potentiometer wire has a potential gradient of 0.02 V/cm. At what length does a cell of emf 1.1 V balance?",
        steps: ["\\(l = \\dfrac{\\varepsilon}{k} = \\dfrac{1.1}{0.02} = 55\\) cm."],
        answer: "55 cm",
      },
      practiceSet: [
        { prompt: "How much current does the cell under test give at the balance point of a potentiometer?", answer: "None" },
        { prompt: "True or false: a voltmeter joined across a cell that is supplying current reads the cell's full emf.", answer: "False. It reads the terminal voltage \\(\\varepsilon - Ir\\), which is less." },
        { prompt: "For a given potentiometer wire and current, how does the balancing length depend on the emf?", answer: "It is proportional to the emf" },
      ],
      pyqExampleId: "346ce74a-af4d-4c38-b4f5-06f513ce83c2",
      traps: [
        {
          title: "The better instrument picked wrongly",
          body: "When a true-or-false line compares the two, the potentiometer is the better one for emf. The reason that earns the mark: at balance it draws no current from the cell; a voltmeter draws some.",
        },
        {
          title: "Null point misread",
          body: "At the null point the GALVANOMETER reads zero. The current in the potentiometer wire itself keeps flowing from the driving battery.",
        },
      ],
    },
  ],
};
