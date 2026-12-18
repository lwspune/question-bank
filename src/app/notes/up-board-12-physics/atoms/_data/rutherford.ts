import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AT_RUTHERFORD_NOTE: SubtopicNote = {
  subtopicName: "Alpha-Particle Scattering and Rutherford's Model",
  title: "α-Particle Scattering and Rutherford's Model",
  oneLineDefinition:
    "Most α-particles pass straight through a gold foil and a very few bounce back, so an atom is mostly empty with its positive charge and mass in a tiny nucleus; an α-particle stops nearest the nucleus where its kinetic energy has all become potential energy.",
  whyItMatters:
    "12 questions, from every year from 2023 to 2026, six of them in 2025. The experiment, what it showed about the atom and its conclusions were asked in 2024, 2025 and 2026, with MCQs on the hyperbolic path of the α-particle (2024, 2026) and the Coulomb force that scatters it (2025). The drawbacks of Rutherford's model came in 2023 and three times in 2025, once with how Bohr removed them. The proof that the distance of closest approach is r = 14.4 Z/V Å was asked in 2025 and 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppat-scattering",
      name: "The Geiger–Marsden experiment and its results",
      intuition:
        "Fire tiny charged bullets at a thin sheet of gold. If the atom's charge were spread out like a pudding, every bullet would pass with a small nudge. Instead a few came almost straight back, as if they had hit something small, heavy and positive. That something is the nucleus.",
      definition:
        "**Experiment:** a narrow beam of α-particles from a radioactive source was directed at a very thin gold foil (about 2.1 × 10⁻⁷ m). A zinc sulphide screen and microscope, turned round the foil, counted the particles scattered at each angle. The observations and the conclusions drawn from them are below.",
      table: {
        columns: ["Observation", "Conclusion"],
        rows: [
          { cells: ["Most α-particles passed straight through", "Most of the atom is empty space"], pyqExampleId: "4f889f2f-6cc6-454a-9895-ccc841c58438" },
          { cells: ["A few were deflected through large angles", "The positive charge is concentrated in a tiny region"] },
          { cells: ["About 1 in 8000 turned back (more than 90°)", "That region, the nucleus, holds nearly all the mass; its size is about 10⁻¹⁵ m, against 10⁻¹⁰ m for the atom"] },
          { cells: ["Force causing the scattering", "Coulomb repulsion between the α-particle and the nucleus"], pyqExampleId: "70de584b-c777-4468-be9a-4c0cea567c29" },
          { cells: ["Path of a scattered α-particle", "A hyperbola, with the nucleus at its outer focus"], pyqExampleId: "58079a97-a6fd-469e-91ac-550443e47f8d" },
          { cells: ["Rutherford's model", "Electrons revolve round the nucleus, held by its attraction, like planets round the Sun"] },
        ],
      },
      practiceSet: [
        { prompt: "Which observation showed that the atom is mostly empty?", answer: "Most α-particles passed through the foil undeflected" },
        { prompt: "What is the shape of the path of a scattered α-particle?", answer: "A hyperbola" },
      ],
      pyqExampleId: "4f889f2f-6cc6-454a-9895-ccc841c58438",
      traps: [
        {
          title: "Nuclear force scatters the α-particle",
          body: "The α-particle never touches the nucleus; it is turned by the COULOMB repulsion of the positive charges.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppat-closest-approach",
      name: "Distance of closest approach",
      intuition:
        "An α-particle heading straight for the nucleus climbs an electric hill. It slows, stops for an instant and rolls back. At the stopping point all its kinetic energy has become potential energy, which fixes how close it got.",
      definition:
        "- Head-on, at the closest point r₀: \\(K = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{(2e)(Ze)}{r_0}\\).\n" +
        "- So \\(r_0 = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{K}\\).\n" +
        "- **Accelerated through V volts:** K = 2eV (charge 2e), so \\(r_0 = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Ze}{V} = 9 \\times 10^9 \\times \\dfrac{1.6 \\times 10^{-19} Z}{V} = 14.4\\dfrac{Z}{V}\\) Å.\n" +
        "- r₀ gives an upper limit to the size of the nucleus.",
      formula: {
        label: "Closest approach",
        latex: "r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}, \\qquad K = 2eV \\Rightarrow r_0 = 14.4\\,\\frac{Z}{V}\\ \\text{Å}",
      },
      authoredExample: {
        prompt: "An α-particle of kinetic energy 5 MeV moves head on towards a nucleus of Z = 50. Find the distance of closest approach.",
        steps: [
          "\\(K = 5 \\times 10^6 \\times 1.6 \\times 10^{-19} = 8 \\times 10^{-13}\\) J.",
          "\\(r_0 = \\dfrac{9 \\times 10^9 \\times 2 \\times 50 \\times (1.6 \\times 10^{-19})^2}{8 \\times 10^{-13}} = 2.88 \\times 10^{-14}\\) m.",
        ],
        answer: "About 2.9 × 10⁻¹⁴ m",
      },
      selfCheckExample: {
        prompt: "The kinetic energy of the α-particle is doubled. What happens to the distance of closest approach?",
        steps: ["r₀ ∝ 1/K."],
        answer: "It is halved",
      },
      practiceSet: [
        { prompt: "Using r₀ = 14.4 Z/V Å, find r₀ for Z = 79 and V = 10⁶ V.", answer: "About 1.1 × 10⁻³ Å, or 1.1 × 10⁻¹³ m" },
      ],
      pyqExampleId: "b644ae17-e635-411b-b53d-18569d1573a8",
      traps: [
        {
          title: "Charge e for the α-particle",
          body: "The α-particle carries 2e: it gains 2eV through V volts and its potential energy has 2e × Ze.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppat-rutherford-drawbacks",
      name: "Drawbacks of Rutherford's model",
      intuition:
        "An electron going round in a circle is accelerating, and an accelerating charge radiates. So Rutherford's electron should lose energy, spiral into the nucleus in about 10⁻⁸ s, and give a smear of colours on the way. Atoms are stable and give sharp lines, so something in the model is wrong.",
      definition:
        "Rutherford's planetary model explained the nucleus but failed on two counts, **stability** and **line spectra**. Bohr kept the nucleus and added quantum conditions to remove both failures, as the table shows.",
      table: {
        columns: ["Drawback", "Why", "How Bohr removed it"],
        rows: [
          { cells: ["Atom should be unstable", "A revolving electron accelerates, radiates energy and should spiral into the nucleus", "Electrons in stationary orbits do not radiate"], pyqExampleId: "462a6205-2504-4342-b767-2b3ee456a254" },
          { cells: ["Spectrum should be continuous", "A spiralling electron would emit every frequency", "Light is emitted only in a jump between levels, hν = E₂ − E₁, giving lines"], pyqExampleId: "92195964-32af-461c-9d5c-df78f6169f10" },
          { cells: ["No rule for the orbits", "Any radius would be allowed", "Only orbits with mvr = nh/2π are allowed"], pyqExampleId: "f4608a40-58e8-4b51-be7b-3a9127e1db3d" },
        ],
      },
      practiceSet: [
        { prompt: "Give two drawbacks of Rutherford's atomic model.", answer: "It cannot explain the stability of the atom or the line spectrum of hydrogen" },
      ],
      pyqExampleId: "92195964-32af-461c-9d5c-df78f6169f10",
      traps: [
        {
          title: "The model fails to find the nucleus",
          body: "The nucleus is Rutherford's SUCCESS. The failures are about the electrons: stability and the line spectrum.",
        },
      ],
    },
  ],
};
