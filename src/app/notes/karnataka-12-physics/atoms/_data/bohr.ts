import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_AT_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model of the Hydrogen Atom",
  title: "Bohr's Hydrogen Atom: Postulates, Energies and Limits",
  oneLineDefinition:
    "Bohr let the electron of hydrogen move only in stationary orbits where mvr = nh/2π and it does not radiate, with a photon hν = Ei − Ef at each jump; in an orbit K is positive, U is negative and the total energy E = −13.6/n² eV is negative, 13.6 eV frees the electron from the ground state, and the model works only for one-electron atoms.",
  whyItMatters:
    "5 questions. The postulates were asked for 3 marks in 2024 (three postulates) and 2025 (state the postulates). Both 2026 papers set an MCQ: Exam 1 on the signs of the kinetic, potential and total energy of the electron, Exam 2 on the name of the energy that frees it from the ground state. Exam 2 of 2026 also asked two limitations of the model for 2 marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapat-bohr-rules",
      name: "Bohr's three postulates",
      intuition:
        "Think of a building where you may stand only on whole floors, never between them. On a floor you stay put without using any energy. Bohr gave the electron the same deal: certain orbits are allowed, fixed by a whole number n, and in them it does not lose energy. Moving down a floor gives out the energy difference as one packet of light.",
      definition:
        "- **Postulate 1 (stable orbits):** an electron in an atom revolves in certain stable orbits without giving out radiant energy, against what classical electromagnetic theory predicts. Each such stationary state has a definite total energy.\n" +
        "- **Postulate 2 (quantisation of angular momentum):** the electron revolves only in those orbits for which its angular momentum is an integral multiple of \\(\\dfrac{h}{2\\pi}\\): \\(L = mvr = \\dfrac{nh}{2\\pi}\\), where n = 1, 2, 3, ... is the principal quantum number.\n" +
        "- **Postulate 3 (transitions):** an electron may jump from one non-radiating orbit to another of lower energy. A photon is then emitted whose energy equals the energy difference: \\(h\\nu = E_i-E_f\\).\n" +
        "- In every orbit the Coulomb attraction of the nucleus provides the centripetal force.",
      formula: {
        label: "Angular momentum in an orbit and energy of the emitted photon",
        latex: "L = mvr = \\frac{nh}{2\\pi}, \\qquad h\\nu = E_i-E_f",
        symbols: [
          { symbol: "\\(n\\)", meaning: "principal quantum number, 1, 2, 3 and so on" },
          { symbol: "\\(h\\)", meaning: "Planck's constant, 6.63 × 10⁻³⁴ J s" },
          { symbol: "\\(E_i, E_f\\)", meaning: "energies of the starting orbit and the lower final orbit" },
        ],
      },
      authoredExample: {
        prompt: "Find the angular momentum of the electron in the third Bohr orbit of hydrogen. (h = 6.63 × 10⁻³⁴ J s, π = 3.14.)",
        steps: [
          "Given: \\(n = 3\\), \\(h = 6.63 \\times 10^{-34}\\) J s.",
          "Formula: \\(L = \\dfrac{nh}{2\\pi}\\).",
          "Substitution: \\(L = \\dfrac{3 \\times 6.63 \\times 10^{-34}}{2 \\times 3.14} = \\dfrac{1.989 \\times 10^{-33}}{6.28}\\).",
          "Answer: \\(L \\approx 3.17 \\times 10^{-34}\\) J s.",
        ],
        answer: "About 3.17 × 10⁻³⁴ J s",
      },
      selfCheckExample: {
        prompt: "In a hydrogen atom an electron jumps from a level of energy −1.51 eV to a level of energy −3.40 eV. Find the energy of the emitted photon and its frequency. (h = 6.63 × 10⁻³⁴ J s, 1 eV = 1.6 × 10⁻¹⁹ J.)",
        steps: [
          "\\(h\\nu = E_i-E_f = (-1.51)-(-3.40) = 1.89\\) eV.",
          "In joules: \\(1.89 \\times 1.6 \\times 10^{-19} = 3.024 \\times 10^{-19}\\) J.",
          "\\(\\nu = \\dfrac{3.024 \\times 10^{-19}}{6.63 \\times 10^{-34}} \\approx 4.56 \\times 10^{14}\\) Hz.",
        ],
        answer: "1.89 eV; about 4.56 × 10¹⁴ Hz",
      },
      practiceSet: [
        { prompt: "What is a stationary state in Bohr's model?", answer: "A stable orbit in which the electron revolves without radiating energy, with a definite total energy" },
        { prompt: "The angular momentum of an electron in a Bohr orbit is 2h/π. Which orbit is it in?", answer: "nh/2π = 2h/π gives n = 4, the fourth orbit" },
        { prompt: "Which postulate of Bohr explains why an atom gives out light of only certain frequencies?", answer: "The third: light is given out only in jumps between fixed energy levels, with hν = Ei − Ef" },
      ],
      pyqExampleId: "26c1c16b-f125-4592-a5a6-9fc1a9eebece",
      traps: [
        {
          title: "Three postulates, no equations",
          body: "A 3-mark answer wants one mark a postulate. Write \\(mvr = \\dfrac{nh}{2\\pi}\\) with the second and \\(h\\nu = E_i-E_f\\) with the third; a sentence with no equation often loses half the mark.",
        },
        {
          title: "Angular momentum in multiples of h",
          body: "The allowed values are whole multiples of \\(\\dfrac{h}{2\\pi}\\), not of h. And n starts at 1: there is no orbit with n = 0.",
        },
        {
          title: "Radiating in an orbit",
          body: "The whole point of the first postulate is that the electron does NOT radiate while it stays in an allowed orbit, even though it is accelerated. Light comes out only during a jump.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapat-energy-signs",
      name: "Kinetic, potential and total energy of the electron",
      intuition:
        "A moving thing always has positive kinetic energy. The electron sits in an electric well dug by the nucleus, and we call the energy at the top of the well, far away, zero, so its potential energy down in the well is negative. The well is deeper than the motion is lively: U is twice as big as K and negative, so the total comes out negative, and a negative total means the electron is trapped.",
      definition:
        "- **Force balance in an orbit of radius r:** \\(\\dfrac{mv^2}{r} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{r^2}\\).\n" +
        "- **Kinetic energy:** \\(K = \\dfrac{1}{2}mv^2 = \\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\), always positive.\n" +
        "- **Potential energy:** \\(U = -\\dfrac{e^2}{4\\pi\\varepsilon_0 r}\\), negative, and twice the size of K.\n" +
        "- **Total energy:** \\(E = K+U = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\), negative, and equal to \\(-K\\).\n" +
        "- **Meaning of the negative sign:** the electron is bound to the nucleus. If E were positive the electron would not follow a closed orbit round the nucleus.",
      formula: {
        label: "Energies of the electron in an orbit of radius r",
        latex: "K = \\frac{e^2}{8\\pi\\varepsilon_0 r}, \\quad U = -\\frac{e^2}{4\\pi\\varepsilon_0 r} = -2K, \\quad E = -\\frac{e^2}{8\\pi\\varepsilon_0 r} = -K",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the electron's orbit" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space" },
        ],
      },
      authoredExample: {
        prompt: "In one orbit of a hydrogen atom the kinetic energy of the electron is 1.51 eV. Find its potential energy and its total energy.",
        steps: [
          "Given: \\(K = 1.51\\) eV.",
          "Formula: \\(U = -2K\\) and \\(E = K+U = -K\\).",
          "Substitution: \\(U = -2 \\times 1.51 = -3.02\\) eV; \\(E = 1.51+(-3.02)\\).",
          "Answer: \\(U = -3.02\\) eV and \\(E = -1.51\\) eV.",
        ],
        answer: "U = −3.02 eV; E = −1.51 eV",
      },
      selfCheckExample: {
        prompt: "The total energy of the electron in some orbit of a hydrogen atom is −0.85 eV. What are its kinetic energy and potential energy?",
        steps: [
          "\\(K = -E = 0.85\\) eV.",
          "\\(U = -2K = -1.70\\) eV. Check: \\(0.85+(-1.70) = -0.85\\) eV.",
        ],
        answer: "K = 0.85 eV; U = −1.70 eV",
      },
      practiceSet: [
        { prompt: "What does the negative total energy of the electron in a hydrogen atom tell you?", answer: "The electron is bound to the nucleus; energy must be supplied to free it" },
        { prompt: "How is the potential energy of the electron in a Bohr orbit related to its kinetic energy?", answer: "U = −2K: twice as large and negative" },
        { prompt: "An electron moves to an orbit of larger radius. Does its total energy go up or down?", answer: "Up: it becomes less negative, closer to zero" },
      ],
      pyqExampleId: "9fdd94d8-cf44-4b0d-81d9-819c3f7910b9",
      traps: [
        {
          title: "Negative kinetic energy",
          body: "Kinetic energy is \\(\\dfrac{1}{2}mv^2\\) and can never be negative. Any option with K < 0 is out before you look at the rest.",
        },
        {
          title: "Positive potential energy",
          body: "The electron is attracted by the nucleus, so its potential energy is negative (zero is taken far away). An option with U > 0 belongs to two charges that repel.",
        },
        {
          title: "Total energy as K + K",
          body: "U is twice K in size but of the opposite sign, so \\(E = K+U = -K\\). Adding the sizes and keeping a plus sign gives a positive total, which would mean a free electron.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapat-freeing-energy",
      name: "Energy levels, ionisation energy and excitation",
      intuition:
        "The ground state is the bottom rung of a ladder at −13.6 eV, and the top of the ladder, where the electron is free, is at zero. The rungs crowd together near the top. The climb from the bottom rung to the very top is the ionisation energy; a climb to any rung in between is an excitation.",
      definition:
        "- **Energy of the nth level:** putting Bohr's orbit radius into \\(E = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\) gives \\(E_n = -\\dfrac{me^4}{8n^2\\varepsilon_0^2 h^2} = -\\dfrac{13.6}{n^2}\\) eV.\n" +
        "- **Levels:** \\(E_1 = -13.6\\) eV (ground state, n = 1), \\(E_2 = -3.40\\) eV, \\(E_3 = -1.51\\) eV, rising towards 0 as n grows.\n" +
        "- **Ionisation energy:** the minimum energy required to free the electron from the ground state of the hydrogen atom. It is **13.6 eV**.\n" +
        "- **Excitation:** an atom that takes in energy (for example by electron collisions) can raise its electron to a higher level; the atom is then in an excited state. From n = 1 to n = 2 takes \\(E_2-E_1 = 10.2\\) eV.\n" +
        "- The more excited the atom, the less energy it needs to free the electron.",
      formula: {
        label: "Energy of the nth level of hydrogen",
        latex: "E_n = -\\frac{13.6}{n^2}\\ \\text{eV}",
        symbols: [{ symbol: "\\(n\\)", meaning: "principal quantum number of the level" }],
      },
      authoredExample: {
        prompt: "A hydrogen atom has its electron in the n = 5 level. Find the energy of this level and the energy needed to free the electron from it.",
        steps: [
          "Given: \\(n = 5\\).",
          "Formula: \\(E_n = -\\dfrac{13.6}{n^2}\\) eV; to free the electron its energy must be raised to 0.",
          "Substitution: \\(E_5 = -\\dfrac{13.6}{25} = -0.544\\) eV; energy needed \\(= 0-(-0.544)\\).",
          "Answer: \\(E_5 = -0.544\\) eV, and 0.544 eV frees the electron.",
        ],
        answer: "−0.544 eV; 0.544 eV",
      },
      selfCheckExample: {
        prompt: "How much energy must a hydrogen atom in its ground state take in to raise its electron to the n = 3 level?",
        steps: [
          "\\(E_3 = -\\dfrac{13.6}{9} \\approx -1.51\\) eV; \\(E_1 = -13.6\\) eV.",
          "Energy needed \\(= E_3-E_1 = -1.51-(-13.6) = 12.09\\) eV.",
        ],
        answer: "About 12.09 eV",
      },
      practiceSet: [
        { prompt: "What is the ionisation energy of a hydrogen atom in its ground state?", answer: "13.6 eV" },
        { prompt: "What is the energy of the electron of hydrogen in the n = 2 level?", answer: "−3.40 eV" },
        { prompt: "Name the state of a hydrogen atom whose electron has been raised to n = 2.", answer: "An excited state (the first excited state)" },
      ],
      pyqExampleId: "bb736d62-bc0f-41c1-a7cb-66f0b93b7fef",
      traps: [
        {
          title: "Work function for an atom",
          body: "Work function is the least energy to pull an electron out of the SURFACE OF A METAL (the photoelectric effect). For freeing the electron of a single hydrogen atom from its ground state the name is ionisation energy.",
        },
        {
          title: "Excitation energy for freeing the electron",
          body: "Excitation lifts the electron to a higher level but it stays in the atom (10.2 eV takes it to n = 2). Freeing it completely is ionisation: 13.6 eV from the ground state.",
        },
        {
          title: "Ionisation energy written as −13.6 eV",
          body: "−13.6 eV is the ENERGY of the ground state. The ionisation energy is the energy you must SUPPLY, so it is +13.6 eV.",
        },
        {
          title: "Dividing by n instead of n²",
          body: "The level energy goes as \\(\\dfrac{1}{n^2}\\): for n = 4 divide 13.6 by 16, not by 4.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapat-model-limits",
      name: "Limitations of Bohr's model",
      intuition:
        "Bohr's model is a brilliant patch: it keeps Newton's orbits and bolts on a few new rules. It gets hydrogen's line frequencies right, but as soon as a second electron joins, or you ask why some lines are bright and others faint, the patch has no answer.",
      definition:
        "- **Only hydrogenic atoms:** the model applies to atoms with a nucleus and a single electron (hydrogen, singly ionised helium, doubly ionised lithium). It cannot be extended even to a two-electron atom such as helium.\n" +
        "- **Intensities:** it gives the frequencies of hydrogen's lines correctly but cannot explain their relative intensities, why some lines are strong and others weak.\n" +
        "- **Not the true picture:** it mixes classical physics with a few quantum rules; the true picture of even the hydrogen atom is quantum mechanical and differs from it in basic ways.\n" +
        "- For a 2-mark \"give two limitations\" answer, the first two points are the safest pair.",
      table: {
        columns: ["Limitation", "What it means"],
        rows: [
          {
            cells: ["Works only for one-electron (hydrogenic) atoms", "It fails for helium and every atom with two or more electrons"],
            pyqExampleId: "68e10e67-70c1-4579-8f8b-29c02fc66fdd",
            noteAmber: "Board 2026 (Exam 2) asked for two limitations of Bohr's model.",
          },
          {
            cells: ["Cannot explain the relative intensities of spectral lines", "It predicts which frequencies appear, not why some lines are bright and others faint"],
          },
          {
            cells: ["A semi-classical model", "It joins classical orbits to quantum rules, so it is not the true quantum mechanical picture of the atom"],
          },
        ],
      },
      practiceSet: [
        { prompt: "Can Bohr's model be used for the helium atom? Give the reason.", answer: "No. Helium has two electrons and the model works only for one-electron (hydrogenic) atoms" },
        { prompt: "Name one hydrogenic atom other than hydrogen.", answer: "Singly ionised helium, He⁺ (or doubly ionised lithium, Li²⁺)" },
      ],
      pyqExampleId: "68e10e67-70c1-4579-8f8b-29c02fc66fdd",
      traps: [
        {
          title: "Rutherford's failings given as Bohr's",
          body: "\"An orbiting electron would radiate and fall into the nucleus\" is the failing of RUTHERFORD'S model, the one Bohr's first postulate removed. A question on Bohr's limitations wants the one-electron limit and the line intensities.",
        },
        {
          title: "Saying it cannot explain hydrogen's lines",
          body: "Bohr's model DOES give the frequencies of hydrogen's spectral lines correctly. What it cannot give is their relative intensities.",
        },
      ],
    },
  ],
};
