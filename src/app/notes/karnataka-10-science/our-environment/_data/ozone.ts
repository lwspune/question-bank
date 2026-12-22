import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_OE_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Layer Depletion",
  title: "The Ozone Layer: Poison Below, Shield Above",
  oneLineDefinition:
    "Ozone (O₃) is a deadly poison at ground level, but the ozone layer high in the atmosphere shields the earth from the sun's ultraviolet radiation; synthetic chemicals called CFCs have been thinning it since the 1980s.",
  whyItMatters:
    "2 questions, both short answers: why ozone is essential though it is a deadly poison (2024), and the function of the ozone layer (2025). The importance of ozone was also asked inside a 2026 food chain question, and the chemical that depletes it inside a 2026 waste question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsoe-shield",
      name: "Why the ozone layer matters",
      intuition:
        "Think of an umbrella. Held over your head in the rain it keeps you dry; stuck in your path on the road it trips you up. Ozone is the same gas in both places, and only its height decides whether it helps or harms.",
      definition:
        "- **Ozone** is a molecule of **three oxygen atoms**, O₃. Ordinary oxygen, O₂, is needed by all aerobic life.\n" +
        "- At **ground level** ozone is a **deadly poison**.\n" +
        "- In the **upper atmosphere** the ozone layer **shields the surface of the earth from ultraviolet (UV) radiation** of the sun.\n" +
        "- UV radiation is very harmful to living things; in human beings it causes **skin cancer**.\n" +
        "- So ozone is harmful where we breathe it and essential where it stops UV rays.",
      table: {
        columns: ["Where the ozone is", "What it does"],
        rows: [
          { cells: ["Near the ground", "A deadly poison for living things"], pyqExampleId: "cf78ca10-7524-4f4f-9b5d-36f050122ef9", noteAmber: "Board 2024 asked: justify, ozone is a poison yet essential for life" },
          { cells: ["High in the atmosphere", "Absorbs the sun's UV radiation and protects life"], pyqExampleId: "804acccf-a268-4565-a499-bad96618ce19", noteAmber: "Board 2025 asked: the function of the ozone layer" },
        ],
      },
      practiceSet: [
        { prompt: "How many oxygen atoms make one ozone molecule?", answer: "Three" },
        { prompt: "Name one disease that ultraviolet radiation causes in human beings.", answer: "Skin cancer" },
        { prompt: "Which radiation from the sun does the ozone layer stop?", answer: "Ultraviolet (UV) radiation" },
      ],
      pyqExampleId: "804acccf-a268-4565-a499-bad96618ce19",
      traps: [
        {
          title: "Ozone called harmless",
          body: "\"Justify\" wants both halves: ozone is a deadly poison at ground level, and it is essential up high because it stops UV rays.",
        },
        {
          title: "Heat rays in place of UV",
          body: "The ozone layer stops ultraviolet radiation, not heat (infrared) rays. Write UV by name.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsoe-cfcs",
      name: "How ozone forms and how CFCs thin it",
      intuition:
        "High in the sky, UV light keeps breaking oxygen molecules and the pieces join up again as ozone. CFCs released on the ground drift up and break the ozone faster than it can be made.",
      definition:
        "- **Formation:** high-energy UV radiation splits some O₂ molecules into free oxygen atoms. Each free atom joins an O₂ molecule to make ozone, O₃.\n" +
        "- **Depletion:** the amount of ozone began to **drop sharply in the 1980s**. The fall is linked to synthetic chemicals called **chlorofluorocarbons (CFCs)**, used as **refrigerants** and in **fire extinguishers**.\n" +
        "- **Action taken:** in **1987** the United Nations Environment Programme (UNEP) got an agreement to **freeze CFC production at 1986 levels**. Makers must now produce CFC-free refrigerators.",
      formula: {
        label: "Making ozone",
        latex: "\\text{O}_2 \\xrightarrow{\\text{UV}} \\text{O} + \\text{O}; \\quad \\text{O} + \\text{O}_2 \\rightarrow \\text{O}_3",
      },
      authoredExample: {
        prompt: "How many oxygen atoms are needed to make 4 molecules of ozone, and how many O₂ molecules is that?",
        steps: [
          "One ozone molecule, O₃, has 3 oxygen atoms.",
          "4 molecules need 4 × 3 = 12 atoms.",
          "Each O₂ molecule has 2 atoms: 12 ÷ 2 = 6 molecules of O₂.",
        ],
        answer: "12 oxygen atoms, that is 6 molecules of O₂",
      },
      selfCheckExample: {
        prompt: "An old refrigerator and an old fire extinguisher are thrown away. Which chemical from them can harm the ozone layer?",
        steps: [
          "Both used CFCs, in the cooling gas and in the extinguisher.",
        ],
        answer: "Chlorofluorocarbons (CFCs)",
      },
      practiceSet: [
        { prompt: "In which decade did the ozone in the atmosphere begin to fall sharply?", answer: "The 1980s" },
        { prompt: "Which organisation got the 1987 agreement on CFC production?", answer: "The United Nations Environment Programme (UNEP)" },
      ],
      traps: [
        {
          title: "The 1987 agreement called a ban",
          body: "UNEP's 1987 agreement froze CFC production at 1986 levels; it did not end it at once.",
        },
        {
          title: "Carbon dioxide named for ozone loss",
          body: "Ozone depletion is linked to CFCs. Carbon dioxide is linked to the greenhouse effect, a different problem.",
        },
      ],
    },
  ],
};
