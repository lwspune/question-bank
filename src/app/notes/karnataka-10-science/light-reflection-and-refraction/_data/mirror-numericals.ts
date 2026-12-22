import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LR_MIRROR_NUMERICALS_NOTE: SubtopicNote = {
  subtopicName: "Mirror Formula and Magnification",
  title: "Mirror Formula and Magnification: Solving Numericals",
  oneLineDefinition:
    "With every distance measured from the pole and signed by the New Cartesian convention, 1/v + 1/u = 1/f gives the image distance and m = h′/h = −v/u gives its size and whether it is real or virtual.",
  whyItMatters:
    "2 questions, both in 2025, as a question and its OR: a concave mirror with a screen (find R, where the screen goes, and the image size) and a convex mirror with a candle (find f, the image position, nature and size).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktslr-concave-numerical",
      name: "Concave mirror numericals",
      intuition:
        "Put the pole at zero on a number line with light coming from the left. The object is on the left, so u is negative, and a concave mirror's focus is also on the left, so f is negative. Fix the signs first; the formula does the rest.",
      definition:
        "- Measure every distance **from the pole P**. The object is on the left, so **u is negative**.\n" +
        "- Distances along the incident light (behind the mirror) are **positive**; distances in front of the mirror are **negative**. Heights above the axis are positive.\n" +
        "- **Concave mirror: f is negative.** \\(R = 2f\\), so \\(f = R/2\\).\n" +
        "- **v negative:** the image is in front of the mirror, **real**, and can be caught on a screen.\n" +
        "- **m negative:** real and inverted. The size of m says how many times larger or smaller.\n" +
        "- Board layout: Given (with signs), Formula, Substitution, Answer with unit, then the nature of the image in words.",
      formula: {
        label: "Mirror formula and magnification",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{h'}{h} = -\\frac{v}{u}",
        symbols: [
          { symbol: "\\(u, v\\)", meaning: "object and image distances from the pole" },
          { symbol: "\\(f\\)", meaning: "focal length, half the radius of curvature" },
          { symbol: "\\(h, h'\\)", meaning: "heights of the object and the image" },
        ],
      },
      authoredExample: {
        prompt: "An object 3 cm tall is placed 25 cm in front of a concave mirror of focal length 15 cm. Find where a screen must be placed to get a sharp image, and the size and nature of the image.",
        steps: [
          "Given: \\(h = +3\\) cm, \\(u = -25\\) cm, \\(f = -15\\) cm.",
          "Formula: \\(\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}\\).",
          "Substitution: \\(\\frac{1}{v} = -\\frac{1}{15} + \\frac{1}{25} = \\frac{-5 + 3}{75} = -\\frac{2}{75}\\), so \\(v = -37.5\\) cm.",
          "\\(m = -\\frac{v}{u} = -\\frac{-37.5}{-25} = -1.5\\), so \\(h' = m \\times h = -1.5 \\times 3 = -4.5\\) cm.",
          "v is negative: the screen goes 37.5 cm in front of the mirror.",
        ],
        answer: "Screen 37.5 cm in front of the mirror; image 4.5 cm tall, real, inverted and enlarged",
      },
      selfCheckExample: {
        prompt: "A concave mirror has a focal length of 8 cm. An object is placed 24 cm in front of it. Find the image distance and the magnification.",
        steps: [
          "Given: \\(u = -24\\) cm, \\(f = -8\\) cm.",
          "\\(\\frac{1}{v} = -\\frac{1}{8} + \\frac{1}{24} = \\frac{-3 + 1}{24} = -\\frac{1}{12}\\), so \\(v = -12\\) cm.",
          "\\(m = -\\frac{v}{u} = -\\frac{-12}{-24} = -0.5\\).",
        ],
        answer: "12 cm in front of the mirror; m = −0.5, real, inverted, half the size",
      },
      practiceSet: [
        { prompt: "A concave mirror has a radius of curvature of 50 cm. Write its focal length with its sign.", answer: "f = −25 cm" },
        { prompt: "A mirror numerical gives v = −30 cm. Is the image real or virtual?", answer: "Real: it is in front of the mirror" },
        { prompt: "What does a magnification of −3 tell you about the image?", answer: "It is real, inverted and three times the size of the object" },
      ],
      pyqExampleId: "42158936-dd51-4471-8975-6f1e2f3ad570",
      traps: [
        {
          title: "u written as positive",
          body: "The object always stands in front of the mirror, so u carries a minus sign. Dropping it puts the object behind the mirror and every later step goes wrong.",
        },
        {
          title: "Focal length doubled instead of halved",
          body: "R = 2f, so f = R/2. When R is given, halve it; when f is given and R is asked, double it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktslr-convex-numerical",
      name: "Convex mirror numericals",
      intuition:
        "A convex mirror's focus is behind it, so f is positive. Whatever you do with the object, the image comes out behind the mirror, upright and smaller, and the numbers will say so: v positive and m between 0 and 1.",
      definition:
        "- **Convex mirror: f is positive** (the focus is behind the mirror).\n" +
        "- The object is still in front, so **u is negative**.\n" +
        "- The answer always has **v positive** (image behind the mirror, **virtual**) and **m positive and less than 1** (erect and diminished).\n" +
        "- If your answer gives a negative v for a convex mirror, a sign went wrong: check f.",
      formula: {
        label: "For a convex mirror",
        latex: "f = +\\frac{R}{2}, \\qquad \\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}, \\qquad h' = m \\times h",
      },
      authoredExample: {
        prompt: "A convex mirror has a radius of curvature of 40 cm. An object 6 cm tall is placed 60 cm in front of it. Find the focal length, the position and nature of the image, and its size.",
        steps: [
          "\\(f = +\\frac{R}{2} = +\\frac{40}{2} = +20\\) cm.",
          "Given: \\(u = -60\\) cm, \\(h = +6\\) cm.",
          "\\(\\frac{1}{v} = \\frac{1}{20} + \\frac{1}{60} = \\frac{3 + 1}{60} = \\frac{1}{15}\\), so \\(v = +15\\) cm.",
          "\\(m = -\\frac{v}{u} = -\\frac{15}{-60} = 0.25\\), so \\(h' = 0.25 \\times 6 = 1.5\\) cm.",
        ],
        answer: "f = +20 cm; image 15 cm behind the mirror, virtual, erect, diminished, 1.5 cm tall",
      },
      selfCheckExample: {
        prompt: "A convex mirror of focal length 12 cm has an object 12 cm in front of it. Where is the image?",
        steps: [
          "Given: \\(f = +12\\) cm, \\(u = -12\\) cm.",
          "\\(\\frac{1}{v} = \\frac{1}{12} + \\frac{1}{12} = \\frac{2}{12} = \\frac{1}{6}\\), so \\(v = +6\\) cm.",
          "\\(m = -\\frac{6}{-12} = +0.5\\).",
        ],
        answer: "6 cm behind the mirror; virtual, erect, half the size",
      },
      practiceSet: [
        { prompt: "A convex mirror has a radius of curvature of 30 cm. Write its focal length with its sign.", answer: "f = +15 cm" },
        { prompt: "A convex mirror gives v = +8 cm. Where is the image, and is it real or virtual?", answer: "8 cm behind the mirror; virtual" },
        { prompt: "Can a convex mirror ever give a magnification larger than 1?", answer: "No: its image is always diminished" },
      ],
      pyqExampleId: "44b3a500-4ec9-4343-a316-f393129dec03",
      traps: [
        {
          title: "f taken as negative for a convex mirror",
          body: "Only the concave mirror has a negative f. The convex mirror's focus lies behind it, on the positive side.",
        },
        {
          title: "Image size given without the nature",
          body: "These questions ask position, nature and size. Write all three: the distance with the side of the mirror, the words virtual, erect and diminished, and the height with its unit.",
        },
      ],
    },
  ],
};
