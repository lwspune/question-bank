import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_MIXTURES_NOTE: SubtopicNote = {
  subtopicName: "Mixtures and Colloids",
  title: "Mixtures and Colloids",
  oneLineDefinition:
    "Pure substances and mixtures, what is in gunpowder, the properties of colloids, emulsions, and the isoelectric point of a protein.",
  whyItMatters:
    "Six questions in the bank, three on mixtures and three on colloids. Each asks you to sort a short list correctly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschmi-mixtures",
      name: "Pure substances and mixtures",
      intuition: "A pure substance has one kind of particle; a mixture (मिश्रण) is two or more substances that are not chemically joined.",
      definition:
        "- A **pure substance** (शुद्ध पदार्थ) is an element or a compound: iron, pure water.\n" +
        "- Gasoline, milk, sea water, air, soil and chalk are **mixtures**.\n" +
        "- **Gunpowder**: potassium nitrate, charcoal and sulphur.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Pure substance among iron, gasoline, milk, sea water", "Iron only"], pyqExampleId: "0ce9cd4a-fbb4-4f7f-ba89-69bb3e363dd6" },
          { cells: ["Not a mixture among water, air, soil, chalk", "Water"], pyqExampleId: "1573a64c-cbe8-465e-bde4-1d93695d9405" },
          { cells: ["Constituents of gunpowder", "Potassium nitrate, charcoal, sulphur"], pyqExampleId: "ac91a67b-0350-48a7-b72a-1389aee6397a" },
        ],
      },
      pyqExampleId: "1573a64c-cbe8-465e-bde4-1d93695d9405",
      selfCheckExample: {
        prompt: "Brass is made by melting copper and zinc together. Is it a pure substance or a mixture?",
        steps: ["The copper and zinc are not chemically combined.", "Their proportion can vary."],
        answer: "A mixture (an alloy).",
      },
      practiceSet: [{ prompt: "Is sea water a pure substance?", answer: "No, it is a mixture" }],
      traps: [
        {
          title: "Water is a compound",
          body: "Hydrogen and oxygen are **chemically combined** in water, so pure water is not a mixture. Air, soil and chalk are.",
        },
        {
          title: "No soda in gunpowder",
          body: "Gunpowder is nitrate, charcoal and sulphur. Sodium carbonate and calcium sulphate have no place in it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschmi-colloids",
      name: "Colloids",
      intuition: "In a colloid (कलिल) the particles are too small to settle but big enough to scatter light.",
      definition:
        "- Colloidal sols show the **Tyndall effect** and **Brownian motion**.\n" +
        "- One liquid dispersed in another it does not mix with is an **emulsion**, such as milk.\n" +
        "- The pH at which a protein colloid's charge reverses is its **isoelectric point**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Properties of colloidal sols", "Tyndall effect and Brownian motion"], pyqExampleId: "e6b3e15c-7d3d-415e-89d7-4330d6d5e86f" },
          { cells: ["Liquid dispersed in an immiscible liquid", "Emulsion"], pyqExampleId: "8af7ecee-f779-459f-9c9a-884d563641d6" },
          { cells: ["pH at which a protein colloid's charge reverses", "Isoelectric point"], pyqExampleId: "a7c85d20-b372-448b-b041-d3670140e2ae" },
        ],
      },
      pyqExampleId: "8af7ecee-f779-459f-9c9a-884d563641d6",
      selfCheckExample: {
        prompt: "Fog is tiny water drops spread through air. Is it a foam, an emulsion or an aerosol?",
        steps: ["The dispersed part is a liquid.", "It is spread through a gas, not a liquid."],
        answer: "An aerosol.",
      },
      practiceSet: [{ prompt: "What is the scattering of light by a colloid called?", answer: "The Tyndall effect" }],
      traps: [
        {
          title: "Maxwell is about gases",
          body: "The Maxwell distribution describes the speeds of gas molecules, and van der Waals forces act between molecules. Neither is a colloid property.",
        },
        {
          title: "Emulsion or foam",
          body: "Liquid in liquid is an **emulsion**; gas in liquid is a **foam**; liquid trapped in a solid network is a **gel**.",
        },
      ],
    },
  ],
};
