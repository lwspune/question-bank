import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LR_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction of Light",
  title: "Refraction of Light and Its Laws",
  oneLineDefinition:
    "Light changes direction when it passes slantwise from one transparent medium into another, because its speed changes; the two laws of refraction describe how.",
  whyItMatters:
    "7 questions. Two are long answers asking for the laws of refraction. The MCQs are everyday refraction (a pencil in water, a lemon in a beaker) and a ray falling normally on a surface.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utslr-refraction-laws",
      name: "The laws of refraction and Snell's law",
      intuition:
        "Think of a car driving slantwise off a road onto sand. The wheel that reaches the sand first slows down first, so the car swings round. Light does the same at the edge of glass or water: it slows down and bends.",
      definition:
        "- **Refraction:** the change in direction of light when it passes obliquely from one transparent medium into another. It happens because light travels at **different speeds** in different media.\n" +
        "- Going from a **rarer** to a **denser** medium (air into glass), light slows and bends **towards the normal**. Going from denser to rarer, it speeds up and bends **away from the normal**.\n" +
        "- **First law:** the incident ray, the refracted ray and the normal at the point of incidence all lie in the **same plane**.\n" +
        "- **Second law (Snell's law):** for a given pair of media and a given colour of light, the ratio of the sine of the angle of incidence to the sine of the angle of refraction is a **constant**.\n" +
        "- A ray falling **along the normal** (angle of incidence 0°) passes straight through without bending; only its speed changes.\n" +
        "- In a **rectangular glass slab** the ray bends at both faces, and the emergent ray comes out **parallel** to the incident ray, shifted sideways.",
      formula: {
        label: "Snell's law",
        latex: "\\frac{\\sin i}{\\sin r} = \\text{constant} = n_{21}",
      },
      authoredExample: {
        prompt: "Light passes from air into water with an angle of incidence of 30°. Will the angle of refraction be more or less than 30°?",
        steps: [
          "Water is optically denser than air.",
          "Going from rarer to denser, the ray bends towards the normal.",
          "So the angle of refraction is smaller than the angle of incidence.",
        ],
        answer: "Less than 30°",
      },
      practiceSet: [
        { prompt: "What is the constant in Snell's law called?", answer: "The refractive index of the second medium with respect to the first" },
        { prompt: "A ray goes from glass into air. Does it bend towards or away from the normal?", answer: "Away from the normal" },
        { prompt: "How is the emergent ray from a glass slab related to the incident ray?", answer: "It is parallel to it, shifted sideways" },
      ],
      pyqExampleId: "70387a90-5220-45e7-8532-33195244e37f",
      traps: [
        {
          title: "Only one law written",
          body: "The laws of refraction are two: the same-plane law and Snell's law. A long answer with only the sine ratio loses half the marks.",
        },
        {
          title: "A normal ray must bend",
          body: "At 0° incidence, sin r = 0 too, so the ray goes straight on. It slows down but does not change direction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utslr-refraction-everyday",
      name: "Refraction in everyday life",
      intuition:
        "Your eye always assumes light came to it in a straight line. When light from under water bends at the surface, the eye traces it straight back and places the object higher than it really is. That is the whole trick behind a bent pencil.",
      definition:
        "- A **pencil dipped slantwise** in water looks **bent** at the surface: light from the dipped part bends away from the normal as it leaves water, so that part looks raised.\n" +
        "- A pencil dipped straight looks **shorter** for the same reason.\n" +
        "- A tank or pool looks **shallower** than it is, and letters under a glass slab look **raised**.\n" +
        "- A **lemon in a round glass of water** looks bigger from the side: the curved water acts like a convex lens.\n" +
        "- All of these are **refraction**, not reflection, scattering or dispersion.",
      formula: {
        label: "What the eye sees",
        latex: "\\text{Apparent depth} < \\text{Real depth (object under water, seen from above)}",
      },
      authoredExample: {
        prompt: "A coin at the bottom of a bucket of water looks nearer the surface than it is. Name the phenomenon and say which way the light bends.",
        steps: [
          "Light from the coin travels from water (denser) into air (rarer).",
          "It bends away from the normal at the surface.",
          "The eye traces the ray straight back, so the coin seems raised.",
        ],
        answer: "Refraction; the light bends away from the normal",
      },
      practiceSet: [
        { prompt: "Why does a swimming pool look shallower than it really is?", answer: "Refraction: light from the bottom bends away from the normal as it leaves water, so the bottom looks raised" },
        { prompt: "A round glass of water makes a lemon look bigger. What does the water act like?", answer: "A convex lens" },
        { prompt: "A straight stick dipped vertically in water looks shorter. Why?", answer: "Refraction makes its lower end look raised" },
      ],
      pyqExampleId: "bf9bd836-a3c0-430f-9737-36366ef5b8f3",
      traps: [
        {
          title: "Calling it reflection",
          body: "The light passes from water into air. A change of medium is refraction; reflection would send the light back into the water.",
        },
      ],
    },
  ],
};
