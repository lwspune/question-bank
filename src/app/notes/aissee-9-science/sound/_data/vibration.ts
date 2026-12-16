import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SO_VIBRATION_NOTE: SubtopicNote = {
  subtopicName: "Vibration, Loudness and Pitch",
  title: "Vibration, Loudness and Pitch",
  oneLineDefinition:
    "Sound is made by vibrating objects and needs a medium to travel; we hear 20 Hz to 20,000 Hz; frequency (oscillations per second) decides the pitch and amplitude decides the loudness.",
  whyItMatters:
    "All eight questions of the chapter are on this page: 7 EASY and 1 HARD. Three are on how sound travels, the range of hearing and cutting noise, and five on the features of a vibration (what frequency is, a frequency worked out from a count, what loudness depends on, its unit, and how it grows with amplitude).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9sovi-travel",
      name: "How sound travels, what we hear, and noise",
      intuition:
        "Put your ear on a table while a friend taps the far end: you hear the tap clearly through the wood. Sound always needs something to travel through, a solid, a liquid or a gas. Light does not: it reaches us from the Sun across empty space, where no sound can follow.",
      definition:
        "- Sound is produced by a **vibrating** object. In humans the sound comes from the **voice box (larynx)**.\n" +
        "- Sound needs a **medium** (solid, liquid or gas) to travel. It **cannot travel through a vacuum**. Light can travel through both air and a vacuum.\n" +
        "- Sound travels fastest in **solids**, slower in liquids and slowest in gases.\n" +
        "- Humans hear frequencies from about **20 Hz to 20,000 Hz**. Below 20 Hz is **infrasound**; above 20,000 Hz is **ultrasound**, used in ultrasound machines in hospitals.\n" +
        "- Unwanted, unpleasant sound is **noise**. Too much of it is **noise pollution**. It is reduced by using **horns less**, fitting **silencers** to engines, and **planting trees** along roads and around houses.",
      table: {
        columns: ["Sound", "Frequency"],
        rows: [
          { cells: ["Infrasound (we cannot hear)", "below 20 Hz"] },
          { cells: ["Audible range of humans", "about 20 Hz to 20,000 Hz"] },
          { cells: ["Ultrasound (we cannot hear)", "above 20,000 Hz"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two astronauts on the Moon cannot hear each other speak without a radio. Why?",
        steps: ["The Moon has no air, and sound cannot travel through empty space."],
        answer: "There is no air (medium) to carry the sound",
      },
      practiceSet: [
        { prompt: "Can sound travel through a vacuum?", answer: "No, it needs a medium" },
        { prompt: "What is the frequency range of ultrasound?", answer: "Above 20,000 Hz" },
        { prompt: "Through which does sound travel fastest: air, water or steel?", answer: "Steel (a solid)" },
        { prompt: "Which part of the human body produces the voice?", answer: "The voice box (larynx)" },
      ],
      pyqExampleId: "4ece4fe4-111e-424b-ab9c-59545579b8db",
      traps: [
        {
          title: "Light crosses a vacuum, sound does not",
          body: "Both sound and light travel through air. Only light can also travel through a vacuum.",
        },
        {
          title: "Ultrasound is above our hearing",
          body: "Ultrasound is sound above 20,000 Hz, too high for us to hear. Sound below 20 Hz is infrasound.",
        },
        {
          title: "Trees reduce noise",
          body: "Trees around buildings absorb and block sound. Cutting them down makes a place noisier, not quieter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9sovi-frequency",
      name: "Frequency, amplitude, loudness and pitch",
      intuition:
        "Pluck a stretched rubber band gently and then hard. The hard pluck swings further and sounds louder: that is amplitude. Now tighten the band and pluck again: it vibrates faster and sounds shriller: that is frequency, which gives pitch.",
      definition:
        "- One **oscillation** is one complete to-and-fro movement.\n" +
        "- **Frequency** is the number of oscillations **per second**. Its unit is the **hertz (Hz)**: 1 Hz is one oscillation a second.\n" +
        "- **Time period** is the time for one oscillation: time period = 1 ÷ frequency.\n" +
        "- **Amplitude** is the largest distance the vibrating object moves from its rest position.\n" +
        "- **Loudness** depends on **amplitude**: loudness is proportional to the **square of the amplitude**, so twice the amplitude gives four times the loudness. Loudness is measured in **decibels (dB)**. Above about 80 dB, noise becomes painful.\n" +
        "- **Pitch** (shrillness) depends on **frequency**: higher frequency, higher pitch. A woman's or child's voice usually has a higher pitch than a man's.",
      formula: {
        label: "Frequency and time period",
        latex: "\\text{frequency} = \\frac{\\text{number of oscillations}}{\\text{time in seconds}}, \\quad \\text{time period} = \\frac{1}{\\text{frequency}}, \\quad \\text{loudness} \\propto (\\text{amplitude})^2",
        symbols: [
          { symbol: "frequency", meaning: "oscillations each second, in hertz (Hz)" },
          { symbol: "time period", meaning: "seconds taken for one oscillation" },
        ],
      },
      authoredExample: {
        prompt: "A pendulum makes 150 oscillations in 5 minutes. Find its frequency and its time period.",
        steps: [
          "Change the time into seconds: \\(5 \\times 60 = 300\\) s.",
          "Frequency \\(= \\frac{150}{300} = 0.5\\) Hz.",
          "Time period \\(= \\frac{1}{0.5} = 2\\) s.",
        ],
        answer: "0.5 Hz, and a time period of 2 s",
      },
      selfCheckExample: {
        prompt: "The amplitude of a vibration is made three times as large. How many times louder does the sound become?",
        steps: ["Loudness goes with the square of the amplitude: \\(3^2 = 9\\)."],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "A string vibrates 1,200 times in 2 minutes. What is its frequency?", answer: "1,200 ÷ 120 = 10 Hz" },
        { prompt: "An object vibrates with a frequency of 4 Hz. What is its time period?", answer: "1 ÷ 4 = 0.25 s" },
        { prompt: "In which unit is loudness measured?", answer: "Decibel (dB)" },
        { prompt: "Which feature of a vibration decides the pitch of a sound?", answer: "Its frequency" },
      ],
      pyqExampleId: "3c60969b-b976-4572-b125-0bb1abfaba0c",
      traps: [
        {
          title: "Minutes must become seconds",
          body: "Frequency is oscillations per second. Change minutes into seconds before dividing: 3 minutes is 180 seconds.",
        },
        {
          title: "Loudness goes with amplitude, pitch with frequency",
          body: "A bigger swing makes a louder sound; faster vibrations make a higher pitch. Frequency does not decide loudness.",
        },
        {
          title: "Hertz and decibel",
          body: "Hertz measures frequency. Decibel measures loudness. Metre and metre per second measure length and speed.",
        },
      ],
    },
  ],
};
