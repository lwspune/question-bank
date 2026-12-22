import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SAC_HERITAGE_NOTE: SubtopicNote = {
  subtopicName: "Art, Architecture and Heritage",
  title: "Art, Architecture and Heritage",
  oneLineDefinition:
    "The monuments and bridges SSC has asked about, with their place, builder or year, and the basic terms of yoga.",
  whyItMatters:
    "Five questions in the bank, three of them from the 2025 shifts. Each asks one fixed fact about a building (its state, its architect, the year it opened or when UNESCO listed it) or what a yoga term means. Learn each monument as a set of three: place, maker, year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsache-monuments",
      name: "Monuments, their makers and their years",
      intuition:
        "A monument question asks where it stands, who designed it, or a year. Keep the three facts together for each building and the options sort themselves.",
      definition:
        "- **Sanchi Stupa** stands in Raisen district of **Madhya Pradesh**. Ashoka built the first stupa there, and UNESCO listed the Buddhist monuments in **1989**.\n" +
        "- **Agra Fort**, rebuilt by Akbar from 1565, was the main home of the Mughal emperors until the capital moved to Delhi in 1638. UNESCO listed it in **1983**, the same year as the Taj Mahal.\n" +
        "- **India Gate**, New Delhi, was designed by **Sir Edwin Lutyens**, who also planned much of New Delhi. It was completed in **1931**.\n" +
        "- **Howrah Bridge** (Rabindra Setu) over the Hooghly links Howrah and Kolkata. It opened in **1943**, during the Second World War, with no formal ceremony.\n" +
        "- **Le Corbusier** planned the city of Chandigarh. He did not design India Gate.",
      table: {
        columns: ["Monument", "Place", "Remember for"],
        rows: [
          { cells: ["Sanchi Stupa", "Madhya Pradesh", "Ashoka's stupa; UNESCO 1989"], pyqExampleId: "4d46bac4-32a0-42f1-bd4c-4ed90e9e2a8e" },
          { cells: ["Mahabodhi Temple", "Bodh Gaya, Bihar", "Where the Buddha found enlightenment; UNESCO 2002"] },
          { cells: ["Agra Fort", "Agra, Uttar Pradesh", "Mughal emperors' main home; UNESCO 1983"], pyqExampleId: "69ac2d50-b2bb-46fa-8593-e9d879850e54" },
          { cells: ["Taj Mahal", "Agra, Uttar Pradesh", "UNESCO 1983"] },
          { cells: ["India Gate", "New Delhi", "Designed by Edwin Lutyens; completed 1931"], pyqExampleId: "afaef9f9-9ade-418e-8136-f4549524d350" },
          { cells: ["Howrah Bridge (Rabindra Setu)", "Kolkata and Howrah", "Opened 1943"], pyqExampleId: "abb71b0b-6c8c-41f0-b4fa-a7e55011144a" },
          { cells: ["Chandigarh", "Punjab and Haryana capital", "City planned by Le Corbusier"] },
        ],
      },
      pyqExampleId: "69ac2d50-b2bb-46fa-8593-e9d879850e54",
      selfCheckExample: {
        prompt: "Who planned the city of Chandigarh?",
        steps: [
          "Lutyens planned New Delhi, not Chandigarh.",
          "Chandigarh was planned by the Swiss-French architect Le Corbusier.",
        ],
        answer: "Le Corbusier",
      },
      practiceSet: [
        { prompt: "In which state is the Sanchi Stupa?", answer: "Madhya Pradesh" },
        { prompt: "In which year was the Howrah Bridge opened?", answer: "1943" },
        { prompt: "In which year did UNESCO list Agra Fort as a World Heritage Site?", answer: "1983" },
        { prompt: "In which state is the Mahabodhi Temple?", answer: "Bihar (Bodh Gaya)" },
        { prompt: "In which year was India Gate completed?", answer: "1931" },
      ],
      traps: [
        {
          title: "Agra Fort IS a World Heritage Site",
          body: "Agra Fort was listed by UNESCO in 1983, with the Taj Mahal. A statement that it is not a World Heritage Site is false.",
        },
        {
          title: "Sanchi is not in Bihar",
          body: "Bihar has the Mahabodhi Temple at Bodh Gaya. The Sanchi Stupa is in Madhya Pradesh. Both are Buddhist sites, which is why the two states sit together in options.",
        },
        {
          title: "Lutyens, not Le Corbusier, for Delhi",
          body: "Edwin Lutyens designed India Gate and planned New Delhi. Le Corbusier's Indian work is Chandigarh.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsache-yoga",
      name: "Yoga terms",
      intuition:
        "A yoga question gives a term and asks what it belongs to or what it means. Each term below has one plain meaning.",
      definition:
        "- **Surya Namaskar** (salutation to the Sun) is a sequence of **12** yoga postures done in a flow.\n" +
        "- Patanjali's **Yoga Sutras** set out the **eight limbs** (ashtanga) of yoga: yama, niyama, asana, pranayama, pratyahara, dharana, dhyana and samadhi.\n" +
        "- The **International Day of Yoga** is on **21 June**; it was first held in 2015.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Surya Namaskar", "A sequence of 12 yoga postures saluting the Sun"], pyqExampleId: "3de657e7-0aad-497e-9596-c2025933a286" },
          { cells: ["Asana", "A posture of the body"] },
          { cells: ["Pranayama", "Control of the breath"] },
          { cells: ["Dhyana", "Meditation"] },
          { cells: ["Samadhi", "The last of the eight limbs"] },
          { cells: ["International Day of Yoga", "21 June, first held in 2015"] },
        ],
      },
      pyqExampleId: "3de657e7-0aad-497e-9596-c2025933a286",
      selfCheckExample: {
        prompt: "What does the yoga term pranayama mean?",
        steps: [
          "Prana means breath or life force.",
          "Pranayama is the control of the breath, the fourth of the eight limbs.",
        ],
        answer: "Control of the breath",
      },
      practiceSet: [
        { prompt: "How many postures make up one round of Surya Namaskar?", answer: "12" },
        { prompt: "On which date is the International Day of Yoga held?", answer: "21 June" },
        { prompt: "Which text sets out the eight limbs of yoga?", answer: "Patanjali's Yoga Sutras" },
        { prompt: "Which yoga term means meditation?", answer: "Dhyana" },
      ],
      traps: [
        {
          title: "Asana is only one limb",
          body: "Asana means a posture and is the third of the eight limbs. Yoga as a whole also covers breath (pranayama) and meditation (dhyana).",
        },
      ],
    },
  ],
};
