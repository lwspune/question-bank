import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_WO_POLARISATION_NOTE: SubtopicNote = {
  subtopicName: "Polarisation",
  title: "Polarisation of Light",
  oneLineDefinition:
    "Polarisation confines the vibrations of light's electric field to one direction; it shows light is a transverse wave, and is produced by a polaroid (I = I₀ cos² θ) or by reflection at Brewster's angle (tan iₚ = n).",
  whyItMatters:
    "17 questions, from 2024 to 2026, nine of them in 2025; none came in 2023. What polarised light is, how polarised and unpolarised light are drawn, and what polarisation proves about light came in 2024 (three times), 2025 (three times) and 2026 (twice), with uses of polaroids and polarisation by refraction alongside. Brewster's law and the polarising angle were asked in 2024 and four times in 2025, including a polarising angle of 60° and the link to the critical angle. Malus' law and a third polaroid between two crossed ones came twice in 2025 and twice in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppwo-polarised-light",
      name: "Polarised and unpolarised light",
      intuition:
        "Shake a rope through a picket fence: up-and-down waves pass, side-to-side ones are stopped. Only a sideways (transverse) wave can be filtered like this. Light can be, which is the proof that light is transverse; sound cannot, because it vibrates along its direction of travel.",
      definition:
        "In **unpolarised** light the electric vector vibrates in all directions perpendicular to the direction of travel. **Polarisation** is restricting those vibrations to one direction; the result is **plane polarised** light. A **polaroid** passes only the vibrations along its transmission axis. The facts boards ask are below.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Unpolarised light, drawn", "Arrows (in the paper) and dots (out of the paper) in equal numbers along the ray"], pyqExampleId: "ae60b305-d1ad-451e-a147-69298666373e" },
          { cells: ["Plane polarised light, drawn", "Arrows alone or dots alone along the ray"] },
          { cells: ["What polarisation proves", "Light waves are transverse"] },
          { cells: ["Sound waves", "Cannot be polarised: they are longitudinal"], pyqExampleId: "6ad79734-edbf-4aa9-8ebc-9fb9e54ec9b4" },
          { cells: ["Testing with a rotating polaroid", "Unpolarised: intensity steady. Partly polarised: varies, never zero. Plane polarised: falls to zero twice per turn"], pyqExampleId: "bcc78c5f-ef47-42a4-a481-2bda10adf98a" },
          { cells: ["By refraction", "A pile of glass plates at Brewster's angle: each reflection strips some vibrations, and the light passing through becomes nearly plane polarised"] },
          { cells: ["Uses of polaroids", "Sunglasses and camera filters to cut glare, 3D films, windows that control light, testing stress in plastics"] },
        ],
      },
      practiceSet: [
        { prompt: "Which property of light is proved by polarisation?", answer: "That light is a transverse wave" },
        { prompt: "How will a rotating polaroid tell plane polarised light from unpolarised light?", answer: "Plane polarised light is cut off twice per turn; unpolarised light stays equally bright" },
      ],
      pyqExampleId: "ae60b305-d1ad-451e-a147-69298666373e",
      traps: [
        {
          title: "Polarised light through any polaroid",
          body: "Plane polarised light is blocked completely by a polaroid whose axis is at 90° to its vibrations, which unpolarised light never is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppwo-brewster",
      name: "Polarisation by reflection: Brewster's law",
      intuition:
        "At one special angle of incidence the reflected and refracted rays come out at right angles. The vibrations that would have to go into the reflected ray along its own direction cannot exist, so the reflected light carries only vibrations parallel to the surface: it is fully polarised.",
      definition:
        "- **Brewster's law:** at the polarising angle iₚ, \\(\\tan i_p = n\\).\n" +
        "- The reflected light is completely plane polarised (vibrations parallel to the surface); the refracted light is partly polarised.\n" +
        "- The reflected and refracted rays are perpendicular: \\(i_p + r = 90^\\circ\\).\n" +
        "- **With the critical angle:** \\(\\sin C = \\dfrac{1}{n} = \\cot i_p\\).",
      formula: {
        label: "Brewster's law",
        latex: "\\tan i_p = n, \\qquad i_p + r = 90^\\circ, \\qquad \\cot i_p = \\sin C",
      },
      authoredExample: {
        prompt: "Find the polarising angle for glass of refractive index 1.5, and the angle of refraction at that angle.",
        steps: [
          "\\(i_p = \\tan^{-1} 1.5 \\approx 56.3^\\circ\\).",
          "\\(r = 90^\\circ - 56.3^\\circ = 33.7^\\circ\\).",
        ],
        answer: "About 56.3°; about 33.7°",
      },
      selfCheckExample: {
        prompt: "At the polarising angle, what angle do the reflected and refracted rays make with each other?",
        steps: ["iₚ + r = 90°, so the two rays are at right angles."],
        answer: "90°",
      },
      practiceSet: [
        { prompt: "Find the polarising angle for water, n = 1.33.", answer: "About 53°" },
      ],
      pyqExampleId: "8a262f40-9c8d-4cf0-9880-1038f7a62d7a",
      traps: [
        {
          title: "sin iₚ = n",
          body: "Brewster's law uses the TANGENT: tan iₚ = n. The sine belongs to the critical angle, sin C = 1/n.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppwo-malus",
      name: "Malus' law and crossed polaroids",
      intuition:
        "A polaroid passes only the part of the electric vector along its axis, E cos θ. Intensity goes with the square of the field, so the light that gets through is cos² θ of what came in. Turn the polaroid round and the light dims to nothing twice in each turn.",
      definition:
        "- **Malus' law:** \\(I = I_0\\cos^2\\theta\\), θ the angle between the vibrations and the transmission axis.\n" +
        "- **Unpolarised light** through one polaroid: \\(I = \\dfrac{I_0}{2}\\) (the average of cos² θ is 1/2).\n" +
        "- **Crossed polaroids** (axes at 90°): no light passes.\n" +
        "- **A third polaroid** at θ between crossed ones, with I₀ leaving the first: \\(I = I_0\\cos^2\\theta\\sin^2\\theta = \\dfrac{I_0}{4}\\sin^2 2\\theta\\), largest (I₀/4) at θ = 45° and zero at 0° and 90°.",
      formula: {
        label: "Malus' law",
        latex: "I = I_0\\cos^2\\theta, \\qquad I_{\\text{third}} = \\frac{I_0}{4}\\sin^2 2\\theta",
      },
      authoredExample: {
        prompt: "Plane polarised light of intensity 20 W/m² falls on a polaroid whose axis is at 60° to the vibrations. Find the transmitted intensity.",
        steps: ["\\(I = 20 \\times \\cos^2 60^\\circ = 20 \\times \\dfrac{1}{4} = 5\\) W/m²."],
        answer: "5 W/m²",
      },
      selfCheckExample: {
        prompt: "Unpolarised light of 40 W/m² passes through one polaroid. What comes out?",
        steps: ["Half of unpolarised light passes."],
        answer: "20 W/m²",
      },
      practiceSet: [
        { prompt: "A third polaroid is set at 45° between two crossed polaroids. I₀ leaves the first. Find the light from the last.", answer: "I₀/4" },
        { prompt: "Two polaroids are crossed. Can any light pass if a third is put between them?", answer: "Yes, unless the third is parallel to one of them" },
      ],
      pyqExampleId: "cc22d01e-1395-461a-b08a-333c1da69e70",
      traps: [
        {
          title: "cos θ, not cos² θ",
          body: "The amplitude falls by cos θ, but intensity by cos² θ. At 60° the light keeps 1/4 of its intensity, not 1/2.",
        },
      ],
    },
  ],
};
