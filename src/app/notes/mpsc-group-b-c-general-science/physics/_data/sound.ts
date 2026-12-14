import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PH_SOUND_NOTE: SubtopicNote = {
  subtopicName: "Sound",
  title: "Sound",
  oneLineDefinition:
    "What kind of wave sound is, what loudness and pitch depend on, the range of human hearing, infrasonic and ultrasonic waves, the echo and the Doppler effect.",
  whyItMatters:
    "Twelve questions in the bank. Learn the hearing range, the names for the sounds on either side of it and the 17 m echo rule, and most of them are done.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgphso-nature",
      name: "What sound is",
      intuition:
        "Sound is a push passed from particle to particle, so it needs something to travel through and it moves along the direction of the push.",
      definition:
        "- Sound in a fluid is a **longitudinal** wave (अनुतरंग), not a transverse one (अवतरंग).\n" +
        "- It needs a **medium**; it travels through solids, liquids and gases, but not a vacuum.\n" +
        "- A non-periodic sound is **noise**.\n" +
        "- Sound energy is the **mechanical energy** of the vibrating source.\n" +
        "- **Loudness** depends on **amplitude**; pitch depends on frequency.\n" +
        "- The speed of sound in air rises by about **0.61 m/s, that is 61 cm/s, for each 1°C**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["True statements about sound", "Needs a medium; non-periodic sound is noise"], pyqExampleId: "029d6759-55d5-4bcc-9db4-9af9fd5d6030" },
          { cells: ["Wave made by a piston moving in a liquid", "Longitudinal"], pyqExampleId: "21d50d86-f948-4626-ad8c-af554f5d9129" },
          { cells: ["Sound energy is", "Mechanical energy of the vibrating source"], pyqExampleId: "9b33e8ea-317a-414e-934e-82f141a27fa0" },
          { cells: ["Feeble sound made loud: what rises", "Amplitude"], pyqExampleId: "d333e369-0c07-4524-a27c-d74cea19fb26" },
          { cells: ["Rise in speed of sound per 1°C", "61 cm/s"], pyqExampleId: "e148a4f4-2b3f-44a6-9abf-cc59da729c8b" },
        ],
      },
      pyqExampleId: "029d6759-55d5-4bcc-9db4-9af9fd5d6030",
      selfCheckExample: {
        prompt: "By how much does the speed of sound in air rise when the air warms by 10°C?",
        steps: ["Each 1°C adds about 0.61 m/s.", "\\(10 \\times 0.61 = 6.1\\) m/s."],
        answer: "About 6.1 m/s.",
      },
      practiceSet: [
        { prompt: "Is sound in air a longitudinal or a transverse wave?", answer: "Longitudinal" },
        { prompt: "What does loudness depend on?", answer: "Amplitude" },
      ],
      traps: [
        {
          title: "Watch the unit: cm/s",
          body: "The question asks in **cm/s**. The textbook 0.61 m/s becomes **61** cm/s; the options 0.61 and 6.1 are the right digits in the wrong unit.",
        },
        {
          title: "Loudness is not frequency",
          body: "Making a sound louder raises its **amplitude**. Frequency sets the pitch, and the speed does not change.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphso-hearing",
      name: "The range of hearing",
      intuition:
        "Human ears hear a band of frequencies; below it is infrasound, which big animals use, and above it is ultrasound, which machines use.",
      definition:
        "- Humans hear **20 Hz to 20,000 Hz**; 20 Hz is the **lower pitch limit** of audibility.\n" +
        "- **Infrasonic**: below **20 Hz**. Whales, elephants and rhinoceroses use it to communicate.\n" +
        "- **Ultrasonic**: above **20,000 Hz**. Ultrasound scanning checks a **foetus** and the motion of **heart valves**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Minimum audible frequency means", "Lower pitch limit of audibility"], pyqExampleId: "f7798c93-cb6e-4030-82dd-e9aa43fa734a" },
          { cells: ["Which statement is correct", "Humans hear 20 Hz to 20,000 Hz"], pyqExampleId: "4ae39d19-afc0-4ee3-bd01-92a1b380cec4" },
          { cells: ["Animals that use infrasonic waves", "Whale, rhinoceros and elephant, all three"], pyqExampleId: "ccaf4e08-5b02-4a7c-a305-2c515f5671c6" },
          { cells: ["Uses of ultrasound scanning", "Foetus defects and heart valve motion, both"], pyqExampleId: "5adaaca1-bbce-4bbb-b4d6-5be274eeae05" },
        ],
      },
      pyqExampleId: "4ae39d19-afc0-4ee3-bd01-92a1b380cec4",
      selfCheckExample: {
        prompt: "A bat calls at 50,000 Hz. Can a person hear it, and what is the sound called?",
        steps: ["Human hearing stops at 20,000 Hz.", "Anything above that is ultrasonic."],
        answer: "No; it is ultrasonic.",
      },
      practiceSet: [
        { prompt: "What is sound below 20 Hz called?", answer: "Infrasonic" },
        { prompt: "Name one medical use of ultrasound.", answer: "Checking a foetus, or heart valve motion" },
      ],
      traps: [
        {
          title: "Infra is below, ultra is above",
          body: "The statements swap them: **infrasonic** is under 20 Hz and **ultrasonic** is over 20,000 Hz. Say it the other way round and it is false.",
        },
        {
          title: "Sound does travel through solids",
          body: "A statement says sound cannot travel through solids. It travels through them, and faster than through air.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphso-echo-doppler",
      name: "Echo and the Doppler effect",
      intuition:
        "An echo needs enough distance for the reflection to arrive separately; a moving source squeezes or stretches its waves and the pitch heard changes.",
      definition:
        "- An echo (प्रतिध्वनी) is heard if the reflection arrives **at least 0.1 s** after the sound, so the obstacle must be **17 m or more** away.\n" +
        "- The change in frequency heard when the source and the observer move relative to each other is the **Doppler effect**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Distance needed for an echo", "17 m or more"], pyqExampleId: "9045f12c-aad3-4f9c-94bf-d18a8c8ac9ff" },
          { cells: ["Change of pitch with relative motion", "Doppler effect"], pyqExampleId: "f5e63c1e-45ba-43ea-bcae-df602b4b4456" },
        ],
      },
      pyqExampleId: "9045f12c-aad3-4f9c-94bf-d18a8c8ac9ff",
      selfCheckExample: {
        prompt: "A wall is 10 m away. Will you hear a clear echo of a clap?",
        steps: ["An echo needs the wall to be at least 17 m away.", "10 m is too close, so the reflection merges with the clap."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "What is the change of pitch from a passing train's horn called?", answer: "The Doppler effect" }],
      traps: [
        {
          title: "17 m is enough",
          body: "The answer is **more than or equal to** 17 m. An option that says only less than 17 m is the case with no echo.",
        },
        {
          title: "Raman and Joule are other effects",
          body: "The **Raman effect** is the scattering of light and **Joule's effect** is heating by a current; neither is about pitch.",
        },
      ],
    },
  ],
};
