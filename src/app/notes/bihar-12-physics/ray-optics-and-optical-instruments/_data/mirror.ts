import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_RO_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Reflection by Spherical Mirrors",
  title: "Reflection by Spherical Mirrors",
  oneLineDefinition:
    "A spherical mirror obeys the laws of reflection and the mirror formula 1/v + 1/u = 1/f with f = R/2; a concave mirror can give a large virtual image, while a convex mirror always gives a small erect image between its pole and focus and the widest field of view.",
  whyItMatters:
    "4 questions, all MCQs: one from 2024, one from 2025 and two from 2026. Bihar asked which mirror gives a large virtual image (2024), where a convex mirror's image lies (2025), the angle of reflection at normal incidence (2026) and which mirror gives the widest field of view (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpro-mirror",
      name: "Mirror formula and the images of mirrors",
      intuition:
        "A concave mirror is a bowl that gathers light to a point; bring an object very close and it acts like a shaving mirror, showing a big upright face. A convex mirror bulges outward, spreads light and squeezes a wide scene into a small upright picture.",
      definition:
        "- **Laws of reflection:** angle of incidence = angle of reflection, both measured from the normal; at normal incidence both are 0°.\n" +
        "- **Focal length:** \\(f = \\dfrac{R}{2}\\).\n" +
        "- **Mirror formula:** \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\); **magnification** \\(m = -\\dfrac{v}{u}\\). Sign convention: distances measured from the pole, against the incident light negative.\n" +
        "- **Concave:** real inverted images for objects beyond F; a **virtual, erect, magnified** image when the object is between P and F.\n" +
        "- **Convex:** always **virtual, erect, diminished**, between P and F behind the mirror; widest field of view, so used as a rear-view mirror.",
      formula: { label: "Mirror formula", latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad m = -\\frac{v}{u}" },
      authoredExample: {
        prompt: "An object is placed 10 cm in front of a concave mirror of focal length 15 cm. Find the position and nature of the image.",
        steps: [
          "\\(u = -10\\), \\(f = -15\\): \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u} = -\\dfrac{1}{15} + \\dfrac{1}{10} = \\dfrac{1}{30}\\), so \\(v = +30\\) cm.",
          "\\(m = -\\dfrac{v}{u} = -\\dfrac{30}{-10} = +3\\): virtual, erect, three times larger, behind the mirror.",
        ],
        answer: "30 cm behind the mirror; virtual, erect, magnified 3 times",
      },
      selfCheckExample: {
        prompt: "A convex mirror has radius of curvature 40 cm. What is its focal length?",
        steps: ["\\(f = R/2 = 20\\) cm (positive, behind the mirror)."],
        answer: "20 cm",
      },
      practiceSet: [
        { prompt: "Which mirror is used as a rear-view mirror in vehicles?", answer: "Convex mirror" },
        { prompt: "Which mirror can form a magnified virtual image?", answer: "Concave mirror" },
        { prompt: "Write the relation between focal length and radius of curvature.", answer: "f = R/2" },
      ],
      pyqExampleId: "4f638cf2-e1fd-4144-927d-bf158a150903",
      traps: [
        {
          title: "Angle of reflection 90° at normal incidence",
          body: "Angles are measured from the NORMAL. A ray along the normal has incidence 0° and reflection 0°: it comes straight back.",
        },
        {
          title: "Convex mirror image beyond F",
          body: "A convex mirror's image always lies between the pole and the focus, behind the mirror, whatever the object distance.",
        },
        {
          title: "Concave lens for a large image",
          body: "A concave lens, like a convex mirror, only ever gives a DIMINISHED virtual image. The large virtual image comes from a concave mirror (or a convex lens).",
        },
      ],
    },
  ],
};
