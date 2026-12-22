import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AT_RUTHERFORD_NOTE: SubtopicNote = {
  subtopicName: "Alpha-Particle Scattering and Rutherford's Model",
  title: "Geiger and Marsden's Experiment and the Nuclear Atom",
  oneLineDefinition:
    "Alpha particles aimed at thin gold foil mostly passed through and a rare few came back, so Rutherford placed all the positive charge and almost all the mass in a tiny nucleus, with electrons held in orbit by electric attraction; the classical picture, though, cannot explain why such an atom is stable.",
  whyItMatters:
    "3 questions, one each from 2023, 2025 and 2026. The 2026 paper asked, as an MCQ, which radioactive source the scattering experiment used. The 2025 paper asked for the radius of a dynamically stable orbit and the total energy of the electron in Rutherford's model. The 2023 paper asked for two drawbacks of the model, with the series of hydrogen lines that lies in the visible region.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpat-geiger-marsden",
      name: "The Geiger and Marsden scattering experiment",
      intuition:
        "Fire tennis balls at a wall of tissue paper that hides a few steel marbles. Almost every ball tears straight through. Now and then one hits a marble and comes flying back at you. From how rarely that happens you can tell the marbles are tiny, and from how hard the ball bounces you can tell they are heavy. Gold foil treated alpha particles in just this way.",
      definition:
        "- **Who and when:** Hans Geiger and Ernest Marsden did the experiment in 1911, at Rutherford's suggestion.\n" +
        "- **Source:** alpha particles of 5.5 MeV from the radioactive source bismuth-214, \\({}^{214}_{83}\\mathrm{Bi}\\). Lead bricks with a narrow opening turn them into a thin beam.\n" +
        "- **Target:** a gold foil only 2.1 × 10⁻⁷ m thick. The whole apparatus sits in a vacuum chamber so that air does not stop the alpha particles.\n" +
        "- **Detector:** a zinc sulphide screen with a microscope, which can be turned round the foil. Each alpha particle that strikes the screen makes a tiny flash of light (a scintillation), and the flashes are counted at each angle.\n" +
        "- **Result:** most alpha particles went through with no turn at all. Only about 0.14% were turned by more than 1°, and about 1 in 8000 by more than 90°.\n" +
        "- **Reading the result:** a backward turn needs a strong repulsion, which only a heavy, compact, positive centre can give. So the positive charge and nearly all the mass of the atom sit in a nucleus, about 10⁻¹⁵ m to 10⁻¹⁴ m across, inside an atom about 10⁻¹⁰ m across.",
      table: {
        columns: ["Part of the experiment", "What the book gives"],
        rows: [
          {
            cells: ["Radioactive source", "Bismuth-214, giving alpha particles of 5.5 MeV"],
            pyqExampleId: "34a9a507-b8b2-4085-a524-6304aeb09d1a",
            noteAmber: "Board 2026 asked this as an MCQ, with uranium-235 among the options.",
          },
          { cells: ["Making the beam", "Lead bricks with a slit collimate the particles"] },
          { cells: ["Target foil", "Gold, 2.1 × 10⁻⁷ m thick"] },
          { cells: ["Detector", "Zinc sulphide screen and a microscope, turned round the foil"] },
          { cells: ["Particles turned by more than 1°", "About 0.14%"] },
          { cells: ["Particles turned by more than 90°", "About 1 in 8000"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the Geiger and Marsden apparatus kept in a vacuum?", answer: "So that air molecules do not slow down or scatter the alpha particles before they reach the foil" },
        { prompt: "What does a zinc sulphide screen show when an alpha particle strikes it?", answer: "A tiny flash of light, called a scintillation, seen through the microscope" },
        { prompt: "Of every 8000 alpha particles striking the gold foil, about how many are turned through more than 90°?", answer: "About one" },
      ],
      pyqExampleId: "34a9a507-b8b2-4085-a524-6304aeb09d1a",
      traps: [
        {
          title: "Picking uranium as the source",
          body: "Uranium is the radioactive element most students remember, so it is the tempting option. The book's source is bismuth-214 (\\({}^{214}_{83}\\mathrm{Bi}\\)), with alpha particles of 5.5 MeV.",
        },
        {
          title: "Thinking many particles bounced back",
          body: "The striking result was how FEW came back: about one in eight thousand turned past 90°. Nearly all passed straight through, which is why the atom is mostly empty.",
        },
        {
          title: "Saying electrons turned the alpha particles",
          body: "An electron is thousands of times lighter than an alpha particle and cannot turn it back. The large turns come from repulsion by the small positive nucleus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpat-stable-orbit",
      name: "Radius and total energy of a stable orbit in Rutherford's atom",
      intuition:
        "A ball swung on a rope needs the rope to pull it towards the centre. In Rutherford's hydrogen atom the rope is the electric attraction of the proton. Setting that pull equal to the centripetal force fixes how big the orbit is for a given speed, and adding the kinetic and potential energies shows the total is negative: the electron is trapped.",
      definition:
        "Derivation, one step a line:\n" +
        "- The electric force gives the centripetal force: \\(\\dfrac{mv^2}{r} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{r^2}\\).\n" +
        "- So the radius of a dynamically stable orbit is \\(r = \\dfrac{e^2}{4\\pi\\varepsilon_0 m v^2}\\).\n" +
        "- Kinetic energy: \\(K = \\dfrac{1}{2}mv^2 = \\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\).\n" +
        "- Potential energy: \\(U = -\\dfrac{e^2}{4\\pi\\varepsilon_0 r}\\) (the minus sign: the force on the electron points towards the nucleus).\n" +
        "- Total energy: \\(E = K + U = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\).\n" +
        "- **Meaning:** E is negative, so the electron is bound to the nucleus. With a positive E it would not stay in a closed orbit.\n" +
        "- Use \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻² and \\(e = 1.6 \\times 10^{-19}\\) C.",
      formula: {
        label: "Stable orbit in Rutherford's hydrogen atom",
        latex: "r = \\frac{e^2}{4\\pi\\varepsilon_0 m v^2}, \\qquad E = -\\frac{e^2}{8\\pi\\varepsilon_0 r}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the electron's orbit" },
          { symbol: "\\(v\\)", meaning: "speed of the electron" },
          { symbol: "\\(E\\)", meaning: "total energy, kinetic plus potential" },
        ],
      },
      authoredExample: {
        prompt: "In a hydrogen atom the electron revolves in an orbit of radius 2.12 × 10⁻¹⁰ m. Find its total energy in joules and in electron volts.",
        steps: [
          "Given: \\(r = 2.12 \\times 10^{-10}\\) m, \\(e = 1.6 \\times 10^{-19}\\) C, \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².",
          "Formula: \\(E = -\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{2r}\\).",
          "Substitution: \\(E = -\\dfrac{9 \\times 10^9 \\times (1.6 \\times 10^{-19})^2}{2 \\times 2.12 \\times 10^{-10}} = -\\dfrac{2.304 \\times 10^{-28}}{4.24 \\times 10^{-10}}\\).",
          "\\(E = -5.43 \\times 10^{-19}\\) J. Dividing by \\(1.6 \\times 10^{-19}\\) J per eV gives \\(-3.40\\) eV.",
          "Answer: \\(E \\approx -5.43 \\times 10^{-19}\\) J, that is \\(-3.40\\) eV.",
        ],
        answer: "About −5.43 × 10⁻¹⁹ J, or −3.40 eV",
      },
      selfCheckExample: {
        prompt: "The total energy of the electron in a hydrogen atom is −1.51 eV. Find the radius of its orbit (1 eV = 1.6 × 10⁻¹⁹ J).",
        steps: [
          "\\(r = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{2|E|}\\), with \\(|E| = 1.51 \\times 1.6 \\times 10^{-19} = 2.416 \\times 10^{-19}\\) J.",
          "\\(r = \\dfrac{2.304 \\times 10^{-28}}{2 \\times 2.416 \\times 10^{-19}} = \\dfrac{2.304 \\times 10^{-28}}{4.832 \\times 10^{-19}}\\).",
          "\\(r \\approx 4.77 \\times 10^{-10}\\) m.",
        ],
        answer: "About 4.77 × 10⁻¹⁰ m",
      },
      practiceSet: [
        { prompt: "In Rutherford's model, which force keeps the electron moving in its orbit?", answer: "The electrostatic attraction between the electron and the nucleus, acting as the centripetal force" },
        { prompt: "How is the kinetic energy of an orbiting electron related to its total energy?", answer: "The kinetic energy equals the total energy with the sign changed: K = −E" },
        { prompt: "What does a negative total energy of the electron tell you?", answer: "The electron is bound to the nucleus; energy must be supplied to pull it away" },
      ],
      pyqExampleId: "4ca6eefc-dae8-4c06-80eb-b8d4b713ba5c",
      traps: [
        {
          title: "Dropping the half in the total energy",
          body: "K has \\(8\\pi\\varepsilon_0\\) below it and U has \\(4\\pi\\varepsilon_0\\). Their sum is \\(-\\dfrac{e^2}{8\\pi\\varepsilon_0 r}\\), half the size of U, not equal to U.",
        },
        {
          title: "Writing the energy as positive",
          body: "A bound electron has a negative total energy. If your answer comes out positive, a sign was lost in U.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpat-model-drawbacks",
      name: "Drawbacks of Rutherford's model",
      intuition:
        "Rutherford's atom works like a tiny solar system, but a planet is not an electric charge. A charge moving round a circle is always accelerating, and by classical electromagnetism an accelerating charge keeps sending out light. Losing energy, the electron would curl inwards like water down a drain and hit the nucleus. Real atoms last for ever and give sharp lines, so something in the picture had to change.",
      definition:
        "- **Drawback 1, stability:** an electron in a circular orbit is accelerated. Classical electromagnetic theory says it must radiate energy, so its orbit shrinks, it spirals inwards and falls into the nucleus. The model cannot explain why atoms are stable.\n" +
        "- **Drawback 2, the spectrum:** as the electron spirals in, its angular frequency keeps changing, so it would give out light of every frequency, a continuous spectrum. Atoms actually give a line spectrum.\n" +
        "- **The visible series (asked in 2023):** the hydrogen lines in the visible region form the **Balmer series**; the Lyman series lies in the ultraviolet and the Paschen series in the infrared. The present NCERT book no longer names these series, so give this part little time.",
      table: {
        columns: ["What the model predicts", "What atoms actually do"],
        rows: [
          {
            cells: ["The electron radiates, spirals in and the atom collapses", "Atoms are stable"],
            pyqExampleId: "e6214489-f8b0-40b7-b75b-b535d79dad8b",
            noteAmber: "Board 2023 asked for two drawbacks, and the hydrogen series in the visible region.",
          },
          { cells: ["A spiralling electron gives a continuous spectrum", "Atoms give sharp lines of fixed wavelengths"] },
        ],
      },
      practiceSet: [
        { prompt: "Why must an orbiting electron radiate according to classical theory?", answer: "It moves in a circle, so it is accelerated, and an accelerated charge radiates energy" },
        { prompt: "Which series of hydrogen lines lies in the ultraviolet region?", answer: "The Lyman series" },
      ],
      pyqExampleId: "e6214489-f8b0-40b7-b75b-b535d79dad8b",
      traps: [
        {
          title: "A drawback with no reason",
          body: "\"The atom is unstable\" earns little alone. Give the reason: the accelerated electron radiates, loses energy and spirals into the nucleus.",
        },
        {
          title: "Mixing up the two drawbacks",
          body: "One is about the atom collapsing (stability), the other about the kind of spectrum (continuous instead of lines). Write them as two separate points.",
        },
      ],
    },
  ],
};
