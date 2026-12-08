import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_SO_SOUND_NOTE: SubtopicNote = {
  subtopicName: "Sound",
  title: "Sound",
  oneLineDefinition:
    "Sound is made by vibrating objects and travels as a longitudinal wave of compressions and rarefactions; its frequency sets the pitch, its amplitude sets the loudness, and humans hear only 20 Hz to 20,000 Hz.",
  whyItMatters:
    "All eight questions of the chapter are on this page: three on how sound is made and travels (a sitar's strings, longitudinal waves, wavelength), and five on pitch, loudness, the ranges of hearing, ultrasound and noise pollution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9soso-waves",
      name: "How sound is made and travels",
      intuition:
        "Pluck a stretched rubber band and watch it blur: anything that makes sound is vibrating. The vibration pushes the air next to it, which pushes the next bit of air, so bunched-up regions (compressions) and spread-out regions (rarefactions) travel outward like a squeezed spring.",
      definition:
        "- Sound is made by **vibration**: strings (sitar, guitar), air columns (flute), stretched membranes (tabla), vocal cords.\n" +
        "- Sound needs a **medium** (solid, liquid or gas); it **cannot travel in a vacuum**. It is fastest in solids, slowest in gases.\n" +
        "- Sound waves are **longitudinal**: particles vibrate **along** the direction the wave moves.\n" +
        "- **Wavelength**: the distance between two neighbouring **compressions** (or two rarefactions).",
      table: {
        columns: ["Instrument", "What vibrates"],
        rows: [
          { cells: ["Sitar, veena, guitar", "Stretched strings"] },
          { cells: ["Flute, shehnai", "Air column"] },
          { cells: ["Tabla, dholak", "Stretched skin (membrane)"] },
          { cells: ["Human voice", "Vocal cords"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why can astronauts on the Moon not hear each other directly?",
        steps: ["There is no air on the Moon."],
        answer: "Sound cannot travel through a vacuum",
      },
      practiceSet: [
        { prompt: "What vibrates when a tabla is played?", answer: "Its stretched skin" },
        { prompt: "In which travels sound fastest: air, water or steel?", answer: "Steel" },
        { prompt: "What is a region of bunched-up particles in a sound wave called?", answer: "A compression" },
        { prompt: "Are sound waves in air transverse or longitudinal?", answer: "Longitudinal" },
      ],
      pyqExampleId: "71422bdb-4553-4e68-bed0-cf545b428575",
      traps: [
        {
          title: "Measuring from unlike parts",
          body: "From a compression to the next rarefaction is only half a wavelength. Measure like to like.",
        },
        {
          title: "Sound in space",
          body: "Light crosses a vacuum; sound cannot. Space battles in films have sound only for the audience.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9soso-features",
      name: "Pitch, loudness and the range of hearing",
      intuition:
        "A mosquito's buzz is high and thin; a lion's roar is low and loud. Faster vibration (higher frequency) gives a higher pitch; bigger vibration (larger amplitude) gives a louder sound. The two are separate: a whisper can be high, a drum can be loud and low.",
      definition:
        "- **Frequency** (vibrations per second, in hertz, Hz) decides **pitch**: higher frequency, shriller sound.\n" +
        "- **Amplitude** (size of the vibration) decides **loudness**, measured in **decibels (dB)**.\n" +
        "- Humans hear about **20 Hz to 20,000 Hz** (20 kHz).\n" +
        "- Below 20 Hz: **infrasonic (subsonic)**, heard by elephants and whales. Above 20 kHz: **ultrasonic**, used by bats, dolphins and in **ultrasound** scans.\n" +
        "- **Noise pollution** (above about 80 dB) causes lack of sleep, high blood pressure, anxiety and hearing loss.",
      table: {
        columns: ["Feature", "Depends on"],
        rows: [
          { cells: ["Pitch", "Frequency"] },
          { cells: ["Loudness", "Amplitude"] },
          { cells: ["Infrasonic", "Below 20 Hz"] },
          { cells: ["Audible", "20 Hz to 20 kHz"] },
          { cells: ["Ultrasonic", "Above 20 kHz"] },
        ],
      },
      selfCheckExample: {
        prompt: "A string is plucked harder but at the same frequency. What changes?",
        steps: ["Harder plucking makes a larger vibration."],
        answer: "Loudness increases; pitch stays the same",
      },
      practiceSet: [
        { prompt: "Can a human hear a sound of 50,000 Hz?", answer: "No, it is ultrasonic" },
        { prompt: "In what unit is loudness measured?", answer: "Decibel (dB)" },
        { prompt: "Which animal uses ultrasound to find its way in the dark?", answer: "The bat" },
        { prompt: "A woman's voice is usually shriller than a man's. Which is higher in it?", answer: "Frequency" },
      ],
      pyqExampleId: "73a6142c-14d8-49d5-93e6-22e44a6535bd",
      traps: [
        {
          title: "Loud means high-pitched",
          body: "A loud drum can have a low pitch and a soft whistle a high one. Pitch and loudness come from different features of the wave.",
        },
        {
          title: "Mixing up the two ends",
          body: "INFRA means below (under 20 Hz); ULTRA means beyond (over 20 kHz).",
        },
      ],
    },
  ],
};
