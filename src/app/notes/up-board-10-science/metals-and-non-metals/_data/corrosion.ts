import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_MN_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and its Prevention",
  title: "Corrosion, its Prevention and Alloys",
  oneLineDefinition:
    "Moist air slowly eats away the surface of metals; painting, oiling, galvanising and alloying keep it off, and alloys also change a metal's properties for use.",
  whyItMatters:
    "4 questions. Two are on prevention: two methods of preventing corrosion (2025) and an MCQ on what galvanisation is (2026). Two are on alloys: the name, composition and uses of two alloys of copper (2025) and an MCQ on what an amalgam is (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsmn-prevention",
      name: "Corrosion and how to prevent it",
      intuition:
        "Rust forms only where iron meets both air and water. Every method of prevention is a way of putting a wall between the metal and moist air, or of giving the air something else to attack first.",
      definition:
        "- **Corrosion:** the slow eating away of a metal's surface by moist air, water or acids around it. Iron gets a brown flaky coat of **rust** (hydrated iron(III) oxide), silver turns black (silver sulphide) and copper gets a green coat (basic copper carbonate).\n" +
        "- Rusting of iron needs **both air and water**.\n" +
        "- **Galvanisation:** coating iron or steel with a thin layer of **zinc**. Even if the coat is scratched, the iron is still protected, because zinc is more reactive and is attacked first.",
      table: {
        columns: ["Method", "How it protects"],
        rows: [
          { cells: ["Painting", "The coat of paint keeps moist air off the surface"] },
          { cells: ["Oiling or greasing", "A film of oil or grease keeps out air and water (machine parts, tools)"] },
          { cells: ["Galvanising", "A layer of zinc covers the iron and corrodes in its place"] },
          { cells: ["Chrome plating", "A thin shiny layer of chromium covers the metal"] },
          { cells: ["Anodising", "A thicker protective oxide layer is built on aluminium"] },
          { cells: ["Alloying", "Iron mixed with nickel and chromium (stainless steel) does not rust"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the two things that must both be present for iron to rust.", answer: "Air (oxygen) and water (moisture)" },
        { prompt: "Which metal is coated on iron in galvanisation?", answer: "Zinc" },
        { prompt: "Why is galvanised iron still protected when its coat is scratched?", answer: "Zinc is more reactive than iron, so the zinc is attacked first" },
      ],
      pyqExampleId: "b295f1ba-11e3-4126-a73a-e2cf9b469795",
      traps: [
        {
          title: "Galvanising with tin or chromium",
          body: "Galvanising always means a coat of ZINC. Chromium is chrome plating; the MCQ lists both.",
        },
        {
          title: "Rusting in dry air or boiled water",
          body: "Iron does not rust in dry air or in water with no dissolved air. Both air and water are needed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsmn-alloys",
      name: "Alloys",
      intuition:
        "Pure gold is too soft for jewellery and pure iron rusts and bends. Melting a little of another element into a metal gives it new properties, which is why most metals we use are alloys.",
      definition:
        "- **Alloy:** a homogeneous mixture of two or more metals, or of a metal and a non-metal. It is made by melting the main metal and dissolving the other elements in it in definite proportions.\n" +
        "- **Amalgam:** an alloy in which one of the metals is **mercury**.\n" +
        "- An alloy conducts electricity less well than the pure metal, and its melting point is lower than that of the pure metals in it (solder melts at a low temperature, so it is used to join electrical wires).\n" +
        "- Pure gold is 24 carat and too soft; jewellery gold is usually 22 carat, alloyed with silver or copper.",
      table: {
        columns: ["Alloy", "Made of", "Uses"],
        rows: [
          { cells: ["Brass", "Copper and zinc", "Utensils, decorative articles, musical instruments"] },
          { cells: ["Bronze", "Copper and tin", "Statues, medals, bells"] },
          { cells: ["Solder", "Lead and tin", "Joining electrical wires"] },
          { cells: ["Stainless steel", "Iron with nickel and chromium", "Utensils; it does not rust"] },
        ],
      },
      practiceSet: [
        { prompt: "What is an amalgam?", answer: "An alloy in which one of the metals is mercury" },
        { prompt: "Which two metals make up bronze?", answer: "Copper and tin" },
        { prompt: "Why is solder used for joining electrical wires?", answer: "It has a low melting point" },
      ],
      pyqExampleId: "92d24bf0-d1e5-4f26-8c43-11d9c720dec9",
      traps: [
        {
          title: "Brass and bronze swapped",
          body: "BRASS is copper with ZINC; BRONZE is copper with TIN. Both are mostly copper; only the second metal differs.",
        },
        {
          title: "Calling an alloy a compound",
          body: "An alloy is a homogeneous MIXTURE: its parts are not joined in a fixed ratio by a reaction. The amalgam MCQ lists \"compound\" as a trap.",
        },
      ],
    },
  ],
};
