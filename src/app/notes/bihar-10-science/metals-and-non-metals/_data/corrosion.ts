import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MN_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and its Prevention",
  title: "Corrosion, Galvanising and Alloys",
  oneLineDefinition:
    "Metals slowly corrode when air, moisture or gases in the air attack them, iron rusts only when both air and water are present, and coating it with zinc or making an alloy protects it.",
  whyItMatters:
    "3 questions, all MCQs: the name for coating iron with zinc (2024), the metal mixed with gold to make an alloy (2025), and the alloy of lead and tin (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsmn-rust-guard",
      name: "Corrosion, rusting and how to prevent it",
      intuition:
        "Leave a new iron gate unpainted through one monsoon and a brown flaky powder appears on it. That is rust, and it forms only because the gate had both air and rainwater on it. Keep either one away and the iron stays safe.",
      definition:
        "- **Corrosion:** a metal surface is slowly attacked by **air, moisture or gases** around it.\n" +
        "- **Silver** turns **black**: it reacts with sulphur in the air to form **silver sulphide**.\n" +
        "- **Copper** loses its brown shine and gets a **green coat** of basic copper carbonate (moist carbon dioxide in the air).\n" +
        "- **Iron** gets a **brown, flaky** coat called **rust**. Iron rusts only when **both air (oxygen) and water** are present.\n" +
        "- **Prevention:** painting, oiling, greasing, **galvanising**, chrome plating, anodising, or making **alloys**.\n" +
        "- **Galvanisation:** coating iron or steel with a **thin layer of zinc**. The iron is protected even if the zinc coat is scratched, because the more reactive zinc reacts first.",
      authoredExample: {
        prompt: "Iron nails are kept in three test tubes: A, in tap water open to the air; B, in boiled water with a layer of oil on top; C, in dry air over anhydrous calcium chloride. In which tube do the nails rust, and why?",
        steps: [
          "Tube A has both air (dissolved and above the water) and water.",
          "Tube B has water but no air: boiling drove the air out and the oil keeps it out.",
          "Tube C has air but no water: the calcium chloride soaks up the moisture.",
          "Rusting needs both, so only tube A has rust.",
        ],
        answer: "Only in tube A, because rusting needs both air and water",
      },
      selfCheckExample: {
        prompt: "The zinc coat on a galvanised iron bucket gets scratched. Why does the iron still not rust?",
        steps: [
          "Zinc is more reactive than iron.",
          "So air and water attack the zinc around the scratch before they attack the iron.",
        ],
        answer: "Zinc, being more reactive, corrodes first and protects the iron",
      },
      practiceSet: [
        { prompt: "What is the black coating on old silver articles?", answer: "Silver sulphide" },
        { prompt: "What forms the green coat on old copper vessels?", answer: "Basic copper carbonate, from moist carbon dioxide in the air" },
        { prompt: "Name two ways of preventing rusting other than galvanising.", answer: "Painting and oiling (also greasing, chrome plating, alloying)" },
      ],
      pyqExampleId: "a30798f3-f1b1-4277-9874-1a1c230f0943",
      traps: [
        {
          title: "Galvanisation called electroplating",
          body: "Electroplating uses a current to put any metal on another. The name for a zinc coat on iron is galvanisation.",
        },
        {
          title: "Rust from water alone",
          body: "Iron in boiled water under oil does not rust. Rusting needs both air and water at the same time.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsmn-alloy-mix",
      name: "Alloys and what they are made of",
      intuition:
        "Pure iron is soft and pure gold is too soft for a ring. Melt in a little of another element and the mixture becomes hard and strong. Changing a metal by mixing is called alloying.",
      definition:
        "- An **alloy** is a **homogeneous mixture** of two or more metals, or of a metal and a non-metal.\n" +
        "- It is made by **melting** the main metal, **dissolving** the others in it in definite amounts, and cooling.\n" +
        "- An alloy has a **lower melting point** and **lower electrical conductivity** than its pure metals.\n" +
        "- If one of the metals is **mercury**, the alloy is called an **amalgam**.\n" +
        "- **Pure gold (24 carat)** is very soft, so it is mixed with **silver or copper**; **22 carat** gold is 22 parts gold and 2 parts copper or silver.",
      table: {
        columns: ["Alloy", "Made of", "Property or use"],
        rows: [
          { cells: ["Steel", "Iron with a little carbon", "Hard and strong"] },
          { cells: ["Stainless steel", "Iron, nickel and chromium", "Hard, does not rust"] },
          { cells: ["Brass", "Copper and zinc", "Poorer conductor than copper"] },
          { cells: ["Bronze", "Copper and tin", "Poorer conductor than copper"] },
          {
            cells: ["Solder", "Lead and tin", "Low melting point, joins electrical wires"],
            noteAmber: "Board 2026 asked the alloy of lead and tin.",
          },
          { cells: ["Amalgam", "Mercury and another metal", "Any alloy that contains mercury"] },
          { cells: ["22 carat gold", "Gold with copper or silver", "Harder than pure gold, for ornaments"] },
        ],
      },
      practiceSet: [
        { prompt: "What is an amalgam?", answer: "An alloy in which one of the metals is mercury" },
        { prompt: "Why is solder used for joining electrical wires?", answer: "It has a low melting point" },
        { prompt: "Name the metals in brass.", answer: "Copper and zinc" },
      ],
      pyqExampleId: "8d551ab9-5822-482b-90dd-a4870c7bcf9d",
      traps: [
        {
          title: "Brass and bronze mixed up",
          body: "Brass is copper with zinc; bronze is copper with tin. Learn them as two pairs: brass and zinc, bronze and tin.",
        },
        {
          title: "Gold alloyed with only one metal",
          body: "NCERT says gold is alloyed with either silver or copper, so remember both. In a written answer, name both metals.",
        },
      ],
    },
  ],
};
