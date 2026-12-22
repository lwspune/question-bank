import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_AT_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model of the Hydrogen Atom",
  title: "Bohr's Model: Postulates, Speeds and Energy Levels",
  oneLineDefinition:
    "Bohr kept Rutherford's nucleus but allowed the electron only orbits with mvr = nh/2π, where it does not radiate; in hydrogen this gives a speed falling as 1/n, energies E = −13.6/n² eV, an ionisation energy of 13.6 eV, and a photon hν = Ei − Ef at each jump.",
  whyItMatters:
    "7 questions, from every year from 2023 to 2026. Bohr's postulates were asked in 2023 (any two) and 2026 (three). The 2024 paper asked for two failings of Rutherford's model and how Bohr removed them. In 2025 the paper asked the speed of the electron for n = 1, 2 and 3, the meaning of the electron's negative energy and the ionisation energy; in 2026 the energies of the first two levels.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppat-rutherford-gaps",
      name: "Where Rutherford's model fails and how Bohr mends it",
      intuition:
        "A stone whirled on a string is always accelerating towards the centre. Old electromagnetic theory says an accelerating charge gives out light and loses energy. So Rutherford's circling electron should lose energy, spiral in and crash into the nucleus in a moment. Real atoms do not collapse, and they give sharp lines, not a smear of colours. Bohr's answer was to change the rules inside the atom.",
      definition:
        "- **Failing 1, stability:** an electron moving in a circle is accelerated, so by classical theory it radiates, loses energy, spirals inwards and falls into the nucleus. Such an atom could not be stable.\n" +
        "- **Failing 2, the spectrum:** as it spirals in, its frequency of revolution changes all the time, so it would give out a continuous spectrum. Atoms actually give line spectra.\n" +
        "- **Bohr's mend for 1:** the electron revolves only in certain stationary orbits, set by \\(mvr = \\dfrac{nh}{2\\pi}\\), and does NOT radiate while in them. So the atom is stable.\n" +
        "- **Bohr's mend for 2:** light is given out only when the electron jumps from a higher orbit to a lower one, as one photon with \\(h\\nu = E_i - E_f\\). The orbit energies are fixed, so only certain frequencies appear: a line spectrum.",
      table: {
        columns: ["Rutherford's problem", "Bohr's answer"],
        rows: [
          {
            cells: ["A circling electron should radiate, spiral in and fall into the nucleus", "In a stationary orbit the electron does not radiate, so the atom is stable"],
            pyqExampleId: "29eef4c3-539c-4d65-8240-c1e2e3128b8a",
            noteAmber: "Board 2024 asked for two shortcomings and how Bohr's model overcomes them.",
          },
          {
            cells: ["A spiralling electron would give a continuous spectrum", "Light comes only in jumps between fixed energy levels, so only definite frequencies appear: a line spectrum"],
          },
        ],
      },
      practiceSet: [
        { prompt: "According to classical theory, what happens to an electron revolving round a nucleus?", answer: "It is accelerated, so it radiates energy, spirals inwards and falls into the nucleus" },
        { prompt: "What kind of spectrum would Rutherford's atom give, and what do atoms actually give?", answer: "Rutherford's atom: a continuous spectrum. Real atoms: a line spectrum" },
      ],
      pyqExampleId: "29eef4c3-539c-4d65-8240-c1e2e3128b8a",
      traps: [
        {
          title: "Half an answer",
          body: "The question asks for each failing AND how Bohr removes it. Pair them: instability goes with non-radiating stationary orbits, the continuous spectrum goes with jumps between fixed levels.",
        },
        {
          title: "Blaming gravity",
          body: "Rutherford's atom fails because an ACCELERATED CHARGE radiates. Gravity plays no part: the electron is held by electric attraction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppat-three-postulates",
      name: "Bohr's three postulates",
      intuition:
        "Bohr made three rules. Some orbits are quiet and safe. Which orbits those are is fixed by a whole-number rule on angular momentum. Light appears only when the electron hops from one quiet orbit to another, and the photon carries away exactly the energy difference.",
      definition:
        "- **Postulate 1 (stationary orbits):** an electron can revolve in certain stable orbits without giving out radiant energy. Each such stationary state has a definite total energy.\n" +
        "- **Postulate 2 (quantum condition):** the allowed orbits are those in which the angular momentum is a whole multiple of \\(\\dfrac{h}{2\\pi}\\): \\(L = mvr = \\dfrac{nh}{2\\pi}\\), with \\(n = 1, 2, 3, \\dots\\) (h is Planck's constant, 6.6 × 10⁻³⁴ J s).\n" +
        "- **Postulate 3 (frequency condition):** when the electron jumps from an orbit of energy \\(E_i\\) to a lower one of energy \\(E_f\\), one photon is given out with \\(h\\nu = E_i - E_f\\). Absorbing a photon of that energy takes it the other way.\n" +
        "- The Coulomb attraction of the nucleus gives the centripetal force in every orbit.",
      formula: {
        label: "Quantum condition and frequency condition",
        latex: "mvr = \\frac{nh}{2\\pi}, \\qquad h\\nu = E_i - E_f",
        symbols: [
          { symbol: "\\(n\\)", meaning: "principal quantum number, a whole number from 1" },
          { symbol: "\\(E_i, E_f\\)", meaning: "energies of the starting and final orbits" },
        ],
      },
      authoredExample: {
        prompt: "Find the angular momentum of the electron in the fifth Bohr orbit of hydrogen. Take h = 6.6 × 10⁻³⁴ J s.",
        steps: [
          "Given: \\(n = 5\\), \\(h = 6.6 \\times 10^{-34}\\) J s.",
          "Formula: \\(L = \\dfrac{nh}{2\\pi}\\).",
          "Substitution: \\(L = \\dfrac{5 \\times 6.6 \\times 10^{-34}}{2 \\times 3.14} = \\dfrac{3.3 \\times 10^{-33}}{6.28}\\).",
          "Answer: \\(L \\approx 5.25 \\times 10^{-34}\\) J s.",
        ],
        answer: "About 5.25 × 10⁻³⁴ J s",
      },
      selfCheckExample: {
        prompt: "An electron in a hydrogen atom drops from a level of energy −0.85 eV to one of −1.51 eV. Find the energy of the photon and its frequency (h = 6.6 × 10⁻³⁴ J s, 1 eV = 1.6 × 10⁻¹⁹ J).",
        steps: [
          "\\(h\\nu = E_i - E_f = -0.85 - (-1.51) = 0.66\\) eV.",
          "In joules: \\(0.66 \\times 1.6 \\times 10^{-19} = 1.056 \\times 10^{-19}\\) J.",
          "\\(\\nu = \\dfrac{1.056 \\times 10^{-19}}{6.6 \\times 10^{-34}} = 1.6 \\times 10^{14}\\) Hz.",
        ],
        answer: "0.66 eV; 1.6 × 10¹⁴ Hz",
      },
      practiceSet: [
        { prompt: "Does an electron give out energy while it stays in a stationary orbit?", answer: "No. It gives out energy only when it jumps to a lower orbit" },
        { prompt: "Write Bohr's quantum condition for the angular momentum of an electron.", answer: "\\(mvr = \\dfrac{nh}{2\\pi}\\), n = 1, 2, 3, ..." },
        { prompt: "In which postulate does Planck's idea of a photon enter Bohr's model?", answer: "The third: a jump between orbits gives out one photon with hν = Ei − Ef" },
      ],
      pyqExampleId: "52c2815d-1879-4b4d-b2ed-8db6bd64346d",
      traps: [
        {
          title: "A postulate without its equation",
          body: "Write \\(mvr = \\dfrac{nh}{2\\pi}\\) with the second postulate and \\(h\\nu = E_i - E_f\\) with the third. A sentence alone often gets half the mark.",
        },
        {
          title: "Angular momentum as nh",
          body: "The allowed values are whole multiples of \\(\\dfrac{h}{2\\pi}\\), not of \\(h\\). And n starts at 1, never 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppat-orbit-speed",
      name: "Speed and radius of the electron in the nth orbit",
      intuition:
        "Two rules fix each orbit: the electric pull must supply the centripetal force, and the angular momentum must be a whole number of h/2π. Put them together and the speed comes out as a constant divided by n, so the electron is fastest in the first orbit and slower further out, while the orbit grows as n².",
      definition:
        "- **Force balance:** \\(\\dfrac{mv^2}{r} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{r^2}\\), so \\(mv^2 r = \\dfrac{e^2}{4\\pi\\varepsilon_0}\\).\n" +
        "- **Quantum condition:** \\(mvr = \\dfrac{nh}{2\\pi}\\).\n" +
        "- **Divide the first by the second:** \\(v_n = \\dfrac{e^2}{4\\pi\\varepsilon_0} \\cdot \\dfrac{2\\pi}{nh} = \\dfrac{e^2}{2\\varepsilon_0 h}\\cdot\\dfrac{1}{n}\\).\n" +
        "- **Value:** \\(\\dfrac{e^2}{2\\varepsilon_0 h} \\approx 2.2 \\times 10^{6}\\) m/s, so \\(v_n \\approx \\dfrac{2.2 \\times 10^6}{n}\\) m/s.\n" +
        "- **Radius:** \\(r_n = \\dfrac{n^2 h^2 \\varepsilon_0}{\\pi m e^2} = n^2 a_0\\), where \\(a_0 = 5.3 \\times 10^{-11}\\) m is the Bohr radius.",
      formula: {
        label: "Speed and radius in the nth orbit",
        latex: "v_n = \\frac{e^2}{2\\varepsilon_0 h}\\cdot\\frac{1}{n}, \\qquad r_n = n^2 a_0",
        symbols: [
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space, 8.85 × 10⁻¹² C² N⁻¹ m⁻²" },
          { symbol: "\\(a_0\\)", meaning: "Bohr radius, 5.3 × 10⁻¹¹ m" },
        ],
      },
      authoredExample: {
        prompt: "The electron of a hydrogen atom moves at 5.5 × 10⁵ m/s. In which orbit is it, and what is the radius of that orbit? (Speed in the first orbit 2.2 × 10⁶ m/s, a₀ = 5.3 × 10⁻¹¹ m.)",
        steps: [
          "Given: \\(v_n = 5.5 \\times 10^5\\) m/s, \\(v_1 = 2.2 \\times 10^6\\) m/s, \\(a_0 = 5.3 \\times 10^{-11}\\) m.",
          "Formula: \\(v_n = \\dfrac{v_1}{n}\\), so \\(n = \\dfrac{v_1}{v_n}\\); then \\(r_n = n^2 a_0\\).",
          "Substitution: \\(n = \\dfrac{2.2 \\times 10^6}{5.5 \\times 10^5} = 4\\); \\(r_4 = 16 \\times 5.3 \\times 10^{-11}\\).",
          "Answer: the fourth orbit, \\(r_4 = 8.48 \\times 10^{-10}\\) m.",
        ],
        answer: "n = 4; radius 8.48 × 10⁻¹⁰ m",
      },
      selfCheckExample: {
        prompt: "An electron in hydrogen revolves in an orbit of radius 1.325 × 10⁻⁹ m. Find n and the electron's speed (a₀ = 5.3 × 10⁻¹¹ m, speed in the first orbit 2.2 × 10⁶ m/s).",
        steps: [
          "\\(n^2 = \\dfrac{1.325 \\times 10^{-9}}{5.3 \\times 10^{-11}} = 25\\), so \\(n = 5\\).",
          "\\(v_5 = \\dfrac{2.2 \\times 10^6}{5} = 4.4 \\times 10^5\\) m/s.",
        ],
        answer: "n = 5; 4.4 × 10⁵ m/s",
      },
      practiceSet: [
        { prompt: "How does the speed of the electron in a Bohr orbit change as n increases?", answer: "It falls as 1/n" },
        { prompt: "The first Bohr orbit has radius a₀. What is the radius of the third orbit?", answer: "9a₀" },
      ],
      pyqExampleId: "74046794-b480-408e-9862-724ffd85de62",
      traps: [
        {
          title: "Speed falling as 1/n²",
          body: "Speed goes as \\(\\dfrac{1}{n}\\); it is the RADIUS that goes as \\(n^2\\) and the energy as \\(\\dfrac{1}{n^2}\\). For n = 4 the speed is a quarter of the first orbit's, not a sixteenth.",
        },
        {
          title: "No unit on the speed",
          body: "Each speed needs its unit, m/s. A string of numbers with no unit loses the last step's mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppat-energy-levels",
      name: "Energy levels, negative energy and ionisation energy",
      intuition:
        "Take the energy of a free electron, far from the nucleus and at rest, as zero. A trapped electron has less than that, so its energy is negative, like being at the bottom of a well. The deeper the orbit, the more negative the energy and the more work it takes to climb out. Climbing out of the lowest orbit takes 13.6 eV.",
      definition:
        "- **Derivation outline:** in an orbit, \\(K = \\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\) and \\(U = -\\dfrac{e^2}{4\\pi\\varepsilon_0 r}\\), so \\(E = K + U = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\).\n" +
        "- Put \\(r_n = \\dfrac{n^2 h^2 \\varepsilon_0}{\\pi m e^2}\\): \\(E_n = -\\dfrac{me^4}{8n^2\\varepsilon_0^2 h^2} = -\\dfrac{2.18 \\times 10^{-18}}{n^2}\\) J \\(= -\\dfrac{13.6}{n^2}\\) eV.\n" +
        "- **Levels:** −13.6 eV (n = 1, the ground state), −3.40 eV (n = 2), −1.51 eV (n = 3), rising to 0 at \\(n = \\infty\\).\n" +
        "- **Meaning of the negative sign:** the electron is bound to the nucleus. Energy must be supplied from outside to take it infinitely far away. The more negative the energy, the more tightly it is bound.\n" +
        "- **Ionisation energy:** the least energy needed to free the electron from the ground state of the atom. For hydrogen it is **13.6 eV**.\n" +
        "- Lifting the atom from n = 1 to n = 2 takes 10.2 eV, and to n = 3 takes 12.09 eV.",
      formula: {
        label: "Energy of the nth level of hydrogen",
        latex: "E_n = -\\frac{13.6}{n^2}\\ \\text{eV}",
      },
      authoredExample: {
        prompt: "The electron of a hydrogen atom has an energy of −1.51 eV. In which level is it, and how much energy will free it from there?",
        steps: [
          "Given: \\(E_n = -1.51\\) eV.",
          "Formula: \\(E_n = -\\dfrac{13.6}{n^2}\\) eV, so \\(n^2 = \\dfrac{13.6}{1.51}\\).",
          "Substitution: \\(n^2 = \\dfrac{13.6}{1.51} \\approx 9\\), so \\(n = 3\\).",
          "To free it the energy must rise from −1.51 eV to 0, so 1.51 eV must be supplied.",
          "Answer: the third level (n = 3); 1.51 eV.",
        ],
        answer: "n = 3; 1.51 eV",
      },
      selfCheckExample: {
        prompt: "How much energy must a hydrogen atom in its ground state take in for its electron to reach the n = 4 level?",
        steps: [
          "\\(E_4 = -\\dfrac{13.6}{16} = -0.85\\) eV; \\(E_1 = -13.6\\) eV.",
          "Energy needed \\(= E_4 - E_1 = -0.85 - (-13.6) = 12.75\\) eV.",
        ],
        answer: "12.75 eV",
      },
      practiceSet: [
        { prompt: "What is the energy of the electron in a hydrogen atom when n is infinite?", answer: "Zero: the electron is free" },
        { prompt: "Define the ionisation energy of an atom. What is its value for hydrogen?", answer: "The least energy needed to free an electron from the ground state of the atom; 13.6 eV for hydrogen" },
        { prompt: "Which level of hydrogen has the lowest energy?", answer: "n = 1, the ground state, at −13.6 eV" },
      ],
      pyqExampleId: "0cf69f66-e769-4e4b-9442-4da6beb73258",
      traps: [
        {
          title: "Ionisation energy as −13.6 eV",
          body: "−13.6 eV is the ENERGY of the ground state. The ionisation energy, the energy you must SUPPLY, is +13.6 eV.",
        },
        {
          title: "Outer orbits have less energy",
          body: "An outer orbit has a smaller NUMBER after the minus sign, so its energy is HIGHER (closer to zero). −1.51 eV is more than −13.6 eV.",
        },
        {
          title: "Energy as 13.6/n",
          body: "The energy goes as \\(\\dfrac{1}{n^2}\\). For n = 3 divide 13.6 by 9, not by 3.",
        },
      ],
    },
  ],
};
