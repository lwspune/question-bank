import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AT_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model of the Hydrogen Atom",
  title: "Bohr's Postulates, Energy Split and Limits",
  oneLineDefinition:
    "Bohr allowed the electron only orbits with angular momentum nh/2π, where it does not radiate; in hydrogen each level has E = −13.6/n² eV, its kinetic energy is −E and its potential energy 2E, and the model works only for atoms with a single electron.",
  whyItMatters:
    "4 questions: one from 2023 and three from 2025. In 2023 a written question gave the ground-state energy of hydrogen and asked for the kinetic and potential energies of the electron. In 2025 two MCQs asked which quantity Bohr quantised and the least energy that frees the electron from the ground state, and a very short answer asked for one limitation of the model.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpat-bohr-postulates",
      name: "Bohr's three postulates",
      intuition:
        "Picture a staircase instead of a ramp. On a ramp you can stand at any height; on a staircase only on the steps. Bohr said the electron may sit only on certain energy steps, and while it sits there it is quiet. Light is given out only when it steps down, and the photon carries the exact height of the step.",
      definition:
        "- **First postulate (stationary orbits):** an electron in an atom can revolve in certain stable orbits without giving out radiant energy. Each of these stationary states has a definite total energy.\n" +
        "- **Second postulate (quantisation):** the electron revolves only in orbits for which its angular momentum is a whole-number multiple of \\(\\dfrac{h}{2\\pi}\\): \\(L_n = m v_n r_n = \\dfrac{nh}{2\\pi}\\), where n = 1, 2, 3, ... is the principal quantum number.\n" +
        "- **Third postulate (frequency condition):** when the electron jumps from a stationary orbit of energy \\(E_i\\) to a lower one of energy \\(E_f\\), it gives out one photon of frequency \\(\\nu\\) with \\(h\\nu = E_i - E_f\\).\n" +
        "- The quantity that is quantised is the **angular momentum**, not the speed, the momentum or the energy given directly.",
      formula: {
        label: "Quantisation of angular momentum",
        latex: "L_n = m v_n r_n = \\frac{nh}{2\\pi}, \\quad n = 1, 2, 3, \\ldots",
        symbols: [
          { symbol: "\\(L_n\\)", meaning: "angular momentum in the nth orbit" },
          { symbol: "\\(h\\)", meaning: "Planck's constant, 6.63 × 10⁻³⁴ J s" },
        ],
      },
      authoredExample: {
        prompt: "Find the angular momentum of an electron in the fourth Bohr orbit (h = 6.63 × 10⁻³⁴ J s).",
        steps: [
          "Given: \\(n = 4\\), \\(h = 6.63 \\times 10^{-34}\\) J s.",
          "Formula: \\(L = \\dfrac{nh}{2\\pi}\\).",
          "Substitution: \\(L = \\dfrac{4 \\times 6.63 \\times 10^{-34}}{2 \\times 3.14} = \\dfrac{2.652 \\times 10^{-33}}{6.28}\\).",
          "Answer: \\(L \\approx 4.22 \\times 10^{-34}\\) J s.",
        ],
        answer: "About 4.22 × 10⁻³⁴ J s",
      },
      selfCheckExample: {
        prompt: "The angular momentum of an electron in a Bohr orbit is 3.165 × 10⁻³⁴ J s. Which orbit is it in (h = 6.63 × 10⁻³⁴ J s)?",
        steps: [
          "\\(n = \\dfrac{2\\pi L}{h} = \\dfrac{6.28 \\times 3.165 \\times 10^{-34}}{6.63 \\times 10^{-34}}\\).",
          "\\(n \\approx 3.0\\), so the third orbit.",
        ],
        answer: "The third orbit (n = 3)",
      },
      practiceSet: [
        { prompt: "Which postulate of Bohr explains why the atom does not collapse?", answer: "The first: in a stationary orbit the electron does not radiate energy" },
        { prompt: "An electron jumps from a level of energy E₃ to a lower level E₁. Write the frequency of the photon given out.", answer: "\\(\\nu = \\dfrac{E_3 - E_1}{h}\\)" },
        { prompt: "What is the smallest value the angular momentum of an electron can have in a Bohr orbit?", answer: "\\(\\dfrac{h}{2\\pi}\\), for n = 1" },
      ],
      pyqExampleId: "612e0fca-bf03-419f-abcb-e83d6158dc94",
      traps: [
        {
          title: "Choosing angular velocity",
          body: "Angular velocity sounds close to angular momentum, which is why it tempts. Bohr's rule is on \\(L = mvr\\), the angular MOMENTUM.",
        },
        {
          title: "Starting n at zero",
          body: "n takes the values 1, 2, 3, and so on. There is no orbit with n = 0, so the angular momentum is never zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpat-energy-split",
      name: "Kinetic, potential and total energy in a Bohr orbit",
      intuition:
        "In every orbit the three energies are tied together. The potential energy is negative and twice as large as the total. The kinetic energy is positive and equal in size to the total. So once you know any one of them, the other two follow at once.",
      definition:
        "- In an orbit of radius r: \\(K = \\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\), \\(U = -\\dfrac{e^2}{4\\pi\\varepsilon_0 r}\\), so \\(E = K + U = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\).\n" +
        "- Comparing them: \\(K = -E\\) and \\(U = 2E\\). Also \\(U = -2K\\).\n" +
        "- With Bohr's radius for the nth orbit, the total energy of hydrogen is \\(E_n = -\\dfrac{13.6}{n^2}\\) eV.\n" +
        "- Levels: n = 1 gives −13.6 eV (the ground state), n = 2 gives −3.40 eV, n = 3 gives −1.51 eV.",
      formula: {
        label: "Energy split in a Bohr orbit",
        latex: "K = -E, \\qquad U = 2E, \\qquad E_n = -\\frac{13.6}{n^2}\\ \\text{eV}",
        symbols: [
          { symbol: "\\(K\\)", meaning: "kinetic energy of the electron" },
          { symbol: "\\(U\\)", meaning: "electric potential energy of the electron" },
          { symbol: "\\(E\\)", meaning: "total energy of the electron" },
        ],
      },
      authoredExample: {
        prompt: "The electron of a hydrogen atom is in the n = 3 level, where its total energy is −1.51 eV. Find its kinetic energy and potential energy.",
        steps: [
          "Given: \\(E = -1.51\\) eV.",
          "Formula: \\(K = -E\\), \\(U = 2E\\).",
          "Substitution: \\(K = -(-1.51) = 1.51\\) eV; \\(U = 2 \\times (-1.51) = -3.02\\) eV.",
          "Answer: kinetic energy 1.51 eV, potential energy −3.02 eV.",
        ],
        answer: "K = 1.51 eV, U = −3.02 eV",
      },
      selfCheckExample: {
        prompt: "In a hydrogen atom the kinetic energy of the electron is 3.40 eV. Find its total energy and its potential energy.",
        steps: [
          "\\(E = -K = -3.40\\) eV.",
          "\\(U = 2E = -6.80\\) eV.",
        ],
        answer: "E = −3.40 eV, U = −6.80 eV",
      },
      practiceSet: [
        { prompt: "The potential energy of the electron in a hydrogen atom is −1.70 eV. What is its kinetic energy?", answer: "0.85 eV, since K = −U/2" },
        { prompt: "Find the total energy of the electron in the n = 5 level of hydrogen.", answer: "\\(-\\dfrac{13.6}{25} = -0.544\\) eV" },
      ],
      pyqExampleId: "d0248028-a772-4677-8afd-4c298d8855f0",
      traps: [
        {
          title: "Giving the kinetic energy a minus sign",
          body: "Kinetic energy is \\(\\dfrac{1}{2}mv^2\\), never negative. It is the total energy with the sign changed.",
        },
        {
          title: "Taking U equal to E",
          body: "The potential energy is TWICE the total energy (both negative). Halving instead of doubling is the usual slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpat-freeing-electron",
      name: "Ionisation energy and excitation",
      intuition:
        "A free electron at rest, far from the nucleus, has zero energy. A bound electron sits below zero, as if at the bottom of a well. To free it you must lift it all the way up to zero, and the deeper it sits, the more energy that takes. To move it to a higher step without freeing it, you supply just the gap between the steps.",
      definition:
        "- **Ionisation energy:** the least energy needed to free the electron from the ground state of the atom. For hydrogen it is 13.6 eV, a positive amount that must be supplied.\n" +
        "- From a level n, the energy needed to free the electron is \\(0 - E_n = \\dfrac{13.6}{n^2}\\) eV, which gets smaller as n grows.\n" +
        "- **Excitation energy:** the energy to lift the atom from the ground state to a higher level, \\(E_n - E_1\\). To n = 2 it is 10.2 eV, to n = 3 it is 12.09 eV.\n" +
        "- At room temperature most hydrogen atoms are in the ground state.",
      formula: {
        label: "Energy to free the electron from level n",
        latex: "E_{\\text{free}} = 0 - E_n = \\frac{13.6}{n^2}\\ \\text{eV}",
      },
      authoredExample: {
        prompt: "A hydrogen atom has its electron in the n = 5 level. How much energy must be supplied to free the electron?",
        steps: [
          "Given: \\(n = 5\\).",
          "Formula: \\(E_n = -\\dfrac{13.6}{n^2}\\) eV, and the energy to free the electron is \\(0 - E_n\\).",
          "Substitution: \\(E_5 = -\\dfrac{13.6}{25} = -0.544\\) eV, so the energy needed is \\(0 - (-0.544)\\).",
          "Answer: 0.544 eV.",
        ],
        answer: "0.544 eV",
      },
      selfCheckExample: {
        prompt: "How much energy lifts a hydrogen atom from its n = 2 level to its n = 3 level?",
        steps: [
          "\\(E_2 = -3.40\\) eV and \\(E_3 = -1.51\\) eV.",
          "Energy needed \\(= E_3 - E_2 = -1.51 - (-3.40) = 1.89\\) eV.",
        ],
        answer: "1.89 eV",
      },
      practiceSet: [
        { prompt: "Define the ionisation energy of a hydrogen atom.", answer: "The least energy needed to free the electron from the ground state of the hydrogen atom" },
        { prompt: "Is more energy needed to free the electron from n = 2 or from n = 4 of hydrogen?", answer: "From n = 2 (3.40 eV, against 0.85 eV from n = 4)" },
      ],
      pyqExampleId: "7b229798-fe25-4602-ba0c-2a5227dcea63",
      traps: [
        {
          title: "Copying the energy level as the answer",
          body: "The ground-state energy carries a minus sign. The energy you SUPPLY to free the electron is the same size with a plus sign, because the electron must climb up to zero.",
        },
        {
          title: "Picking twice the level energy",
          body: "Twice the total energy is the potential energy, not the energy to free the electron. The freeing energy is just the size of the total energy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpat-bohr-limits",
      name: "Limitations of Bohr's model",
      intuition:
        "Bohr's model is like a map drawn for one small village. It is accurate there, but take it to a big city and it is no help. It handles one electron round one nucleus very well, and breaks down as soon as a second electron arrives.",
      definition:
        "- **Hydrogenic atoms only:** the model works for atoms with a nucleus and a single electron, such as H, He⁺ and Li²⁺. It cannot be extended even to helium, with two electrons.\n" +
        "- **Why:** it counts only the electric force between the nucleus and the electron. In an atom with many electrons each electron also pushes on every other electron, and the model leaves that out.\n" +
        "- **Intensities:** it gives the right frequencies of hydrogen's lines but cannot explain why some lines are bright and others faint.\n" +
        "- A full picture of complex atoms needs quantum mechanics.",
      table: {
        columns: ["Limitation", "What the model cannot do"],
        rows: [
          {
            cells: ["Only for one-electron atoms", "Explain the spectrum of helium or any atom with two or more electrons"],
            pyqExampleId: "1ccfe138-7da3-4326-8e9b-07d9891e48b4",
            noteAmber: "Board 2025 asked for any one limitation.",
          },
          { cells: ["No electron-electron force", "Allow for the repulsion between electrons in a many-electron atom"] },
          { cells: ["Line intensities", "Explain why some lines in a spectrum are stronger than others"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two atoms or ions, other than hydrogen, to which Bohr's model applies.", answer: "Singly ionised helium (He⁺) and doubly ionised lithium (Li²⁺)" },
        { prompt: "Which feature of the hydrogen spectrum does Bohr's model fail to explain?", answer: "The relative intensities of its lines" },
      ],
      pyqExampleId: "1ccfe138-7da3-4326-8e9b-07d9891e48b4",
      traps: [
        {
          title: "Calling He⁺ beyond the model",
          body: "He⁺ has only one electron, so Bohr's model does apply to it. It fails for neutral helium, which has two.",
        },
        {
          title: "Saying it cannot give hydrogen's frequencies",
          body: "The model gives hydrogen's line frequencies correctly. What it cannot explain is their brightness and any atom with more than one electron.",
        },
      ],
    },
  ],
};
