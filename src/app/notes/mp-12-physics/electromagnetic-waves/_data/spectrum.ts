import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EW_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Spectrum",
  title: "Electromagnetic Spectrum",
  oneLineDefinition:
    "The electromagnetic spectrum is the family of electromagnetic waves arranged by frequency: gamma rays, X-rays, ultraviolet, visible light, infrared, microwaves and radio waves, from the highest frequency to the lowest; all travel at c in vacuum and c = νλ links each frequency to its wavelength.",
  whyItMatters:
    "11 questions, the biggest page of this chapter: four in 2023, two in 2024, two in 2025 and three in 2026. Three are 2-mark written answers from question 9: which waves are heat waves and their part in the greenhouse effect (2024), the name and one use of the highest-frequency wave (2024, the OR), and all the waves in decreasing order of frequency (2026, the OR). The objective parts asked the highest-frequency wave (2023), the order of frequency of light (2023 and 2025), true or false on the discovery of infrared and on the microwave oven (2023) and on long radio waves (2025), the wavelength range of infrared (a 2026 MCQ) and the rays used in water purifiers (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppew-band-order",
      name: "Order of the bands by frequency",
      intuition:
        "All these waves are the same kind of thing and move at the same speed in vacuum. Only the frequency changes, so a higher frequency always means a shorter wavelength. Learn one line in order and you can read it either way.",
      definition:
        "- **Decreasing frequency** (increasing wavelength): gamma rays, X-rays, ultraviolet, visible, infrared, microwaves, radio waves.\n" +
        "- **Decreasing wavelength** is the same list read backwards: radio waves first, gamma rays last.\n" +
        "- Gamma rays have the **highest** frequency; radio waves the **lowest** frequency and the longest wavelength.\n" +
        "- There is no sharp line between one band and the next; the bands overlap.",
      table: {
        columns: ["Band (highest frequency first)", "Wavelength range", "Remember"],
        rows: [
          {
            cells: ["Gamma rays", "Below 10⁻³ nm", "Highest frequency, shortest wavelength"],
            noteAmber: "Board 2023 asked in a blank: the wave of highest frequency is gamma rays.",
          },
          { cells: ["X-rays", "1 nm to 10⁻³ nm", "Next below gamma rays"] },
          { cells: ["Ultraviolet", "400 nm to 1 nm", "Just beyond the violet end of light"] },
          { cells: ["Visible light", "700 nm to 400 nm", "The only band the human eye detects"] },
          {
            cells: ["Infrared", "1 mm to 700 nm", "Just beyond the red end of light"],
            noteAmber: "Board 2026 MCQ: infrared runs from 700 nm to 1 mm.",
          },
          { cells: ["Microwaves", "0.1 m to 1 mm", "Frequencies in the gigahertz range"] },
          {
            cells: ["Radio waves", "Above 0.1 m", "Lowest frequency, longest wavelength"],
            noteAmber: "Board 2025 true or false: long radio waves have the LOWEST frequency, not the highest.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Arrange in increasing order of wavelength: microwaves, X-rays, visible light.", answer: "X-rays, visible light, microwaves." },
        { prompt: "Which band lies just below visible light in frequency?", answer: "Infrared." },
        { prompt: "A wave has a wavelength of 2 mm. To which band does it belong?", answer: "Microwaves (0.1 m to 1 mm)." },
      ],
      pyqExampleId: "3689cc45-82ba-4566-9f4e-7add578088db",
      traps: [
        {
          title: "Longest wave, highest frequency",
          body: "Long radio waves have the longest wavelength and therefore the LOWEST frequency. The highest frequency belongs to gamma rays.",
        },
        {
          title: "Writing the list the wrong way round",
          body: "\"Decreasing frequency\" starts with gamma rays; \"decreasing wavelength\" starts with radio waves. Read which one the question asks before you write the list.",
        },
        {
          title: "Picking 400 nm to 700 nm for infrared",
          body: "400 nm to 700 nm is visible light. Infrared starts where red ends, at 700 nm, and goes up to 1 mm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppew-wave-relation",
      name: "Frequency and wavelength: c = νλ",
      intuition:
        "Every electromagnetic wave covers the same distance each second in vacuum. If its crests are close together, more of them must pass a point each second. That is why a short wavelength means a high frequency.",
      definition:
        "- In vacuum every band obeys \\(c = \\nu\\lambda\\), with \\(c = 3 \\times 10^8\\) m/s.\n" +
        "- So \\(\\nu = \\dfrac{c}{\\lambda}\\) and \\(\\lambda = \\dfrac{c}{\\nu}\\). Put \\(\\lambda\\) in metres (1 nm = \\(10^{-9}\\) m).\n" +
        "- **Visible light:** from about \\(4 \\times 10^{14}\\) Hz to about \\(7 \\times 10^{14}\\) Hz, so its frequency is **of the order of \\(10^{14}\\) Hz**. Yellow light is about \\(6 \\times 10^{14}\\) Hz.\n" +
        "- **Radio waves:** about 500 kHz to 1000 MHz. **Microwaves:** gigahertz (GHz) range.\n" +
        "- The frequency of the wave equals the frequency of the charge that oscillates to produce it.",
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
        prompt: "A radio station on the AM band broadcasts at 600 kHz. Find the wavelength of its waves.",
        steps: [
          "Given: \\(\\nu = 600\\) kHz \\(= 6 \\times 10^5\\) Hz, \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(\\lambda = \\dfrac{c}{\\nu}\\).",
          "Substitution: \\(\\lambda = \\dfrac{3 \\times 10^8}{6 \\times 10^5}\\).",
          "Answer: \\(\\lambda = 500\\) m.",
        ],
        answer: "500 m",
      },
      selfCheckExample: {
        prompt: "An electromagnetic wave has a frequency of 5 GHz. Find its wavelength and name its band.",
        steps: [
          "\\(\\lambda = \\dfrac{3 \\times 10^8}{5 \\times 10^9} = 0.06\\) m \\(= 6\\) cm.",
          "6 cm lies between 0.1 m and 1 mm, so the wave is a microwave.",
        ],
        answer: "6 cm; a microwave",
      },
      practiceSet: [
        {
          prompt: "Find the wavelength of an electromagnetic wave of frequency \\(3 \\times 10^{18}\\) Hz and name its band.",
          answer: "\\(\\lambda = 10^{-10}\\) m \\(= 0.1\\) nm: X-rays.",
        },
        {
          prompt: "The wavelength of an electromagnetic wave in vacuum is halved. What happens to its frequency?",
          answer: "It doubles, because \\(\\nu\\lambda = c\\) stays fixed.",
        },
      ],
      pyqExampleId: "4a9dd7ad-40c2-40da-9774-39533dfbd618",
      traps: [
        {
          title: "Putting nanometres straight into the formula",
          body: "Change nm to metres first (1 nm = \\(10^{-9}\\) m), or the frequency comes out wrong by a factor of a thousand million.",
        },
        {
          title: "Writing the speed as the frequency",
          body: "\\(3 \\times 10^8\\) is the speed of light in m/s, not a frequency. A frequency is found from \\(\\nu = c/\\lambda\\) and is measured in hertz.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppew-band-uses",
      name: "How each band is produced and what it is used for",
      intuition:
        "Each band meets matter in its own way. Microwaves shake water molecules, infrared warms what absorbs it, ultraviolet kills germs, and the shortest waves can damage living tissue, which doctors use against cancer. That is why every band has its own uses.",
      definition:
        "- **Heat waves** = infrared waves: water molecules (and CO₂, NH₃) absorb them and warm up.\n" +
        "- **Greenhouse effect:** the earth's surface absorbs visible sunlight and gives it out again as infrared, which carbon dioxide and water vapour trap. This keeps up the earth's average temperature.\n" +
        "- **Microwave oven:** its microwave frequency matches the resonant frequency of water molecules, so food containing water heats up.\n" +
        "- **Ozone layer** absorbs most of the sun's ultraviolet; ordinary glass also absorbs UV.",
      table: {
        columns: ["Band", "Produced by", "Uses"],
        rows: [
          { cells: ["Radio waves", "Accelerated charges in conducting wires (aerials)", "Radio and television communication; cellular phones (UHF band)"] },
          {
            cells: ["Microwaves", "Klystrons, magnetrons and Gunn diodes", "Radar in aircraft navigation, speed guns, microwave ovens"],
            noteAmber: "Board 2023 true or false: a microwave oven works on microwaves, so \"radio wave\" was false.",
          },
          {
            cells: ["Infrared", "Hot bodies and molecules", "Infrared lamps in physical therapy, remote switches of TV sets, satellites watching crop growth"],
            noteAmber: "Board 2024 asked: infrared waves are heat waves and keep the earth warm through the greenhouse effect.",
          },
          { cells: ["Visible light", "Electrons in atoms moving to a lower energy level", "Seeing the world around us"] },
          {
            cells: ["Ultraviolet", "Special lamps, very hot bodies, the sun", "LASIK eye surgery; UV lamps kill germs in water purifiers"],
            noteAmber: "Board 2026 blank: UV lamps kill germs in water purifiers.",
          },
          { cells: ["X-rays", "High energy electrons striking a metal target", "Diagnosis in medicine; treating some forms of cancer"] },
          {
            cells: ["Gamma rays", "Nuclear reactions and radioactive nuclei", "Destroying cancer cells in medicine"],
            noteAmber: "Board 2024 asked the name and one use of the highest-frequency wave: gamma rays.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which waves does the LED in a TV remote send out?", answer: "Infrared." },
        { prompt: "Why do welders wear goggles with glass windows?", answer: "Welding arcs give out a large amount of ultraviolet, and glass absorbs it, protecting the eyes." },
        { prompt: "Which waves are used by the speed guns that time fast balls?", answer: "Microwaves (radar)." },
      ],
      pyqExampleId: "2d53199c-3e03-4271-bc7c-1fff78c4f83b",
      traps: [
        {
          title: "The microwave oven runs on infrared",
          body: "A microwave oven uses microwaves, tuned to the resonant frequency of water molecules. Infrared lamps are a different thing.",
        },
        {
          title: "Calling microwaves the heat waves",
          body: "The waves called heat waves are infrared waves. Name infrared, then give the reason: molecules absorb them and warm up.",
        },
        {
          title: "X-rays in a water purifier",
          body: "Water purifiers use ultraviolet lamps to kill germs. X-rays are for medical diagnosis and gamma rays for destroying cancer cells.",
        },
      ],
    },
  ],
};
