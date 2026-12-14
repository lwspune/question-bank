import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_MN_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and its Prevention",
  title: "Corrosion, its Prevention, and Alloys",
  oneLineDefinition:
    "Metals exposed to moist air corrode: silver turns black, copper turns green and iron rusts; rusting needs both air and water and is prevented by painting, oiling, galvanising and alloying.",
  whyItMatters:
    "24 questions, seventeen of them from the board papers. Alloys take eleven of the board questions: what brass, bronze and solder are made of (asked every year from 2023 to 2026), how stainless steel is made, and how alloying changes conductivity and melting point. The board also sets the three-tube experiment on the conditions for rusting and asks how galvanisation protects iron even when scratched.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsmn-corrosion",
      name: "Corrosion and rusting",
      intuition:
        "Leave three iron nails in three tubes: one in ordinary water open to air, one in boiled water under a layer of oil, one in dry air over a drying agent. Only the first one rusts. Rust needs both air and water together.",
      definition:
        "- **Corrosion:** the surface of a metal is attacked by air, moisture and other substances around it.\n" +
        "- **Silver** turns **black** in air: it reacts with sulphur in the air to form silver sulphide.\n" +
        "- **Copper** loses its shiny brown surface and gains a **green coat** of **basic copper carbonate**, as it reacts with moist carbon dioxide in the air.\n" +
        "- **Iron** acquires a coating of a **brown flaky substance**, **rust** (hydrated iron(III) oxide), when exposed to **moist air**.\n" +
        "- Rusting needs **both air and water**: in the three-tube experiment, iron rusts only in tube A (air and water), not in B (boiled water under oil, no air) or C (dry air with anhydrous calcium chloride, no water).\n" +
        "- **Prevention:** painting, oiling, greasing, **galvanising** (coating with zinc), chrome plating, anodising and making alloys.\n" +
        "- **Galvanised** iron is protected even when the zinc coat is broken, because zinc is more reactive and is oxidised in preference to iron.",
      formula: {
        label: "Conditions for rusting",
        latex: "\\text{Iron} + \\text{Oxygen (air)} + \\text{Water} \\rightarrow \\text{Rust},\\ \\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Three iron nails are kept in tubes A (tap water, open), B (boiled water with a layer of oil) and C (dry air with anhydrous calcium chloride). In which tube do the nails rust? Give reasons.",
        steps: [
          "A: the nails rust, because they are exposed to both air and water.",
          "B: no rust. Boiling removes the dissolved air, and the oil stops air from dissolving again.",
          "C: no rust. Anhydrous calcium chloride absorbs moisture, so the air is dry.",
          "So rusting needs both air and water.",
        ],
        answer: "Only in A; rusting needs both air and water",
      },
      practiceSet: [
        { prompt: "State two ways to prevent the rusting of iron.", answer: "Painting, oiling or greasing, galvanising (any two)" },
        { prompt: "Why are tarnished copper vessels cleaned with lemon or tamarind juice?", answer: "The acids in them dissolve the basic copper carbonate coating" },
        { prompt: "Which metal is protected from corrosion by a layer of its own oxide: aluminium, copper, silver or gold?", answer: "Aluminium" },
      ],
      pyqExampleId: "727164df-a373-4ed5-9b2b-de351bf3a865",
      traps: [
        {
          title: "Saying galvanised iron does not oxidise",
          body: "Something does get oxidised: the zinc, in place of the iron. That is why statement (P) in the board 2026 question is false.",
        },
        {
          title: "Saying aluminium is used for utensils because it is unreactive",
          body: "Aluminium is highly reactive, but a thin layer of its own oxide protects it from further corrosion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsmn-alloys",
      name: "Alloys",
      intuition:
        "Pure iron is soft and stretches when hot. Melt it with a little carbon and it becomes hard and strong steel; add nickel and chromium and it becomes stainless steel that does not rust. Mixing changes the properties of a metal.",
      definition:
        "- An **alloy** is a **homogeneous mixture** of two or more metals, or a metal and a non-metal.\n" +
        "- It is prepared by first **melting the primary metal** and then dissolving the other elements in it in definite proportions, and then cooling.\n" +
        "- An alloy has **lower electrical conductivity** and a **lower melting point** than the pure metal.\n" +
        "- An alloy of mercury is called an **amalgam**.\n" +
        "- Pure gold is **24 carat**; in India **22 carat** gold (22 parts gold, 2 parts silver or copper) is used for ornaments, since pure gold is too soft.",
      table: {
        columns: ["Alloy", "Made of", "Property or use"],
        rows: [
          { cells: ["Steel", "Iron and a little carbon (about 0.05%)", "Hard and strong"] },
          {
            cells: ["Stainless steel", "Iron with nickel and chromium", "Hard and does not rust"],
          },
          {
            cells: ["Brass", "Copper and zinc", "Lower conductivity and melting point than copper"],
            noteAmber: "Board 2025: brass is not made by dissolving tin in copper; copper with tin is bronze.",
            pyqExampleId: "11a5c14e-6918-4f67-acef-de707917e01d",
          },
          {
            cells: ["Bronze", "Copper and tin", "Lower conductivity and melting point than copper"],
            pyqExampleId: "25a043f7-1a65-49ee-a7ce-a77752e12e17",
          },
          {
            cells: ["Solder", "Lead and tin", "Low melting point: used for welding electrical wires together"],
            pyqExampleId: "2aa3f13d-1f3a-4341-ae11-532ff0984198",
          },
          { cells: ["Amalgam", "Mercury and another metal", "Any alloy of mercury"] },
        ],
      },
      practiceSet: [
        { prompt: "What are alloys?", answer: "Homogeneous mixtures of two or more metals, or a metal and a non-metal" },
        { prompt: "Zinc and tin are each dissolved in molten copper. Name the two alloys, in that order.", answer: "Brass and bronze" },
        { prompt: "Which alloy contains a non-metal: brass, bronze, amalgam or steel?", answer: "Steel (iron and carbon)" },
      ],
      pyqExampleId: "a5949145-6b9e-4e1b-bd26-04af1af47b3b",
      traps: [
        {
          title: "Swapping brass and bronze",
          body: "Brass has zinc; bronze has tin. Both have copper as the primary metal.",
        },
        {
          title: "Saying an alloy conducts better",
          body: "Alloying lowers both electrical conductivity and melting point. Solder is useful precisely because its melting point is low.",
        },
      ],
    },
  ],
};
