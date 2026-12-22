import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolytic Cells and Electrolysis",
  title: "Electrolysis: Electrolytic Cells and Faraday's Laws",
  oneLineDefinition:
    "An electrolytic cell uses an outside source of electricity to drive a reaction that would not run on its own; Faraday's laws link the mass deposited to the charge passed, m = ZIt, with one faraday (about 96500 C) for each mole of electrons.",
  whyItMatters:
    "7 questions: one from 2023 and two each from 2024, 2025 and 2026. Written questions asked Faraday's first law (2023 and 2025, both as an OR), the mass of copper deposited by a current (2025), four differences between galvanic and electrolytic cells (2024) and three metals extracted by electrolysis with three uses of the mercury cell (2026). The one-mark parts asked the value of one faraday in coulombs (2024) and the charge to reduce aluminium ions (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcec-twocells",
      name: "Galvanic cell and electrolytic cell compared",
      intuition:
        "The two cells are the same idea run in opposite directions. A galvanic cell lets a reaction that wants to happen push electrons out as electricity. An electrolytic cell takes electricity in and forces a reaction that would not happen by itself.",
      definition:
        "- In BOTH cells, oxidation happens at the anode and reduction at the cathode.\n" +
        "- Only the SIGNS of the electrodes swap: the anode is negative in a galvanic cell and positive in an electrolytic cell.\n" +
        "- In a simple electrolytic cell two copper strips dip in CuSO₄ solution: copper dissolves at the anode and is deposited at the cathode. This is how impure copper is purified.\n" +
        "- A \"distinguish\" answer must give BOTH sides of every point, in a two-column table.",
      table: {
        columns: ["Point", "Galvanic cell", "Electrolytic cell"],
        rows: [
          { cells: ["Energy change", "Chemical energy to electrical energy", "Electrical energy to chemical energy"] },
          { cells: ["Reaction", "Spontaneous", "Non-spontaneous, driven by an outside source"] },
          { cells: ["Sign of anode", "Negative", "Positive"] },
          { cells: ["Sign of cathode", "Positive", "Negative"] },
          { cells: ["Salt bridge", "Usually needed (two separate solutions)", "Not needed (both electrodes in one electrolyte)"] },
          { cells: ["Example", "Daniell cell", "Electrolysis of CuSO₄ solution"], noteAmber: "Board 2024 asked four differences: write four full rows, each with both sides." },
        ],
      },
      practiceSet: [
        { prompt: "Which electrode is positive in an electrolytic cell?", answer: "The anode" },
        { prompt: "At which electrode does oxidation take place in an electrolytic cell?", answer: "At the anode, the same as in a galvanic cell" },
        { prompt: "When impure copper is purified by electrolysis, which electrode is the impure copper?", answer: "The anode, which dissolves" },
      ],
      pyqExampleId: "90ee6457-a0c0-463a-8ebc-d65370596cc6",
      traps: [
        {
          title: "Swapping oxidation and reduction",
          body: "Only the signs of the electrodes change between the two cells. Oxidation is ALWAYS at the anode and reduction ALWAYS at the cathode.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcec-industry",
      name: "Metals won by electrolysis and the mercury cell",
      intuition:
        "Some metals hold on to their combined form so tightly that no chemical reducing agent can free them. For these, electricity itself is the reducing agent. Small electrochemical cells do the opposite job: the mercury cell turns a reaction into a steady small current.",
      definition:
        "- **Metals extracted electrolytically:** sodium and magnesium from their fused chlorides, aluminium from aluminium oxide dissolved in cryolite; potassium and calcium also. No suitable chemical reducing agent is available for them.\n" +
        "- **Mercury cell (a primary cell):** anode zinc-mercury amalgam, cathode a paste of HgO and carbon, electrolyte a paste of KOH and ZnO.\n" +
        "- Anode: \\(\\text{Zn(Hg)} + 2\\text{OH}^- \\rightarrow \\text{ZnO(s)} + \\text{H}_2\\text{O} + 2e^-\\). Cathode: \\(\\text{HgO} + \\text{H}_2\\text{O} + 2e^- \\rightarrow \\text{Hg(l)} + 2\\text{OH}^-\\).\n" +
        "- Its potential is about 1.35 V and stays constant through its life, because no ion whose concentration can change takes part in the overall reaction. So it suits low-current devices.",
      table: {
        columns: ["Asked for", "Answer"],
        rows: [
          { cells: ["Metals extracted electrolytically", "Sodium, magnesium, aluminium (also potassium, calcium)"] },
          { cells: ["How aluminium is obtained", "Electrolysis of aluminium oxide in the presence of cryolite"] },
          { cells: ["Potential of the mercury cell", "About 1.35 V, constant over its life"] },
          { cells: ["Uses of the mercury cell", "Hearing aids, wrist watches, cameras and other low-current devices"], noteAmber: "Board 2026 asked three metals and three uses of the mercury cell in one question." },
        ],
      },
      practiceSet: [
        { prompt: "From which compound is sodium obtained by electrolysis?", answer: "Fused (molten) sodium chloride" },
        { prompt: "Why does the potential of a mercury cell stay constant?", answer: "No ion whose concentration can change takes part in its overall reaction" },
        { prompt: "Is the mercury cell primary or secondary?", answer: "Primary: it cannot be recharged" },
      ],
      pyqExampleId: "67195543-a4a4-4279-a284-49e624b43517",
      traps: [
        {
          title: "Giving a purification for an extraction",
          body: "Refining impure copper by electrolysis is purification, not extraction. For \"metals extracted electrolytically\" name the very reactive metals: sodium, magnesium and aluminium first, then potassium or calcium.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcec-faradaylaws",
      name: "Faraday's laws and the faraday",
      intuition:
        "Each copper ion needs exactly two electrons to become a copper atom. So the number of atoms deposited is fixed by the number of electrons passed, that is by the charge. Double the charge and you double the copper.",
      definition:
        "- **First law:** the mass of a substance deposited or liberated at an electrode is directly proportional to the quantity of electricity passed: \\(m \\propto Q\\), so \\(m = ZQ = ZIt\\). Z is the electrochemical equivalent, the mass deposited by 1 coulomb.\n" +
        "- **Second law:** when the same quantity of electricity passes through different electrolytes, the masses liberated are proportional to their equivalent weights (atomic mass divided by the electrons needed per ion): \\(\\dfrac{m_1}{m_2} = \\dfrac{E_1}{E_2}\\).\n" +
        "- **One faraday (1 F)** is the charge on one mole of electrons: \\(96487 \\approx 96500\\) C.\n" +
        "- Electrons per mole of product: Ag⁺ needs 1 F, Cu²⁺ and Ni²⁺ need 2 F, Al³⁺ needs 3 F.\n" +
        "- Working rule: \\(Q = I \\times t\\) (t in seconds), moles of electrons \\(= Q/F\\), then use the electrode reaction.",
      formula: {
        label: "Mass deposited in electrolysis",
        latex: "m = ZIt = \\frac{M \\times I \\times t}{n \\times F}",
        symbols: [
          { symbol: "\\(M\\)", meaning: "molar mass of the substance, g mol⁻¹" },
          { symbol: "\\(n\\)", meaning: "electrons needed per ion" },
          { symbol: "\\(I\\)", meaning: "current in amperes" },
          { symbol: "\\(t\\)", meaning: "time in seconds" },
        ],
      },
      authoredExample: {
        prompt: "A current of 2.5 A is passed through NiSO₄ solution for 20 minutes. Calculate the mass of nickel deposited at the cathode. (Ni = 58.7, F = 96500 C mol⁻¹)",
        steps: [
          "Given: \\(I = 2.5\\) A, \\(t = 20 \\times 60 = 1200\\) s.",
          "Charge: \\(Q = It = 2.5 \\times 1200 = 3000\\) C.",
          "Cathode reaction: \\(\\text{Ni}^{2+} + 2e^- \\rightarrow \\text{Ni}\\), so \\(2 \\times 96500 = 193000\\) C deposit 58.7 g.",
          "Mass: \\(m = \\dfrac{58.7 \\times 3000}{193000} = 0.912\\) g.",
        ],
        answer: "0.912 g of nickel",
      },
      selfCheckExample: {
        prompt: "How long must a current of 4.0 A flow through molten Al₂O₃ (with cryolite) to deposit 2.7 g of aluminium? (Al = 27, F = 96500 C mol⁻¹)",
        steps: [
          "Moles of Al \\(= 2.7/27 = 0.1\\) mol; \\(\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}\\), so 0.3 mol of electrons.",
          "\\(Q = 0.3 \\times 96500 = 28950\\) C.",
          "\\(t = Q/I = 28950/4.0 = 7237.5\\) s.",
        ],
        answer: "7237.5 s (about 2 hours)",
      },
      practiceSet: [
        { prompt: "The same charge deposits 2.16 g of silver from AgNO₃ and some copper from CuSO₄ in series. Find the copper. (Equivalent weights Ag 108, Cu 31.75)", answer: "0.635 g", method: "\\(m_{\\text{Cu}} = 2.16 \\times 31.75/108\\)" },
        { prompt: "How many faradays are needed to form 1 mol of Cl₂ from Cl⁻ ions?", answer: "2 F", method: "\\(2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-\\)" },
        { prompt: "What is the electrochemical equivalent of a substance?", answer: "The mass of it deposited by 1 coulomb of charge" },
      ],
      pyqExampleId: "61343dbe-74aa-43ab-9998-03889f0f62c2",
      traps: [
        {
          title: "Time left in minutes",
          body: "\\(Q = It\\) needs t in SECONDS. Multiply minutes by 60 before anything else, or the mass comes out 60 times too small.",
        },
        {
          title: "One faraday for every ion",
          body: "1 F deposits a mole only of a singly charged ion. A doubly charged ion (Cu²⁺) needs 2 F a mole, a triply charged one (Al³⁺) needs 3 F. Read n from the electrode reaction.",
        },
      ],
    },
  ],
};
