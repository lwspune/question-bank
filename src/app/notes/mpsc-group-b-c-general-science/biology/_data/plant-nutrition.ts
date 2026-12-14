import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_PLANT_NUTRITION_NOTE: SubtopicNote = {
  subtopicName: "Plant Nutrition and Soil Water",
  title: "Plant Nutrition and Soil Water",
  oneLineDefinition:
    "The framework elements of a plant, macro and micro nutrients and what each does, the signs of a missing nutrient, the ripening hormone, and what too much or too salty water does.",
  whyItMatters:
    "Twelve questions in the bank, eight of them on nutrient elements. Learn which elements build the plant, which are needed in traces, and one job of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbipn-nutrients",
      name: "Nutrient elements",
      intuition:
        "Carbon, hydrogen and oxygen build the plant from air and water; the other elements come from the soil, some in bulk and some in traces.",
      definition:
        "- **Framework elements**: **carbon, hydrogen and oxygen**.\n" +
        "- **Micronutrients** include **zinc**, copper, manganese, iron, boron, molybdenum and chlorine; sulphur, potassium and magnesium are macronutrients.\n" +
        "- **Nitrogen**: proteins, nucleic acids, hormones. **Magnesium**: chlorophyll. **Phosphorus**: nucleic acids, ATP. **Sulphur**: amino acids, **not** nucleic acids.\n" +
        "- **Potassium** helps water and mineral uptake, organic acid metabolism and activates enzymes.\n" +
        "- **Boron** is tied to **calcium metabolism**.\n" +
        "- Phosphorus lack: stunted, dark green leaves with **necrotic spots**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Framework elements of plants", "Carbon, hydrogen and oxygen"], pyqExampleId: "1ae23bf1-5e02-4e88-b290-616b92ddae4b" },
          { cells: ["Micronutrient: S, K, Mg or Zn", "Zinc"], pyqExampleId: "363e23fb-af1f-460b-8ffc-2b3a245a292a" },
          { cells: ["Element and function paired wrongly", "Sulphur: component of nucleic acids"], pyqExampleId: "23ef473d-564d-424c-a238-36edb41cdd2e" },
          { cells: ["Why potassium matters", "Water uptake, acid metabolism, enzymes: all three"], pyqExampleId: "30ade041-6294-4668-bfe4-3c674d789114" },
          { cells: ["Mineral tied to calcium metabolism", "Boron"], pyqExampleId: "48248045-959a-43a0-9f13-5ad7cd3779e3" },
          { cells: ["Phosphorus-lack symptom: dark leaves, dead patches", "Necrotic spots"], pyqExampleId: "a381550b-b677-4a3e-b93b-a46af65372d0" },
        ],
      },
      pyqExampleId: "23ef473d-564d-424c-a238-36edb41cdd2e",
      selfCheckExample: {
        prompt: "Which element sits at the centre of a chlorophyll molecule?",
        steps: ["Chlorophyll is built round one metal atom.", "That atom is magnesium."],
        answer: "Magnesium.",
      },
      practiceSet: [
        { prompt: "Name the three framework elements of a plant.", answer: "Carbon, hydrogen, oxygen" },
        { prompt: "Is zinc a macro or micro nutrient?", answer: "Micro" },
      ],
      traps: [
        {
          title: "Sulphur is in proteins, not nucleic acids",
          body: "Nitrogen and phosphorus are in nucleic acids; **sulphur** is in the amino acids cysteine and methionine. That is the wrong pair.",
        },
        {
          title: "Necrosis is not chlorosis",
          body: "**Chlorosis** is yellowing. Dark green leaves with **dead** patches show **necrotic spots**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbipn-water",
      name: "Water, hormones and the soil",
      intuition:
        "Roots need air as much as water, and ripening is set off by a gas.",
      definition:
        "- **Over-watering** kills a plant because the **roots are deprived of oxygen**.\n" +
        "- **Ethylene** is the **fruit-ripening hormone**.\n" +
        "- In farming, groundwater is tapped by **sinking wells**; canals, ponds and tanks hold surface water.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Why over-watering kills a plant", "Roots are deprived of oxygen"], pyqExampleId: "b2d4b53c-8a38-4213-a875-2467de259d69" },
          { cells: ["Fruit-ripening hormone", "Ethylene"], pyqExampleId: "ffb940d2-7b3b-471e-968e-e7ab57dbe8bd" },
          { cells: ["Groundwater is tapped by", "Sinking wells"], pyqExampleId: "79eff44f-0ea2-4560-b858-0b15b517c4e5" },
        ],
      },
      pyqExampleId: "ffb940d2-7b3b-471e-968e-e7ab57dbe8bd",
      selfCheckExample: {
        prompt: "Why do unripe bananas ripen faster in a closed bag with a ripe one?",
        steps: ["Ripe fruit gives off a gas hormone.", "Trapped in the bag, ethylene speeds the others."],
        answer: "Ethylene from the ripe banana.",
      },
      practiceSet: [{ prompt: "Which hormone ripens fruit?", answer: "Ethylene" }],
      traps: [
        {
          title: "Auxin grows, ethylene ripens",
          body: "Auxin, gibberellin and cytokinin control growth and division. **Ripening** is **ethylene**.",
        },
        {
          title: "Too much water starves roots of air",
          body: "Water does not neutralise the soil or feed parasites. It **fills the air spaces**, so the roots cannot breathe.",
        },
      ],
    },
  ],
};
