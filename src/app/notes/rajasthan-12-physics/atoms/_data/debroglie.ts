import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AT_DEBROGLIE_NOTE: SubtopicNote = {
  subtopicName: "de Broglie's Explanation of Bohr's Postulate",
  title: "Electron Waves and Bohr's Quantum Condition",
  oneLineDefinition:
    "de Broglie treated the orbiting electron as a wave of wavelength λ = h/mv; only an orbit whose circumference holds a whole number of these waves, 2πr = nλ, keeps a standing wave, and that gives Bohr's rule mvr = nh/2π.",
  whyItMatters:
    "2 questions, from 2020 and 2026, and both ask the same thing: explain Bohr's second postulate with de Broglie's hypothesis. The 2020 paper, on the old syllabus, also asked for the standing-wave picture of the electron in the orbit n = 3. The proof is four lines, so learn it in order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpat-wave-condition",
      name: "Deriving mvr = nh/2π from electron waves",
      intuition:
        "Run a skipping rope round in a circle and shake it. A wave that comes back round in step with itself keeps growing into a steady pattern. A wave that comes back out of step meets itself crest against trough and dies away. The electron's wave in an orbit behaves the same way, so only orbits that hold a whole number of waves can last.",
      definition:
        "Proof, one step a line:\n" +
        "- **Bohr's second postulate:** the angular momentum of the electron is a whole-number multiple of \\(\\dfrac{h}{2\\pi}\\), \\(L_n = \\dfrac{nh}{2\\pi}\\).\n" +
        "- **de Broglie's hypothesis:** the electron moving in its orbit is a particle wave of wavelength \\(\\lambda = \\dfrac{h}{mv_n}\\) (for a speed much less than that of light).\n" +
        "- **Standing-wave condition:** the wave lasts only if the circumference of the orbit holds a whole number of wavelengths: \\(2\\pi r_n = n\\lambda\\), n = 1, 2, 3, ...\n" +
        "- **Put in λ:** \\(2\\pi r_n = \\dfrac{nh}{mv_n}\\).\n" +
        "- **Rearrange:** \\(m v_n r_n = \\dfrac{nh}{2\\pi}\\), which is Bohr's quantum condition.\n" +
        "- So the orbits are quantised because the electron behaves as a wave and only resonant standing waves can persist. de Broglie gave this in 1923, ten years after Bohr's model.",
      formula: {
        label: "Standing wave in the nth orbit",
        latex: "2\\pi r_n = n\\lambda = \\frac{nh}{m v_n} \\;\\Rightarrow\\; m v_n r_n = \\frac{nh}{2\\pi}",
        symbols: [
          { symbol: "\\(r_n\\)", meaning: "radius of the nth orbit" },
          { symbol: "\\(\\lambda\\)", meaning: "de Broglie wavelength of the electron" },
          { symbol: "\\(v_n\\)", meaning: "speed of the electron in the nth orbit" },
        ],
      },
      authoredExample: {
        prompt: "The second Bohr orbit of hydrogen has radius 2.12 × 10⁻¹⁰ m. Find the de Broglie wavelength of the electron in it.",
        steps: [
          "Given: \\(n = 2\\), \\(r_2 = 2.12 \\times 10^{-10}\\) m.",
          "Formula: \\(2\\pi r_n = n\\lambda\\), so \\(\\lambda = \\dfrac{2\\pi r_n}{n}\\).",
          "Substitution: \\(\\lambda = \\dfrac{2 \\times 3.14 \\times 2.12 \\times 10^{-10}}{2} = 3.14 \\times 2.12 \\times 10^{-10}\\).",
          "Answer: \\(\\lambda \\approx 6.66 \\times 10^{-10}\\) m.",
        ],
        answer: "About 6.66 × 10⁻¹⁰ m",
      },
      selfCheckExample: {
        prompt: "In a hydrogen orbit of radius 8.48 × 10⁻¹⁰ m the electron's de Broglie wavelength is 1.332 × 10⁻⁹ m. How many wavelengths fit round the orbit, and which orbit is it?",
        steps: [
          "\\(n = \\dfrac{2\\pi r}{\\lambda} = \\dfrac{2 \\times 3.14 \\times 8.48 \\times 10^{-10}}{1.332 \\times 10^{-9}}\\).",
          "\\(n = \\dfrac{5.325 \\times 10^{-9}}{1.332 \\times 10^{-9}} \\approx 4\\).",
        ],
        answer: "Four wavelengths: the fourth orbit",
      },
      practiceSet: [
        { prompt: "State de Broglie's condition for a stable electron orbit.", answer: "The circumference must hold a whole number of de Broglie wavelengths: \\(2\\pi r_n = n\\lambda\\)" },
        { prompt: "Which postulate of Bohr did de Broglie's hypothesis explain?", answer: "The second postulate, the quantisation of angular momentum" },
      ],
      pyqExampleId: "95129b06-4084-4675-94ac-5b022688baaa",
      traps: [
        {
          title: "Fitting half-wavelengths",
          body: "On a string tied at both ends, half-waves fit. Round a closed orbit the wave must meet itself in step, so the circumference holds WHOLE wavelengths, nλ.",
        },
        {
          title: "Stopping at 2πr = nλ",
          body: "The question asks you to reach Bohr's condition. Put \\(\\lambda = \\dfrac{h}{mv}\\) in and rearrange to \\(mvr = \\dfrac{nh}{2\\pi}\\); the last line carries the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpat-orbit-wave-sketch",
      name: "Drawing the standing wave round an orbit",
      intuition:
        "Think of a bead necklace with bumps: the number of bumps you count going once round the necklace is the orbit number. The first orbit carries one full wave, the second two, and so on. The sketch the paper asks for is just that circle with the right number of waves wound round it.",
      definition:
        "- **What to draw:** a circle for the orbit, with a wavy line wound round it that rises above and dips below the circle. The wavy line must close smoothly on itself after one round.\n" +
        "- **How many waves:** the nth orbit carries exactly n full wavelengths. Each full wavelength has one crest outside the circle and one trough inside.\n" +
        "- **Nodes:** the points where the wave crosses the circle. A standing wave of n wavelengths round the orbit has 2n nodes.\n" +
        "- **Labels:** mark the nucleus at the centre, the orbit, and one wavelength λ along the wave, and write \\(2\\pi r_n = n\\lambda\\) beside the sketch.\n" +
        "- The book's figure shows the orbit n = 4, with four wavelengths round the circumference.",
      table: {
        columns: ["Orbit", "Wavelengths round the orbit", "Crests", "Nodes"],
        rows: [
          { cells: ["n = 1", "1", "1", "2"] },
          { cells: ["n = 2", "2", "2", "4"] },
          {
            cells: ["n = 3", "3", "3", "6"],
            pyqExampleId: "f1d124ca-c4b4-46b3-b7aa-7377ab3d05b6",
            noteAmber: "Board 2020 asked for this sketch with the explanation of the second postulate.",
          },
          { cells: ["n = 4", "4", "4", "8"] },
        ],
      },
      practiceSet: [
        { prompt: "How many full de Broglie wavelengths are drawn round the fifth Bohr orbit?", answer: "Five" },
        { prompt: "How many nodes does the standing wave in the second Bohr orbit have?", answer: "Four" },
      ],
      pyqExampleId: "f1d124ca-c4b4-46b3-b7aa-7377ab3d05b6",
      traps: [
        {
          title: "A wave that does not close",
          body: "If the wavy line ends out of step with where it began, the sketch shows the very wave that dies away. Draw it so that it joins itself smoothly after one round.",
        },
        {
          title: "Sketch with no labels",
          body: "A circle with a wiggle earns little. Mark the nucleus, the orbit and one wavelength, and count the waves to match n.",
        },
      ],
    },
  ],
};
