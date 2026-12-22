import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_AT_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Alpha-Particle Scattering and Rutherford's Model",
  title: "Alpha Scattering, Impact Parameter and Closest Approach",
  oneLineDefinition:
    "Alpha particles fired at thin gold foil showed that an atom's positive charge and most of its mass sit in a tiny nucleus; how far a particle's line of approach passes from that nucleus (the impact parameter) decides how much it turns, and a head-on particle stops at the distance of closest approach and comes straight back.",
  whyItMatters:
    "3 questions, one from each year: a 2024 MCQ on what happens to the energy at the distance of closest approach, a 2025 MCQ on the angle of scattering when the impact parameter is zero, and a 2026 (Exam 1) 2-mark question asking for the definition of impact parameter and that same angle.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kapat-aim-and-turn",
      name: "The gold foil result, impact parameter and angle of scattering",
      intuition:
        "Picture rolling balls past a single heavy post that pushes them away. A ball aimed far to one side hardly notices the post and rolls on almost straight. A ball aimed a little to the side swerves a lot. A ball aimed dead centre slows, stops and rolls straight back. The sideways gap between the ball's starting line and the post is the impact parameter, and it alone decides the turn.",
      definition:
        "- **The experiment (Geiger and Marsden, 1911, suggested by Rutherford):** a narrow beam of 5.5 MeV alpha particles from a radioactive source fell on a gold foil 2.1 × 10⁻⁷ m thick. A turning detector (a zinc sulphide screen and a microscope) counted the flashes at each angle.\n" +
        "- **What was seen:** many particles went straight through; only about 0.14% turned by more than 1°; about 1 in 8000 turned by more than 90°.\n" +
        "- **What it means:** turning a particle back needs a large repulsive force, so all the positive charge and most of the mass of the atom must be packed into a tiny nucleus (about 10⁻¹⁵ m to 10⁻¹⁴ m) at the centre, with the electrons far away. The atom as a whole is neutral.\n" +
        "- **Impact parameter (b):** the perpendicular distance of the initial velocity vector of the alpha particle from the centre of the nucleus.\n" +
        "- **Small b, large turn:** a particle passing close to the nucleus is scattered through a large angle. For a head-on collision b is least (zero) and the particle rebounds, \\(\\theta \\approx 180^\\circ\\). For a large b the particle goes nearly undeviated, \\(\\theta \\approx 0\\).\n" +
        "- Only a small fraction bounce back, so only a few meet the nucleus head on: the nucleus is very small.",
      table: {
        columns: ["Impact parameter", "Path of the alpha particle", "Angle of scattering"],
        rows: [
          {
            cells: ["Zero (head-on)", "Slows, stops for a moment, then comes straight back", "180°"],
            pyqExampleId: "84da1226-ab4d-4696-ae3c-ab77edf22d7f",
            noteAmber: "Board 2025 asked this as an MCQ; 2026 (Exam 1) asked it again with the definition.",
          },
          {
            cells: ["Small", "Passes close to the nucleus and swings round sharply", "Large, can be more than 90°"],
          },
          {
            cells: ["Large", "Passes far from the nucleus and is hardly pushed", "Close to 0°"],
          },
        ],
      },
      practiceSet: [
        { prompt: "An alpha particle is scattered through a very small angle by a gold nucleus. Was its impact parameter large or small?", answer: "Large: it passed far from the nucleus" },
        { prompt: "About what fraction of the alpha particles in the Geiger and Marsden experiment turned by more than 90°?", answer: "About 1 in 8000" },
        { prompt: "Why could the electrons of the gold atoms not turn the alpha particles back?", answer: "Electrons are far too light; only the heavy, positive nucleus can push an alpha particle back" },
      ],
      pyqExampleId: "aecb8ef6-8800-4db0-a10a-4162afdedc22",
      traps: [
        {
          title: "Impact parameter as the distance of closest approach",
          body: "The impact parameter is measured from the particle's STARTING line of motion, before it is pushed. The distance of closest approach is how near the particle actually gets. For a head-on shot b is zero while the closest approach is not.",
        },
        {
          title: "Zero impact parameter means no scattering",
          body: "A hurried student reads \"zero\" and picks 0°. Zero impact parameter is the head-on case, the one with the LARGEST turn: the particle comes straight back, 180°.",
        },
        {
          title: "Leaving out \"perpendicular\" and \"initial\"",
          body: "The definition earns its mark only with both words: the perpendicular distance of the initial velocity vector from the centre of the nucleus. \"The distance of the particle from the nucleus\" gets nothing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapat-stopping-point",
      name: "Distance of closest approach",
      intuition:
        "Throw a ball up a slope: it slows, stops at the highest point, then rolls back. At that top point all its motion energy has turned into stored energy. A head-on alpha particle does the same against the push of the nucleus. Where it stops, all its kinetic energy has become electric potential energy, and that sets how near it can get.",
      definition:
        "- **Energy is conserved** for the alpha particle and the nucleus throughout the scattering.\n" +
        "- Far away the alpha particle has only kinetic energy K (the potential energy is zero).\n" +
        "- At the distance of closest approach d it stops for a moment: kinetic energy is zero and the whole of K has become electric potential energy.\n" +
        "- The alpha particle has charge 2e and the nucleus Ze, so \\(K = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{(2e)(Ze)}{d}\\).\n" +
        "- So \\(d = \\dfrac{2Ze^2}{4\\pi\\varepsilon_0 K}\\): a faster particle (larger K) gets closer, and a nucleus with larger Z keeps it further off.\n" +
        "- d gives an upper limit to the size of the nucleus, since the particle turns back without touching it.",
      formula: {
        label: "Distance of closest approach",
        latex: "d = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{2Ze^2}{K}",
        symbols: [
          { symbol: "\\(K\\)", meaning: "initial kinetic energy of the alpha particle, in joules" },
          { symbol: "\\(Z\\)", meaning: "atomic number of the target nucleus" },
          { symbol: "\\(\\frac{1}{4\\pi\\varepsilon_0}\\)", meaning: "9 × 10⁹ N m² C⁻²" },
        ],
      },
      authoredExample: {
        prompt: "An alpha particle of kinetic energy 5.0 MeV heads straight at a silver nucleus (Z = 47). Find its distance of closest approach. (e = 1.6 × 10⁻¹⁹ C, 1/4πε₀ = 9 × 10⁹ N m² C⁻².)",
        steps: [
          "Given: \\(K = 5.0\\) MeV \\(= 5.0 \\times 10^{6} \\times 1.6 \\times 10^{-19} = 8.0 \\times 10^{-13}\\) J, \\(Z = 47\\).",
          "Formula: \\(d = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{K}\\).",
          "Substitution: \\(d = \\dfrac{9 \\times 10^{9} \\times 2 \\times 47 \\times (1.6 \\times 10^{-19})^2}{8.0 \\times 10^{-13}} = \\dfrac{2.166 \\times 10^{-26}}{8.0 \\times 10^{-13}}\\).",
          "Answer: \\(d \\approx 2.7 \\times 10^{-14}\\) m (about 27 fm).",
        ],
        answer: "About 2.7 × 10⁻¹⁴ m",
      },
      selfCheckExample: {
        prompt: "A head-on alpha particle stops for a moment 2.0 × 10⁻¹⁴ m from the centre of a tin nucleus (Z = 50). Find its initial kinetic energy in MeV. (e = 1.6 × 10⁻¹⁹ C, 1/4πε₀ = 9 × 10⁹ N m² C⁻².)",
        steps: [
          "\\(K = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{d} = \\dfrac{9 \\times 10^{9} \\times 100 \\times (1.6 \\times 10^{-19})^2}{2.0 \\times 10^{-14}} = 1.152 \\times 10^{-12}\\) J.",
          "In MeV: \\(\\dfrac{1.152 \\times 10^{-12}}{1.6 \\times 10^{-13}} = 7.2\\) MeV.",
        ],
        answer: "7.2 MeV",
      },
      practiceSet: [
        { prompt: "If the kinetic energy of an alpha particle is doubled, what happens to its distance of closest approach to a given nucleus?", answer: "It is halved, since d is proportional to 1/K" },
        { prompt: "What is the kinetic energy of a head-on alpha particle at its distance of closest approach?", answer: "Zero: it is momentarily at rest" },
        { prompt: "Why is the charge of the alpha particle written as 2e in the closest approach formula?", answer: "An alpha particle is a helium nucleus with two protons, so its charge is +2e" },
      ],
      pyqExampleId: "1b358be7-b03c-45db-8f0f-9742f9245466",
      traps: [
        {
          title: "KE and PE equal at the stopping point",
          body: "At the distance of closest approach the kinetic energy is ZERO, not half. The whole of the starting kinetic energy is now potential energy.",
        },
        {
          title: "Potential energy turned into kinetic energy",
          body: "That is the way BACK, after the turn. On the way in, kinetic energy is being turned into potential energy, and at the stopping point the change is complete.",
        },
        {
          title: "MeV left in the formula",
          body: "Change MeV to joules first: 1 MeV = 1.6 × 10⁻¹³ J. Putting the number of MeV straight into the formula gives a distance millions of millions of times too small, and the mark for the substitution is lost.",
        },
        {
          title: "Charge of the alpha particle as e",
          body: "The alpha particle carries 2e, so the top line is \\(2Ze^2\\). Writing \\(Ze^2\\) halves the answer.",
        },
      ],
    },
  ],
};
