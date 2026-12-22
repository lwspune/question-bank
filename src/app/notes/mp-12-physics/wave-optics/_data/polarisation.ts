import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_WO_POLARISATION_NOTE: SubtopicNote = {
  subtopicName: "Polarisation",
  title: "Polarisation of Light and Malus' Law",
  oneLineDefinition:
    "In unpolarised light the direction of vibration changes randomly but always stays perpendicular to the direction of travel; a polaroid lets through only the vibration along its pass-axis, halving unpolarised light, and a second polaroid at angle θ passes I = I₀ cos²θ (Malus' law).",
  whyItMatters:
    "4 questions: three from 2025 and one from 2026. In 2025 Q8 asked Malus' law and its OR asked two differences between polarised and unpolarised light, and a true or false said the displacement of an unpolarised wave stays constant (false). The 2026 blank asked how the displacement of an unpolarised wave is directed (perpendicular to the direction of propagation).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppwo-unpolarised",
      name: "Polarised and unpolarised light",
      intuition:
        "Shake one end of a rope up and down and the wave on it moves in one flat plane. Keep changing the direction of shaking at random and you get an unpolarised wave: the shaking keeps changing direction, but it is always across the rope, never along it. Light behaves like the rope, which is how we know it is a transverse wave.",
      definition:
        "- **Transverse wave:** the displacement is always at right angles to the direction of propagation. For light it is the **electric field** that vibrates.\n" +
        "- **Linearly (plane) polarised light:** the vibrations stay in one direction.\n" +
        "- **Unpolarised light:** the direction of vibration changes **randomly and rapidly with time**, though it is always **perpendicular** to the direction of propagation. Natural light, such as sunlight or a sodium lamp, is unpolarised.\n" +
        "- **Polaroid:** a sheet of long chain molecules aligned in one direction. Electric vectors along the molecules are absorbed; the light comes out vibrating along the **pass-axis**, perpendicular to the molecules.\n" +
        "- **One polaroid** halves unpolarised light, and turning it changes nothing. Polarised light seen through a turning polaroid brightens and dims.\n" +
        "- Polarisation is special to **transverse** waves: sound in air is longitudinal and cannot be polarised.\n" +
        "- **Uses of polaroids:** sunglasses, windowpanes, photographic cameras and 3D movie cameras.",
      formula: {
        label: "Unpolarised light through one polaroid",
        latex: "I_{\\text{out}} = \\frac{I_{\\text{unpolarised}}}{2}",
      },
      authoredExample: {
        prompt:
          "Lamp light of intensity 50 units falls on a polaroid, and the polaroid is turned through one full circle. What intensity comes out, and what is seen as the polaroid turns?",
        steps: [
          "Lamp light is unpolarised: its vibrations point every way across the beam at random.",
          "A polaroid passes only the part along its pass-axis, which on average is half: \\(I = 50/2 = 25\\) units.",
          "Since every direction is equally present, turning the polaroid does not change this.",
        ],
        answer: "25 units, steady at every angle of the polaroid",
      },
      selfCheckExample: {
        prompt:
          "Sunlight comes out of a polaroid with intensity 45 units. What was the intensity falling on it, and in which direction does the light that comes out vibrate?",
        steps: [
          "Sunlight is unpolarised, so one polaroid passes half: incident intensity \\(= 2 \\times 45 = 90\\) units.",
          "The light that comes out vibrates along the pass-axis of the polaroid.",
        ],
        answer: "90 units; along the pass-axis",
      },
      practiceSet: [
        { prompt: "Why can sound in air not be polarised?", answer: "It is a longitudinal wave; only transverse waves can be polarised" },
        {
          prompt: "How is the pass-axis of a polaroid placed compared with its aligned long chain molecules?",
          answer: "At right angles to them",
        },
        { prompt: "Name two uses of polaroids.", answer: "Any two: sunglasses, windowpanes, photographic cameras, 3D movie cameras" },
      ],
      pyqExampleId: "8ece7166-690b-4a68-9a11-697f88bf7e71",
      traps: [
        {
          title: "Unpolarised light has a fixed vibration",
          body: "It is the other way round. In unpolarised light the direction of vibration changes at random with time; it stays in one direction only in polarised light.",
        },
        {
          title: "Random means any direction at all",
          body: "The direction is random only within the plane across the beam. It is never along the direction of travel: a blank wants the word \"perpendicular\".",
        },
        {
          title: "Pass-axis along the molecules",
          body: "Vibrations along the aligned molecules are ABSORBED. The pass-axis is perpendicular to the molecules.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppwo-malus",
      name: "Malus' law",
      intuition:
        "Put a second polaroid in front of the first and turn it. The light dims smoothly and almost vanishes when the two are crossed. Only the part of the electric field along the second pass-axis gets through, E cos θ, and intensity goes as the square of that.",
      definition:
        "- **Malus' law:** when plane polarised light of intensity \\(I_0\\) falls on a polaroid (the analyser), the transmitted intensity is \\(I = I_0\\cos^2\\theta\\), where θ is the angle between the pass-axes of the two polaroids.\n" +
        "- \\(I_0\\) is the intensity of the **polarised** light after the first polaroid, already half of any unpolarised light that went in.\n" +
        "- \\(\\theta = 0\\): all of \\(I_0\\) passes. \\(\\theta = 90^\\circ\\) (crossed polaroids): nothing passes.\n" +
        "- So two polaroids can control the intensity from 50% down to zero of the incident unpolarised light.\n" +
        "- A third polaroid at θ between two crossed polaroids passes \\(I = I_0\\cos^2\\theta\\,\\sin^2\\theta = \\dfrac{I_0}{4}\\sin^2 2\\theta\\), largest at θ = 45°.",
      formula: {
        label: "Malus' law",
        latex: "I = I_0\\cos^2\\theta",
        symbols: [
          { symbol: "\\(I_0\\)", meaning: "intensity of the polarised light falling on the analyser" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the pass-axes of polariser and analyser" },
        ],
      },
      authoredExample: {
        prompt:
          "Unpolarised light of intensity 72 units falls on a polariser. The analyser's pass-axis is at 30° to the polariser's. Find the intensity after each polaroid.",
        steps: [
          "After the polariser: \\(I_0 = \\dfrac{72}{2} = 36\\) units.",
          "Malus' law: \\(I = I_0\\cos^2\\theta = 36 \\times \\cos^2 30^\\circ\\).",
          "\\(\\cos^2 30^\\circ = \\dfrac{3}{4}\\), so \\(I = 36 \\times \\dfrac{3}{4} = 27\\) units.",
        ],
        answer: "36 units after the polariser; 27 units after the analyser",
      },
      selfCheckExample: {
        prompt:
          "Two polaroids are crossed. A third is placed between them with its pass-axis at 30° to the first. If I₀ is the intensity after the first polaroid, how much light leaves the last?",
        steps: [
          "After the middle polaroid: \\(I_0\\cos^2 30^\\circ = \\dfrac{3}{4}I_0\\).",
          "The last is at \\(90^\\circ - 30^\\circ = 60^\\circ\\) to the middle one: \\(\\dfrac{3}{4}I_0 \\times \\cos^2 60^\\circ = \\dfrac{3}{4}I_0 \\times \\dfrac{1}{4} = \\dfrac{3}{16}I_0\\).",
        ],
        answer: "3I₀/16",
      },
      practiceSet: [
        { prompt: "Polarised light falls on a polaroid whose pass-axis is at 90° to its vibration. How much gets through?", answer: "None" },
        {
          prompt: "At what angle between the pass-axes does polarised light come out at one quarter of its intensity?",
          answer: "60°, since cos²60° = 1/4",
        },
        {
          prompt: "A polaroid is turned between two crossed polaroids. At what angle to the first is the light through all three greatest?",
          answer: "45°",
        },
      ],
      pyqExampleId: "cd500ff9-3d38-483d-93ef-2c30de661a19",
      traps: [
        {
          title: "cos θ instead of cos²θ",
          body: "The electric field that passes is E cos θ; the INTENSITY goes as its square, cos²θ. Write the law with the square.",
        },
        {
          title: "Malus' law on unpolarised light",
          body: "The law needs polarised light. Halve unpolarised light at the first polaroid, then apply cos²θ at the second.",
        },
        {
          title: "Stating the law without θ",
          body: "A full answer says what θ is (the angle between the pass-axes of the two polaroids) and what I₀ is. A bare formula loses the mark for the statement.",
        },
      ],
    },
  ],
};
