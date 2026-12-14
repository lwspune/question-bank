import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_RO_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Lenses: Curved Surfaces, Lens Formula and Power",
  title: "Lenses: Curved Surfaces, Lens Formula and Power",
  oneLineDefinition:
    "Refraction at a single curved surface, the thin lens formula and magnification, the lens maker's formula, and the power of lenses alone and in contact.",
  whyItMatters:
    "This page has 10 questions, four of them in 2024. Four use the lens formula: a focal length from an image's size, a graph of v against u, and (twice) what a half-covered lens does. Three use the lens maker's formula: a refractive index, a lens in a liquid of its own index, and how power depends on μ. Two are on power, and one images a point through a single curved surface.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpro-surface",
      name: "Refraction at a single curved surface",
      intuition:
        "A curved boundary between two media bends light by an amount that depends on both refractive indices and on how sharply the surface curves. A lens is just two such surfaces close together.",
      definition:
        "- \\(\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}\\): light goes from medium \\(n_1\\) into \\(n_2\\).\n" +
        "- Distances from the pole, positive along the incident light. R is positive if the centre of curvature is on the side the light goes towards.\n" +
        "- A negative v means a virtual image on the incident side.\n" +
        "- A flat surface (R infinite) gives the apparent-depth result \\(v = \\dfrac{n_2}{n_1}u\\).",
      formula: {
        label: "Curved surface",
        latex: "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}",
      },
      authoredExample: {
        prompt: "An object in air is 30 cm from a convex glass surface (n = 1.5, R = +10 cm). Find the image.",
        steps: [
          "\\(\\dfrac{1.5}{v} - \\dfrac{1}{-30} = \\dfrac{0.5}{10}\\), so \\(\\dfrac{1.5}{v} = 0.05 - 0.0333 = 0.0167\\).",
          "\\(v = 90\\) cm, positive: a real image 90 cm inside the glass.",
        ],
        answer: "Real image 90 cm inside the glass",
      },
      selfCheckExample: {
        prompt: "In the surface formula, what does a negative image distance tell you?",
        steps: ["v is measured against the direction of the light, so the image is on the incident side."],
        answer: "The image is virtual, on the same side as the object",
      },
      practiceSet: [
        { prompt: "What does the surface formula become when R is infinite?", answer: "The flat-surface (apparent depth) formula" },
        { prompt: "Light goes from air into glass. Which index is n₁?", answer: "That of air, 1" },
      ],
      pyqExampleId: "7e79b918-34f2-4885-bdf2-0883397e0d39",
      traps: [
        {
          title: "The sign of R follows the centre of curvature",
          body: "R is positive when the centre lies on the side the light travels to. A surface hollow towards the incoming light has negative R, which changes the answer completely.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpro-lens-formula",
      name: "The thin lens formula and magnification",
      intuition:
        "A convex lens brings light together and a concave lens spreads it out. Where the image forms follows from one formula. Every part of a lens forms a whole image, so covering part of a lens only dims the image.",
      definition:
        "- **Lens formula**: \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\); f positive for convex, negative for concave; a real object has negative u.\n" +
        "- Magnification \\(m = \\dfrac{v}{u} = \\dfrac{h_i}{h_o}\\); negative m means real and inverted.\n" +
        "- Convex lens: object beyond f gives a real image; at 2f, a same-size image at 2f; inside f, a virtual magnified image. As a real object moves from infinity towards f, the real image moves from f out to infinity.\n" +
        "- Concave lens: always virtual, erect and diminished.\n" +
        "- Covering part of a lens: the FULL image still forms, with less light, so it is dimmer.",
      formula: {
        label: "Lens formula",
        latex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{v}{u}",
      },
      authoredExample: {
        prompt: "An object is 30 cm from a convex lens of focal length 20 cm. Find the image position and magnification.",
        steps: [
          "\\(u = -30\\): \\(\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{30} = \\dfrac{1}{60}\\), so \\(v = 60\\) cm.",
          "\\(m = \\dfrac{v}{u} = \\dfrac{60}{-30} = -2\\): real, inverted, twice the size.",
        ],
        answer: "60 cm behind the lens, m = −2",
      },
      selfCheckExample: {
        prompt: "Where is the image when an object sits 2f from a convex lens?",
        steps: ["\\(u = -2f\\): \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{2f} = \\dfrac{1}{2f}\\)."],
        answer: "At 2f on the other side, same size, inverted",
      },
      practiceSet: [
        { prompt: "The upper half of a convex lens is blackened. What happens to the image?", answer: "The full image forms, but dimmer" },
        { prompt: "What kind of image does a concave lens give of a real object?", answer: "Virtual, erect, diminished" },
        { prompt: "An object is placed inside the focal length of a convex lens. What kind of image forms?", answer: "Virtual, erect and magnified" },
        { prompt: "A real image is 3 times the object's size and inverted. What is m?", answer: "−3" },
      ],
      pyqExampleId: "b52d90d2-3980-44e4-b54b-a73a3cc65bef",
      traps: [
        {
          title: "Half a lens still makes the whole image",
          body: "Rays from every point of the object pass through the uncovered part. Only the brightness falls; nothing is cut off the image.",
        },
        {
          title: "A real image from a convex lens is inverted",
          body: "A real image half the object's size has m negative, so v/u = −1/2, not +1/2. Using the wrong sign gives a virtual image and a wrong f.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpro-lens-maker",
      name: "The lens maker's formula",
      intuition:
        "How strongly a lens bends light depends on how curved its faces are and on how much its material differs from what surrounds it. In a liquid of the same refractive index the lens stops bending light at all.",
      definition:
        "- \\(\\dfrac{1}{f} = \\left(\\dfrac{n_{\\text{lens}}}{n_{\\text{medium}}} - 1\\right)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\); in air the first bracket is \\((n - 1)\\).\n" +
        "- Biconvex with equal radii R: \\(\\dfrac{1}{f} = \\dfrac{2(n - 1)}{R}\\). Plano-convex: \\(\\dfrac{1}{f} = \\dfrac{n - 1}{R}\\).\n" +
        "- For fixed radii, power \\(P \\propto (n - 1)\\).\n" +
        "- In a medium of the same index, f becomes infinite: the lens acts like a flat plate.\n" +
        "- In a denser medium than the lens, a convex lens DIVERGES light.",
      formula: {
        label: "Lens maker's formula",
        latex: "\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
      },
      authoredExample: {
        prompt: "A biconvex lens has both radii 20 cm and n = 1.5. Find its focal length.",
        steps: ["\\(\\dfrac{1}{f} = 0.5\\left(\\dfrac{1}{20} + \\dfrac{1}{20}\\right) = \\dfrac{1}{20}\\), so \\(f = 20\\) cm."],
        answer: "20 cm",
      },
      selfCheckExample: {
        prompt: "That lens (n = 1.5) is put in water (n = 4/3). By what factor does its focal length change?",
        steps: [
          "In air the first bracket is 0.5; in water it is \\(\\dfrac{1.5}{4/3} - 1 = 0.125\\).",
          "So 1/f is 4 times smaller: f is 4 times longer.",
        ],
        answer: "4 times longer",
      },
      practiceSet: [
        { prompt: "What happens to a convex lens placed in a liquid of the same refractive index?", answer: "Its focal length becomes infinite" },
        { prompt: "A plano-convex lens of n = 1.5 has R = 15 cm. Find f.", answer: "30 cm" },
        { prompt: "For fixed radii, how does the power of a lens depend on n?", answer: "P is proportional to (n − 1)" },
      ],
      pyqExampleId: "db5fd686-5e78-4459-be49-b396c435f6a9",
      traps: [
        {
          title: "(n − 1), not n",
          body: "Power grows with (n − 1). An option proportional to n or n² is wrong.",
        },
        {
          title: "A plano-convex lens has one curved face",
          body: "For the flat face \\(1/R = 0\\), so \\(1/f = (n - 1)/R\\). Using the biconvex 2/R doubles the power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpro-power",
      name: "Power of a lens and lenses in contact",
      intuition:
        "Power says how strongly a lens bends light: a short focal length bends sharply, so high power. Converging lenses have positive power, diverging lenses negative, and thin lenses in contact simply add their powers.",
      definition:
        "- \\(P = \\dfrac{1}{f}\\), f in METRES; unit the dioptre (D = m⁻¹).\n" +
        "- Convex lens: P positive. Concave lens: P negative.\n" +
        "- Larger focal length means smaller power.\n" +
        "- Thin lenses in contact: \\(P = P_1 + P_2 + \\dots\\), so \\(\\dfrac{1}{f} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}\\), with signs.",
      formula: {
        label: "Power",
        latex: "P = \\frac{1}{f\\ (\\text{m})}, \\qquad P = P_1 + P_2",
      },
      authoredExample: {
        prompt: "Lenses of +4 D and −1.5 D are put in contact. Find the combined power and focal length.",
        steps: ["\\(P = 4 - 1.5 = 2.5\\) D; \\(f = \\dfrac{1}{2.5} = 0.4\\) m = 40 cm, converging."],
        answer: "+2.5 D, 40 cm",
      },
      selfCheckExample: {
        prompt: "Find the power of a convex lens of focal length 20 cm.",
        steps: ["\\(P = \\dfrac{1}{0.2} = +5\\) D."],
        answer: "+5 D",
      },
      practiceSet: [
        { prompt: "What is the sign of the power of a concave lens?", answer: "Negative" },
        { prompt: "What is the SI unit of power of a lens?", answer: "The dioptre (m⁻¹)" },
        { prompt: "A +2 D lens and a −2 D lens are in contact. What is the combination?", answer: "Zero power, like a flat plate" },
      ],
      pyqExampleId: "decac1d0-cf86-4927-a6fa-f1b19a5a238b",
      traps: [
        {
          title: "Focal length in metres",
          body: "25 cm is 0.25 m, so P = 1/0.25 = 4 D, not 1/25. The dioptre is per METRE.",
        },
        {
          title: "Concave means negative power",
          body: "A diverging lens of focal length 40 cm has P = −2.5 D. The magnitude alone is a trap option.",
        },
      ],
    },
  ],
};
