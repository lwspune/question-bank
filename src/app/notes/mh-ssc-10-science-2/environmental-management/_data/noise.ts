import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_EM_NOISE_NOTE: SubtopicNote = {
  subtopicName: "Control of Noise Pollution",
  title: "Control of Noise Pollution",
  oneLineDefinition:
    "Sound pollution is one of the types of pollution in the book, with its own rule of 2000; noise is cut down at its source, kept away from hospitals and schools, and absorbed by trees.",
  whyItMatters:
    "1 question, from the 2018 board paper, which followed the older syllabus: suggest control measures of noise pollution. The present book names sound pollution and its rule but does not teach the measures, so give this page little time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2em-noise",
      name: "Measures to control noise pollution",
      intuition:
        "Noise can be stopped in three places: where it is made, on its way, and at the ear of the listener.",
      definition:
        "- **Sound pollution** is one of the types of pollution the book lists, with air, water, soil, thermal and light pollution.\n" +
        "- The rule on it is the **Sound Pollution (Control and Prevention) Rule, 2000**.\n" +
        "- Board 2018 asked the control measures. The present book does not teach them, so learn four short points from the table and move on.",
      table: {
        columns: ["Where", "Control measure"],
        rows: [
          { cells: ["Vehicles and machines", "Fit silencers, service them regularly, avoid needless horns"] },
          { cells: ["Loudspeakers and firecrackers", "Limit the volume and hours of loudspeakers; avoid noisy firecrackers"] },
          { cells: ["Hospitals and schools", "Keep silence zones around them"] },
          { cells: ["Roads and factories", "Plant trees: a green belt absorbs sound"] },
          { cells: ["Noisy workplaces", "Give workers ear plugs or ear muffs"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which rule deals with sound pollution, and which other kinds of pollution does the book list beside it?",
        steps: [
          "The rule is the Sound Pollution (Control and Prevention) Rule, 2000.",
          "The book lists air, water, soil, thermal and light pollution with sound pollution.",
        ],
        answer: "Sound Pollution (Control and Prevention) Rule, 2000; air, water, soil, thermal and light pollution",
      },
      practiceSet: [
        { prompt: "Name a place around which a silence zone is kept.", answer: "A hospital (or a school)" },
        { prompt: "How does a row of trees along a busy road reduce noise?", answer: "A green belt absorbs sound" },
      ],
      pyqExampleId: "964e4b15-dd17-42be-b224-4e7189fa34eb",
      traps: [
        {
          title: "Writing causes instead of measures",
          body: "The question asks how to control noise: list actions (silencers, silence zones, trees), not the sources of noise.",
        },
      ],
    },
  ],
};
