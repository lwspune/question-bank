import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AM_DIAZONIUM_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Diazonium Salts",
  title: "What a Diazonium Salt Does: Sandmeyer Swaps and Azo Coupling",
  oneLineDefinition:
    "A diazonium salt either loses N₂ and takes a new group on the ring (Cl, Br, CN, I, F, H, OH or NO₂) or keeps the N=N and couples with phenol or aniline to give a coloured azo compound.",
  whyItMatters:
    "3 questions. The coupling reaction was asked twice, as a one-sentence item in 2023 and as a written question in 2024, and the Sandmeyer reaction came as a written question in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcam-replace",
      name: "Replacing the N₂ group: Sandmeyer and the rest",
      intuition:
        "N₂ is one of the most stable molecules there is, so the diazonium group is a very good leaving group. Give it a partner (a halide with copper(I), iodide, water, a reducing agent) and nitrogen bubbles off while the partner takes its place on the ring.",
      definition:
        "- **Sandmeyer reaction:** Cl, Br or CN is put on the ring by the copper(I) salt with its acid: CuCl/HCl, CuBr/HBr, CuCN/KCN. Nitrogen gas is given off.\n" +
        "- **Gatterman reaction:** the same Cl or Br swap with copper powder and the halogen acid; the Sandmeyer yield is better.\n" +
        "- **Iodide:** KI solution gives the iodoarene directly: \\(\\text{ArN}_2^+\\text{Cl}^- + \\text{KI} \\rightarrow \\text{ArI} + \\text{KCl} + \\text{N}_2\\).\n" +
        "- **Fluoride:** HBF₄ precipitates the fluoroborate, which on heating gives the aryl fluoride.\n" +
        "- **Hydrogen:** H₃PO₂ (phosphinic acid) or ethanol reduces the salt to the arene.\n" +
        "- **Hydroxyl:** let the solution warm to 283 K and the salt is hydrolysed to the phenol.\n" +
        "- **Nitro:** the fluoroborate heated with aqueous NaNO₂ and copper gives the nitroarene.",
      table: {
        columns: ["Reagent on ArN₂⁺Cl⁻", "Group that replaces N₂", "Name"],
        rows: [
          { cells: ["CuCl + HCl", "Cl", "Sandmeyer"] },
          { cells: ["CuBr + HBr", "Br", "Sandmeyer"] },
          { cells: ["CuCN + KCN", "CN", "Sandmeyer"] },
          { cells: ["Cu powder + HCl or HBr", "Cl or Br", "Gatterman"] },
          { cells: ["KI", "I", "Direct replacement"] },
          { cells: ["HBF₄, then heat", "F", "Through the fluoroborate"] },
          { cells: ["H₃PO₂ or CH₃CH₂OH", "H", "Reduction to the arene"] },
          { cells: ["Warm water, 283 K", "OH", "Hydrolysis to phenol"] },
        ],
      },
      selfCheckExample: {
        prompt: "How is iodobenzene made from aniline? Write the two steps.",
        steps: [
          "Diazotise: \\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\)",
          "Add KI solution: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{KI} \\rightarrow \\text{C}_6\\text{H}_5\\text{I} + \\text{KCl} + \\text{N}_2\\)",
        ],
        answer: "Diazotise aniline, then treat the diazonium salt with KI",
      },
      practiceSet: [
        { prompt: "What does benzenediazonium chloride give when its solution is allowed to warm to 283 K?", answer: "Phenol, C₆H₅OH" },
        { prompt: "Which gives the better yield of chlorobenzene: Sandmeyer or Gatterman?", answer: "Sandmeyer" },
        { prompt: "What does benzenediazonium chloride give with hypophosphorous acid, H₃PO₂?", answer: "Benzene" },
      ],
      pyqExampleId: "83150e45-4c37-48d4-b1ff-f4eb02ba7547",
      traps: [
        {
          title: "Copper powder in a Sandmeyer answer",
          body: "Sandmeyer uses the copper(I) salt (CuCl, CuBr, CuCN). Copper powder with the halogen acid is the Gatterman reaction. Name the right one for the reagent you write.",
        },
        {
          title: "Forgetting the nitrogen gas",
          body: "Every replacement reaction gives off N₂. An equation with the new aryl compound but no N₂ is unbalanced.",
        },
        {
          title: "Sandmeyer for iodine",
          body: "Iodine needs no copper: KI alone replaces the diazonium group. Sandmeyer covers Cl, Br and CN only.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcam-coupling",
      name: "Azo coupling: the N=N stays",
      intuition:
        "Here the diazonium ion keeps its two nitrogens and acts as an electrophile. It attacks a ring that is rich in electrons (phenol or aniline) at the para position, and the -N=N- bridge joins the two rings into one long conjugated system that absorbs light, so the product is coloured.",
      definition:
        "- **Coupling:** benzenediazonium chloride reacts with phenol at its **para** position to give **p-hydroxyazobenzene**, an **orange dye**; the phenol coupling is done in alkaline solution (OH⁻).\n" +
        "- With **aniline** it gives **p-aminoazobenzene**, a **yellow dye**.\n" +
        "- The N=N (azo) group is **kept**, so no nitrogen gas is given off.\n" +
        "- Coupling is an **electrophilic substitution** on the phenol or aniline ring.\n" +
        "- Azo compounds are often coloured and are used as dyes.",
      table: {
        columns: ["Couples with", "Product", "Colour"],
        rows: [
          { cells: ["Phenol, C₆H₅OH (alkaline)", "p-Hydroxyazobenzene, C₆H₅N=NC₆H₄OH", "Orange"] },
          { cells: ["Aniline, C₆H₅NH₂", "p-Aminoazobenzene, C₆H₅N=NC₆H₄NH₂", "Yellow"] },
        ],
      },
      practiceSet: [
        { prompt: "What does benzenediazonium chloride give with aniline?", answer: "p-Aminoazobenzene, a yellow dye" },
        { prompt: "At which position of phenol does the diazonium ion couple?", answer: "The para position" },
        { prompt: "Is nitrogen gas given off in a coupling reaction?", answer: "No: the N=N group stays in the azo product" },
      ],
      pyqExampleId: "d52c82b8-de73-4d40-af42-33abdb9b9ac4",
      traps: [
        {
          title: "Nitrogen gas in a coupling equation",
          body: "Coupling keeps the N=N bridge. N₂ comes off only in the replacement reactions.",
        },
        {
          title: "Calling coupling a replacement",
          body: "In coupling the diazonium group attacks the other ring (electrophilic substitution); it is not replaced. The product has two rings joined by -N=N-.",
        },
      ],
    },
  ],
};
