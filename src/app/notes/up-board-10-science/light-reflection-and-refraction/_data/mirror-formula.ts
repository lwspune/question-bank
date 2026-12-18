import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LR_MIRROR_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Mirror Formula and Magnification",
  title: "The Mirror Formula and Magnification",
  oneLineDefinition:
    "With every distance measured from the pole and given a sign, 1/v + 1/u = 1/f links object distance, image distance and focal length, and m = -v/u gives the size and nature of the image.",
  whyItMatters:
    "2 questions, both written numericals from 2025: find the focal length from a doubled real image, and find the magnification and the mirror type from a virtual image. Both turn on putting the right sign on u and v.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utslr-mirror-formula",
      name: "The sign convention and the mirror formula",
      intuition:
        "Put the mirror's pole at the origin of a graph, with light coming in from the left. Anything in front of the mirror, where the object is, sits on the negative side; anything behind it sits on the positive side. Once every distance carries its sign, one formula works for every mirror and every case.",
      definition:
        "- **New Cartesian sign convention:** all distances are measured from the **pole**. The object is always placed to the **left**, so **u is negative**.\n" +
        "- Distances measured in the direction of the incident light (to the right, behind the mirror) are **positive**; against it (to the left, in front of the mirror) **negative**.\n" +
        "- Heights above the principal axis are positive, below it negative.\n" +
        "- A **concave mirror** has its focus in front, so **f is negative**; a **convex mirror** has it behind, so **f is positive**.\n" +
        "- A real image forms in front of the mirror (v negative); a virtual image forms behind it (v positive).",
      formula: {
        label: "Mirror formula",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}",
      },
      authoredExample: {
        prompt: "An object is 30 cm in front of a concave mirror of focal length 20 cm. Where is the image?",
        steps: [
          "Signs: \\(u = -30\\) cm and, for a concave mirror, \\(f = -20\\) cm.",
          "\\(\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = -\\frac{1}{20} + \\frac{1}{30} = \\frac{-3 + 2}{60} = -\\frac{1}{60}\\).",
          "So \\(v = -60\\) cm. The minus sign puts the image in front of the mirror, so it is real.",
        ],
        answer: "60 cm in front of the mirror, real",
      },
      practiceSet: [
        { prompt: "What sign does the object distance u always carry in the New Cartesian convention?", answer: "Negative" },
        { prompt: "Is the focal length of a convex mirror positive or negative?", answer: "Positive" },
        { prompt: "An image distance comes out as +8 cm for a mirror. Where is the image and what kind?", answer: "8 cm behind the mirror, virtual" },
      ],
      pyqExampleId: "83947a17-4ed2-42fa-a536-6e6b46452f97",
      traps: [
        {
          title: "Dropping the sign of u",
          body: "Writing u = +25 when the object is in front turns a concave mirror into a convex one on paper. Put the minus sign on u before anything else.",
        },
        {
          title: "Mirror and lens formulas mixed",
          body: "The mirror formula has a plus sign between 1/v and 1/u. The lens formula has a minus. Check which one the question needs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utslr-mirror-mag",
      name: "Magnification by a mirror",
      intuition:
        "Magnification says how many times taller the image is than the object, and its sign tells you which way up it is. A minus sign means the image is upside down, so real; a plus sign means it is upright, so virtual.",
      definition:
        "- **Magnification (m):** the ratio of the height of the image to the height of the object.\n" +
        "- For a mirror it also equals minus the ratio of image distance to object distance.\n" +
        "- **m negative:** image inverted and real. **m positive:** image erect and virtual.\n" +
        "- **Size of m above 1:** enlarged; **equal to 1:** same size; **below 1:** diminished.\n" +
        "- A plane mirror has m = +1. A convex mirror always has m positive and less than 1.",
      formula: {
        label: "Magnification",
        latex: "m = \\frac{h'}{h} = -\\frac{v}{u}",
      },
      authoredExample: {
        prompt: "A concave mirror forms a real image 45 cm in front of it when the object is 15 cm away. Find the magnification.",
        steps: [
          "Signs: \\(u = -15\\) cm; the real image is in front, so \\(v = -45\\) cm.",
          "\\(m = -\\frac{v}{u} = -\\frac{-45}{-15} = -3\\).",
          "Negative, so the image is inverted (real); size 3, so three times the object.",
        ],
        answer: "m = -3: real, inverted and three times enlarged",
      },
      practiceSet: [
        { prompt: "A mirror gives m = +0.5. Describe the image.", answer: "Virtual, erect and half the size of the object" },
        { prompt: "What is the magnification of a plane mirror?", answer: "+1" },
        { prompt: "A real image is four times the size of the object. What value of m do you use?", answer: "m = -4" },
      ],
      pyqExampleId: "ffacb8f9-c4e9-4d75-80a7-f7d7a50f3ecd",
      traps: [
        {
          title: "A positive m for a real image",
          body: "A real image from a mirror is inverted, so its magnification is negative, whatever its size.",
        },
        {
          title: "Forgetting the minus in -v/u",
          body: "For a mirror m = -v/u. Leave out that minus and every answer has the wrong nature.",
        },
      ],
    },
  ],
};
