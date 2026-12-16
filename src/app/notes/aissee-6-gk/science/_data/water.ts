import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SN_WATER_NOTE: SubtopicNote = {
  subtopicName: "Water and Salt",
  title: "Water and Salt",
  oneLineDefinition:
    "Water goes round and round between the land, the air and the clouds, it dissolves more things than any other liquid, and sea water dried in the sun leaves salt behind.",
  whyItMatters:
    "Nine questions are here: five EASY and four MODERATE. Five ask about the water cycle and water itself (evaporation, its other name, cloud seeding, the universal solvent, and India's main source of fresh water) and four about salt water (making salt from sea water twice, an egg that floats, and the Dead Sea).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6snwa-cycle",
      name: "The water cycle",
      intuition:
        "Wet clothes dry on a line because the sun's heat turns their water into invisible vapour. High up, the vapour cools into tiny drops that make clouds, and the drops fall back as rain. Then it all starts again.",
      definition:
        "- **Evaporation:** heat turns water into water vapour, which goes into the air. It happens slowly at any temperature.\n" +
        "- **Condensation:** water vapour cools and turns into tiny drops. Clouds and dew form this way.\n" +
        "- **Rain, snow and hail** bring the water back to the ground. The whole round trip is the **water cycle**, also called the **hydrologic cycle** (hydro means water).\n" +
        "- **Cloud seeding:** tiny particles of salt or silver iodide are sprayed into clouds. Water vapour cools and condenses around them into drops, which grow heavy and fall as rain.\n" +
        "- Water is the **universal solvent**: it dissolves more substances than any other liquid.\n" +
        "- In India most fresh water comes from **groundwater**, drawn up by wells, hand pumps and tube wells. Sea water is salty, so it is not fresh water.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Evaporation", "water turning into vapour with heat"] },
          { cells: ["Condensation", "vapour cooling into tiny drops"] },
          { cells: ["Hydrologic cycle", "another name for the water cycle"] },
          { cells: ["Cloud seeding", "spraying particles into clouds so that rain falls"] },
          { cells: ["Universal solvent", "water, because it dissolves so many substances"] },
          { cells: ["Groundwater", "water under the ground; India's main source of fresh water"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the change of water vapour into tiny drops on cooling called?",
        steps: ["Vapour turning back into liquid when it cools is condensation."],
        answer: "Condensation",
      },
      practiceSet: [
        { prompt: "What is another name for the water cycle?", answer: "The hydrologic cycle" },
        { prompt: "Why is water called the universal solvent?", answer: "It dissolves more substances than any other liquid" },
        { prompt: "What is the main source of fresh water used in India?", answer: "Groundwater" },
        { prompt: "Name a substance sprayed into clouds in cloud seeding.", answer: "Salt (or silver iodide)" },
      ],
      pyqExampleId: "6edb120c-393b-4b5f-8228-73df7f7af2db",
      traps: [
        {
          title: "Evaporation does not need boiling",
          body: "Water evaporates slowly at any temperature, which is why a puddle dries in the sun without boiling.",
        },
        {
          title: "Evaporation and condensation",
          body: "Water turning into vapour is evaporation. Vapour turning back into drops is condensation.",
        },
        {
          title: "Sea water is not fresh water",
          body: "Sea water has salt in it. Fresh water is water with very little salt, such as groundwater and river water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6snwa-salt",
      name: "Salt from the sea, and salty water",
      intuition:
        "Salt dissolved in sea water does not go away when the water dries up. Let the sun take the water, and the salt is left behind. Salty water is also heavier than plain water, so it pushes things up harder.",
      definition:
        "- **Making salt:** sea water is let into **shallow beds dug in the sand**, the **sun dries** the water (evaporation), and the **salt is left** on the ground to be collected.\n" +
        "- Salty water is **denser** than plain water, so it pushes up harder on anything in it.\n" +
        "- An egg **sinks** in plain water but **floats** when plenty of salt is dissolved in the water.\n" +
        "- The **Dead Sea** is one of the saltiest water bodies in the world. A person floats in it even without swimming.",
      table: {
        columns: ["Step in making salt", "What happens"],
        rows: [
          { cells: ["First", "sea water is collected in shallow beds dug in the sand"] },
          { cells: ["Second", "the water is left to dry in the sun"] },
          { cells: ["Third", "the salt remains on the ground and is collected"] },
        ],
      },
      selfCheckExample: {
        prompt: "In salt beds by the sea, what makes the water dry up?",
        steps: ["The sun's heat turns the water into vapour, which is evaporation."],
        answer: "The heat of the sun (evaporation)",
      },
      practiceSet: [
        { prompt: "Does an egg float more easily in plain water or in very salty water?", answer: "In very salty water" },
        { prompt: "Why does a person float easily in the Dead Sea?", answer: "Its water is very salty, and very salty water pushes up harder" },
        { prompt: "Is sea water fit for drinking?", answer: "No, it is too salty" },
        { prompt: "What is left behind when salty water dries completely?", answer: "Salt" },
      ],
      pyqExampleId: "fa0b5152-24de-4b6e-a91f-ad74136b336e",
      traps: [
        {
          title: "Collect first, then dry",
          body: "Salt cannot be left on the ground before the water dries. The order is: collect the sea water, let the sun dry it, then the salt remains.",
        },
        {
          title: "Salt, not oil, makes the egg float",
          body: "Oil floats on top of water and does not push the egg up. Dissolved salt makes the water denser, so the egg floats.",
        },
        {
          title: "The Dead Sea has water",
          body: "People float in the Dead Sea because its water is very salty, not because it is sandy or has no water.",
        },
      ],
    },
  ],
};
