import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RA_ETS_NOTE: SubtopicNote = {
  subtopicName: "Electron Transport System",
  title: "Electron Transport System",
  oneLineDefinition:
    "The five complexes of the inner mitochondrial membrane and the path electrons take to oxygen, how the oxysome uses the proton flow to make ATP, and how many ATP each NADH and FADH₂ is worth.",
  whyItMatters:
    "17 questions, two from 2025 and fifteen from 2026, and ten of the twelve 2026 shifts asked at least one. Eight are on the carriers (the order of the cytochromes, what cytochrome c does, which complex takes FADH₂, what complex IV is made of, the final electron acceptor); six are on the oxysome and the proton path, three of them statement questions; three are ATP counts. The statement questions turn on single words: inner or outer chamber, loosely or tightly, iron or calcium.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbraet-carriers",
      name: "The complexes and the path of electrons",
      intuition:
        "Respiration is at heart the removal of hydrogen from food. The hydrogen is held by NADH + H⁺ and FADH₂. In the ETS their electrons are passed down a chain of carriers, each holding them a little more tightly than the one before, until oxygen takes them at the end. Oxygen then joins with protons to form water.",
      definition:
        "The chain, in order:\n" +
        "- The carriers and enzymes sit in the **inner mitochondrial membrane** as **complexes I to V**.\n" +
        "- **NADH + H⁺** gives its electrons to **complex I**; **FADH₂** gives them to **complex II**, so it skips complex I.\n" +
        "- Both complexes pass electrons to **ubiquinone** (coenzyme Q), which becomes **ubiquinol**.\n" +
        "- **Complex III** (cytochrome bc₁) oxidises ubiquinol and passes the electrons to **cytochrome c**.\n" +
        "- **Cytochrome c** is a **small, iron-containing protein**, **loosely** attached to the outer surface of the inner membrane. It is a **mobile carrier** from complex III to complex IV.\n" +
        "- **Complex IV** (cytochrome c oxidase) has **cytochromes a and a₃** and **two copper centres**. It hands the electrons to **molecular oxygen**, the **final electron acceptor**, which joins protons to form **metabolic water**.\n" +
        "- Cytochrome order: **bc₁ → c → a → a₃**.",
      table: {
        columns: ["Complex or carrier", "Name", "What it does"],
        rows: [
          { cells: ["Complex I", "NADH dehydrogenase", "Takes electrons from NADH + H⁺ and passes them to ubiquinone"] },
          {
            cells: ["Complex II", "Succinate dehydrogenase", "Takes electrons from FADH₂ and passes them to ubiquinone"],
            noteAmber: "21 April 2026, Shift II asked which complex the electrons of FADH₂ enter.",
            pyqExampleId: "e7315a71-c88e-47d4-8a86-6874024aa9cd",
          },
          { cells: ["Ubiquinone", "Coenzyme Q", "Mobile carrier; reduced to ubiquinol"] },
          {
            cells: ["Complex III", "Cytochrome bc₁ complex", "Oxidises ubiquinol and passes electrons to cytochrome c"],
            pyqExampleId: "65a86db4-e627-4f12-aabc-dc2685bca0cb",
          },
          {
            cells: ["Cytochrome c", "Mobile carrier", "Small iron protein, loosely bound; carries electrons from complex III to complex IV"],
            noteAmber: "23 April 2026, Shift I asked which cytochrome is the mobile carrier between complexes III and IV.",
            pyqExampleId: "7e9c78dc-f9e6-4d72-a558-a47e013fbec7",
          },
          {
            cells: ["Complex IV", "Cytochrome c oxidase", "Cytochromes a and a₃ with two copper centres; passes electrons to oxygen"],
            pyqExampleId: "cd71c5ab-bd9f-4027-8cb3-5b4284e2b8fc",
          },
          { cells: ["Complex V", "ATP synthase (oxysome)", "Makes ATP using the flow of protons (next card)"] },
        ],
        caption: "Electrons from NADH pass through I, Q, III, c and IV; electrons from FADH₂ pass through II, Q, III, c and IV.",
      },
      pyqExampleId: "1fbe4c9f-2a54-459a-8a75-cc2a1b2d364b",
      selfCheckExample: {
        prompt: "Electrons from FADH₂ enter the chain. Name, in order, every complex and carrier they pass through until they reach oxygen.",
        steps: [
          "FADH₂ hands its electrons to complex II (succinate dehydrogenase), not complex I.",
          "From complex II they go to ubiquinone, then to complex III (cytochrome bc₁).",
          "Cytochrome c carries them to complex IV (cytochromes a and a₃), which passes them to oxygen.",
        ],
        answer: "Complex II → ubiquinone → complex III → cytochrome c → complex IV → oxygen.",
      },
      practiceSet: [
        { prompt: "What is the other name of complex I?", answer: "NADH dehydrogenase" },
        { prompt: "Which mobile carrier takes electrons from complexes I and II to complex III?", answer: "Ubiquinone (coenzyme Q)" },
        { prompt: "Which metal, besides iron, is found in complex IV?", answer: "Copper (two copper centres)" },
        { prompt: "In which membrane of the mitochondrion are complexes I to V arranged?", answer: "The inner mitochondrial membrane" },
      ],
      traps: [
        {
          title: "Cytochrome c: iron, and loosely bound",
          body: "Statements say cytochrome c is **tightly** associated with the membrane, or that it contains **calcium**. Both are false: it is a **small iron-containing** protein **loosely** attached to the outer surface of the inner membrane.",
        },
        {
          title: "bc₁ comes before c",
          body: "The order is **bc₁ → c → a → a₃**. Options that start with cytochrome c or end with bc₁ are reversed.",
        },
        {
          title: "In the inner membrane, not the cytoplasm",
          body: "A statement placing complexes I to V **in the cytoplasm** is false. They are in the **inner mitochondrial membrane**.",
        },
        {
          title: "FADH₂ skips complex I",
          body: "Complex I takes only NADH + H⁺. **FADH₂** enters at **complex II**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbraet-oxysome",
      name: "Oxysomes and oxidative phosphorylation",
      intuition:
        "As electrons pass down the chain, the carriers use their energy to push protons out of the inner chamber (the matrix) into the outer chamber. Protons pile up outside, like water behind a dam. The only way back in is through the oxysome. As they flow back, the oxysome uses their energy to join ADP and phosphate into ATP.",
      definition:
        "The oxysome and the proton path:\n" +
        "- The **oxysome** (F₀F₁ particle, ATP synthase) sits on the **inner mitochondrial membrane**.\n" +
        "- **F₀** is the base in the membrane: the **channel** through which **protons flow from the outer chamber back into the inner chamber**.\n" +
        "- **F₁** is the head that sticks into the matrix: it **catalyses the synthesis of ATP from ADP** and inorganic phosphate.\n" +
        "- Making ATP this way, with the energy of electron transport, is **oxidative phosphorylation**. It happens only in the **ETS**.\n" +
        "- The protons that come back in join reduced oxygen to form **metabolic water**, which stays in the cell.\n" +
        "- The idea that a proton gradient drives ATP making is the **chemiosmotic hypothesis** of **Peter Mitchell**.",
      table: {
        columns: ["Part or event", "Where", "What it does"],
        rows: [
          {
            cells: ["F₁ (head)", "Projects into the inner chamber (matrix)", "Catalyses ATP synthesis from ADP and phosphate"],
            noteAmber: "9 April 2025, Shift II: both statements, on F₁ and on F₀, were correct.",
            pyqExampleId: "027d98d3-6894-4c68-ab44-5f6b7cab8689",
          },
          {
            cells: ["F₀ (base)", "In the inner mitochondrial membrane", "Lets protons flow from the outer chamber back into the inner chamber"],
            noteAmber: "25 April 2026, Shift II: a statement with the flow reversed (inner chamber to outer chamber) was false.",
            pyqExampleId: "61977314-e207-4007-bb64-c7557f6ab9b4",
          },
          { cells: ["Proton pumping", "From the inner chamber to the outer chamber", "Builds the proton gradient that F₀ lets protons flow down"] },
          {
            cells: ["Water formation", "Inner chamber", "Protons join reduced oxygen to form metabolic water, which stays in the cell"],
            noteAmber: "22 April 2026, Shift I: the EXCEPT option was that this water evaporates through the stomata.",
            pyqExampleId: "91e70194-656d-4e4d-b086-7eea45fcf1de",
          },
          {
            cells: ["Oxidative phosphorylation", "ETS on the inner membrane", "ATP made with the energy of electron transport"],
            pyqExampleId: "c6f7996b-08c9-4e89-b070-a208a057ed63",
          },
        ],
      },
      pyqExampleId: "1b6b8228-10a2-4d3c-a0f2-c186d1323b95",
      selfCheckExample: {
        prompt: "Suppose a poison makes the inner mitochondrial membrane leaky, so protons pass straight through it everywhere. What happens to ATP making at the oxysomes, and why?",
        steps: [
          "The oxysome makes ATP only when protons flow back through F₀, down their gradient.",
          "If protons leak back everywhere, no gradient builds up in the outer chamber.",
          "With no gradient there is no flow through F₀ for F₁ to use.",
        ],
        answer: "ATP making stops, because the proton gradient that drives the oxysome is lost.",
      },
      practiceSet: [
        { prompt: "Which part of the oxysome catalyses the making of ATP?", answer: "F₁ (the head)" },
        { prompt: "Give another name for the oxysome.", answer: "ATP synthase, or the F₀F₁ particle" },
        { prompt: "Who proposed the chemiosmotic hypothesis?", answer: "Peter Mitchell" },
        { prompt: "During the ETS, is the proton concentration higher in the outer chamber or the inner chamber?", answer: "The outer chamber" },
      ],
      traps: [
        {
          title: "Protons flow back INTO the inner chamber",
          body: "The carriers pump protons **out** to the outer chamber; F₀ lets them flow **back into the inner chamber**. A statement saying F₀ channels protons from the inner chamber to the outer chamber has the flow reversed.",
        },
        {
          title: "F₁ makes ATP; F₀ is the channel",
          body: "Do not swap the two parts. **F₁** is the catalytic head; **F₀** is the proton channel in the membrane.",
        },
        {
          title: "Metabolic water stays inside",
          body: "The water formed at the end of the ETS is **metabolic water** used by the cell. An option that sends it out through the **stomata** is the wrong one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbraet-atp-count",
      name: "ATP from NADH and FADH₂",
      intuition:
        "Each carrier the electrons pass is a chance to pump protons. Electrons from NADH + H⁺ start at complex I and pass three pumping points, so they are worth 3 ATP. Electrons from FADH₂ start lower, at complex II, and are worth only 2. To count ATP from the ETS, count the NADH and FADH₂ and multiply.",
      definition:
        "The values the CET uses:\n" +
        "- One **NADH + H⁺** → **3 ATP**. One **FADH₂** → **2 ATP**.\n" +
        "- One glucose gives **10 NADH + H⁺** (2 in glycolysis, 2 in the link step, 6 in the Krebs cycle) and **2 FADH₂** (Krebs cycle).\n" +
        "- ETS ATP per glucose = \\(10 \\times 3 + 2 \\times 2 = 34\\).\n" +
        "- Add the **net 4** made at the substrate level (2 in glycolysis, 2 in the Krebs cycle): **38 ATP** in all.",
      formula: {
        label: "ATP made through the ETS",
        latex: "\\text{ATP}_{\\text{ETS}} = 3 \\times (\\text{number of NADH} + \\text{H}^+) + 2 \\times (\\text{number of FADH}_2)",
        symbols: [
          { symbol: "3", meaning: "ATP from one NADH + H⁺" },
          { symbol: "2", meaning: "ATP from one FADH₂" },
        ],
      },
      authoredExample: {
        prompt: "How many ATP does the ETS make from the NADH + H⁺ and FADH₂ formed in the Krebs cycle alone, for one glucose?",
        steps: [
          "Two turns of the Krebs cycle give \\(2 \\times 3 = 6\\) NADH + H⁺ and \\(2 \\times 1 = 2\\) FADH₂.",
          "NADH: \\(6 \\times 3 = 18\\) ATP.",
          "FADH₂: \\(2 \\times 2 = 4\\) ATP.",
          "Total: \\(18 + 4 = 22\\) ATP.",
        ],
        answer: "22 ATP.",
      },
      pyqExampleId: "a61628dd-6794-4dc0-b523-44010c33e258",
      selfCheckExample: {
        prompt: "Three glucose molecules go through the link step (pyruvic acid to acetyl CoA). How many ATP will the ETS make from the NADH + H⁺ of that step?",
        steps: [
          "Each glucose gives 2 pyruvic acid, and each pyruvic acid gives 1 NADH + H⁺: \\(3 \\times 2 = 6\\) NADH + H⁺.",
          "Each NADH + H⁺ is worth 3 ATP: \\(6 \\times 3 = 18\\).",
        ],
        answer: "18 ATP.",
      },
      practiceSet: [
        { prompt: "How many ATP does the oxidation of one FADH₂ give in the ETS?", answer: "2" },
        { prompt: "How many ATP does the ETS make from 4 NADH + H⁺?", answer: "12", method: "\\(4 \\times 3\\)" },
        { prompt: "How many ATP does the ETS make from the 2 NADH + H⁺ of glycolysis of one glucose?", answer: "6", method: "\\(2 \\times 3\\)" },
        { prompt: "How many NADH + H⁺ in all does the complete oxidation of one glucose give?", answer: "10", method: "2 + 2 + 6" },
      ],
      traps: [
        {
          title: "34 by the ETS, 4 at the substrate level",
          body: "Of the 38 ATP, the ETS makes **34**. The **4** (net) made at the substrate level sits among the options to catch a reader who mixes up the two ways of making ATP.",
        },
        {
          title: "FADH₂ is worth one less",
          body: "FADH₂ enters at **complex II**, below complex I, so it gives **2 ATP**, not 3. Counting every carrier as 3 overshoots.",
        },
      ],
    },
  ],
};
