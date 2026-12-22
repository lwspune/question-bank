import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CR_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and Rancidity",
  title: "Corrosion and Rancidity",
  oneLineDefinition:
    "Corrosion is a metal being slowly eaten away by moisture, air or acids around it, as in the rusting of iron; rancidity is fats and oils being oxidised so that the food smells and tastes bad.",
  whyItMatters:
    "1 question: what corrosion is, explained with an example (2024, a short written answer). Learn the definition, rust with its colour, the black coat on silver and the green coat on copper, and a few ways to prevent it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscr-rust-rancid",
      name: "Corrosion and rancidity: oxidation in daily life",
      intuition:
        "An iron gate left in the rain turns brown and flaky, and a packet of fried snacks left open starts to smell stale. Both are slow reactions with oxygen from the air.",
      definition:
        "- **Corrosion:** when a metal is attacked by substances around it such as **moisture, air and acids**, it is slowly eaten away. This is corrosion.\n" +
        "- **Rusting of iron:** iron in moist air gets a **reddish-brown** flaky coat of **rust**, hydrated iron(III) oxide. It needs both **air and water**.\n" +
        "- **Silver** gets a **black** coat (silver sulphide) and **copper** a **green** coat (basic copper carbonate).\n" +
        "- Corrosion damages car bodies, bridges, iron railings and ships, and a lot of money is spent to replace rusted iron.\n" +
        "- **Prevention:** painting, oiling or greasing, galvanising (a coat of zinc), and making alloys.\n" +
        "- **Rancidity:** fats and oils in food get **oxidised**, and their smell and taste change. It is slowed by adding **antioxidants**, keeping food in **airtight containers**, and filling chips packets with **nitrogen** in place of air.",
      table: {
        columns: ["Metal or food", "What forms", "Colour or sign"],
        rows: [
          { cells: ["Iron", "Rust (hydrated iron(III) oxide)", "Reddish brown"] },
          { cells: ["Silver", "Silver sulphide", "Black"] },
          { cells: ["Copper", "Basic copper carbonate", "Green"] },
          { cells: ["Fats and oils", "Oxidised products (rancidity)", "Bad smell and taste"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the two things iron needs in order to rust.", answer: "Air (oxygen) and water (moisture)" },
        { prompt: "Why are chips packets filled with nitrogen gas?", answer: "With no oxygen inside the packet, the fat in the chips cannot be oxidised, so they stay fresh" },
        { prompt: "What is galvanising?", answer: "Coating iron or steel with a thin layer of zinc to stop rusting" },
      ],
      pyqExampleId: "b57d5b7d-b436-4c73-96a8-3b77fb6f3307",
      traps: [
        {
          title: "Corrosion as a decomposition",
          body: "In corrosion the metal REACTS with air and moisture, it does not just break apart. Rusting is an oxidation of iron.",
        },
        {
          title: "Definition with no example",
          body: "\"Explain with example\" wants a named metal and what forms on it: iron and reddish-brown rust is the safest. A definition alone loses a mark.",
        },
        {
          title: "Rancidity as decay by bacteria",
          body: "Rancidity is the OXIDATION of fats and oils by air. That is why nitrogen in the packet and airtight boxes slow it.",
        },
      ],
    },
  ],
};
