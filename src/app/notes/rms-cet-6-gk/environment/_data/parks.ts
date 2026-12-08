import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_EN_PARKS_NOTE: SubtopicNote = {
  subtopicName: "Parks, Water and Waste",
  title: "Parks, Water and Waste",
  oneLineDefinition:
    "National parks and sanctuaries protect wild animals where they live; saving water means collecting rain and using less, and cutting waste means the 3 Rs.",
  whyItMatters:
    "All eight questions are here: five EASY, two MODERATE and one HARD. Three name a park or sanctuary and ask its state (the HARD one is a sanctuary in the Western Ghats). Five ask about water and waste: where rainwater harvesting matters most, what drip irrigation is for, what a johad is, what the 3 Rs stand for and what pollutes water most.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6enpa-parks",
      name: "National parks and sanctuaries",
      intuition:
        "Each famous park is known for one animal. Learn the park, its state and its animal together, and a question naming any one of them brings back the other two.",
      definition:
        "- A **national park** gives the strongest protection: no grazing, hunting or private use.\n" +
        "- A **wildlife sanctuary** protects animals but may allow some activities, such as limited grazing.\n" +
        "- A **biosphere reserve** is a large area protecting a whole region, with people living in its outer part.\n" +
        "- India's **first national park** was set up in 1936, now called **Jim Corbett**.",
      table: {
        columns: ["Park or sanctuary", "State", "Known for"],
        rows: [
          { cells: ["Gir National Park", "Gujarat", "the Asiatic lion, found only here in the wild"] },
          { cells: ["Jim Corbett National Park", "Uttarakhand", "India's first national park; tigers"] },
          { cells: ["Kaziranga National Park", "Assam", "the one-horned rhinoceros"] },
          { cells: ["Bandipur National Park", "Karnataka", "tigers and elephants"] },
          { cells: ["Sundarbans National Park", "West Bengal", "the Bengal tiger in mangrove forests"] },
          { cells: ["Ranthambore National Park", "Rajasthan", "tigers"] },
          { cells: ["Kanha National Park", "Madhya Pradesh", "the barasingha (swamp deer)"] },
          { cells: ["Periyar Wildlife Sanctuary", "Kerala", "elephants"] },
          { cells: ["Netravali Wildlife Sanctuary", "Goa", "forests of the Western Ghats"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which state is Ranthambore National Park?",
        steps: ["Find it in the table."],
        answer: "Rajasthan",
      },
      practiceSet: [
        { prompt: "In which state is Kaziranga National Park?", answer: "Assam" },
        { prompt: "Which national park is in West Bengal and famous for mangroves?", answer: "Sundarbans" },
        { prompt: "In which state is Jim Corbett National Park?", answer: "Uttarakhand" },
        { prompt: "Which animal is Kaziranga best known for?", answer: "The one-horned rhinoceros" },
      ],
      pyqExampleId: "9a8774bb-bfd8-4edf-9844-9c6d035be86d",
      traps: [
        {
          title: "Park or sanctuary",
          body: "Read the word in the question. A national park and a wildlife sanctuary are different kinds of protected area, and some places have both.",
        },
        {
          title: "Two parks with similar names",
          body: "Read the full name. Kanha is in Madhya Pradesh; Kaziranga is in Assam.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6enpa-water",
      name: "Saving water and cutting waste",
      intuition:
        "Water is saved in two ways: catch more of the rain that falls, and waste less of the water you use. Waste is cut by the 3 Rs, in that order: use less, use again, then remake.",
      definition:
        "- **Reduce**: use less. **Reuse**: use the same thing again. **Recycle**: turn waste into something new. Together they are **sustainable consumption**: meeting today's needs while saving resources for the future.\n" +
        "- **Rainwater harvesting** means collecting and storing rain. It matters most where rain is **scarce**, as in deserts.\n" +
        "- **Drip irrigation** gives water drop by drop at the roots, so very little is lost.\n" +
        "- Water is polluted most by **factory chemicals and waste** and by **sewage** poured into rivers.",
      table: {
        columns: ["Method or structure", "What it is"],
        rows: [
          { cells: ["Johad", "an earthen pond that stores rainwater (Rajasthan, Haryana)"] },
          { cells: ["Tanka or kund", "a covered underground tank for rainwater (Rajasthan)"] },
          { cells: ["Baoli (step well)", "a well with steps down to the water"] },
          { cells: ["Drip irrigation", "pipes that drip water at each plant's roots"] },
          { cells: ["Sprinkler", "sprays water over crops like rain"] },
          { cells: ["Rooftop harvesting", "pipes that lead rain from a roof into a tank or the ground"] },
        ],
      },
      selfCheckExample: {
        prompt: "Turning off the tap while brushing your teeth is which of the 3 Rs?",
        steps: ["You use less water."],
        answer: "Reduce",
      },
      practiceSet: [
        { prompt: "Using a cloth bag for shopping again and again is which of the 3 Rs?", answer: "Reuse" },
        { prompt: "Making new paper from old newspapers is which of the 3 Rs?", answer: "Recycle" },
        { prompt: "What is a tanka?", answer: "A covered underground tank that stores rainwater" },
        { prompt: "Which method of watering crops sprays water like rain?", answer: "Sprinkler irrigation" },
      ],
      pyqExampleId: "ed44c196-895e-485e-8194-8d0dfd33abb9",
      traps: [
        {
          title: "Reuse and recycle are different",
          body: "Reuse keeps the thing as it is (a glass jar used again). Recycle breaks it down to make something new (melting glass to make new bottles).",
        },
        {
          title: "Reduce comes first",
          body: "Recycling still uses energy and water. Using less in the first place saves the most, which is why reduce is listed first.",
        },
      ],
    },
  ],
};
