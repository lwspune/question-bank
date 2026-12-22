import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_WO_POLARISATION_NOTE: SubtopicNote = {
  subtopicName: "Polarisation",
  title: "Polarisation, Polaroids and Malus' Law",
  oneLineDefinition:
    "Only a transverse wave can be polarised, so polarisation is the proof that light is transverse; a polaroid passes only the electric field along its pass-axis, cutting unpolarised light to half, and a second polaroid at angle θ passes I = I₀ cos²θ.",
  whyItMatters:
    "3 questions. The 2025 paper had an MCQ on which effect confirms that light is transverse (polarisation) and a blank on the intensity of sodium light after a polaroid (half); the 2026 paper asked what a polaroid is, with two uses (Q9, a short answer). Know the definition, the halving rule and the book's list of uses word for word.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpwo-transverse",
      name: "Polarisation shows light is transverse",
      intuition:
        "Pass a skipping rope through the gap of a picket fence. If you shake the rope up and down along the gap, the wave goes through; shake it sideways and the fence stops it. A push along the rope, a longitudinal wave, would pass either way. A filter that cares about the direction of shaking can only act on a transverse wave.",
      definition:
        "- **Transverse wave:** the vibration is perpendicular to the direction of travel. In light it is the **electric field** that vibrates.\n" +
        "- **Unpolarised light** (sunlight, a sodium lamp, a bulb): the electric field takes every direction in the plane across the beam, changing rapidly and at random.\n" +
        "- **Linearly (plane) polarised light:** the electric field vibrates along one fixed line.\n" +
        "- Interference and diffraction happen with longitudinal waves too (sound in air), so they cannot tell us whether light is transverse. **Polarisation is special to transverse waves**, so it settles the question.\n" +
        "- **Test:** light from one polaroid, viewed through a second polaroid turned through a full circle, shows **two maxima and two minima** of intensity. This happens only because the vibrations lie across the beam.",
      authoredExample: {
        prompt:
          "Sunlight passes through a polaroid P₁ and then through a second polaroid P₂, which is turned slowly through one full rotation. Describe what is seen and what it shows about light.",
        steps: [
          "After P₁ the light is plane polarised along the pass-axis of P₁.",
          "As P₂ turns, the light is brightest when the two pass-axes are parallel and dark when they are at right angles.",
          "In one full turn the axes are parallel twice and crossed twice: two maxima and two minima.",
          "A filter that depends on the direction of vibration can only act on a wave vibrating across its path, so light is transverse.",
        ],
        answer: "Two bright and two dark positions in one turn; light is a transverse wave",
      },
      selfCheckExample: {
        prompt: "Which of these can be polarised: radio waves, sound in air, X-rays? Give the reason.",
        steps: [
          "Radio waves and X-rays are electromagnetic waves, which are transverse.",
          "Sound in air is longitudinal, so it cannot be polarised.",
        ],
        answer: "Radio waves and X-rays; not sound in air",
      },
      practiceSet: [
        {
          prompt: "Why does interference of light not prove that light is a transverse wave?",
          answer: "Longitudinal waves such as sound also show interference",
        },
        {
          prompt: "In which direction does the electric field of a light wave vibrate, compared with its direction of travel?",
          answer: "Perpendicular to it",
        },
        {
          prompt: "What is unpolarised light?",
          answer: "Light whose electric field takes all directions across the beam, changing rapidly and at random",
        },
      ],
      pyqExampleId: "183ee308-d5ca-4ed7-be46-86a41baa21ab",
      traps: [
        {
          title: "Choosing interference or diffraction",
          body: "Both prove that light is a WAVE, but sound does them too. Only polarisation proves the wave is TRANSVERSE.",
        },
        {
          title: "Polarising sound",
          body: "Sound in air is longitudinal and can never be polarised. Do not list it as an example of a polarised wave.",
        },
        {
          title: "Unpolarised light vibrating along the beam",
          body: "In unpolarised light the direction changes at random, but always within the plane across the beam, never along the direction of travel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpwo-polaroid",
      name: "Polaroids, their uses and Malus' law",
      intuition:
        "A polaroid works like a comb for light. Of all the directions the electric field could point, it lets only one through. Since unpolarised light has every direction equally, on average half of it gets past the comb.",
      definition:
        "- **Polaroid:** a thin plastic-like sheet of **long chain molecules aligned in one direction**. The electric field along the molecules is absorbed, so the light that comes out is **linearly polarised**, vibrating along the **pass-axis**, perpendicular to the molecules.\n" +
        "- **Unpolarised light through one polaroid:** the intensity falls to **half**, and turning the polaroid makes no difference.\n" +
        "- **Malus' law:** plane polarised light of intensity \\(I_0\\) passing a second polaroid whose pass-axis makes angle θ with the first comes out with \\(I = I_0\\cos^2\\theta\\). Parallel axes pass all of \\(I_0\\); crossed axes (90°) pass nothing.\n" +
        "- So a pair of polaroids can set the intensity anywhere from 50% down to zero of the incident unpolarised light.\n" +
        "- **Uses:** to control the intensity of light in **sunglasses** and **windowpanes**; in **photographic cameras** and **3D movie cameras**.",
      formula: {
        label: "Malus' law",
        latex: "I = I_0\\cos^2\\theta",
        symbols: [
          { symbol: "\\(I_0\\)", meaning: "intensity of the polarised light reaching the second polaroid" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the pass-axes of the two polaroids" },
        ],
      },
      authoredExample: {
        prompt:
          "Unpolarised light of intensity 80 units falls on a polaroid. A second polaroid is placed after it with its pass-axis at 60° to the first. Find the intensity after each polaroid.",
        steps: [
          "Given: incident unpolarised intensity 80 units, \\(\\theta = 60^\\circ\\).",
          "First polaroid halves unpolarised light: \\(I_0 = \\dfrac{80}{2} = 40\\) units.",
          "Formula (second polaroid): \\(I = I_0\\cos^2\\theta\\).",
          "Substitution: \\(I = 40 \\times \\cos^2 60^\\circ = 40 \\times \\dfrac{1}{4} = 10\\) units.",
        ],
        answer: "40 units after the first; 10 units after the second",
      },
      selfCheckExample: {
        prompt: "Plane polarised light of intensity 64 units meets a polaroid whose pass-axis is at 45° to the vibrations. How much passes?",
        steps: ["\\(I = 64 \\times \\cos^2 45^\\circ = 64 \\times \\dfrac{1}{2} = 32\\) units."],
        answer: "32 units",
      },
      practiceSet: [
        {
          prompt: "Two polaroids are placed with their pass-axes at 90°. How much light comes out of the second?",
          answer: "None",
        },
        {
          prompt: "At what angle between the pass-axes does three quarters of the polarised light get through the second polaroid?",
          answer: "30°, since \\(\\cos^2 30^\\circ = \\tfrac{3}{4}\\)",
        },
        {
          prompt: "How is the pass-axis of a polaroid placed compared with its aligned molecules?",
          answer: "Perpendicular to them",
        },
      ],
      pyqExampleId: "b6999bf5-ccb0-49ab-b181-447424a7094a",
      traps: [
        {
          title: "Pass-axis along the molecules",
          body: "The electric field along the long chain molecules is absorbed. The light that gets through vibrates perpendicular to the molecules, along the pass-axis.",
        },
        {
          title: "cos θ in Malus' law",
          body: "The field that passes is \\(E\\cos\\theta\\), and intensity goes as the square of the field. The law is \\(I_0\\cos^2\\theta\\), with the square.",
        },
        {
          title: "Malus' law straight on unpolarised light",
          body: "Halve unpolarised light at the first polaroid. Only then apply \\(\\cos^2\\theta\\) at the second.",
        },
        {
          title: "Uses without a purpose",
          body: "\"In sunglasses\" is stronger when you add why: to cut down and control the intensity of light. Give two uses from the book's list, each with its purpose.",
        },
      ],
    },
  ],
};
