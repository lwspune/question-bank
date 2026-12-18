import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EW_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Spectrum",
  title: "Electromagnetic Spectrum",
  oneLineDefinition:
    "Arranged by wavelength, electromagnetic waves run from radio waves (longest) through microwaves, infrared, visible light, ultraviolet and X-rays to gamma rays (shortest, highest frequency).",
  whyItMatters:
    "10 questions, from every year from 2023 to 2026. The uses of microwaves were asked in 2024, 2025 and 2026. Ordering questions: the lowest frequency among UV, X-rays, gamma rays and microwaves (2025, 2026), radio waves against microwaves (2024), the longest wavelength and highest frequency of four bands (2025), and gamma rays' properties with their wavelength against UV (2023). Two 2025 MCQs place a wave by number: the band of 1 GHz and the frequency range of ultraviolet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppew-spectrum-order",
      name: "The bands in order",
      intuition:
        "All electromagnetic waves are the same kind of thing and travel at the same speed in vacuum. Only the wavelength differs, and with it how they are made, how they are detected and what they do. Learn the order once and most spectrum questions answer themselves.",
      definition:
        "From the longest wavelength (lowest frequency) to the shortest (highest frequency): radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Frequency rises as wavelength falls, and so does the energy each photon carries.",
      table: {
        columns: ["Band", "Wavelength range", "Produced by", "Detected by"],
        rows: [
          { cells: ["Radio waves", "Longer than 0.1 m", "Accelerated charges in aerials", "Receivers with aerials"] },
          { cells: ["Microwaves", "0.1 m to 1 mm", "Klystron, magnetron, Gunn diode", "Point-contact diodes"] },
          { cells: ["Infrared", "1 mm to 700 nm", "Vibrating molecules of hot bodies", "Thermopiles, bolometers, the skin"] },
          { cells: ["Visible light", "700 nm to 400 nm", "Electrons changing levels in atoms", "The eye, photocells, film"] },
          { cells: ["Ultraviolet", "400 nm to 1 nm", "Very hot bodies, the Sun, special lamps", "Photocells, photographic film"] },
          { cells: ["X-rays", "1 nm to 10⁻³ nm", "Fast electrons striking a metal target", "Photographic film, Geiger tubes"] },
          { cells: ["Gamma rays", "Shorter than 10⁻³ nm", "Radioactive nuclei", "Ionisation chambers, film"], pyqExampleId: "fad49dc4-e88f-418b-b3a9-b8a09c4e14e2", noteAmber: "Gamma rays have the shortest wavelength and highest frequency; they are uncharged, travel at c and penetrate deeply." },
        ],
      },
      practiceSet: [
        { prompt: "Which has the higher frequency, radio waves or microwaves?", answer: "Microwaves" },
        { prompt: "Which has the longer wavelength, gamma rays or ultraviolet rays?", answer: "Ultraviolet rays" },
        { prompt: "Among microwaves, ultraviolet, X-rays and gamma rays, which has the lowest frequency?", answer: "Microwaves" },
      ],
      pyqExampleId: "fad49dc4-e88f-418b-b3a9-b8a09c4e14e2",
      traps: [
        {
          title: "Order reversed for frequency",
          body: "The longest wavelength (radio) has the LOWEST frequency. Gamma rays come last in wavelength and first in frequency.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppew-band",
      name: "Placing a wave from its wavelength or frequency",
      intuition:
        "Given a frequency, turn it into a wavelength with c = νλ and look it up in the order of bands. Given a wavelength, do the reverse. One line of arithmetic tells you which band you are in.",
      definition:
        "- \\(c = \\nu\\lambda\\), so \\(\\lambda = \\dfrac{c}{\\nu}\\) and \\(\\nu = \\dfrac{c}{\\lambda}\\), with c = 3 × 10⁸ m/s.\n" +
        "- 1 GHz gives λ = 0.3 m (radio, near the microwave edge); 10 GHz gives 3 cm (microwave).\n" +
        "- Visible light, 400 to 700 nm, is about 4.3 × 10¹⁴ to 7.5 × 10¹⁴ Hz; ultraviolet runs from about 7.5 × 10¹⁴ Hz up to roughly 3 × 10¹⁷ Hz.",
      formula: {
        label: "Speed, frequency and wavelength",
        latex: "c = \\nu\\lambda, \\qquad \\lambda = \\frac{c}{\\nu}",
      },
      authoredExample: {
        prompt: "In which band does a wave of wavelength \\(5 \\times 10^{-7}\\) m lie, and what is its frequency?",
        steps: [
          "\\(\\nu = \\dfrac{3 \\times 10^8}{5 \\times 10^{-7}} = 6 \\times 10^{14}\\) Hz.",
          "500 nm lies between 400 nm and 700 nm: visible light (green).",
        ],
        answer: "Visible light, 6 × 10¹⁴ Hz",
      },
      selfCheckExample: {
        prompt: "In which band does a 10 GHz wave lie?",
        steps: ["\\(\\lambda = \\dfrac{3 \\times 10^8}{10^{10}} = 0.03\\) m, which is between 1 mm and 0.1 m."],
        answer: "Microwaves",
      },
      practiceSet: [
        { prompt: "Find the wavelength of a 100 MHz FM radio wave.", answer: "3 m" },
      ],
      pyqExampleId: "5c59e363-1d09-46a9-92d7-6ca94821b97e",
      traps: [
        {
          title: "GHz and MHz",
          body: "1 GHz is 10⁹ Hz and 1 MHz is 10⁶ Hz. A slip of 10³ moves the answer a whole band.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppew-uses",
      name: "Uses of each band",
      intuition:
        "Each band earns its living from what it does best: radio and microwaves carry signals, infrared carries heat, ultraviolet and gamma rays kill germs and cells, X-rays see through flesh.",
      definition:
        "Boards ask most for the uses of microwaves; learn two for every band.",
      table: {
        columns: ["Band", "Uses"],
        rows: [
          { cells: ["Radio waves", "Radio and television broadcasting, mobile phones"] },
          { cells: ["Microwaves", "Radar for aircraft navigation, microwave ovens, satellite and mobile communication"], pyqExampleId: "b0867926-50a6-4dba-b5e9-ca3d87d1f177" },
          { cells: ["Infrared", "Remote controls, night vision, physiotherapy, the greenhouse effect"] },
          { cells: ["Visible light", "Seeing, photography, optical fibres"] },
          { cells: ["Ultraviolet", "Killing germs in water, LASIK eye surgery, detecting forged notes"] },
          { cells: ["X-rays", "Medical images of bones, studying crystal structure"] },
          { cells: ["Gamma rays", "Treating cancer, sterilising medical tools"] },
        ],
      },
      practiceSet: [
        { prompt: "Write two uses of microwaves.", answer: "Radar and microwave ovens (also satellite communication)" },
        { prompt: "What are microwaves?", answer: "Electromagnetic waves of wavelength between about 1 mm and 0.1 m" },
      ],
      pyqExampleId: "b0867926-50a6-4dba-b5e9-ca3d87d1f177",
      traps: [
        {
          title: "Microwaves heat by infrared",
          body: "A microwave oven heats food because the microwave frequency matches the turning motion of water molecules, not by infrared.",
        },
      ],
    },
  ],
};
