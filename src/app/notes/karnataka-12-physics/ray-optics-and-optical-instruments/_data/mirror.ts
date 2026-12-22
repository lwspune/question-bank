import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_RO_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Reflection by Spherical Mirrors",
  title: "Sign Convention and the Mirror Equation",
  oneLineDefinition:
    "Under the Cartesian sign convention every distance is measured from the pole and is positive along the incident light; a spherical mirror has f = R/2 and obeys 1/v + 1/u = 1/f, which the board asks you to derive from two pairs of similar triangles.",
  whyItMatters:
    "4 questions: one from 2024, one from 2025 and two from 2026. The Cartesian sign conventions were asked twice for 3 marks (2024 and the April 2026 paper), the relation between f and R with the sign of a convex mirror's focal length for 2 marks (2025), and the derivation of the mirror equation for a concave mirror for 5 marks (March 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapro-sign-rule",
      name: "Cartesian sign convention and focal length",
      intuition:
        "Put the mirror at the origin of a graph, with the light coming in from the left along the x-axis. Then every distance is just a coordinate: to the right of the pole it is positive, to the left negative, above the axis positive, below it negative. One fixed rule like this lets a single formula work for every mirror and every position of the object.",
      definition:
        "- **Rule 1:** all distances are measured from the **pole** of the mirror.\n" +
        "- **Rule 2:** distances measured in the **same direction as the incident light** are positive; distances measured against it are negative. The object is placed on the left, so the light travels left to right and u is always negative for a real object.\n" +
        "- **Rule 3:** heights measured **upwards**, perpendicular to the principal axis, are positive; heights measured downwards are negative.\n" +
        "- **Focal length:** for paraxial rays the focus lies midway between the pole and the centre of curvature, so \\(f = \\dfrac{R}{2}\\).\n" +
        "- **Signs that follow:** a **concave** mirror has its focus in front, against the incident light, so f and R are **negative**; a **convex** mirror has its focus behind, so f and R are **positive**.",
      formula: {
        label: "Focal length of a spherical mirror",
        latex: "f = \\frac{R}{2}",
        symbols: [
          { symbol: "\\(f\\)", meaning: "focal length, measured from the pole" },
          { symbol: "\\(R\\)", meaning: "radius of curvature, measured from the pole" },
        ],
      },
      authoredExample: {
        prompt: "A convex mirror has a radius of curvature of 36 cm. An object 5 mm tall stands upright 24 cm in front of it. Write u, R, f and the object height h with their signs.",
        steps: [
          "The object is in front of the mirror, against the incident light: \\(u = -24\\) cm.",
          "The centre of curvature of a convex mirror lies behind it, along the incident light: \\(R = +36\\) cm.",
          "\\(f = \\dfrac{R}{2} = \\dfrac{+36}{2} = +18\\) cm.",
          "The object stands upwards from the axis: \\(h = +5\\) mm.",
        ],
        answer: "u = −24 cm, R = +36 cm, f = +18 cm, h = +5 mm",
      },
      selfCheckExample: {
        prompt: "A concave mirror has a radius of curvature of 70 cm. Write its focal length with its sign.",
        steps: ["The focus is in front of the mirror, so \\(f = \\dfrac{R}{2} = \\dfrac{-70}{2} = -35\\) cm."],
        answer: "−35 cm",
      },
      practiceSet: [
        { prompt: "An image forms 40 cm behind a spherical mirror. What is the sign of the image distance v?", answer: "Positive: v = +40 cm, measured along the incident light" },
        { prompt: "An upright object gives an inverted image 3 cm tall. Write the image height with its sign.", answer: "−3 cm (measured downwards from the axis)" },
        { prompt: "Why is the focal length of a concave mirror taken as negative?", answer: "Its focus lies in front of the mirror, against the direction of the incident light" },
      ],
      pyqExampleId: "af5d623b-752e-4e35-842d-dbff5d519d5a",
      traps: [
        {
          title: "Measuring from the centre of curvature",
          body: "Every distance (u, v, f and R) is measured from the POLE, not from the centre of curvature or the focus.",
        },
        {
          title: "Convex mirror, negative f",
          body: "The focus of a convex mirror is behind it, along the incident light, so its focal length is POSITIVE. The 2025 paper asked exactly this sign.",
        },
        {
          title: "Only the distance rules",
          body: "A 3-mark answer needs all three rules: distances from the pole, the sign of distances along and against the incident light, and the sign of heights above and below the axis. Leaving out the height rule costs a mark.",
        },
        {
          title: "f = 2R",
          body: "The focus is halfway to the centre of curvature: f = R/2, so R = 2f.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapro-mirror-derivation",
      name: "Deriving the mirror equation",
      intuition:
        "Two rays from the tip of the object are enough to find its image: one that comes in parallel and goes out through the focus, and one that hits the pole and bounces off at an equal angle. Where they meet, the image sits. The two rays make two pairs of similar triangles, and setting their ratios equal gives one equation linking u, v and f.",
      definition:
        "**Board derivation** (object AB on the axis in front of a concave mirror with pole P, focus F and centre C; real image A'B'):\n" +
        "- Ray diagram: a ray from A parallel to the axis meets the mirror at M and reflects through F; a ray from A to the pole P reflects at an equal angle. They meet at A'.\n" +
        "- For paraxial rays MP can be taken as a straight line perpendicular to the axis, so \\(MP = AB\\).\n" +
        "- Triangles A'B'F and MPF are similar: \\(\\dfrac{B'A'}{BA} = \\dfrac{B'A'}{PM} = \\dfrac{B'F}{FP}\\) ... (1)\n" +
        "- Triangles A'B'P and ABP are similar (equal angles of incidence and reflection at P): \\(\\dfrac{B'A'}{BA} = \\dfrac{B'P}{BP}\\) ... (2)\n" +
        "- From (1) and (2), with \\(B'F = B'P - FP\\): \\(\\dfrac{B'P - FP}{FP} = \\dfrac{B'P}{BP}\\).\n" +
        "- Sign convention: \\(B'P = -v\\), \\(FP = -f\\), \\(BP = -u\\). Then \\(\\dfrac{-v + f}{-f} = \\dfrac{-v}{-u}\\), that is \\(\\dfrac{v - f}{f} = \\dfrac{v}{u}\\).\n" +
        "- Dividing by v and rearranging: \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\).\n" +
        "- **Magnification:** \\(m = \\dfrac{h'}{h} = -\\dfrac{v}{u}\\). Negative m: real and inverted; positive m: virtual and erect.",
      formula: {
        label: "Mirror equation and magnification",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{h'}{h} = -\\frac{v}{u}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "object distance from the pole" },
          { symbol: "\\(v\\)", meaning: "image distance from the pole" },
          { symbol: "\\(m\\)", meaning: "linear magnification" },
        ],
      },
      authoredExample: {
        prompt: "An object is placed 20 cm in front of a concave mirror of focal length 12 cm. Find the position and nature of the image and the magnification.",
        steps: [
          "Given: \\(u = -20\\) cm, \\(f = -12\\) cm.",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = -\\dfrac{1}{12} + \\dfrac{1}{20} = \\dfrac{-5 + 3}{60} = -\\dfrac{1}{30}\\), so \\(v = -30\\) cm.",
          "Magnification: \\(m = -\\dfrac{v}{u} = -\\dfrac{-30}{-20} = -1.5\\).",
        ],
        answer: "30 cm in front of the mirror; real, inverted and 1.5 times the size of the object",
      },
      selfCheckExample: {
        prompt: "An object is placed 10 cm in front of a concave mirror whose radius of curvature is 40 cm. Find the image distance and the magnification.",
        steps: [
          "\\(f = \\dfrac{R}{2} = -20\\) cm, \\(u = -10\\) cm.",
          "\\(\\dfrac{1}{v} = -\\dfrac{1}{20} + \\dfrac{1}{10} = \\dfrac{1}{20}\\), so \\(v = +20\\) cm.",
          "\\(m = -\\dfrac{v}{u} = -\\dfrac{20}{-10} = +2\\).",
        ],
        answer: "20 cm behind the mirror; virtual, erect, twice the size",
      },
      practiceSet: [
        { prompt: "Name the two pairs of similar triangles used in deriving the mirror equation for a concave mirror.", answer: "A'B'F and MPF; A'B'P and ABP" },
        { prompt: "In the derivation, why may MP be treated as a straight line perpendicular to the principal axis?", answer: "The rays are paraxial (the mirror has a small aperture), so the curved part near P is nearly flat" },
        { prompt: "An object sits at the centre of curvature of a concave mirror. Where is its image?", answer: "At the centre of curvature itself (v = u = 2f): real, inverted, the same size" },
      ],
      pyqExampleId: "a7f4bd37-ec19-4433-a81b-e8e371c4bcf6",
      traps: [
        {
          title: "Signs put in too early",
          body: "Write the triangle ratios with plain lengths (B'P, FP, BP) first, and only then put B'P = −v, FP = −f, BP = −u. Signs put in at both stages give a wrong equation.",
        },
        {
          title: "No ray diagram",
          body: "The derivation carries marks for a labelled ray diagram: pole P, focus F, centre C, point M, object AB and image A'B'. Draw it before the steps.",
        },
        {
          title: "Paraxial condition left out",
          body: "MP = AB holds only for rays close to the axis. Say 'for paraxial rays' at that step; the examiner looks for it.",
        },
        {
          title: "m = v/u for a mirror",
          body: "For a mirror m = −v/u. The form m = v/u belongs to a lens. With the wrong one a real image comes out erect.",
        },
      ],
    },
  ],
};
