import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_MN_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and its Prevention",
  title: "Corrosion, Galvanising and Alloys",
  oneLineDefinition:
    "Moisture, air and acids slowly eat away a metal's surface; a coat of paint, oil or zinc keeps them off, and mixing a metal into an alloy can stop rust and change its properties.",
  whyItMatters:
    "6 questions, the most of any page here. Corrosion was asked every year: what it is with an example (2023), an MCQ on rust-proofing an iron frying pan (2024), the metal that does not corrode (2025) and what galvanised coating is (2026). Alloys came twice: a fill in the blank (2023) and \"What are alloys?\" (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsmn-rust-guard",
      name: "Corrosion and how to stop it",
      intuition:
        "An iron nail left in a damp corner turns brown and flaky within days, but the same nail in a dry, closed box stays bright. Rust needs both air and water, so every way of stopping it keeps one of them away from the metal.",
      definition:
        "- **Corrosion:** a metal is slowly eaten away when it is attacked by substances around it such as moisture, air and acids.\n" +
        "- **Iron** gets a brown flaky coat called **rust**. **Silver** turns black (a coat of silver sulphide). **Copper** gets a green coat (basic copper carbonate).\n" +
        "- Rusting needs **both air and water**: iron does not rust in dry air, nor in boiled water with oil on top to keep air out.\n" +
        "- **Gold and platinum** sit at the bottom of the activity series and do not corrode easily, which is one reason they are used for jewellery.\n" +
        "- **Galvanisation:** coating iron or steel with a thin layer of **zinc**. The iron stays protected even if the zinc coat is broken, because zinc is more reactive than iron and is attacked first.",
      table: {
        columns: ["Method", "What is done", "Why it works"],
        rows: [
          { cells: ["Painting", "A coat of paint is put on the iron", "Moist air cannot reach the surface"] },
          { cells: ["Oiling or greasing", "A film of oil or grease is spread on", "Air and water are kept out"] },
          { cells: ["Galvanising", "A thin layer of zinc is coated on iron or steel", "Zinc covers the iron and corrodes in its place"] },
          { cells: ["Chrome plating", "A thin layer of chromium is put on the metal", "The shiny chromium layer seals the surface"] },
          { cells: ["Anodising", "A thick oxide layer is built on aluminium", "The oxide layer resists further corrosion"] },
          { cells: ["Alloying", "Iron is mixed with nickel and chromium", "This stainless steel does not rust"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour does silver turn when it corrodes in air?", answer: "Black (silver sulphide forms)" },
        { prompt: "Name the two things that iron needs to rust.", answer: "Air (oxygen) and water (moisture)" },
        { prompt: "Name two metals that do not corrode.", answer: "Gold and platinum" },
      ],
      pyqExampleId: "410eceb7-42c7-488f-b185-a4800136015d",
      traps: [
        {
          title: "Galvanising with chromium or tin",
          body: "Galvanising always means a coat of ZINC. A coat of chromium is chrome plating, a different method. MCQs list both.",
        },
        {
          title: "Paint or grease on a frying pan",
          body: "A frying pan is heated, so paint or grease would burn off. The book's answer for an iron frying pan is a coating of zinc.",
        },
        {
          title: "Corrosion with no example",
          body: "\"Describe with example\" wants a named metal and what it turns into: iron and its brown flaky rust is the safest example.",
        },
        {
          title: "Rust in dry air",
          body: "Iron kept in dry air (with a drying agent) or in boiled water under oil does not rust. Air and water must both be present.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsmn-mixed-metals",
      name: "Alloys",
      intuition:
        "Pure iron is soft and stretches when hot, and pure gold bends too easily for a ring. Melt another element into them and the mixture is harder or stronger. Most metal things in daily use are such mixtures.",
      definition:
        "- **Alloy:** a homogeneous mixture of two or more metals, or of a metal and a non-metal. To prepare one, the chief metal is melted first, the other elements are dissolved into the melt in fixed amounts, and the mixture is cooled.\n" +
        "- Iron with a little carbon (about 0.05%) becomes hard and strong.\n" +
        "- **Amalgam:** an alloy in which one of the metals is mercury.\n" +
        "- An alloy has a lower electrical conductivity and a lower melting point than the pure metals in it.\n" +
        "- Pure gold is 24 carat and very soft; ornament gold in India is usually 22 carat, alloyed with silver or copper.",
      table: {
        columns: ["Alloy", "Made of", "Special feature"],
        rows: [
          { cells: ["Brass", "Copper and zinc", "Does not conduct electricity as well as copper"] },
          { cells: ["Bronze", "Copper and tin", "Does not conduct electricity as well as copper"] },
          { cells: ["Solder", "Lead and tin", "Low melting point, used to weld electrical wires"] },
          { cells: ["Stainless steel", "Iron, nickel and chromium", "Hard and does not rust"] },
          { cells: ["Amalgam", "Mercury with another metal", "The alloy that has mercury in it"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the alloy of lead and tin and give one use.", answer: "Solder: welding electrical wires together" },
        { prompt: "What is 22 carat gold?", answer: "22 parts of pure gold alloyed with 2 parts of silver or copper" },
        { prompt: "Which two metals make brass?", answer: "Copper and zinc" },
      ],
      pyqExampleId: "6faf5d5f-9242-424f-86fa-2e5d804db04f",
      traps: [
        {
          title: "Brass and bronze swapped",
          body: "Brass pairs copper with zinc; bronze pairs copper with tin. Copper is in both, so the mark depends on naming the right partner metal.",
        },
        {
          title: "An alloy called a compound",
          body: "An alloy is a homogeneous MIXTURE, not a compound. The blank \"a homogeneous mixture of two or more metals is called an ____\" wants the word alloy.",
        },
        {
          title: "Leaving out the non-metal",
          body: "An alloy may also be a metal with a non-metal, as steel is iron with carbon. A definition that says \"only metals\" is incomplete.",
        },
      ],
    },
  ],
};
