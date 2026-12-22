import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EW_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Spectrum",
  title: "Electromagnetic Spectrum",
  oneLineDefinition:
    "The electromagnetic spectrum is the whole family of electromagnetic waves in order of wavelength: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays; all move at c in vacuum, and each band has its own sources and uses.",
  whyItMatters:
    "4 questions, all from Karnataka board papers, and every one asks what a band is used for. Three are 2-mark short answers: two applications of ultraviolet rays (2024), two uses of microwaves (2025), and the waves used in aircraft radar and in LASIK eye surgery (2026, March). The fourth is a 2026 (April) MCQ on the waves that suit radar. Learn two different uses of each band and the reason behind each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapew-band-ladder",
      name: "The bands in order, and c = νλ",
      intuition:
        "Radio waves and gamma rays are the same kind of wave: electric and magnetic fields changing together, moving at the speed of light. The only thing that changes from band to band is the wavelength, and with it the frequency. Put the bands on one ladder, longest wave at the bottom, and every question about order becomes a question about where a band sits on that ladder.",
      definition:
        "- **Decreasing wavelength** (increasing frequency): radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays.\n" +
        "- **Wavelength ranges:** radio above 0.1 m; microwaves 0.1 m to 1 mm; infrared 1 mm to 700 nm; visible 700 nm to 400 nm; ultraviolet 400 nm to 1 nm; X-rays 1 nm to 10⁻³ nm; gamma rays below 10⁻³ nm.\n" +
        "- The regions have **no sharp boundaries**: neighbouring bands overlap.\n" +
        "- Infrared lies just beyond the **red** (low-frequency) end of visible light; ultraviolet lies just beyond the **violet** end.\n" +
        "- In vacuum every band travels at \\(c = 3 \\times 10^8\\) m/s, and \\(c = \\nu\\lambda\\). A shorter wavelength therefore means a higher frequency, never a higher speed.",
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
        prompt: "An electromagnetic wave has a frequency of \\(1.5 \\times 10^{15}\\) Hz. Find its wavelength and name the band it belongs to.",
        steps: [
          "Given: \\(\\nu = 1.5 \\times 10^{15}\\) Hz, \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(\\lambda = \\dfrac{c}{\\nu}\\).",
          "Substitution: \\(\\lambda = \\dfrac{3 \\times 10^8}{1.5 \\times 10^{15}} = 2 \\times 10^{-7}\\) m \\(= 200\\) nm.",
          "Answer: 200 nm lies between 400 nm and 1 nm, so the wave is ultraviolet.",
        ],
        answer: "200 nm; ultraviolet",
      },
      selfCheckExample: {
        prompt: "A wave in vacuum has a wavelength of 4 cm. Find its frequency and name its band.",
        steps: [
          "\\(\\lambda = 4\\) cm \\(= 0.04\\) m.",
          "\\(\\nu = \\dfrac{3 \\times 10^8}{0.04} = 7.5 \\times 10^9\\) Hz \\(= 7.5\\) GHz.",
          "0.04 m lies between 0.1 m and 1 mm, so it is a microwave.",
        ],
        answer: "7.5 GHz; microwaves",
      },
      practiceSet: [
        {
          prompt: "Find the frequency of a wave of wavelength 750 nm in vacuum and name its band.",
          answer: "\\(\\nu = \\dfrac{3 \\times 10^8}{7.5 \\times 10^{-7}} = 4 \\times 10^{14}\\) Hz. 750 nm is just beyond red, so it is infrared.",
        },
        {
          prompt: "Arrange in increasing order of frequency: infrared, gamma rays, radio waves, ultraviolet.",
          answer: "Radio waves, infrared, ultraviolet, gamma rays.",
        },
        {
          prompt: "Which band covers wavelengths from 1 nm down to 10⁻³ nm?",
          answer: "X-rays.",
        },
      ],
      traps: [
        {
          title: "Higher frequency, higher speed",
          body: "Every band moves at the same speed \\(c\\) in vacuum. A higher frequency only means a shorter wavelength, because \\(\\nu\\lambda = c\\).",
        },
        {
          title: "Putting cm or nm straight into c = νλ",
          body: "Change the wavelength to metres first (1 cm = \\(10^{-2}\\) m, 1 nm = \\(10^{-9}\\) m). Leaving it in cm or nm gives a frequency that is wrong by a power of ten, and then the wrong band.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapew-microwave-jobs",
      name: "Microwaves and what they are used for",
      intuition:
        "Microwaves are radio waves with short wavelengths, from 1 mm to 10 cm. Short waves can be sent in a narrow beam and bounce back from an aircraft, which is radar. Their frequency can also be tuned to make water molecules jiggle, which is how a microwave oven cooks.",
      definition:
        "- **Microwaves** are short-wavelength radio waves, 0.1 m to 1 mm, with frequencies in the **gigahertz (GHz)** range.\n" +
        "- **Produced by** special vacuum tubes: **klystrons, magnetrons and Gunn diodes**. Detected by point contact diodes.\n" +
        "- Their short wavelength makes them suitable for **radar** in aircraft navigation.\n" +
        "- In a **microwave oven** the frequency is chosen to match the **resonant frequency of water molecules**, so the wave's energy goes into the motion of the molecules and food containing water heats up.",
      table: {
        columns: ["Use of microwaves", "Why microwaves do the job"],
        rows: [
          {
            cells: ["Radar systems in aircraft navigation", "Their short wavelength suits radar"],
            noteAmber: "Board 2026 asked this twice: an April MCQ on the waves that suit radar, and a March short answer naming them.",
          },
          { cells: ["Speed guns that time fast balls, tennis serves and vehicles", "Radar is the basis of the speed gun"] },
          {
            cells: ["Microwave ovens at home", "The frequency matches the resonant frequency of water molecules, so food with water in it heats up"],
            noteAmber: "Board 2025 asked for any two uses: radar and the microwave oven are the safest pair.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the three devices NCERT gives for producing microwaves.", answer: "Klystrons, magnetrons and Gunn diodes." },
        { prompt: "In which frequency range do microwaves lie?", answer: "The gigahertz (GHz) range." },
        { prompt: "Name a detector of microwaves.", answer: "A point contact diode." },
      ],
      pyqExampleId: "eb8f2b2f-67dd-4c2f-9727-13ca6dc46970",
      traps: [
        {
          title: "X-rays or gamma rays for radar",
          body: "Aircraft radar uses microwaves. X-rays are for medical diagnosis and gamma rays for destroying cancer cells; neither is used to find aircraft.",
        },
        {
          title: "The oven heats with infrared",
          body: "A microwave oven uses microwaves tuned to water molecules. Infrared lamps are a different device, used in physical therapy.",
        },
        {
          title: "One use written twice",
          body: "\"Radar\" and \"aircraft navigation\" are the same use. For \"any two uses\", give two different ones, such as radar and the microwave oven, each in a line.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapew-name-the-wave",
      name: "Which wave does which job",
      intuition:
        "The board often turns the spectrum round: it names a job and asks for the wave. The quick way is to know why each wave suits its job. Ultraviolet has a short wavelength and can be focused into a very fine beam, so it is used for delicate eye surgery; it also kills germs. Infrared warms what absorbs it. The shortest waves damage living cells, which doctors use against cancer.",
      definition:
        "- **Ultraviolet** covers about 400 nm down to 0.6 nm. It comes from special lamps, very hot bodies and the sun.\n" +
        "- Most of the sun's UV is absorbed by the **ozone layer**, about 40 to 50 km up. Ordinary **glass absorbs UV**, so welders wear goggles with glass windows to protect their eyes from the arc.\n" +
        "- UV can be **focused into very narrow beams**, which is why it is used in **LASIK** (laser-assisted in situ keratomileusis) eye surgery. **UV lamps kill germs** in water purifiers.\n" +
        "- **Infrared** waves are called heat waves: water molecules (and CO₂, NH₃) absorb them and warm up.",
      table: {
        columns: ["Job", "Wave used", "Reason or note"],
        rows: [
          {
            cells: ["LASIK eye surgery", "Ultraviolet", "Short wavelength, so it focuses into a very narrow, precise beam"],
            noteAmber: "Board 2026 (March) asked the waves used in aircraft radar and in LASIK: microwaves and ultraviolet.",
          },
          {
            cells: ["Killing germs in water purifiers", "Ultraviolet", "UV lamps destroy germs"],
            noteAmber: "Board 2024 asked for two applications of UV rays: LASIK and water purifiers.",
          },
          { cells: ["Aircraft radar and speed guns", "Microwaves", "Short wavelength suits radar"] },
          { cells: ["Radio, television and cellular phones", "Radio waves", "Cell phones use the UHF band"] },
          { cells: ["Physical therapy lamps and TV remote switches", "Infrared", "Absorbed and turned into heat; remotes use infrared LEDs"] },
          { cells: ["Earth satellites watching crop growth", "Infrared", "Infrared detectors on the satellite"] },
          { cells: ["Seeing the world around us", "Visible light", "The only band the human eye detects"] },
          { cells: ["Diagnosis in medicine", "X-rays", "Also used to treat certain forms of cancer"] },
          { cells: ["Destroying cancer cells", "Gamma rays", "Produced in nuclear reactions and by radioactive nuclei"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the waves an earth satellite uses to watch the growth of crops.", answer: "Infrared waves." },
        { prompt: "Which layer of the atmosphere absorbs most of the sun's ultraviolet, and at about what height?", answer: "The ozone layer, at about 40 to 50 km." },
        { prompt: "Besides gamma rays, which electromagnetic waves are used to treat certain forms of cancer?", answer: "X-rays." },
      ],
      pyqExampleId: "60962d2a-8168-4f06-85a5-230b318282a0",
      traps: [
        {
          title: "Infrared for LASIK",
          body: "LASIK uses ultraviolet. It is chosen because its short wavelength can be focused into a very narrow beam. Infrared is the heat-wave band.",
        },
        {
          title: "Gamma rays in a water purifier",
          body: "Water purifiers use UV lamps to kill germs. Gamma rays are used in hospitals to destroy cancer cells.",
        },
        {
          title: "Mixing up the two ends of the light band",
          body: "Ultraviolet lies beyond VIOLET (shorter wavelength than light); infrared lies beyond RED (longer wavelength). Swapping them puts every answer on the wrong side of visible light.",
        },
      ],
    },
  ],
};
