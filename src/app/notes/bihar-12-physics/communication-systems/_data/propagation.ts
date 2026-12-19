import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CS_PROPAGATION_NOTE: SubtopicNote = {
  subtopicName: "Propagation of Electromagnetic Waves",
  title: "Ground, Sky and Space Waves",
  oneLineDefinition:
    "Radio waves travel from a transmitter by ground waves (low frequencies, along the earth), sky waves (about 2 to 30 MHz, bounced back by the ionosphere) or space waves (above about 40 MHz, in a straight line of sight, used for TV and satellites).",
  whyItMatters:
    "4 questions: one from 2024, two from 2025 and one from 2026. Two short answers ask the modes of propagation (2025) and sky and space waves (2026); the MCQs ask the height of a communication satellite (2024) and the frequency range used for TV (2025). The present NCERT book dropped this topic.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpcs-modes",
      name: "Ground, sky and space waves",
      intuition:
        "Low notes hug the ground and creep around the curve of the earth. Middle frequencies shoot up and are bent back down by a charged layer high in the air, like a ball off a ceiling. High frequencies go straight through that layer, so they only reach what they can see.",
      definition:
        "- **Ground (surface) wave:** travels along the surface of the earth. Good for low and medium frequencies, up to about 2 MHz: AM radio (medium wave). It dies out over distance as the ground absorbs it.\n" +
        "- **Sky wave:** waves of about 2 MHz to 30 MHz go up and are reflected (really bent back) to earth by the **ionosphere**, about 65 to 400 km up. Used for long-distance short-wave radio.\n" +
        "- **Space wave:** waves above about 40 MHz pass through the ionosphere, so they travel in a straight line from the transmitting to the receiving antenna (line of sight). Used for TV, FM radio, radar, microwave links and satellites.\n" +
        "- **TV band:** VHF 30 to 300 MHz and UHF 300 MHz to 3 GHz, carried by space waves; that is why TV towers are tall.",
      table: {
        columns: ["Mode", "Frequency", "How it travels", "Used for"],
        rows: [
          { cells: ["Ground wave", "Up to about 2 MHz", "Along the earth's surface", "AM (medium wave) radio"] },
          { cells: ["Sky wave", "About 2 MHz to 30 MHz", "Bent back by the ionosphere", "Long-distance short-wave radio"] },
          { cells: ["Space wave", "Above about 40 MHz", "Straight line, line of sight", "TV, FM, radar, satellite"], noteAmber: "Board 2025 asked: TV uses 30 to 300 MHz (VHF), carried by space waves." },
        ],
      },
      practiceSet: [
        { prompt: "Which layer of the atmosphere reflects sky waves?", answer: "The ionosphere" },
        { prompt: "Which mode of propagation carries TV signals?", answer: "Space wave (line of sight)" },
        { prompt: "Why do waves above about 40 MHz not come back as sky waves?", answer: "They pass through the ionosphere instead of being bent back" },
      ],
      pyqExampleId: "632581c2-fe80-4861-aa24-970d5fcd278c",
      traps: [
        {
          title: "TV by sky waves",
          body: "TV frequencies are far above 40 MHz and go straight through the ionosphere, so TV needs space waves and tall towers or satellites.",
        },
        {
          title: "TV in kHz",
          body: "kilohertz frequencies are radio's medium and long waves. TV sits in the megahertz range, VHF and UHF.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpcs-satellite",
      name: "Range of a tower and the communication satellite",
      intuition:
        "A space wave can only reach as far as the horizon seen from the top of the antenna, so a taller tower sees further. To reach a whole country at once, put the antenna 36000 km up on a satellite that keeps pace with the earth's spin, so it always hangs over the same spot.",
      definition:
        "- **Range of a TV tower:** \\(d = \\sqrt{2Rh}\\), where h is the height of the antenna and R = 6.4 × 10⁶ m the radius of the earth.\n" +
        "- If both the transmitting and receiving antennas are raised: \\(d = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}\\).\n" +
        "- **Geostationary (communication) satellite:** goes round the earth once in 24 hours, in the equatorial plane, in the same sense as the earth turns, so it seems fixed in the sky.\n" +
        "- Its height above the earth's surface is about **36000 km** (orbit radius about 42000 km). Three such satellites spaced 120° apart cover nearly the whole earth.",
      formula: { label: "Range of a TV antenna", latex: "d = \\sqrt{2Rh}" },
      authoredExample: {
        prompt: "A TV antenna is 80 m high. Find the distance it can cover (R = 6.4 × 10⁶ m).",
        steps: [
          "\\(d = \\sqrt{2 \\times 6.4 \\times 10^{6} \\times 80} = \\sqrt{1.024 \\times 10^{9}}\\).",
          "\\(d = 3.2 \\times 10^{4}\\) m = 32 km.",
        ],
        answer: "32 km",
      },
      selfCheckExample: {
        prompt: "How high must an antenna be to cover a distance of 16 km (R = 6.4 × 10⁶ m)?",
        steps: [
          "\\(h = \\dfrac{d^2}{2R} = \\dfrac{(1.6 \\times 10^{4})^2}{1.28 \\times 10^{7}}\\).",
          "\\(h = \\dfrac{2.56 \\times 10^{8}}{1.28 \\times 10^{7}} = 20\\) m.",
        ],
        answer: "20 m",
      },
      practiceSet: [
        { prompt: "What is the period of a geostationary satellite?", answer: "24 hours" },
        { prompt: "If the height of an antenna is made four times, what happens to its range?", answer: "It doubles, since d ∝ √h" },
      ],
      pyqExampleId: "b269b8ce-06a9-4689-992b-755c64351cf6",
      traps: [
        {
          title: "Height in miles or metres",
          body: "The height of a communication satellite is quoted in KILOMETRES. A satellite only a few thousand km up would circle the earth in two or three hours and drift across the sky.",
        },
        {
          title: "Range proportional to height",
          body: "The range grows as the SQUARE ROOT of the height: four times the height gives only twice the range.",
        },
      ],
    },
  ],
};
