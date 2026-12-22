import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_MN_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and its Prevention",
  title: "Corrosion and its Prevention",
  oneLineDefinition:
    "Silver turns black, copper turns green and iron rusts when they react with substances in the air; painting, oiling, galvanising and making alloys prevent it.",
  whyItMatters:
    "2 questions. A one-mark item of 2024 asked the second metal in brass, and Question 13 of 2025 asked what happens to the surface of copper kept in moist carbon dioxide. Both rest on short facts from the book: the coat on each metal and the metals in each alloy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsmn-coats",
      name: "The coats on silver, copper and iron",
      intuition:
        "Each metal corrodes with a different part of the air and gets its own colour of coat. Learn the metal, what in the air attacks it, and the name and colour of the coat, and every corrosion question becomes a lookup.",
      definition:
        "- **Silver** reacts with sulphur in the air and gets a black coating of **silver sulphide**.\n" +
        "- **Copper** reacts with moist carbon dioxide in the air, slowly loses its shiny brown surface and gains a green coat of **basic copper carbonate**.\n" +
        "- **Iron** kept in moist air for a long time gets a coating of a brown flaky substance called **rust**.\n" +
        "- **Conditions for rusting:** iron nails in water with air rust; nails in boiled water under a layer of oil (no air) and nails in dry air (with anhydrous calcium chloride) do not. Rusting needs both air and water.",
      table: {
        columns: ["Metal", "What in the air attacks it", "Coat formed and its colour"],
        rows: [
          { cells: ["Silver", "Sulphur", "Silver sulphide, black"] },
          { cells: ["Copper", "Moist carbon dioxide", "Basic copper carbonate, green"] },
          { cells: ["Iron", "Air and moisture together", "Rust, brown and flaky"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the black coating that forms on silver articles left in air.", answer: "Silver sulphide" },
        { prompt: "Why is oil poured over the boiled water in the rusting activity?", answer: "It floats on the water and stops air from dissolving in it" },
        { prompt: "Why is anhydrous calcium chloride put in one tube of the rusting activity?", answer: "It absorbs moisture, so the air in that tube is dry" },
      ],
      pyqExampleId: "9e5d8454-8403-4943-84b6-a853aebc6a41",
      traps: [
        {
          title: "Calling the copper coat copper oxide",
          body: "Heating copper in air gives black copper oxide. The slow green coat from moist carbon dioxide is basic copper carbonate.",
        },
        {
          title: "Thinking water alone rusts iron",
          body: "Nails in boiled water under oil do not rust. Rusting needs air and water together.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsmn-alloy-list",
      name: "Preventing corrosion, and alloys",
      intuition:
        "Rust needs air and water to reach the iron, so most cures put a cover on it: paint, oil, grease or a layer of zinc. Mixing iron with other elements works from the inside instead, giving steel that is hard and does not rust.",
      definition:
        "- Rusting is prevented by **painting, oiling, greasing, galvanising, chrome plating, anodising or making alloys**.\n" +
        "- **Galvanisation:** coating iron or steel with a thin layer of zinc. The article is protected even if the zinc coat is broken.\n" +
        "- **Alloy:** a mixture of a metal with other metals or a non-metal. Pure iron is soft; with about 0.05% carbon it becomes hard and strong; with nickel and chromium it becomes **stainless steel**, which does not rust.\n" +
        "- Pure gold (24 carat) is very soft; **22 carat** gold has 22 parts of gold with 2 parts of copper or silver. An alloy with **mercury** is an amalgam.\n" +
        "- An alloy conducts electricity less well and melts at a lower temperature than its pure metals.",
      table: {
        columns: ["Alloy", "Metals in it", "Use or property"],
        rows: [
          {
            cells: ["Brass", "Copper and zinc", "Poorer conductor than copper"],
            noteAmber: "Board 2024 asked the second metal mixed with copper in brass: zinc.",
          },
          { cells: ["Bronze", "Copper and tin", "Poorer conductor than copper"] },
          { cells: ["Solder", "Lead and tin", "Low melting point; for welding electrical wires"] },
          { cells: ["Stainless steel", "Iron with nickel and chromium", "Hard and does not rust"] },
        ],
      },
      practiceSet: [
        { prompt: "What is an amalgam?", answer: "An alloy in which one of the metals is mercury" },
        { prompt: "What is galvanisation?", answer: "Coating iron or steel with a thin layer of zinc to protect it from rusting" },
        { prompt: "Why is solder used to join electrical wires?", answer: "It has a low melting point" },
      ],
      pyqExampleId: "16d4bf01-a4b2-4859-891d-247735f9c348",
      traps: [
        {
          title: "Brass and bronze mixed up",
          body: "Brass is copper with zinc; bronze is copper with tin. The second metal is the whole answer.",
        },
        {
          title: "Thinking an alloy conducts better",
          body: "An alloy conducts electricity less well than its pure metals. That is why pure copper, not brass, is used for electric circuits.",
        },
      ],
    },
  ],
};
