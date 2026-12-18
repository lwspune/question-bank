import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_RO_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Reflection by Spherical Mirrors",
  title: "Reflection by Spherical Mirrors",
  oneLineDefinition:
    "With distances measured from the pole by the sign convention, a spherical mirror obeys 1/v + 1/u = 1/f with f = R/2, and its magnification −v/u tells the size and nature of the image.",
  whyItMatters:
    "8 questions, from the 2024, 2025 and 2026 papers. The mirror formula was derived with a ray diagram in 2025. The sums: the pole, focus and centre distances when F to C is −20 cm (2024), the radius of a concave mirror whose image goes from 4 to 3 times the object (2024), the size of an image at 4f (2025), and where a boy stands before a convex mirror of focal length 2.0 m to see himself half size (2026). The short ones: the rear-view mirror of a vehicle (2024), the mirror whose magnification is always below 1 (2026) and a ray diagram for an object beyond C (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppro-mirror-equation",
      name: "Sign convention and the mirror formula",
      intuition:
        "A mirror sends light back the way it came, so one formula can cover every mirror and every object position if you agree on signs: measure from the pole, count the direction of the incoming light as positive. Then the numbers tell you, without a diagram, where the image is and whether it is real.",
      definition:
        "- **Sign convention:** distances from the pole; along the incident light positive, against it negative; heights up positive. A real object in front of a mirror has u negative. A concave mirror has f negative, a convex mirror f positive.\n" +
        "- **Focal length:** \\(f = \\dfrac{R}{2}\\); the focus lies midway between the pole and the centre of curvature.\n" +
        "- **Mirror formula:** \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\). Derived from similar triangles in the ray diagram of a concave mirror, for rays close to the axis.\n" +
        "- **Magnification:** \\(m = \\dfrac{h'}{h} = -\\dfrac{v}{u}\\). m negative: real and inverted; m positive: virtual and erect.\n" +
        "- Object at 4f in front of a concave mirror: \\(v = -\\dfrac{4f}{3}\\), so \\(m = -\\dfrac{1}{3}\\).",
      formula: {
        label: "Mirror formula and magnification",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad f = \\frac{R}{2}, \\qquad m = -\\frac{v}{u}",
      },
      authoredExample: {
        prompt: "An object stands 10 cm in front of a concave mirror of focal length 15 cm. Find the position and nature of the image.",
        steps: [
          "\\(u = -10\\) cm, \\(f = -15\\) cm. \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u} = -\\dfrac{1}{15} + \\dfrac{1}{10} = \\dfrac{1}{30}\\).",
          "\\(v = +30\\) cm: behind the mirror, so virtual. \\(m = -\\dfrac{30}{-10} = +3\\): erect and three times as tall.",
        ],
        answer: "30 cm behind the mirror; virtual, erect, magnified 3 times",
      },
      selfCheckExample: {
        prompt: "A spherical mirror has a radius of curvature of 30 cm. What is its focal length?",
        steps: ["\\(f = \\dfrac{R}{2} = 15\\) cm."],
        answer: "15 cm",
      },
      practiceSet: [
        { prompt: "An object 6 cm tall is at 4f in front of a concave mirror. How tall is the image?", answer: "2 cm (inverted)" },
        { prompt: "What is the sign of the focal length of a convex mirror in the sign convention?", answer: "Positive" },
      ],
      pyqExampleId: "c25e9f57-02a0-4cb0-a788-f0f9ed01a1be",
      traps: [
        {
          title: "Forgetting the minus on u",
          body: "A real object in front of the mirror has u NEGATIVE. Putting it in positive gives the wrong side for the image.",
        },
        {
          title: "Magnification sign",
          body: "m = −v/u. A negative m means inverted (real); in a 'half size' question for a convex mirror m is +½.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppro-mirror-images",
      name: "Where the image forms and what it is like",
      intuition:
        "A concave mirror can do almost anything: shrink, enlarge, invert or not, depending on where the object stands. A convex mirror is predictable: whatever you do, it gives a small, upright image behind it, and a wide view, which is why it sits on a car door.",
      definition:
        "Read the image from the object's position. For ray diagrams use any two of: a ray parallel to the axis (reflects through F, or seems to come from F), a ray through F (reflects parallel), a ray through C (comes back on itself).",
      table: {
        columns: ["Mirror and object position", "Image position", "Nature and size"],
        rows: [
          { cells: ["Concave, object beyond C", "Between F and C", "Real, inverted, diminished"], pyqExampleId: "e97d8623-3615-414f-8d0e-530c9f8695d4" },
          { cells: ["Concave, object at C", "At C", "Real, inverted, same size"] },
          { cells: ["Concave, object between C and F", "Beyond C", "Real, inverted, magnified"] },
          { cells: ["Concave, object at F", "At infinity", "Real, inverted, very large"] },
          { cells: ["Concave, object between F and P", "Behind the mirror", "Virtual, erect, magnified"] },
          { cells: ["Convex, object anywhere", "Behind the mirror, between P and F", "Virtual, erect, diminished (magnification less than 1)"], pyqExampleId: "9323e5d9-1a3a-41c6-a677-d48f03b8d15e" },
        ],
      },
      practiceSet: [
        { prompt: "Which mirror is used as a rear-view mirror in vehicles, and why?", answer: "A convex mirror: it gives an erect image and a wide field of view" },
        { prompt: "Which mirror always gives a magnification less than 1?", answer: "A convex mirror" },
      ],
      pyqExampleId: "9323e5d9-1a3a-41c6-a677-d48f03b8d15e",
      traps: [
        {
          title: "Concave always magnifies",
          body: "A concave mirror diminishes an object beyond C. It magnifies only when the object is between C and the mirror.",
        },
      ],
    },
  ],
};
