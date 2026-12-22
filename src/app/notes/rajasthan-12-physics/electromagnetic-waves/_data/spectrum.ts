import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EW_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Spectrum",
  title: "Electromagnetic Spectrum",
  oneLineDefinition:
    "The electromagnetic spectrum is the whole range of electromagnetic waves sorted by wavelength: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays; each band has its own source, detector and uses, and c = νλ holds for all of them.",
  whyItMatters:
    "3 questions, the biggest page of this chapter, all short objective parts of Section A. Twice the paper asked which waves come from klystrons or magnetrons: a very short answer in 2023 and an MCQ in 2025, both answered by microwaves. In 2026 an MCQ asked which waves a remote control uses, and the answer is infrared.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpew-band-ladder",
      name: "The bands in order, and c = νλ",
      intuition:
        "Every band is the same kind of wave moving at the same speed in vacuum. What changes from band to band is only how often the fields oscillate. Since the speed is fixed, more oscillations each second must mean shorter waves, so one ordered list works in both directions.",
      definition:
        "- **Increasing wavelength** (decreasing frequency): gamma rays, X-rays, ultraviolet, visible, infrared, microwaves, radio waves.\n" +
        "- Read the same list backwards for increasing frequency: radio waves have the **lowest** frequency, gamma rays the **highest**.\n" +
        "- Every band obeys \\(c = \\nu\\lambda\\) in vacuum, with \\(c = 3 \\times 10^8\\) m/s; put \\(\\lambda\\) in metres.\n" +
        "- **Visible light** runs from about 400 nm to 700 nm (about \\(7 \\times 10^{14}\\) Hz down to \\(4 \\times 10^{14}\\) Hz).\n" +
        "- **Microwaves** have frequencies in the gigahertz range; the FM radio band is 88 MHz to 108 MHz.\n" +
        "- The boundaries are not sharp: neighbouring bands overlap.",
      formula: {
        label: "Speed, frequency and wavelength",
        latex: "c = \\nu \\lambda",
        symbols: [
          { symbol: "\\(c\\)", meaning: "speed of light in vacuum, 3 × 10⁸ m/s" },
          { symbol: "\\(\\nu\\)", meaning: "frequency, in hertz" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength, in metre" },
        ],
      },
      authoredExample: {
        prompt: "An FM radio station broadcasts at 100 MHz. Find the wavelength of its waves and name the band.",
        steps: [
          "Given: \\(\\nu = 100\\) MHz \\(= 1 \\times 10^8\\) Hz, \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(\\lambda = \\dfrac{c}{\\nu}\\).",
          "Substitution: \\(\\lambda = \\dfrac{3 \\times 10^8}{1 \\times 10^8}\\).",
          "Answer: \\(\\lambda = 3\\) m. That is more than 0.1 m, so the waves are radio waves.",
        ],
        answer: "3 m; radio waves",
      },
      selfCheckExample: {
        prompt: "Green light has a wavelength of 500 nm. Find its frequency.",
        steps: [
          "\\(\\lambda = 500\\) nm \\(= 5 \\times 10^{-7}\\) m.",
          "\\(\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^8}{5 \\times 10^{-7}} = 6 \\times 10^{14}\\) Hz.",
        ],
        answer: "6 × 10¹⁴ Hz",
      },
      practiceSet: [
        {
          prompt: "A wave in vacuum has wavelength \\(10^{-11}\\) m. Find its frequency and name its band.",
          answer: "\\(\\nu = 3 \\times 10^{19}\\) Hz. \\(10^{-11}\\) m is 0.01 nm, inside 1 nm to \\(10^{-3}\\) nm, so it is an X-ray.",
        },
        {
          prompt: "Arrange in increasing order of frequency: ultraviolet, radio waves, infrared.",
          answer: "Radio waves, infrared, ultraviolet.",
        },
        {
          prompt: "Which band lies just beyond the violet end of visible light?",
          answer: "Ultraviolet.",
        },
      ],
      traps: [
        {
          title: "Reading the list the wrong way",
          body: "\"Increasing wavelength\" starts with gamma rays and \"increasing frequency\" starts with radio waves. Check which one the question asks before you write the order.",
        },
        {
          title: "Nanometres straight into c = νλ",
          body: "Change nm to m first (1 nm = \\(10^{-9}\\) m). Leaving the wavelength in nm makes the frequency a thousand million times too small.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpew-sources-detectors",
      name: "How each band is produced and detected",
      intuition:
        "The size of the thing that radiates tells you the band. Long aerial wires give metre-long radio waves, special vacuum tubes give centimetre microwaves, vibrating molecules give infrared, electrons jumping in atoms give light and ultraviolet, inner electrons give X-rays and the tiny nucleus gives gamma rays.",
      definition:
        "- **Microwaves** come from special vacuum tubes: **klystrons, magnetrons** and **Gunn diodes**. They are short-wavelength radio waves, but the band's own name is microwaves.\n" +
        "- **X-rays** are made by striking a metal target with fast electrons; **gamma rays** come from the nucleus in radioactive decay and nuclear reactions.\n" +
        "- The longer the wave, the bigger the device that sends it out or picks it up.",
      table: {
        columns: ["Band", "Wavelength range", "Produced by", "Detected by"],
        rows: [
          { cells: ["Radio waves", "More than 0.1 m", "Rapid acceleration of electrons in aerials", "Receiver's aerials"] },
          {
            cells: ["Microwaves", "0.1 m to 1 mm", "Klystron or magnetron valves, Gunn diodes", "Point contact diodes"],
            noteAmber: "Board 2023 and 2025 asked: klystrons and magnetrons produce microwaves.",
          },
          { cells: ["Infrared", "1 mm to 700 nm", "Vibration of atoms and molecules; hot bodies", "Thermopiles, bolometers, infrared photographic film"] },
          { cells: ["Visible light", "700 nm to 400 nm", "Electrons in atoms dropping to a lower energy level", "The eye, photocells, photographic film"] },
          { cells: ["Ultraviolet", "400 nm to 1 nm", "Inner shell electrons moving to a lower level; special lamps, the sun", "Photocells, photographic film"] },
          { cells: ["X-rays", "1 nm to 10⁻³ nm", "X-ray tubes: fast electrons hitting a metal target", "Photographic film, Geiger tubes, ionisation chamber"] },
          { cells: ["Gamma rays", "Less than 10⁻³ nm", "Radioactive decay of the nucleus", "Photographic film, Geiger tubes, ionisation chamber"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the device that detects radio waves.", answer: "A receiver's aerial." },
        { prompt: "What is bombarded with high-energy electrons to make X-rays?", answer: "A metal target." },
        { prompt: "Name one detector of infrared waves.", answer: "A thermopile (or a bolometer)." },
      ],
      pyqExampleId: "c319db3b-6b64-43c1-bb0f-a8a462396689",
      traps: [
        {
          title: "Radio waves for a magnetron",
          body: "Microwaves are sometimes called short radio waves, but when a question asks what a magnetron or klystron produces, write the band's own name: microwaves.",
        },
        {
          title: "Gamma rays from an X-ray tube",
          body: "X-rays come from electrons striking a metal target. Gamma rays come from the nucleus itself, in radioactive decay.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpew-everyday-uses",
      name: "Uses of each band",
      intuition:
        "Each band does a different job because it acts on matter in its own way. Infrared warms what absorbs it and is easy to send from a small LED, microwaves have short enough wavelengths for radar and can be tuned to water molecules, ultraviolet kills germs, and the shortest rays pass through flesh or destroy cells.",
      definition:
        "- **Infrared** is called **heat waves**: water molecules (and CO₂, NH₃) absorb it and warm up. It keeps the earth warm through the greenhouse effect.\n" +
        "- **Infrared LEDs** send the signal in the remote switches of TV sets and other home electronics.\n" +
        "- **Microwave ovens** use a frequency matched to the resonant frequency of water molecules.\n" +
        "- **Ultraviolet** is mostly absorbed by the ozone layer, and ordinary glass absorbs it too.",
      table: {
        columns: ["Band", "Main uses"],
        rows: [
          { cells: ["Radio waves", "Radio and television broadcasting; cellular phones in the UHF band"] },
          { cells: ["Microwaves", "Radar for aircraft navigation, speed guns, microwave ovens"] },
          {
            cells: ["Infrared", "Remote controls of TVs, infrared lamps in physical therapy, satellite watching of crop growth"],
            noteAmber: "Board 2026 MCQ: a remote controller uses infrared waves.",
          },
          { cells: ["Visible light", "Seeing the objects around us"] },
          { cells: ["Ultraviolet", "Killing germs in water purifiers, LASIK eye surgery"] },
          { cells: ["X-rays", "Medical diagnosis; treatment of some cancers"] },
          { cells: ["Gamma rays", "Destroying cancer cells"] },
        ],
      },
      practiceSet: [
        { prompt: "Which rays do the lamps in a water purifier give out to kill germs?", answer: "Ultraviolet rays." },
        { prompt: "Which waves are called heat waves?", answer: "Infrared waves." },
        { prompt: "Which waves does an aircraft radar use?", answer: "Microwaves." },
      ],
      pyqExampleId: "218451cf-ac64-43f8-b61f-48e9c69049f0",
      traps: [
        {
          title: "Radio waves for a TV remote",
          body: "A TV remote sends infrared from a light emitting diode. Radio waves carry the TV broadcast, not the remote's signal.",
        },
        {
          title: "Microwaves as heat waves",
          body: "A microwave oven heats food, but the waves called heat waves are infrared. Name infrared and say why: molecules absorb it and their thermal motion increases.",
        },
      ],
    },
  ],
};
