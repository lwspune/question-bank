import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SU_COLLOIDS_NOTE: SubtopicNote = {
  subtopicName: "Colloids",
  title: "Colloids",
  oneLineDefinition:
    "Kinds of colloid, their charge and coagulation, and where they are used.",
  whyItMatters:
    "5 questions: 2 EASY and 3 MODERATE. Three of them are from 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccsu-kinds",
      name: "Kinds, properties and uses",
      intuition:
        "Colloidal particles, 1 to 1000 nm, are too small to settle and large enough to scatter light.",
      definition:
        "- **Lyophilic** (solvent-loving): starch, gum, gelatin. Stable. **Lyophobic**: metals, sulphides, hydroxides. Easily coagulated.\n" +
        "- **Multimolecular**: many small atoms or molecules together, such as gold sol and \\(\\mathrm{S_8}\\) sol. **Macromolecular**: single big molecules, such as starch and proteins. **Associated**: micelles, such as soap.\n" +
        "- **Tyndall effect**: a beam becomes visible. **Brownian movement**: **unbalanced** hits by the medium.\n" +
        "- Colligative effects are small, as there are few particles.\n" +
        "- **Uses**: colloidal **sulphur** for skin disease, **antimony** for kala-azar, **silver** (argyrol) for eyes, **gold** for injection.",
      visualizationSlug: "matt-colloid-tyndall",
      formula: {
        label: "Size",
        latex: "1\\ \\text{nm}<\\text{colloidal particle}<1000\\ \\text{nm}",
      },
      authoredExample: {
        prompt: "Soap solution above a certain concentration scatters light. Which kind of colloid is it?",
        steps: [
          "Many soap ions gather into a micelle.",
        ],
        answer: "Associated colloid",
      },
      selfCheckExample: {
        prompt: "Is starch in water lyophilic or lyophobic, and is it multimolecular?",
        steps: [
          "Starch is one large molecule and loves water.",
        ],
        answer: "Lyophilic, and not multimolecular (it is macromolecular)",
      },
      practiceSet: [
        { prompt: "Colloid used against kala-azar?", answer: "antimony" },
        { prompt: "Type of colloid: milk?", answer: "emulsion" },
        { prompt: "Colloid type: smoke?", answer: "aerosol" },
        { prompt: "Motion that stops particles from settling?", answer: "Brownian movement" },
      ],
      pyqExampleId: "f7c5035e-0faf-43f0-a1be-b6e1c4ce2bc2",
      traps: [
        {
          title: "Balanced and unbalanced",
          body: "If hits from all sides were balanced, the particle would not move. One word makes the statement false.",
        },
        {
          title: "Gold sol is all of the others",
          body: "It is lyophobic, multimolecular and negative. Three options are true, so the one that does not fit is macromolecular.",
        },
        {
          title: "Silver for the skin",
          body: "Silver sol is an eye lotion. For the skin it is sulphur.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsu-charge",
      name: "Charge and coagulation",
      intuition:
        "A sol particle picks up the ion that is in excess and that it has in common. Like charges then keep the particles apart, until an opposite ion cancels them.",
      definition:
        "- \\(\\mathrm{FeCl_3}\\) in **hot water**: takes \\(\\mathrm{Fe^{3+}}\\), **positive** sol. \\(\\mathrm{FeCl_3}\\) in **NaOH**: takes \\(\\mathrm{OH^-}\\), **negative** sol.\n" +
        "- \\(\\mathrm{AgNO_3}\\) added to excess KI: \\(\\mathrm{AgI/I^-}\\), negative. KI added to excess \\(\\mathrm{AgNO_3}\\): \\(\\mathrm{AgI/Ag^+}\\), positive.\n" +
        "- Positive sols: metal hydroxides, haemoglobin. Negative: metals, \\(\\mathrm{As_2S_3}\\), starch, clay.\n" +
        "- **Hardy-Schulze**: the ion of **opposite** charge coagulates, and a higher charge is stronger.\n" +
        "- For a negative sol: \\(\\mathrm{Al^{3+}}\\) > \\(\\mathrm{Ba^{2+}}\\) > \\(\\mathrm{Na^+}\\).\n" +
        "- Higher coagulating **value** means weaker coagulating **power**.",
      formula: {
        label: "For a positive sol",
        latex: "\\mathrm{[Fe(CN)_6]^{4-}>PO_4^{3-}>SO_4^{2-}>Cl^-}",
      },
      authoredExample: {
        prompt: "Which is best to coagulate \\(\\mathrm{As_2S_3}\\) sol: NaCl, \\(\\mathrm{BaCl_2}\\) or \\(\\mathrm{AlCl_3}\\)?",
        steps: [
          "The sol is negative, so the positive ion acts.",
          "\\(\\mathrm{Al^{3+}}\\) has the highest charge.",
        ],
        answer: "\\(\\mathrm{AlCl_3}\\)",
      },
      selfCheckExample: {
        prompt: "Towards which electrode does the sol made from ferric chloride and hot water move?",
        steps: [
          "Its particles are positive.",
        ],
        answer: "The negative electrode (cathode)",
      },
      practiceSet: [
        { prompt: "Charge on gold sol?", answer: "negative" },
        { prompt: "Movement of colloid particles in an electric field?", answer: "electrophoresis" },
        { prompt: "Best for a positive sol: sulphate or chloride?", answer: "sulphate" },
        { prompt: "Method that removes ions from a sol?", answer: "dialysis" },
      ],
      pyqExampleId: "20705de6-9c7a-47ad-a09c-06a2921d63a5",
      traps: [
        {
          title: "The ion that is adsorbed",
          body: "Chloride and sodium ions are also present, but the particle prefers an ion it shares with its own solid: \\(\\mathrm{Fe^{3+}}\\) or \\(\\mathrm{OH^-}\\).",
        },
        {
          title: "Ion of the same charge",
          body: "For a positive sol only the negative ions matter. The metal ion of the added salt does nothing.",
        },
        {
          title: "The big complex ion",
          body: "\\(\\mathrm{[Fe(CN)_6]^{4-}}\\) looks weak because it is large. Its charge is 4, so it comes first.",
        },
      ],
    },
  ],
};
