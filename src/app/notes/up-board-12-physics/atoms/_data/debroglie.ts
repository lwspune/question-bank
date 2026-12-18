import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AT_DEBROGLIE_NOTE: SubtopicNote = {
  subtopicName: "de Broglie's Explanation of Bohr's Postulate",
  title: "de Broglie's Explanation of Bohr's Orbits",
  oneLineDefinition:
    "An allowed orbit is one whose circumference holds a whole number of electron waves, 2πr = nλ; with λ = h/mv this is exactly Bohr's mvr = nh/2π.",
  whyItMatters:
    "3 questions, from 2024 and 2025: Bohr's quantum condition explained by de Broglie, with the shortcomings of Bohr's model (2024), the proof that the circumference of the n-th orbit is nλ, with emission and absorption lines (2024), and the same proof written as S = nλ (2025). The proof is four lines long and asked as a whole question, so learn it as written below.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppat-standing-wave",
      name: "Orbits as standing waves",
      intuition:
        "A guitar string sounds only notes that fit a whole number of half-waves between its ends. An electron's wave wrapped round a circle must likewise join up with itself, or it cancels out. Only orbits whose length holds a whole number of waves survive, and those are Bohr's orbits.",
      definition:
        "- An electron wave in an orbit must form a **standing wave**: the circumference holds a whole number of wavelengths, \\(2\\pi r = n\\lambda\\).\n" +
        "- With \\(\\lambda = \\dfrac{h}{mv}\\): \\(2\\pi r = \\dfrac{nh}{mv}\\), so \\(mvr = \\dfrac{nh}{2\\pi}\\), **Bohr's quantum condition**.\n" +
        "- The first orbit holds one wavelength, the n-th orbit n wavelengths.\n" +
        "- **Shortcomings of Bohr's model:** it works only for one-electron atoms (H, He⁺, Li²⁺); it cannot explain the relative intensities of lines or their fine structure; it mixes classical orbits with quantum rules.",
      formula: {
        label: "de Broglie's condition",
        latex: "2\\pi r = n\\lambda = \\frac{nh}{mv} \\;\\Rightarrow\\; mvr = \\frac{nh}{2\\pi}",
      },
      authoredExample: {
        prompt: "The first Bohr orbit of hydrogen has radius 0.53 Å. Find the de Broglie wavelength of the electron in it.",
        steps: ["n = 1, so \\(\\lambda = 2\\pi r = 2 \\times 3.14 \\times 0.53 \\approx 3.33\\) Å."],
        answer: "About 3.3 Å",
      },
      selfCheckExample: {
        prompt: "How many de Broglie wavelengths fit in the third orbit?",
        steps: ["2πr = nλ with n = 3."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Name two shortcomings of Bohr's model.", answer: "It applies only to one-electron atoms, and cannot explain the intensities or fine structure of lines" },
      ],
      pyqExampleId: "9e9197ed-2e0a-4a17-9c99-c037c298bbfb",
      traps: [
        {
          title: "Circumference equal to λ/2 steps",
          body: "Round a closed orbit the wave must fit WHOLE wavelengths, nλ, not half-wavelengths as on a string fixed at both ends.",
        },
      ],
    },
  ],
};
