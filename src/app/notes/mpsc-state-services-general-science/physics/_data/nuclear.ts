import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_NUCLEAR_NOTE: SubtopicNote = {
  subtopicName: "Atoms and Radioactivity",
  title: "Atoms and Radioactivity",
  oneLineDefinition:
    "Alpha, beta and gamma rays and how far they penetrate, alpha decay, the neutrino, half-life, carbon-14 dating, energy levels, the nucleus and nuclear weapons.",
  whyItMatters:
    "Twelve questions in the bank, three of them on carbon-14 dating or half-life. Learn the penetrating order and the half-life rule first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphnu-radiation",
      name: "Radioactive rays and decay",
      intuition:
        "A radioactive (किरणोत्सारी) nucleus throws out alpha, beta or gamma rays; the heavier and more charged the ray, the less it gets through.",
      definition:
        "- Penetrating power: **alpha < beta < gamma**. It falls as mass rises, and neutral gamma rays penetrate most.\n" +
        "- **Rutherford** discovered alpha particles.\n" +
        "- **Alpha decay**: atomic number falls by **2**, mass number by **4**.\n" +
        "- A **neutrino** is emitted in **beta decay**.\n" +
        "- After each **half-life** (अर्धायुष्य) half the sample is left: after \\(n\\) half-lives, \\(\\left(\\frac{1}{2}\\right)^n\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Penetration inversely proportional to mass; alpha less than beta", "Both true, (a) explains (b)"], pyqExampleId: "8b2bebba-25e5-42a2-ad84-c2d5742c17dd" },
          { cells: ["Beta more penetrating than alpha; gamma more than beta", "a and b true"], pyqExampleId: "65965125-d5d5-46ff-9dd3-caf2f802df66" },
          { cells: ["Alpha particles were discovered by", "E. Rutherford"], pyqExampleId: "c37664b8-4ab5-4eeb-a8f2-4e921ef0f809" },
          { cells: ["When an alpha particle is emitted", "Atomic number falls by 2, mass number by 4"], pyqExampleId: "f422eab9-860e-4871-aa9d-be2756b3efef" },
          { cells: ["Neutrino is emitted in", "Beta decay"], pyqExampleId: "ddb3e510-cd3b-4492-b7f9-d7919065c8e7" },
          { cells: ["Tritium, half-life 12.5 years: fraction left after 25 years", "0.25"], pyqExampleId: "e4e79aa6-f4dc-490c-a6fb-0e939bea6082" },
        ],
      },
      pyqExampleId: "f422eab9-860e-4871-aa9d-be2756b3efef",
      selfCheckExample: {
        prompt: "What happens to the atomic number and mass number in beta-minus decay?",
        steps: ["A neutron turns into a proton and an electron leaves.", "The proton count rises; the total of nucleons stays the same."],
        answer: "Atomic number rises by one; mass number is unchanged.",
      },
      practiceSet: [
        { prompt: "Which ray penetrates most: alpha, beta or gamma?", answer: "Gamma" },
        { prompt: "What fraction is left after three half-lives?", answer: "One eighth" },
      ],
      traps: [
        {
          title: "Two half-lives leave a quarter, not zero",
          body: "25 years is **two** half-lives of 12.5 years, so \\(\\frac{1}{2} \\times \\frac{1}{2} = 0.25\\) remains. A sample never fully disappears in two half-lives.",
        },
        {
          title: "Alpha loses 2 and 4",
          body: "An alpha particle is a helium nucleus, 2 protons and 2 neutrons. Atomic number drops by **2**, mass number by **4**, not 1 and 2.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphnu-atoms",
      name: "Atoms, nuclei and carbon dating",
      intuition:
        "The nucleus holds protons and neutrons; electrons sit on fixed energy levels; carbon-14 in dead matter ticks away like a clock.",
      definition:
        "- **Neutron** has **no charge**; proton positive, electron negative.\n" +
        "- Hydrogen energy levels: \\(E_n = -\\frac{13.6}{n^2}\\) eV.\n" +
        "- The nuclear force is **stronger** when nucleon spins are **parallel**.\n" +
        "- A **neutron bomb** does less damage to property but kills more people.\n" +
        "- **Carbon dating**: after death the ratio of C-14 to C-12 keeps falling. **W. F. Libby** won the **Nobel Prize in Chemistry** for it.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Wrong statement about the atom", "Neutron has a positive charge"], pyqExampleId: "679e8f69-d626-4ab7-a419-140f8f76bd88" },
          { cells: ["Electron at \\(-3.4\\) eV in orbit 2: energy in orbit 3", "\\(-1.51\\) eV"], pyqExampleId: "9ced8d66-2286-45ff-b9a6-81f59481944b" },
          { cells: ["Nuclear force when nucleon spins are parallel", "Stronger"], pyqExampleId: "be11fd23-9d41-43d5-848f-e77dc4ba60b2" },
          { cells: ["H-bomb twice as dangerous; neutron bomb kills more, harms property less", "Only b"], pyqExampleId: "d4e8bbd7-e368-4f29-810b-ff26d4ff9b5b" },
          { cells: ["Incorrect statement about carbon dating", "Libby's Nobel was in Physics"], pyqExampleId: "d9813329-7fc1-4398-a997-463980453060" },
          { cells: ["C-14 to C-12 ratio changes after death; C-14 used in dating", "(a) true and the reason for (b)"], pyqExampleId: "5d09a1e8-cf21-4845-ae81-efc31c294484" },
        ],
      },
      pyqExampleId: "d9813329-7fc1-4398-a997-463980453060",
      selfCheckExample: {
        prompt: "A bone has one eighth of the carbon-14 a living bone would have. How many half-lives have passed?",
        steps: ["\\(\\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3\\).", "Each halving is one half-life."],
        answer: "Three.",
      },
      practiceSet: [
        { prompt: "What charge does a neutron carry?", answer: "None" },
        { prompt: "In which subject did Libby win the Nobel Prize?", answer: "Chemistry" },
      ],
      traps: [
        {
          title: "Chemistry, not Physics",
          body: "Libby's Nobel Prize for carbon dating was in **Chemistry** (1960). The statement that it was in Physics is the incorrect one.",
        },
        {
          title: "Energy levels are negative",
          body: "\\(E_3 = -\\frac{13.6}{9} = -1.51\\) **eV**. The option in joules is the trap; the unit stays eV.",
        },
      ],
    },
  ],
};
