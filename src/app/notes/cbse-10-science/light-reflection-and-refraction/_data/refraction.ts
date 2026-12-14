import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LR_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction of Light",
  title: "Refraction of Light: Laws and the Glass Slab",
  oneLineDefinition:
    "Light changes direction when it passes obliquely from one transparent medium into another because its speed changes; it bends towards the normal on entering a denser medium and away from it on entering a rarer one.",
  whyItMatters:
    "12 questions, ten of them from the board papers of 2024 to 2026: state the laws of refraction and Snell's law, compare speeds in media from the bend of a ray, and draw a ray through a rectangular glass slab showing that the emergent ray is parallel to the incident ray but shifted sideways.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslr-refraction-laws",
      name: "The laws of refraction and Snell's law",
      intuition:
        "A car driving at a slant from a road onto sand slows down first on the wheel that reaches the sand, and swings round. Light swings in the same way when one side of the beam slows down before the other.",
      definition:
        "- **Refraction** is the change in the direction of light as it passes **obliquely** from one transparent medium into another. It happens because light travels at **different speeds** in different media.\n" +
        "- **First law:** the **incident ray, the refracted ray and the normal** at the point of incidence all lie in **one plane**.\n" +
        "- **Second law (Snell's law):** for light of a given colour and a given pair of media, the **ratio of the sine of the angle of incidence to the sine of the angle of refraction is a constant**. This constant is the refractive index of the second medium with respect to the first.\n" +
        "- Going from a **rarer** to a **denser** medium (air into water), light **slows down** and bends **towards the normal**. Going from denser to rarer, it **speeds up** and bends **away from the normal**.\n" +
        "- A ray falling **along the normal** goes straight through, without bending.\n" +
        "- A lens must be made of a **transparent** material (glass, plastic, water); an opaque one such as clay cannot be used.",
      formula: {
        label: "Snell's law",
        latex: "\\dfrac{\\sin i}{\\sin r} = \\text{constant} = n_{21}",
      },
      authoredExample: {
        prompt: "A ray travelling in air enters water obliquely. Does it bend towards the normal or away from it? Why?",
        steps: [
          "Water is optically denser than air.",
          "Light travels more slowly in water than in air.",
          "On slowing down, the ray bends towards the normal.",
        ],
        answer: "Towards the normal, because light slows down on entering the denser medium",
      },
      selfCheckExample: {
        prompt: "In a ray diagram, a ray going from medium 1 into medium 2 bends away from the normal. In which medium is light faster?",
        steps: [
          "Bending away from the normal means it has entered a rarer medium.",
          "Light is faster in the rarer medium.",
        ],
        answer: "Medium 2",
      },
      practiceSet: [
        { prompt: "State Snell's law of refraction.", answer: "For a given colour and pair of media, sin i / sin r is a constant" },
        { prompt: "What is the cause of refraction?", answer: "The change in the speed of light from one medium to another" },
        { prompt: "What happens to a ray that falls normally on a glass surface?", answer: "It goes straight through without bending" },
        { prompt: "Which cannot be used to make a lens: water, glass, plastic or clay?", answer: "Clay" },
      ],
      pyqExampleId: "efb97187-f56b-4c40-8411-2e5afa8e61a7",
      traps: [
        {
          title: "Writing Snell's law only as a ratio",
          body: "State it in words too: for a given colour and pair of media, the ratio of sin i to sin r is constant.",
        },
        {
          title: "Saying denser means faster",
          body: "In an optically denser medium light is slower, and the ray bends towards the normal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctslr-glass-slab",
      name: "Refraction through a rectangular glass slab",
      intuition:
        "Light bends one way going into the slab and bends back by exactly the same amount coming out, because the two faces are parallel. So it leaves in its old direction, only shifted a little to one side.",
      definition:
        "- At the **first face** (air to glass) the ray bends **towards** the normal; at the **second face** (glass to air) it bends **away** from the normal.\n" +
        "- The two faces are **parallel**, so the bending at the second face exactly undoes the first: the **emergent ray is parallel to the incident ray**.\n" +
        "- It is, however, **shifted sideways**. This perpendicular distance between the incident ray (extended) and the emergent ray is the **lateral displacement**.\n" +
        "- The angle of incidence at the first face equals the angle of emergence at the second: \\(\\angle i = \\angle e\\).\n" +
        "- A narrow beam falling obliquely on a **glass slab** comes out displaced laterally; a prism would also turn it.\n" +
        "- A ray falling **normally** on the slab passes straight through with no bending and no displacement.",
      formula: {
        label: "Angles at a parallel-sided slab",
        latex: "\\angle i = \\angle e, \\qquad \\dfrac{\\sin i}{\\sin r} = n_{\\text{glass}}",
      },
      authoredExample: {
        prompt: "A ray falls on a rectangular glass slab at an angle of incidence of 45°. What is its angle of emergence, and how is the emergent ray related to the incident ray?",
        steps: [
          "The ray bends towards the normal entering the glass and away from the normal leaving it.",
          "The faces are parallel, so the two bends are equal and opposite.",
          "So the angle of emergence equals the angle of incidence.",
        ],
        answer: "45°; the emergent ray is parallel to the incident ray but laterally displaced",
      },
      selfCheckExample: {
        prompt: "A narrow parallel beam placed obliquely in front of a device comes out displaced sideways but in the same direction. What is the device?",
        steps: [
          "Same direction means the two faces are parallel.",
          "A sideways shift is lateral displacement.",
        ],
        answer: "A rectangular glass slab",
      },
      practiceSet: [
        { prompt: "Why is the emergent ray from a glass slab parallel to the incident ray?", answer: "The bending at the two parallel faces is equal and opposite" },
        { prompt: "What is lateral displacement?", answer: "The perpendicular distance between the incident ray (produced) and the emergent ray" },
        { prompt: "What happens to a ray falling normally on a face of a glass slab?", answer: "It passes straight through without bending" },
        { prompt: "Write the relation between i, r and the refractive index of glass.", answer: "n = sin i / sin r" },
      ],
      pyqExampleId: "889e3d56-3561-439c-81ed-9278ca925554",
      traps: [
        {
          title: "Drawing the emergent ray in line with the incident ray",
          body: "The emergent ray is parallel but shifted; mark the lateral displacement between the incident ray produced and the emergent ray.",
        },
        {
          title: "Choosing a prism for a sideways shift",
          body: "Only a parallel-sided glass slab returns the beam to its old direction with a lateral displacement (board 2025).",
        },
      ],
    },
  ],
};
