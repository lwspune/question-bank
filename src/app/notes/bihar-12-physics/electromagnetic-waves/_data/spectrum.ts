import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EW_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Spectrum",
  title: "Electromagnetic Spectrum",
  oneLineDefinition:
    "The electromagnetic spectrum runs from radio waves through microwaves, infrared, visible light and ultraviolet to X-rays and gamma rays, in order of falling wavelength; all travel at c in vacuum, while sound, alpha and beta rays are not electromagnetic waves.",
  whyItMatters:
    "4 questions, all MCQs: one from 2022, two from 2025 and one from 2026. Bihar asks which is NOT an electromagnetic wave (sound in 2022, alpha rays in 2025), what X-rays are (2025) and which waves a TV remote uses (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpew-spectrum",
      name: "The bands of the spectrum and their uses",
      intuition:
        "Radio waves, light and X-rays are the same kind of wave, differing only in wavelength. Long waves pass round buildings and carry broadcasts; short ones carry so much energy that they pass through flesh.",
      definition:
        "- In order of **decreasing wavelength** (increasing frequency and energy): radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.\n" +
        "- All travel at \\(c = f\\lambda\\) in vacuum.\n" +
        "- **Not electromagnetic:** sound (mechanical), alpha rays (helium nuclei), beta rays (electrons), cathode rays (electrons).",
      table: {
        columns: ["Band", "Wavelength (rough)", "Produced by", "Uses"],
        rows: [
          { cells: ["Radio", "Above 0.1 m", "Oscillating currents in aerials", "Radio and TV broadcasting"] },
          { cells: ["Microwave", "0.1 m to 1 mm", "Klystron, magnetron", "Radar, microwave ovens, satellite links"] },
          { cells: ["Infrared", "1 mm to 700 nm", "Hot bodies, molecules", "Remote controls, night vision, warming"], noteAmber: "Board 2026 asked: a TV remote uses infrared." },
          { cells: ["Visible", "700 nm to 400 nm", "Electrons in atoms", "Seeing, photography"] },
          { cells: ["Ultraviolet", "400 nm to 1 nm", "Sun, arc lamps", "Killing germs, detecting forgery"] },
          { cells: ["X-rays", "1 nm to 10⁻³ nm", "Fast electrons striking a metal target", "Medical imaging, studying crystals"], noteAmber: "Board 2025 asked: X-rays are electromagnetic waves, not moving charges." },
          { cells: ["Gamma rays", "Below 10⁻³ nm", "Radioactive nuclei", "Cancer treatment"] },
        ],
      },
      practiceSet: [
        { prompt: "Which band has the longest wavelength?", answer: "Radio waves" },
        { prompt: "Which waves are used in radar?", answer: "Microwaves" },
        { prompt: "Are beta rays electromagnetic waves?", answer: "No. They are fast electrons." },
      ],
      pyqExampleId: "c910c0a5-d6f1-4210-b589-aa65f2c2d17c",
      traps: [
        {
          title: "Sound counted as electromagnetic",
          body: "Sound is a mechanical wave and needs a medium. It is the usual odd one out among light, X-rays and infrared.",
        },
        {
          title: "Alpha or beta rays as waves",
          body: "Alpha rays are helium nuclei and beta rays are electrons: charged particles. Only gamma rays from a nucleus are electromagnetic.",
        },
        {
          title: "X-rays are fast electrons",
          body: "X-rays are PRODUCED when fast electrons hit a target, but X-rays themselves are uncharged electromagnetic waves, not deflected by fields.",
        },
        {
          title: "Remote uses radio or microwaves",
          body: "A TV remote flashes an infrared LED. Microwaves are for radar and ovens; radio waves for broadcasting.",
        },
      ],
    },
  ],
};
