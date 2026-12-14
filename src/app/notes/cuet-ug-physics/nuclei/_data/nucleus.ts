import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_NU_NUCLEUS_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Size, Binding Energy, Nuclear Force and Fission",
  title: "Nuclear Size, Binding Energy, Nuclear Force and Fission",
  oneLineDefinition:
    "How the radius of a nucleus grows with mass number, why every nucleus has the same density, binding energy per nucleon, the nuclear force, and the energy of fission.",
  whyItMatters:
    "This page has all 9 of the chapter's questions. Four are on size and density: one ratio of radii and three on equal densities. Two use the binding-energy curve: which reactions release energy, and four light nuclei in order. One sorts statements about the nuclear force, and two are on fission: completing a reaction and the fissions per second for 1 kW.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpnu-size",
      name: "Nuclear radius and density",
      intuition:
        "Nucleons pack together like marbles in a bag: each takes up about the same space, so the volume of a nucleus is proportional to the number of nucleons. Mass is proportional to that number too, so every nucleus, light or heavy, has the same enormous density.",
      definition:
        "- \\(R = R_0A^{1/3}\\), with \\(R_0 \\approx 1.2\\) fm (\\(1.2 \\times 10^{-15}\\) m).\n" +
        "- Volume \\(\\propto R^{3} \\propto A\\); mass \\(\\propto A\\).\n" +
        "- So the **nuclear density** is the same for all nuclei, about \\(2.3 \\times 10^{17}\\ \\text{kg/m}^{3}\\), independent of A.\n" +
        "- Ratio of radii: \\(\\dfrac{R_1}{R_2} = \\left(\\dfrac{A_1}{A_2}\\right)^{1/3}\\).",
      formula: {
        label: "Nuclear radius",
        latex: "R = R_0A^{1/3}, \\qquad \\rho \\ \\text{independent of } A",
      },
      authoredExample: {
        prompt: "Compare the radii of nuclei of mass numbers 27 and 216.",
        steps: ["\\(\\dfrac{R_1}{R_2} = \\left(\\dfrac{27}{216}\\right)^{1/3} = \\left(\\dfrac{1}{8}\\right)^{1/3} = \\dfrac{1}{2}\\)."],
        answer: "1 : 2",
      },
      selfCheckExample: {
        prompt: "One nucleus has 8 times the mass number of another. What is the ratio of their densities?",
        steps: ["Density does not depend on A."],
        answer: "1 : 1",
      },
      practiceSet: [
        { prompt: "A nucleus has A = 125. What is its radius in terms of R₀?", answer: "5R₀" },
        { prompt: "Does nuclear density increase with the size of the nucleus?", answer: "No, it is the same for all" },
        { prompt: "The volume of a nucleus is proportional to what?", answer: "Its mass number A" },
      ],
      pyqExampleId: "2115e611-d452-4b80-945d-0f7874c11b0b",
      traps: [
        {
          title: "Cube root, not the ratio itself",
          body: "Radii go as \\(A^{1/3}\\). Mass numbers in the ratio 1 : 27 give radii 1 : 3.",
        },
        {
          title: "Density is the same for every nucleus",
          body: "Mass and volume both go as A, so their ratio is constant. Any option other than 1 : 1 for a density ratio is wrong.",
        },
        {
          title: "Volume follows A, radius does not",
          body: "\\(V \\propto A\\) but \\(R \\propto A^{1/3}\\). A statement that the radius is proportional to A is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpnu-binding",
      name: "Mass defect and binding energy per nucleon",
      intuition:
        "A nucleus weighs less than its separate protons and neutrons. The missing mass became the energy that binds them, and the same energy would be needed to pull them apart. Divided by the number of nucleons, it tells how tightly each one is held, and nuclei move towards the peak of that curve to release energy.",
      definition:
        "- **Mass defect** \\(\\Delta m = Zm_p + (A - Z)m_n - M\\); binding energy \\(E_b = \\Delta m\\,c^{2}\\); 1 u = 931.5 MeV.\n" +
        "- Binding energy per nucleon \\(\\dfrac{E_b}{A}\\) rises steeply for light nuclei, peaks near iron (A ≈ 56, about 8.8 MeV), then falls slowly for heavy ones.\n" +
        "- Helium-4 is unusually tightly bound (7.1 MeV) for its size; lithium-6 is low (5.3 MeV).\n" +
        "- Energy is released when the products have MORE binding energy per nucleon than the reactants: fusion of light nuclei, fission of heavy ones.\n" +
        "- In the middle (A about 30 to 170) the curve is nearly flat because the nuclear force is short range.",
      formula: {
        label: "Binding energy",
        latex: "E_b = \\Delta m\\,c^{2}, \\qquad 1\\ \\text{u} = 931.5\\ \\text{MeV}",
      },
      authoredExample: {
        prompt: "A nucleus of A = 7 has a mass defect of 0.042 u. Find its binding energy per nucleon.",
        steps: [
          "\\(E_b = 0.042 \\times 931.5 \\approx 39.1\\) MeV.",
          "Per nucleon: \\(\\dfrac{39.1}{7} \\approx 5.6\\) MeV.",
        ],
        answer: "About 5.6 MeV",
      },
      selfCheckExample: {
        prompt: "Two light nuclei fuse into one further up the rising part of the curve. Is energy released or absorbed?",
        steps: ["The product has more binding energy per nucleon than the reactants."],
        answer: "Released",
      },
      practiceSet: [
        { prompt: "Near which element does binding energy per nucleon peak?", answer: "Iron (A about 56)" },
        { prompt: "Splitting a heavy nucleus into two medium ones: energy released or absorbed?", answer: "Released" },
        { prompt: "How much energy is 1 u of mass?", answer: "931.5 MeV" },
      ],
      pyqExampleId: "f787ec55-2282-49dc-9a6e-571783b31f5c",
      traps: [
        {
          title: "Energy comes from moving UP the curve",
          body: "Fusing light nuclei and splitting heavy ones both raise the binding energy per nucleon. Splitting a light nucleus or fusing heavy ones costs energy.",
        },
        {
          title: "Helium is the exception among light nuclei",
          body: "⁴He has a higher binding energy per nucleon than ⁶Li and even close to ¹²C. Ordering light nuclei by mass number alone gets it wrong.",
        },
        {
          title: "Total binding energy is not per nucleon",
          body: "A uranium nucleus has a huge TOTAL binding energy but a lower value PER NUCLEON than iron. Stability goes with the per-nucleon figure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetpnu-force",
      name: "The nuclear force",
      intuition:
        "Protons repel each other strongly at nuclear distances, yet nuclei hold together, so some much stronger attraction must act. It is the nuclear force: very strong, but felt only by near neighbours. That short reach is why each nucleon is held about equally in medium and heavy nuclei.",
      definition:
        "- Strongest of the forces at nuclear distances: much stronger than the protons' electric repulsion, and far stronger than gravity.\n" +
        "- **Short range**: a few femtometres; beyond that it vanishes. Each nucleon is bound only to its neighbours (**saturation**), so binding energy per nucleon is nearly constant.\n" +
        "- Charge independent: about the same between p-p, n-n and n-p.\n" +
        "- Attractive at a few fm, strongly repulsive closer than about 0.8 fm.",
      table: {
        columns: ["Force", "Relative strength", "Range"],
        rows: [
          { cells: ["Nuclear (strong)", "Strongest", "Short, a few fm"] },
          { cells: ["Electromagnetic", "About 1/100 of nuclear", "Long"] },
          { cells: ["Weak", "Much weaker", "Very short"] },
          { cells: ["Gravitational", "Weakest by far", "Long"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the binding energy per nucleon nearly constant for medium-mass nuclei?",
        steps: ["Each nucleon feels only its nearest neighbours, because the nuclear force is short range."],
        answer: "The nuclear force is short range and saturates",
      },
      practiceSet: [
        { prompt: "Does the nuclear force depend on the charge of the nucleons?", answer: "No, it is charge independent" },
        { prompt: "Is the nuclear force long or short range?", answer: "Short range" },
        { prompt: "Which is weaker between two nucleons, gravity or the nuclear force?", answer: "Gravity, by far" },
      ],
      pyqExampleId: "655975e2-3b73-4a29-b569-1ecadd426bb6",
      traps: [
        {
          title: "Short range, not long range",
          body: "The near-constant binding energy per nucleon is because the force is SHORT range. A statement crediting a long range is false.",
        },
        {
          title: "Inside a stable nucleus, nuclear beats electric",
          body: "If proton repulsion were greater than the nuclear force, the nucleus would fly apart. In a bound nucleus the nuclear force wins.",
        },
        {
          title: "Same for neutrons and protons",
          body: "The force does not care about charge, which is why neutrons help hold a nucleus together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpnu-fission",
      name: "Nuclear reactions, fission and fusion",
      intuition:
        "A slow neutron splits a uranium-235 nucleus into two medium nuclei and a few more neutrons, releasing about 200 MeV. Those neutrons can split more nuclei in a chain. In every reaction the totals of mass number and charge on the two sides must match.",
      definition:
        "- Balance a reaction: total mass number (top) and total charge (bottom) are the same on both sides; a neutron is \\(^{1}_{0}n\\).\n" +
        "- Fission of U-235 releases about 200 MeV per nucleus; 1 MeV \\(= 1.6 \\times 10^{-13}\\) J.\n" +
        "- Fissions per second for power P: \\(N = \\dfrac{P}{E_{\\text{per fission}}}\\).\n" +
        "- In a reactor a **moderator** (heavy water, graphite) slows neutrons and **control rods** (cadmium, boron) absorb them.\n" +
        "- **Fusion** of light nuclei (as in the Sun) needs very high temperatures to overcome repulsion.",
      formula: {
        label: "Fission power",
        latex: "N = \\frac{P}{E}, \\qquad 1\\ \\text{MeV} = 1.6 \\times 10^{-13}\\ \\text{J}",
      },
      authoredExample: {
        prompt: "Complete: \\(^{1}_{0}n + {}^{235}_{92}U \\rightarrow {}^{141}_{56}Ba + {}^{a}_{b}Kr + 3\\,{}^{1}_{0}n\\).",
        steps: [
          "Mass: \\(1 + 235 = 141 + a + 3\\), so \\(a = 92\\).",
          "Charge: \\(0 + 92 = 56 + b + 0\\), so \\(b = 36\\).",
        ],
        answer: "\\(^{92}_{36}\\)Kr",
      },
      selfCheckExample: {
        prompt: "How much energy in joules is 100 MeV?",
        steps: ["\\(100 \\times 1.6 \\times 10^{-13} = 1.6 \\times 10^{-11}\\) J."],
        answer: "\\(1.6 \\times 10^{-11}\\) J",
      },
      practiceSet: [
        { prompt: "What does a moderator do in a reactor?", answer: "Slows down the neutrons" },
        { prompt: "What do control rods do?", answer: "Absorb neutrons to control the chain reaction" },
        { prompt: "About how much energy does one U-235 fission release?", answer: "About 200 MeV" },
      ],
      pyqExampleId: "c3c3fd8a-aaf0-47f9-a75b-b46300b673de",
      traps: [
        {
          title: "Count every neutron on the right",
          body: "Two or three neutrons come out. Leave them out of the mass-number sum and the product's A is off by that many.",
        },
        {
          title: "Mass number on top, charge below",
          body: "a is the mass number and b the atomic number. Options swapping them are a trap.",
        },
        {
          title: "MeV to joules before dividing",
          body: "Power is in watts (J/s). Convert the energy per fission to joules, or the number of fissions comes out wrong by \\(10^{13}\\).",
        },
      ],
    },
  ],
};
