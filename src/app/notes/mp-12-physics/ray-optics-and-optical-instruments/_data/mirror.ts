import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_RO_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Reflection by Spherical Mirrors",
  title: "Spherical Mirrors and the Mirror Equation",
  oneLineDefinition:
    "A spherical mirror reflects by the law i = r, has focal length f = R/2 and obeys 1/v + 1/u = 1/f; every part of the mirror forms the whole image, so covering part of it only dims the image.",
  whyItMatters:
    "3 questions: two from 2024 and one from 2026. The written one (2024) asks what happens to the image when the lower half of a concave mirror is covered. The objective parts ask the relation between R and f (2024) and the angle of reflection for an angle of incidence of 60° (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppro-mirror-equation",
      name: "Laws of reflection, focal length and the mirror equation",
      intuition:
        "A spherical mirror is a small piece cut from a shiny ball. Each tiny patch of it is like a flat mirror tilted a little, so every ray obeys the ordinary law of reflection. Because the whole surface works this way, any patch you leave uncovered still sends light from every point of the object to its image.",
      definition:
        "- **Laws of reflection:** the angle of reflection equals the angle of incidence, both measured from the **normal**; the incident ray, the reflected ray and the normal lie in one plane.\n" +
        "- **Sign convention (Cartesian):** all distances are measured from the pole; distances along the incident light are positive, against it negative. So for a concave mirror f is negative, for a convex mirror positive.\n" +
        "- **Focal length:** for paraxial rays \\(f = \\dfrac{R}{2}\\), that is \\(R = 2f\\).\n" +
        "- **Mirror equation:** \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\); **magnification** \\(m = -\\dfrac{v}{u}\\). A negative m means a real, inverted image; a positive m a virtual, erect one.\n" +
        "- **Part of the mirror covered:** the laws of reflection hold at every uncovered point, so the uncovered part still forms the **whole image at the same place**. Less light is reflected, so the image is only **fainter**.",
      formula: {
        label: "Mirror equation",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad f = \\frac{R}{2}, \\qquad m = -\\frac{v}{u}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "object distance from the pole" },
          { symbol: "\\(v\\)", meaning: "image distance from the pole" },
          { symbol: "\\(R\\)", meaning: "radius of curvature" },
        ],
      },
      authoredExample: {
        prompt: "An object is placed 12 cm in front of a convex mirror whose radius of curvature is 24 cm. Find the position, size and nature of the image.",
        steps: [
          "Given: \\(u = -12\\) cm, \\(R = +24\\) cm (convex), so \\(f = \\dfrac{R}{2} = +12\\) cm.",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = \\dfrac{1}{12} + \\dfrac{1}{12} = \\dfrac{1}{6}\\), so \\(v = +6\\) cm.",
          "Magnification: \\(m = -\\dfrac{v}{u} = -\\dfrac{6}{-12} = +0.5\\).",
        ],
        answer: "6 cm behind the mirror; virtual, erect and half the size of the object",
      },
      selfCheckExample: {
        prompt: "A concave mirror has a focal length of 18 cm. What is its radius of curvature?",
        steps: ["\\(R = 2f = 2 \\times 18 = 36\\) cm."],
        answer: "36 cm",
      },
      practiceSet: [
        { prompt: "From which point of a spherical mirror are all distances measured in the Cartesian sign convention?", answer: "The pole" },
        { prompt: "Is the focal length of a concave mirror positive or negative in the Cartesian sign convention?", answer: "Negative (the focus lies against the direction of the incident light)" },
        { prompt: "A mirror gives a magnification of −2. Is the image real or virtual, erect or inverted?", answer: "Real and inverted, twice the size of the object" },
      ],
      pyqExampleId: "7ee70c29-f4d0-4b1e-976a-ff68ebd5e908",
      traps: [
        {
          title: "Angle measured from the mirror",
          body: "Angles of incidence and reflection are measured from the NORMAL, not from the surface. They are always equal, so the angle of reflection is whatever the angle of incidence is.",
        },
        {
          title: "f = 2R",
          body: "The focus lies halfway between the pole and the centre of curvature: f = R/2, so R = 2f. An option with f = 2R is the slip.",
        },
        {
          title: "Half the mirror, half the image",
          body: "Covering half a mirror does NOT cut off half the image. The whole image still forms at the same place; it is only less bright. Say both parts (position unchanged, brightness reduced) for full marks.",
        },
      ],
    },
  ],
};
