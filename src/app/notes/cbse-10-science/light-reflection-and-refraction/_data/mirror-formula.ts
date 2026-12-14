import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LR_MIRROR_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Mirror Formula and Magnification",
  title: "Mirror Formula and Magnification",
  oneLineDefinition:
    "With every distance measured from the pole and given a sign by the New Cartesian convention, the object distance, image distance and focal length of a spherical mirror obey 1/v + 1/u = 1/f, and the magnification is m = h'/h = -v/u.",
  whyItMatters:
    "33 questions, twenty-five of them from the board papers. A mirror-formula problem was set every year from 2023 to 2026: find where the image is, or where to place the object or the screen, then the image's size and nature. Most lost marks are a wrong sign put in at the start.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslr-mirror-formula",
      name: "The New Cartesian sign convention and the mirror formula",
      intuition:
        "Put the pole at the origin of a graph and let the light travel from left to right. Anything measured in the direction the light travels is positive, anything against it negative, so the object in front of a mirror always has a negative distance.",
      definition:
        "- **New Cartesian sign convention:** the object is placed to the **left** of the mirror; all distances are measured **from the pole**.\n" +
        "- Distances in the **direction of incident light** (to the right) are **positive**; against it (to the left) **negative**. Heights **above** the principal axis are **positive**, below **negative**.\n" +
        "- So the **object distance u is always negative**. A **concave** mirror has **f negative**; a **convex** mirror has **f positive**.\n" +
        "- **Image distance:** v **negative** means the image is **in front** of the mirror (real); v **positive** means **behind** it (virtual).\n" +
        "- **Mirror formula:** \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\). Put the signs in **before** solving, then read the sign of the answer.\n" +
        "- A convex mirror always gives v positive: for the object at infinity, f and v are both positive.",
      formula: {
        label: "Mirror formula",
        latex: "\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}",
      },
      authoredExample: {
        prompt: "An object is placed 30 cm in front of a concave mirror of focal length 20 cm. Find the position of the image.",
        steps: [
          "Concave mirror: \\(f = -20\\) cm. Object in front: \\(u = -30\\) cm.",
          "\\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u} = -\\dfrac{1}{20} + \\dfrac{1}{30} = \\dfrac{-3 + 2}{60} = -\\dfrac{1}{60}\\).",
          "\\(v = -60\\) cm: the image is 60 cm in front of the mirror, so it is real and inverted.",
        ],
        answer: "60 cm in front of the mirror (v = −60 cm); real and inverted",
      },
      selfCheckExample: {
        prompt: "An object is placed 10 cm from a convex mirror of focal length 15 cm. Find the position of the image.",
        steps: [
          "Convex mirror: \\(f = +15\\) cm; \\(u = -10\\) cm.",
          "\\(\\dfrac{1}{v} = \\dfrac{1}{15} + \\dfrac{1}{10} = \\dfrac{2 + 3}{30} = \\dfrac{1}{6}\\).",
          "\\(v = +6\\) cm: behind the mirror, virtual and erect.",
        ],
        answer: "6 cm behind the mirror (v = +6 cm)",
      },
      practiceSet: [
        { prompt: "An object is 30 cm from a concave mirror and its real image is 60 cm in front of the mirror. Find f.", answer: "−20 cm" },
        { prompt: "Find the focal length of a convex mirror of radius of curvature 32 cm.", answer: "+16 cm" },
        { prompt: "A convex mirror of focal length f has a candle flame at distance f in front of it. Where is the image?", answer: "Behind the mirror at f/2" },
        { prompt: "A rear-view mirror has f = 2.0 m and a car is 8.0 m away. Where is the image?", answer: "1.6 m behind the mirror" },
      ],
      pyqExampleId: "8eb4ae00-982c-4a87-a096-3e7218f29cae",
      traps: [
        {
          title: "Forgetting that u is negative",
          body: "The object is always in front of the mirror, so u is negative in every problem; put the minus sign in before solving.",
        },
        {
          title: "A negative focal length for a convex mirror",
          body: "A convex mirror's focus is behind it, so f is positive; for an object at infinity both f and v are positive (board 2023).",
        },
        {
          title: "Taking the convex image at f",
          body: "With the object at distance f from a convex mirror, 1/v = 2/f, so the image is at f/2 behind the mirror (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctslr-mirror-magnification",
      name: "Magnification",
      intuition:
        "Magnification is the image's height divided by the object's height. Its size tells you how big the image is, and its sign tells you which way up it is.",
      definition:
        "- **Magnification** \\(m = \\dfrac{h'}{h} = -\\dfrac{v}{u}\\), where h is the object height and h' the image height.\n" +
        "- **m negative:** the image is **real and inverted**. **m positive:** the image is **virtual and erect**.\n" +
        "- **|m| > 1:** enlarged; **|m| = 1:** same size; **|m| < 1:** diminished.\n" +
        "- A **plane mirror** has m = +1: the image is erect and the same size.\n" +
        "- A **convex** mirror always gives a **positive m less than 1**. So m = +3 (erect and enlarged) means a **concave** mirror with the object between P and F.\n" +
        "- m negative and greater than 1 in size (say −2) means a concave mirror with the object between F and C.\n" +
        "- m = −1 means the object and the image are both at C, so v = u.",
      formula: {
        label: "Magnification by a mirror",
        latex: "m = \\dfrac{h'}{h} = -\\dfrac{v}{u}",
      },
      authoredExample: {
        prompt: "An object 4.0 cm tall is placed 25.0 cm in front of a concave mirror of focal length 15.0 cm. Where should a screen be placed to get a sharp image, and how tall is the image?",
        steps: [
          "\\(f = -15\\) cm, \\(u = -25\\) cm.",
          "\\(\\dfrac{1}{v} = -\\dfrac{1}{15} + \\dfrac{1}{25} = \\dfrac{-5 + 3}{75} = -\\dfrac{2}{75}\\), so \\(v = -37.5\\) cm.",
          "\\(m = -\\dfrac{v}{u} = -\\dfrac{-37.5}{-25} = -1.5\\).",
          "\\(h' = m \\times h = -1.5 \\times 4.0 = -6.0\\) cm.",
        ],
        answer: "Screen 37.5 cm in front of the mirror; image 6.0 cm tall, real, inverted and enlarged",
      },
      selfCheckExample: {
        prompt: "A concave mirror forms a real image three times the size of the object placed 10 cm in front of it. Where is the image?",
        steps: [
          "Real image, so m = −3; \\(u = -10\\) cm.",
          "\\(v = -m \\times u = 3 \\times (-10) = -30\\) cm.",
        ],
        answer: "30 cm in front of the mirror",
      },
      practiceSet: [
        { prompt: "The magnification produced by a plane mirror is +1. What does this mean?", answer: "The image is erect (virtual) and the same size as the object" },
        { prompt: "A mirror gives m = +3. Name the mirror and where the object is.", answer: "Concave mirror, object between P and F" },
        { prompt: "A concave mirror of R = 60 cm gives m = +2. Find u.", answer: "−15 cm" },
        { prompt: "A mirror forms a real image with m = −1 at 30 cm. Where is the object?", answer: "30 cm in front of the mirror, at C" },
      ],
      pyqExampleId: "4a8ef3a2-4393-4db1-a3c5-2aee6239aebc",
      traps: [
        {
          title: "Reading m = +2 as a real image",
          body: "A positive m means virtual and erect. For m = +2 with a concave mirror of f = −30 cm, v = −2u gives u = −15 cm, inside F (board 2023).",
        },
        {
          title: "Using a convex mirror for a large real image",
          body: "Negative magnification greater than one needs a concave mirror forming a real image; a convex mirror never gives a real image (board 2026).",
        },
      ],
    },
  ],
};
