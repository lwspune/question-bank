import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_RO_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Mirrors, Refraction and Total Internal Reflection",
  title: "Mirrors, Refraction and Total Internal Reflection",
  oneLineDefinition:
    "Reflection by plane and spherical mirrors with the mirror formula and magnification, then refraction, refractive index and total internal reflection.",
  whyItMatters:
    "This page has 6 questions, three of them in 2025. Three are on mirrors: the image of a star in a concave mirror, statements on the laws of reflection, and the chapter's one HARD question, a focal length from how much an image shrinks. Three are on refraction: the definition of the critical angle, statements on total internal reflection, and media in order of refractive index.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpro-mirrors",
      name: "Spherical mirrors: the mirror formula",
      intuition:
        "A concave mirror gathers parallel light to a point, its focus, halfway between the mirror and its centre of curvature. Where the image of any object lands follows from one formula, provided every distance is measured from the mirror's pole with a consistent sign.",
      definition:
        "- Every mirror obeys the laws of reflection: angle of incidence equals angle of reflection, measured from the normal.\n" +
        "- Focal length \\(f = \\dfrac{R}{2}\\). Sign convention: distances measured from the pole, positive along the incident light; so a concave mirror has negative f and a real object has negative u.\n" +
        "- **Mirror formula**: \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\).\n" +
        "- Magnification \\(m = -\\dfrac{v}{u} = \\dfrac{f}{f - u}\\); negative m means a real, inverted image.\n" +
        "- Parallel rays (a distant object) meet at the focus. A ray through the centre of curvature returns along itself.\n" +
        "- A convex mirror always gives a virtual, erect, diminished image.",
      formula: {
        label: "Mirror formula",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad f = \\frac{R}{2}, \\qquad m = -\\frac{v}{u}",
      },
      authoredExample: {
        prompt: "An object stands 25 cm in front of a concave mirror of focal length 15 cm. Find the image position and magnification.",
        steps: [
          "\\(u = -25\\), \\(f = -15\\): \\(\\dfrac{1}{v} = -\\dfrac{1}{15} + \\dfrac{1}{25} = -\\dfrac{2}{75}\\), so \\(v = -37.5\\) cm.",
          "\\(m = -\\dfrac{v}{u} = -\\dfrac{-37.5}{-25} = -1.5\\): real, inverted, 1.5 times as tall.",
        ],
        answer: "37.5 cm in front, real and inverted, m = −1.5",
      },
      selfCheckExample: {
        prompt: "What kind of image does a convex mirror form of a real object?",
        steps: ["Its focus is behind it, so the reflected rays always diverge."],
        answer: "Virtual, erect and diminished",
      },
      practiceSet: [
        { prompt: "A concave mirror has R = 40 cm. Where does it focus light from the Sun?", answer: "20 cm in front of it" },
        { prompt: "Where must an object be put in front of a concave mirror for a same-size real image?", answer: "At its centre of curvature" },
        { prompt: "Which mirror is used as a car's rear-view mirror?", answer: "A convex mirror" },
        { prompt: "What is the sign of f for a concave mirror in the usual convention?", answer: "Negative" },
      ],
      pyqExampleId: "f7ee0b92-dc30-4e71-b234-d76ece89dc61",
      traps: [
        {
          title: "A distant object images at the focus",
          body: "Light from a star is parallel, so the image is at f = R/2, not at R and not at infinity.",
        },
        {
          title: "Keep the signs from start to finish",
          body: "With a concave mirror, f and a real object's u are both negative. Dropping one sign moves the image to the wrong side and changes real into virtual.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpro-tir",
      name: "Refraction, refractive index and total internal reflection",
      intuition:
        "Light slows down in a denser medium and bends towards the normal as it enters. Going the other way, from dense to rare, it bends away; past a certain angle it cannot get out at all and is reflected back completely. That is total internal reflection, used in optical fibres and the sparkle of diamonds.",
      definition:
        "- **Snell's law**: \\(n_1\\sin i = n_2\\sin r\\); \\(n = \\dfrac{c}{v}\\).\n" +
        "- Typical n: air (or CO₂ gas) about 1.0, water 1.33, crown glass 1.52, diamond 2.42.\n" +
        "- **Critical angle** C: the angle of incidence in the denser medium for which the refracted ray grazes the surface (angle of refraction 90°). \\(\\sin C = \\dfrac{1}{n}\\) (into air).\n" +
        "- **Total internal reflection** needs light going from DENSER to rarer, at an angle of incidence greater than C. The light stays in the denser medium, obeys the law of reflection, and no refracted ray exists.\n" +
        "- Apparent depth: an object at real depth d under water looks to be at \\(\\dfrac{d}{n}\\).",
      formula: {
        label: "Refraction",
        latex: "n_1\\sin i = n_2\\sin r, \\qquad \\sin C = \\frac{1}{n}",
      },
      authoredExample: {
        prompt: "Find the critical angle for glass of refractive index 1.5 in air.",
        steps: ["\\(\\sin C = \\dfrac{1}{1.5} = 0.667\\), so \\(C \\approx 41.8°\\)."],
        answer: "About 42°",
      },
      selfCheckExample: {
        prompt: "The critical angle of a medium is 30°. Find its refractive index.",
        steps: ["\\(n = \\dfrac{1}{\\sin 30°} = 2\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Can total internal reflection happen when light goes from air into water?", answer: "No; it needs denser to rarer" },
        { prompt: "A coin lies 12 cm under water (n = 4/3). How deep does it appear?", answer: "9 cm" },
        { prompt: "Which has the smaller critical angle, glass or diamond?", answer: "Diamond" },
        { prompt: "What is the angle of refraction at the critical angle?", answer: "90°" },
      ],
      pyqExampleId: "2c3a9095-d20e-4207-93ee-39aa0e4034dc",
      traps: [
        {
          title: "Denser to rarer, never the reverse",
          body: "Total internal reflection is impossible when light enters a denser medium. A statement saying it happens from rarer to denser is false.",
        },
        {
          title: "The critical angle is defined by refraction",
          body: "At C the ANGLE OF REFRACTION is 90°. Options about the angle of reflection being 90° or 0° are distractors.",
        },
      ],
    },
  ],
};
