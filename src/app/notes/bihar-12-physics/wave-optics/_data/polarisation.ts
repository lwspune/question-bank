import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_WO_POLARISATION_NOTE: SubtopicNote = {
  subtopicName: "Polarisation",
  title: "Polarisation of Light",
  oneLineDefinition:
    "Polarisation confines the electric vibrations of light to one direction, which only a transverse wave allows; sunlight is unpolarised, a polaroid or reflection at Brewster's angle (tan i_B = μ) polarises it, and an analyser passes I = I₀ cos²θ (Malus's law).",
  whyItMatters:
    "5 questions: one from 2024, two from 2025 and two from 2026. Short answers ask what polarisation is (2024) and Malus's law (2026). The MCQs ask which wave cannot be polarised (2025, sound), the angle between the planes of vibration and polarisation (2025) and whether sunlight is polarised (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpwo-polarisation",
      name: "Polarised and unpolarised light",
      intuition:
        "Shake a rope through a fence of vertical slats: up-and-down waves pass, side-to-side ones are stopped. A polaroid does this to light, which proves light's vibrations are across its path. Sound vibrates along its path and no fence can sort it.",
      definition:
        "- **Unpolarised light** (sun, bulbs): electric vector vibrating in all directions at right angles to the ray.\n" +
        "- **Plane polarised light:** vibrations confined to one direction. **Polarisation** proves light is **transverse**; longitudinal waves such as sound cannot be polarised.\n" +
        "- **Plane of vibration** contains the vibrations and the ray; the **plane of polarisation** is at **90°** to it.\n" +
        "- **Ways to polarise:** a polaroid or tourmaline crystal, reflection at Brewster's angle, scattering.\n" +
        "- **Brewster's law:** \\(\\tan i_B = \\mu\\); at \\(i_B\\) the reflected and refracted rays are at 90° and the reflected light is fully polarised.",
      formula: { label: "Brewster's law", latex: "\\tan i_B = \\mu" },
      authoredExample: {
        prompt: "Find Brewster's angle for glass of refractive index √3.",
        steps: ["\\(\\tan i_B = \\sqrt{3}\\), so \\(i_B = 60^\\circ\\)."],
        answer: "60°",
      },
      selfCheckExample: {
        prompt: "At Brewster's angle of 60°, what is the angle of refraction?",
        steps: ["Reflected and refracted rays are at 90°, so r = 90° − 60° = 30°."],
        answer: "30°",
      },
      practiceSet: [
        { prompt: "Which property of light does polarisation prove?", answer: "That light is a transverse wave" },
        { prompt: "Can sound waves be polarised?", answer: "No. They are longitudinal." },
        { prompt: "Is sunlight polarised?", answer: "No. It is unpolarised." },
      ],
      pyqExampleId: "c22711f6-771f-4809-a315-d5277972e6c3",
      traps: [
        {
          title: "X-rays cannot be polarised",
          body: "X-rays and radio waves are transverse electromagnetic waves and CAN be polarised. Sound, being longitudinal, cannot.",
        },
        {
          title: "Planes of vibration and polarisation coincide",
          body: "They are at right angles: 90°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpwo-malus",
      name: "Malus's law",
      intuition:
        "Turn one polaroid in front of another and the light dims smoothly, vanishing when they are crossed. Only the part of the vibration along the second polaroid's axis gets through, and intensity goes as the square of that part.",
      definition:
        "- **Malus's law:** plane polarised light of intensity \\(I_0\\) through an analyser at angle θ to the polariser gives \\(I = I_0\\cos^2\\theta\\).\n" +
        "- Unpolarised light of intensity \\(I_u\\) through one polaroid comes out at \\(I_u/2\\), whatever its angle.\n" +
        "- Crossed polaroids (θ = 90°) pass nothing.",
      formula: { label: "Malus's law", latex: "I = I_0 \\cos^2\\theta" },
      authoredExample: {
        prompt: "Unpolarised light of intensity 80 units passes through a polariser and then an analyser at 60° to it. Find the final intensity.",
        steps: [
          "After the polariser: \\(80/2 = 40\\) units.",
          "After the analyser: \\(40\\cos^2 60^\\circ = 40 \\times \\dfrac{1}{4} = 10\\) units.",
        ],
        answer: "10 units",
      },
      selfCheckExample: {
        prompt: "At what angle between polariser and analyser does the intensity fall to half?",
        steps: ["\\(\\cos^2\\theta = \\dfrac{1}{2}\\), so θ = 45°."],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "What intensity passes through two crossed polaroids?", answer: "Zero" },
        { prompt: "What fraction of unpolarised light passes one polaroid?", answer: "One half" },
      ],
      pyqExampleId: "586d7926-9b2b-4268-9241-223b77045719",
      traps: [
        {
          title: "cos θ, not cos²θ",
          body: "The AMPLITUDE goes as cos θ; the INTENSITY goes as cos²θ.",
        },
        {
          title: "Malus's law on unpolarised light",
          body: "Malus's law needs plane polarised light. The first polaroid just halves unpolarised light; apply cos²θ from the second one.",
        },
      ],
    },
  ],
};
