import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_SOUND_NOTE: SubtopicNote = {
  subtopicName: "Sound and Waves",
  title: "Sound and Waves",
  oneLineDefinition:
    "Why sound needs a medium and where it travels fastest, the hertz and the decibel, SONAR, reflection from a rigid wall, and the wave equation.",
  whyItMatters:
    "Seven questions in the bank, two of them calculations with speed = frequency × wavelength. The rest are facts about how sound travels.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphso-sound",
      name: "How sound travels",
      intuition:
        "Sound is a push passed from particle to particle, so it needs a medium and moves fastest where particles are packed closest.",
      definition:
        "- Sound (ध्वनी) is a **longitudinal** wave and **cannot** travel through a vacuum.\n" +
        "- Its speed: **solids > liquids > gases**. Moist air carries it faster, so a train whistle is heard clearly on a misty night.\n" +
        "- Frequency is measured in **hertz**; loudness in **decibels**.\n" +
        "- **SONAR** finds submerged objects such as submarines by timing echoes.\n" +
        "- At a **rigid wall** a compression comes back as a **compression**, with no phase change.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Faster in solids than gases, longitudinal, slower in gases than liquids", "True; vacuum is false"], pyqExampleId: "3e5a3fd8-0809-4b20-8fbe-4db03c9d0dd0" },
          { cells: ["Medium needed, frequency in hertz, loudness in decibels", "All three true"], pyqExampleId: "f12b9407-dc34-493f-80b0-0cf24122dee3" },
          { cells: ["Whistle clear on a misty night; speed rises with humidity", "Both correct"], pyqExampleId: "efe8da1d-5025-4111-aee5-697a90bce0b2" },
          { cells: ["SONAR is used for", "Locating submerged objects like submarines"], pyqExampleId: "7cdebad6-47a9-4a04-bc2a-bbb50f6298ca" },
          { cells: ["A compression reflected from a rigid wall", "Compression, no phase change"], pyqExampleId: "ada53aa8-3539-403c-8211-faf65408d8ef" },
        ],
      },
      pyqExampleId: "3e5a3fd8-0809-4b20-8fbe-4db03c9d0dd0",
      selfCheckExample: {
        prompt: "Two astronauts stand side by side on the Moon without radios. Can they hear each other shout?",
        steps: ["Sound needs a medium to travel.", "The Moon has no air."],
        answer: "No.",
      },
      practiceSet: [
        { prompt: "In which unit is loudness expressed?", answer: "Decibel" },
        { prompt: "Is sound longitudinal or transverse?", answer: "Longitudinal" },
      ],
      traps: [
        {
          title: "No sound in a vacuum",
          body: "Light crosses a vacuum; sound cannot. Any statement that sound is **fastest in vacuum** is false.",
        },
        {
          title: "A rigid wall keeps the compression",
          body: "A closed end reflects a compression as a **compression** with no phase change. Only an open end turns it into a rarefaction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphso-wave-sums",
      name: "The wave equation",
      intuition: "One wavelength passes each cycle, so speed is frequency times wavelength.",
      definition:
        "- \\(v = f\\lambda\\), so \\(f = \\frac{v}{\\lambda}\\). Put \\(\\lambda\\) in **metres**.\n" +
        "- Distance covered in time \\(t\\): \\(d = vt\\).\n" +
        "- Human hearing: about **20 Hz to 20,000 Hz**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["336 m/s, wavelength 3 cm: frequency, audible?", "11200 Hz, yes"], pyqExampleId: "2d35cfb9-b571-4719-ab85-001ac45ed6f9" },
          { cells: ["1000 Hz, 0.25 m, for 5 s: distance", "1250 m"], pyqExampleId: "84e7d8e9-d8fa-4790-b55f-b882e5eeeab3" },
        ],
      },
      pyqExampleId: "2d35cfb9-b571-4719-ab85-001ac45ed6f9",
      selfCheckExample: {
        prompt: "Sound travels at 330 m/s with a wavelength of 1.5 m. What is its frequency, and can a person hear it?",
        steps: ["\\(f = \\frac{330}{1.5} = 220\\) Hz.", "220 Hz lies between 20 Hz and 20,000 Hz."],
        answer: "220 Hz, audible.",
      },
      practiceSet: [{ prompt: "What is the range of human hearing?", answer: "About 20 Hz to 20,000 Hz" }],
      traps: [
        {
          title: "Change centimetres to metres first",
          body: "3 cm is **0.03 m**. Dividing 336 by 3 gives 112 Hz, a wrong answer that looks reasonable.",
        },
        {
          title: "Metres, not kilometres",
          body: "\\(v = 1000 \\times 0.25 = 250\\) m/s, and \\(250 \\times 5 = 1250\\) **m**. The 50 km and 80 km options are far too big.",
        },
      ],
    },
  ],
};
