import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_GR_KEPLER_NOTE: SubtopicNote = {
  subtopicName: "Kepler's Laws and Circular Motion",
  title: "Kepler's Laws and the Period of a Planet",
  oneLineDefinition:
    "Kepler's three laws describe how planets move: an elliptical orbit with the Sun at one focus, equal areas swept in equal times, and the square of the period proportional to the cube of the mean distance.",
  whyItMatters:
    "6 questions, four of them from board papers. The board asked for Kepler's three laws from a figure of a planet's orbit (2020, 2022) and in plain words (2026), and in 2026 asked how the period of a satellite changes if the earth's mass becomes four times. The two textbook items ask how the laws led Newton to the inverse square law and to prove that a planet twice as far takes √8 times as long.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1gr-kepler",
      name: "Kepler's three laws of planetary motion",
      intuition:
        "Kepler did not know why planets move as they do. He only studied years of careful records of where the planets were, and he noticed three patterns. Newton later explained why the planets follow them.",
      definition:
        "- **Ellipse:** the curve got when a cone is cut by an inclined plane. It has **two focal points** F1 and F2, and for every point on it the sum of the distances to F1 and F2 is the same.\n" +
        "- **First law:** the orbit of a planet is an **ellipse with the Sun at one of the foci**.\n" +
        "- **Second law:** the line joining the planet and the Sun **sweeps equal areas in equal intervals of time**.\n" +
        "- **Third law:** the **square of the period of revolution** of a planet around the Sun is directly proportional to the **cube of its mean distance** from the Sun: \\(T^2 \\propto r^3\\), so \\(\\dfrac{T^2}{r^3} = K\\), a constant.\n" +
        "- Kepler worked as a helper to the astronomer **Tycho Brahe** in Prague and used Brahe's observations of planetary positions. He obtained the laws only from observations and had **no explanation** of why planets obey them.\n" +
        "- **How they helped Newton:** for a planet in a circular orbit, the centripetal force is \\(F = \\dfrac{mv^2}{r}\\) with \\(v = \\dfrac{2\\pi r}{T}\\), so \\(F = \\dfrac{4\\pi^2 m r}{T^2}\\). Putting \\(T^2 = Kr^3\\) gives \\(F = \\dfrac{4\\pi^2 m}{K} \\times \\dfrac{1}{r^2}\\), so \\(F \\propto \\dfrac{1}{r^2}\\). Newton identified this force with gravity: the **inverse square law**.",
      table: {
        columns: ["Law", "Statement in the book's words"],
        rows: [
          { cells: ["First law", "The orbit of a planet is an ellipse with the Sun at one of the foci"] },
          { cells: ["Second law", "The line joining the planet and the Sun sweeps equal areas in equal intervals of time"] },
          {
            cells: ["Third law", "The square of its period of revolution around the Sun is directly proportional to the cube of the mean distance of a planet from the Sun"],
            pyqExampleId: "eb08d842-8b20-4e13-b50d-04dbf77054d0",
            noteAmber: "Board 2026 asked for all three laws; 2020 and 2022 asked for them from a figure of the orbit.",
          },
          { cells: ["Link to Newton", "The third law, with the centripetal force, shows the force on a planet is inversely proportional to the square of its distance"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a planet's orbit, the area swept by the line from the Sun while the planet moves from E to F is equal to the area swept while it moves from A to B. What can you say about the time taken from E to F?",
        steps: [
          "The second law says equal areas are swept in equal intervals of time.",
          "The two areas are equal, so the two times must be equal.",
        ],
        answer: "The planet takes the same time to go from E to F as from A to B",
      },
      practiceSet: [
        { prompt: "Where is the Sun placed in the orbit of a planet?", answer: "At one of the two foci of the ellipse" },
        { prompt: "Whose observations of planetary positions did Kepler use?", answer: "Tycho Brahe's" },
        { prompt: "Write Kepler's third law as a formula.", answer: "\\(T^2 \\propto r^3\\), that is \\(\\dfrac{T^2}{r^3} = K\\)" },
        { prompt: "Which of Kepler's laws helped Newton arrive at the inverse square law?", answer: "The third law" },
      ],
      pyqExampleId: "eb08d842-8b20-4e13-b50d-04dbf77054d0",
      traps: [
        {
          title: "Putting the Sun at the centre",
          body: "An ellipse has no single focus at its centre. The Sun is at one of the two foci, not at the middle of the orbit.",
        },
        {
          title: "Writing T proportional to r cubed",
          body: "It is the square of the period that goes with the cube of the distance: \\(T^2 \\propto r^3\\). Writing \\(T \\propto r^3\\) loses the mark.",
        },
        {
          title: "Saying 'equal distances in equal times'",
          body: "The second law is about equal areas swept by the line joining the planet and the Sun, not equal distances along the orbit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-period",
      name: "Using the third law: how the period changes",
      intuition:
        "A planet farther from the Sun takes longer to go round, and more than in simple proportion. Double the distance and the period grows nearly three times, because the period squared follows the distance cubed.",
      definition:
        "- From \\(\\dfrac{T^2}{r^3} = K\\): for two orbits around the **same** star, \\(\\dfrac{T_2^2}{T_1^2} = \\dfrac{r_2^3}{r_1^3}\\).\n" +
        "- So \\(\\dfrac{T_2}{T_1} = \\sqrt{\\left(\\dfrac{r_2}{r_1}\\right)^3}\\). K cancels, so you never need its value.\n" +
        "- **Effect of the central mass.** Equate the centripetal force to the gravitational force: \\(\\dfrac{mv^2}{r} = \\dfrac{GMm}{r^2}\\) with \\(v = \\dfrac{2\\pi r}{T}\\). This gives \\(T^2 = \\dfrac{4\\pi^2 r^3}{GM}\\).\n" +
        "- At the **same orbit radius**, \\(T \\propto \\dfrac{1}{\\sqrt{M}}\\): a heavier earth or star pulls harder, and the satellite goes round faster.\n" +
        "- r is the distance from the **centre** of the star or planet. For a satellite at height h above the earth, \\(r = R + h\\).",
      formula: {
        label: "Kepler's third law",
        latex: "\\dfrac{T^2}{r^3} = K, \\qquad T^2 = \\dfrac{4\\pi^2 r^3}{GM}",
        symbols: [
          { symbol: "\\(T\\)", meaning: "period of revolution" },
          { symbol: "\\(r\\)", meaning: "mean distance from the centre of the star or planet" },
          { symbol: "\\(M\\)", meaning: "mass of the star or planet at the centre" },
        ],
      },
      authoredExample: {
        prompt: "A planet goes round a star once in time T at a distance R. What would its period be at a distance of 9R from the same star?",
        steps: [
          "Given: \\(r_1 = R\\), \\(T_1 = T\\), \\(r_2 = 9R\\).",
          "Formula: \\(\\dfrac{T_2^2}{T_1^2} = \\dfrac{r_2^3}{r_1^3}\\).",
          "Substitution: \\(\\dfrac{T_2^2}{T^2} = \\dfrac{(9R)^3}{R^3} = 729\\).",
          "\\(T_2 = \\sqrt{729}\\,T = 27T\\).",
        ],
        answer: "27T",
      },
      selfCheckExample: {
        prompt: "Planet Q is 16 times as far from a star as planet P. How many times longer is the period of Q?",
        steps: [
          "\\(\\dfrac{T_Q^2}{T_P^2} = 16^3 = 4096\\).",
          "\\(\\dfrac{T_Q}{T_P} = \\sqrt{4096} = 64\\).",
        ],
        answer: "64 times",
      },
      practiceSet: [
        { prompt: "A planet moves to half its distance from the same star. What happens to its period?", answer: "It becomes \\(\\dfrac{T}{\\sqrt{8}}\\), about 0.35 T" },
        { prompt: "A satellite stays in the same orbit while the mass of the planet below it is doubled. What happens to its period?", answer: "It becomes \\(\\dfrac{T}{\\sqrt{2}}\\), about 0.71 T" },
        { prompt: "For which planets is the ratio T squared over r cubed the same?", answer: "For all the planets going round the same star (the Sun)" },
      ],
      pyqExampleId: "d7f49e41-e907-4488-aaf0-4c071d455859",
      traps: [
        {
          title: "Forgetting the square root",
          body: "The ratio of the distances cubed gives the ratio of the periods SQUARED. Take the square root at the end, or the period comes out far too big.",
        },
        {
          title: "Thinking a heavier earth makes the satellite slower",
          body: "With the orbit radius fixed, \\(T^2 = \\dfrac{4\\pi^2 r^3}{GM}\\), so a larger mass M gives a SHORTER period.",
        },
        {
          title: "Using the height instead of the orbit radius",
          body: "r is measured from the centre of the earth: add the earth's radius to the height of the satellite before using it.",
        },
      ],
    },
  ],
};
