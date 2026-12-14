import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EW_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "The Electromagnetic Spectrum: Order, Uses and Sources",
  title: "The Electromagnetic Spectrum: Order, Uses and Sources",
  oneLineDefinition:
    "The bands of the electromagnetic spectrum in order of wavelength, frequency and energy, their wavelength ranges, how each is produced and what each is used for.",
  whyItMatters:
    "This page has 4 questions, all EASY, from 2024 to 2026. Two arrange bands in order, one by wavelength and one by energy. One matches bands to their wavelength ranges, and one to how they are produced. All four are answered from the one table below.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetpew-order",
      name: "The order of the spectrum and its wavelength ranges",
      intuition:
        "Every band of the spectrum is the same kind of wave, differing only in wavelength. Going from radio towards gamma rays the wavelength shrinks, so the frequency and each photon's energy grow. Learn the order once and read it either way.",
      definition:
        "- Decreasing wavelength (increasing frequency and energy): radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.\n" +
        "- A photon's energy is Planck's constant times its frequency, so the order by energy is the reverse of the order by wavelength.\n" +
        "- Visible light is a narrow band, about 700 nm (red) to 400 nm (violet).",
      table: {
        columns: ["Band", "Wavelength", "Use"],
        rows: [
          { cells: ["Radio", "More than 0.1 m", "Radio and TV broadcasting"] },
          { cells: ["Microwave", "0.1 m to 1 mm", "Radar, microwave ovens"] },
          { cells: ["Infrared", "1 mm to 700 nm", "Remote controls, heating, seeing through haze and fog"] },
          { cells: ["Visible", "700 nm to 400 nm", "Sight"] },
          { cells: ["Ultraviolet", "400 nm to 1 nm", "Sterilising water, LASIK eye surgery"] },
          { cells: ["X-rays", "1 nm to 10⁻³ nm", "Medical imaging"] },
          { cells: ["Gamma rays", "Less than 10⁻³ nm", "Cancer treatment"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange visible light, gamma rays and microwaves in increasing order of frequency.",
        steps: ["Frequency rises as wavelength falls: microwaves have the longest wavelength, gamma rays the shortest."],
        answer: "Microwaves, visible, gamma rays",
      },
      practiceSet: [
        { prompt: "Which has more energy per photon, ultraviolet or infrared?", answer: "Ultraviolet" },
        { prompt: "In which band does a wavelength of 1 cm fall?", answer: "Microwave" },
        { prompt: "Which band is used to see through haze and fog?", answer: "Infrared" },
        { prompt: "Which band has the shortest wavelength?", answer: "Gamma rays" },
      ],
      pyqExampleId: "9275f52b-7da1-4652-961d-5fd80720695e",
      traps: [
        {
          title: "Energy order is the reverse of wavelength order",
          body: "Ascending ENERGY starts at microwaves (or radio) and ends at X-rays (or gamma). Ascending wavelength runs the other way. Read which one the question asks.",
        },
        {
          title: "Infrared, not ultraviolet, sees through fog",
          body: "Infrared's longer wavelength scatters less in haze. A statement giving this use to ultraviolet is false.",
        },
        {
          title: "Microwaves sit between radio and infrared",
          body: "The usual slip is to put microwaves below radio. The order is radio, then microwave, then infrared.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetpew-sources",
      name: "How each band is produced",
      intuition:
        "Each band comes from charges accelerating at a matching rate: slow oscillations in a circuit give long radio waves, while electrons crashing into a metal target or changes inside a nucleus give the shortest ones.",
      definition:
        "- The faster the oscillation or the bigger the energy jump, the shorter the wave produced.\n" +
        "- Detectors also change along the spectrum: aerials for radio, the eye and photocells for visible light, photographic film and Geiger tubes for X-rays and gamma rays.",
      table: {
        columns: ["Band", "Produced by"],
        rows: [
          { cells: ["Radio", "Accelerated charges in an aerial, from an LC oscillator"] },
          { cells: ["Microwave", "Klystron or magnetron valves"] },
          { cells: ["Infrared", "Vibrating atoms and molecules (hot bodies)"] },
          { cells: ["Visible", "Electrons in atoms changing energy levels"] },
          { cells: ["Ultraviolet", "Very hot bodies such as the Sun, special lamps"] },
          { cells: ["X-rays", "Fast electrons striking a metal target of high atomic number"] },
          { cells: ["Gamma rays", "Radioactive decay of nuclei"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which band comes from the nucleus of an atom?",
        steps: ["Radioactive nuclei emit gamma rays."],
        answer: "Gamma rays",
      },
      practiceSet: [
        { prompt: "What device produces microwaves in a microwave oven?", answer: "A magnetron" },
        { prompt: "How are X-rays produced?", answer: "By fast electrons striking a metal target of high atomic number" },
        { prompt: "What circuit drives a radio aerial?", answer: "An LC oscillator" },
      ],
      pyqExampleId: "970dd1fb-1e7c-41f1-9087-f5543f257ea1",
      traps: [
        {
          title: "Magnetron is microwaves, LC oscillator is radio",
          body: "Both are electronic, which is why they get swapped. A magnetron or klystron gives microwaves; an LC circuit drives a radio aerial.",
        },
        {
          title: "Infrared is molecular, X-rays need a target",
          body: "Infrared comes from vibrating atoms and molecules; X-rays come from electrons hitting a heavy-metal target. Gamma rays come from nuclei.",
        },
        {
          title: "Gamma and X-rays overlap in wavelength",
          body: "They are told apart by their SOURCE (nucleus for gamma, electrons for X-rays), not by a sharp wavelength boundary.",
        },
      ],
    },
  ],
};
