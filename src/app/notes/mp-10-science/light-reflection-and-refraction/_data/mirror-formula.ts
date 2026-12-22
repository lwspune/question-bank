import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LR_MIRROR_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Mirror Formula and Magnification",
  title: "Mirror Formula, Sign Convention and Magnification",
  oneLineDefinition:
    "With every distance measured from the pole and given its sign, the mirror formula 1/v + 1/u = 1/f finds the image, and the magnification m = -v/u tells its size and whether it is real or virtual.",
  whyItMatters:
    "5 questions, all written. The 4-mark Q23 of 2024 and of 2026 set the same two numericals, one as the question and one as its OR: the rear-view convex mirror (position, nature and size of the image of a bus) and the concave mirror with a screen (where to place the screen, and the size of the image). In 2025 a 2-mark question asked the focal length of a convex mirror from its radius of curvature.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslr-mirror-signs",
      name: "The New Cartesian sign convention and the mirror formula",
      intuition:
        "Treat the pole as the zero of a number line, with light coming in from the left. Everything in front of the mirror, where the object stands, is on the minus side; everything behind the mirror is on the plus side. Put the signs in first and one formula works for every mirror.",
      definition:
        "- All distances are measured **from the pole (P)**.\n" +
        "- The object is always placed on the **left**, so the object distance **u is always negative**.\n" +
        "- Distances in the direction of the incident light (behind the mirror) are **positive**; distances against it (in front of the mirror) are **negative**.\n" +
        "- Heights **above** the principal axis are **positive**, heights below it negative.\n" +
        "- **Concave mirror: f negative** (focus in front). **Convex mirror: f positive** (focus behind).\n" +
        "- **v negative:** image in front of the mirror, **real**, can be caught on a screen. **v positive:** image behind the mirror, **virtual**.\n" +
        "- Board answer layout: write the data with signs, the formula, the substitution, then the answer with its unit and the nature of the image in words.",
      formula: {
        label: "Mirror formula",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "object distance from the pole" },
          { symbol: "\\(v\\)", meaning: "image distance from the pole" },
          { symbol: "\\(f\\)", meaning: "focal length" },
        ],
      },
      authoredExample: {
        prompt: "An object 2.5 cm tall stands 18 cm in front of a concave mirror of focal length 12 cm. Where should a screen be placed to get a sharp image? Find the size and nature of the image.",
        steps: [
          "Given: \\(h = +2.5\\) cm, \\(u = -18\\) cm, \\(f = -12\\) cm (concave).",
          "Formula: \\(\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}\\).",
          "Substitution: \\(\\frac{1}{v} = -\\frac{1}{12} + \\frac{1}{18} = \\frac{-3 + 2}{36} = -\\frac{1}{36}\\), so \\(v = -36\\) cm.",
          "\\(m = -\\frac{v}{u} = -\\frac{-36}{-18} = -2\\), so \\(h' = m \\times h = -2 \\times 2.5 = -5\\) cm.",
          "v is negative, so the image is in front of the mirror: place the screen 36 cm in front of it.",
        ],
        answer: "Screen 36 cm in front of the mirror; image 5 cm tall, real, inverted and enlarged",
      },
      selfCheckExample: {
        prompt: "A concave mirror has focal length 10 cm. A candle stands 30 cm in front of it. How far from the mirror is the image, and can a screen catch it?",
        steps: [
          "Given: \\(u = -30\\) cm, \\(f = -10\\) cm.",
          "\\(\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = -\\frac{1}{10} + \\frac{1}{30} = \\frac{-3 + 1}{30} = -\\frac{1}{15}\\).",
          "\\(v = -15\\) cm: in front of the mirror.",
        ],
        answer: "15 cm in front of the mirror; real, so a screen can catch it",
      },
      practiceSet: [
        { prompt: "The radius of curvature of a convex mirror is 44 cm. Write its focal length with its sign.", answer: "f = +22 cm" },
        { prompt: "What sign does the object distance u carry in the New Cartesian sign convention?", answer: "Always negative" },
        { prompt: "A mirror question gives v = -20 cm. Where is the image, and is it real or virtual?", answer: "20 cm in front of the mirror; real" },
      ],
      pyqExampleId: "1e7faece-11b7-4c81-82b2-ece193e5eaef",
      traps: [
        {
          title: "Forgetting the minus sign on u",
          body: "Writing u as positive puts the object behind the mirror. Every answer after that is wrong. Write u with its minus sign in the Given line, before anything else.",
        },
        {
          title: "Concave f left positive",
          body: "The focus of a concave mirror lies on the object's side, which makes f negative; a convex mirror's focus lies behind it, so f is positive. Fix this sign before substituting.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtslr-mirror-magnify",
      name: "Magnification: size and nature of the image",
      intuition:
        "Magnification compares the image's height with the object's height. Its sign tells you whether the image stands upright or upside down: a minus means upside down, so real; a plus means upright, so virtual.",
      definition:
        "- **Magnification (m):** the height of the image divided by the height of the object.\n" +
        "- For a mirror it also equals **minus** the image distance divided by the object distance.\n" +
        "- **m negative:** image **real and inverted**. **m positive:** image **virtual and erect**.\n" +
        "- Size of m **more than 1:** enlarged. **Equal to 1:** same size. **Less than 1:** diminished.\n" +
        "- If the object's height is not given, say the size as a number of times: an image with m = +0.4 is 0.4 times the object.\n" +
        "- A plane mirror has m = +1. A convex mirror always gives m positive and less than 1.",
      formula: {
        label: "Magnification by a mirror",
        latex: "m = \\frac{h'}{h} = -\\frac{v}{u}",
      },
      authoredExample: {
        prompt: "An object is 20 cm in front of a convex mirror of focal length 20 cm. Find the position, nature and size of the image.",
        steps: [
          "Given: \\(u = -20\\) cm, \\(f = +20\\) cm (convex).",
          "\\(\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{20} + \\frac{1}{20} = \\frac{2}{20} = \\frac{1}{10}\\), so \\(v = +10\\) cm.",
          "\\(m = -\\frac{v}{u} = -\\frac{10}{-20} = +0.5\\).",
          "v positive: behind the mirror. m positive and less than 1: erect and diminished.",
        ],
        answer: "10 cm behind the mirror; virtual, erect and half the size of the object",
      },
      selfCheckExample: {
        prompt: "A man holds his face 6 cm from a concave shaving mirror whose focal length is 12 cm. Where is the image, and what is the magnification?",
        steps: [
          "Given: \\(u = -6\\) cm, \\(f = -12\\) cm.",
          "\\(\\frac{1}{v} = -\\frac{1}{12} + \\frac{1}{6} = \\frac{-1 + 2}{12} = \\frac{1}{12}\\), so \\(v = +12\\) cm.",
          "\\(m = -\\frac{v}{u} = -\\frac{12}{-6} = +2\\).",
        ],
        answer: "12 cm behind the mirror; m = +2, virtual, erect and twice the size of the face",
      },
      practiceSet: [
        { prompt: "A mirror gives m = -1. Describe the image.", answer: "Real, inverted and the same size as the object" },
        { prompt: "A mirror gives m = +0.25. Describe the image.", answer: "Virtual, erect and one quarter the size of the object" },
        { prompt: "What is the magnification produced by a plane mirror?", answer: "+1: erect and the same size" },
      ],
      pyqExampleId: "564746a0-940c-4f38-96ae-04e23af16a18",
      traps: [
        {
          title: "Dropping the minus in m = -v/u",
          body: "For a mirror the minus sign is part of the formula. Leave it out and a real image comes out erect on paper.",
        },
        {
          title: "Position given, nature and size left out",
          body: "\"Find the position, nature and size\" is three answers. State where the image is (in front of or behind the mirror, how far), whether it is real or virtual and erect or inverted, and its size or magnification.",
        },
      ],
    },
  ],
};
