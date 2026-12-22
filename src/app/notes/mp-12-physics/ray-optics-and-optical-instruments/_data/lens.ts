import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_RO_LENS_NOTE: SubtopicNote = {
  subtopicName: "Refraction at Spherical Surfaces and by Lenses",
  title: "Spherical Surfaces, the Lens Maker's Formula and Power",
  oneLineDefinition:
    "Refraction at one curved surface gives n₂/v − n₁/u = (n₂ − n₁)/R; two such surfaces make a thin lens with 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂) and 1/v − 1/u = 1/f, and its power P = 1/f in dioptre adds up for lenses in contact.",
  whyItMatters:
    "11 questions, the biggest page: five from 2023, one from 2024, two from 2025 and three from 2026. The derivations are the lens maker's formula (2023, 2025), the focal length or power of thin lenses in contact (2024, 2026) and refraction at a convex surface (2026). The numericals find the refractive index from the radii and focal length (2023), a lens's focal length in water (2023), and power from focal length or focal length from power (2025, 2026). 2023 also asked what conjugate foci are and the unit of power.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppro-curved-surface",
      name: "Refraction at a single spherical surface",
      intuition:
        "A lens is two curved surfaces back to back. Learn how one curved surface bends light and the lens follows by doing it twice. At each point the surface acts like a flat boundary tilted along its own normal, which always passes through the centre of curvature.",
      definition:
        "**Board derivation** (surface of radius R, centre C, pole M; medium 1 of index \\(n_1\\) holds the object O, medium 2 of index \\(n_2\\) the image I; a ray from O meets the surface at N, and the angles are small, for paraxial rays):\n" +
        "- \\(\\tan\\angle NOM = \\dfrac{MN}{OM}\\), \\(\\tan\\angle NCM = \\dfrac{MN}{MC}\\), \\(\\tan\\angle NIM = \\dfrac{MN}{MI}\\).\n" +
        "- In triangle NOC, \\(i\\) is the exterior angle: \\(i = \\angle NOM + \\angle NCM = \\dfrac{MN}{OM} + \\dfrac{MN}{MC}\\).\n" +
        "- Similarly \\(r = \\angle NCM - \\angle NIM = \\dfrac{MN}{MC} - \\dfrac{MN}{MI}\\).\n" +
        "- Snell's law for small angles: \\(n_1 i = n_2 r\\), which gives \\(\\dfrac{n_1}{OM} + \\dfrac{n_2}{MI} = \\dfrac{n_2 - n_1}{MC}\\).\n" +
        "- Sign convention: \\(OM = -u\\), \\(MI = +v\\), \\(MC = +R\\), so \\(\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}\\).\n" +
        "- From air (\\(n_1 = 1\\)) into a medium of index n: \\(\\dfrac{n}{v} - \\dfrac{1}{u} = \\dfrac{n - 1}{R}\\).",
      formula: {
        label: "Refraction at a spherical surface",
        latex: "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}",
      },
      authoredExample: {
        prompt: "One end of a long glass rod (n = 1.5) is ground to a convex hemispherical surface of radius 5 cm. A small object in air is placed on the axis 20 cm from this end. Where is the image formed?",
        steps: [
          "Given: \\(n_1 = 1\\), \\(n_2 = 1.5\\), \\(u = -20\\) cm, \\(R = +5\\) cm.",
          "Formula: \\(\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}\\).",
          "Substitution: \\(\\dfrac{1.5}{v} + \\dfrac{1}{20} = \\dfrac{0.5}{5} = 0.1\\), so \\(\\dfrac{1.5}{v} = 0.05\\).",
          "\\(v = \\dfrac{1.5}{0.05} = +30\\) cm.",
        ],
        answer: "30 cm inside the rod; a real image",
      },
      selfCheckExample: {
        prompt: "Parallel rays in air fall on a convex glass surface (n = 1.5) of radius 6 cm. How far inside the glass do they meet?",
        steps: [
          "Object at infinity, so \\(\\dfrac{1}{u} = 0\\): \\(\\dfrac{1.5}{v} = \\dfrac{0.5}{6}\\).",
          "\\(v = \\dfrac{1.5 \\times 6}{0.5} = 18\\) cm.",
        ],
        answer: "18 cm",
      },
      practiceSet: [
        { prompt: "What are paraxial rays?", answer: "Rays close to the principal axis that make small angles with it" },
        { prompt: "For a surface that bulges towards the incoming light, is R positive or negative?", answer: "Positive (the centre of curvature lies along the direction of the light)" },
      ],
      pyqExampleId: "f921fec0-eb76-40fb-97d6-c195f7b61273",
      traps: [
        {
          title: "Signs put in twice",
          body: "First write the relation in magnitudes (OM, MI, MC), THEN put OM = −u, MI = +v, MC = +R. Putting the signs in at both steps gives a wrong formula.",
        },
        {
          title: "No small-angle statement",
          body: "tan θ ≈ θ and n₁i = n₂r hold only for paraxial rays. Say so in the derivation; it is a step the examiner looks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppro-lens-maker",
      name: "The lens maker's formula and the thin lens formula",
      intuition:
        "A lens bends light twice, once at each face. Add the two bends and you get one number, the focal length, that depends only on how curved the faces are and how much denser the glass is than its surroundings. Put the lens in water and the glass is only a little denser than its surroundings, so it bends light less.",
      definition:
        "**Board derivation** (thin lens of index \\(n_2\\) in a medium of index \\(n_1\\), faces of radii \\(R_1\\) and \\(R_2\\)):\n" +
        "- First face alone forms an image \\(I_1\\) at \\(v_1\\): \\(\\dfrac{n_2}{v_1} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R_1}\\).\n" +
        "- \\(I_1\\) is the object for the second face, which forms the final image at v: \\(\\dfrac{n_1}{v} - \\dfrac{n_2}{v_1} = \\dfrac{n_1 - n_2}{R_2}\\). The lens is thin, so both distances are taken from the same point.\n" +
        "- Adding: \\(\\dfrac{n_1}{v} - \\dfrac{n_1}{u} = (n_2 - n_1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\).\n" +
        "- Object at infinity, image at the focus (\\(v = f\\)): \\(\\dfrac{1}{f} = (n_{21} - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\), where \\(n_{21} = \\dfrac{n_2}{n_1}\\).\n" +
        "- The same steps give the **thin lens formula** \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\), with magnification \\(m = \\dfrac{v}{u}\\).\n" +
        "- **Conjugate foci** (asked in 2023; the present NCERT book does not use the name): a pair of points such that an object at either one forms its image at the other. The lens formula is unchanged when object and image swap places.",
      formula: {
        label: "Lens maker's formula",
        latex: "\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}",
      },
      authoredExample: {
        prompt: "A double convex lens with both faces of the same radius is to be made from glass of refractive index 1.6. What radius is needed for a focal length of 25 cm?",
        steps: [
          "Given: \\(n = 1.6\\), \\(f = +25\\) cm, \\(R_1 = +R\\), \\(R_2 = -R\\).",
          "Formula: \\(\\dfrac{1}{f} = (n - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = (n - 1)\\dfrac{2}{R}\\).",
          "Substitution: \\(\\dfrac{1}{25} = 0.6 \\times \\dfrac{2}{R}\\), so \\(R = 0.6 \\times 2 \\times 25 = 30\\) cm.",
        ],
        answer: "30 cm",
      },
      selfCheckExample: {
        prompt: "A glass lens (n = 1.5) has a focal length of 15 cm in air. Find its focal length in a liquid of refractive index 1.2.",
        steps: [
          "In air \\(n_{21} - 1 = 0.5\\); in the liquid \\(n_{21} - 1 = \\dfrac{1.5}{1.2} - 1 = 0.25\\).",
          "The bracket of radii is the same, so \\(f_l = 15 \\times \\dfrac{0.5}{0.25} = 30\\) cm.",
        ],
        answer: "30 cm",
      },
      practiceSet: [
        { prompt: "A plano-convex lens of glass (n = 1.5) has its curved face of radius 10 cm. Find its focal length.", answer: "20 cm (the plane face has R = ∞)" },
        { prompt: "What is the focal length of a glass lens dipped in a liquid of the same refractive index?", answer: "Infinite: the lens does not bend the light at all" },
      ],
      pyqExampleId: "76729760-1620-48a3-8921-0b611ec1bdb0",
      traps: [
        {
          title: "Both radii positive",
          body: "For a double convex lens the second face curves the other way, so R₂ is NEGATIVE. With R₂ positive the two terms cancel instead of adding.",
        },
        {
          title: "A lens gets stronger in water",
          body: "In water n₂₁ is closer to 1, so (n₂₁ − 1) is smaller and the focal length INCREASES. A convex glass lens in water is weaker.",
        },
        {
          title: "Thin lens left out",
          body: "The derivation measures both distances from one point, which holds only for a THIN lens. State it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppro-power-contact",
      name: "Power of a lens and thin lenses in contact",
      intuition:
        "Power says how strongly a lens bends light: a fat lens with a short focal length bends a lot. Put two thin lenses together and the light is bent by one and then by the other, so the bends simply add.",
      definition:
        "- **Power:** \\(P = \\dfrac{1}{f}\\), with f in **metre**. SI unit **dioptre** (D): \\(1\\ \\text{D} = 1\\ \\text{m}^{-1}\\). Positive for a converging (convex) lens, negative for a diverging (concave) one.\n" +
        "**Board derivation** (two thin lenses A and B of focal lengths \\(f_1\\) and \\(f_2\\) in contact, object at u):\n" +
        "- Lens A forms an image \\(I_1\\) at \\(v_1\\): \\(\\dfrac{1}{v_1} - \\dfrac{1}{u} = \\dfrac{1}{f_1}\\).\n" +
        "- \\(I_1\\) is the object for lens B (the lenses touch, so the distance is still \\(v_1\\)), which forms the final image at v: \\(\\dfrac{1}{v} - \\dfrac{1}{v_1} = \\dfrac{1}{f_2}\\).\n" +
        "- Adding: \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}\\).\n" +
        "- A single lens of focal length f giving the same image has \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\), so \\(\\dfrac{1}{f} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}\\) and \\(P = P_1 + P_2\\).\n" +
        "- The total magnification is the product, \\(m = m_1 m_2\\).",
      formula: {
        label: "Power and lenses in contact",
        latex: "P = \\frac{1}{f}, \\qquad \\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}, \\qquad P = P_1 + P_2",
      },
      authoredExample: {
        prompt: "A convex lens of focal length 40 cm is placed in contact with a concave lens of focal length 25 cm. Find the power and focal length of the combination. Is it converging or diverging?",
        steps: [
          "Given: \\(f_1 = +0.40\\) m, \\(f_2 = -0.25\\) m.",
          "Powers: \\(P_1 = \\dfrac{1}{0.40} = +2.5\\) D, \\(P_2 = \\dfrac{1}{-0.25} = -4\\) D.",
          "Formula: \\(P = P_1 + P_2 = 2.5 - 4 = -1.5\\) D.",
          "Focal length: \\(f = \\dfrac{1}{P} = \\dfrac{1}{-1.5}\\) m \\(\\approx -0.667\\) m \\(= -66.7\\) cm.",
        ],
        answer: "−1.5 D; about −66.7 cm; diverging",
      },
      selfCheckExample: {
        prompt: "Two identical convex lenses, each of power +2.5 D, are placed in contact. What is the focal length of the pair?",
        steps: ["\\(P = 2.5 + 2.5 = 5\\) D, so \\(f = \\dfrac{1}{5}\\) m \\(= 20\\) cm."],
        answer: "20 cm",
      },
      practiceSet: [
        { prompt: "A lens has power +4 D. Is it converging or diverging, and what is its focal length?", answer: "Converging (convex); 25 cm" },
        { prompt: "How is the total magnification of two lenses in contact related to their separate magnifications?", answer: "It is the product, m = m₁m₂" },
      ],
      pyqExampleId: "a36d60ce-a4ba-4f35-84ca-a2c01b74a4d1",
      traps: [
        {
          title: "Focal length in centimetre",
          body: "P = 1/f gives dioptre only with f in METRE. A lens of 20 cm focal length has power 5 D, not 0.05 D.",
        },
        {
          title: "Focal lengths added",
          body: "For lenses in contact the POWERS add (1/f = 1/f₁ + 1/f₂), not the focal lengths.",
        },
        {
          title: "Negative power, convex lens",
          body: "A negative power means a negative focal length, which is a CONCAVE (diverging) lens. Name the lens when the question asks for it.",
        },
      ],
    },
  ],
};
