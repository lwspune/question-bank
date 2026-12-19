import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_RO_LENS_NOTE: SubtopicNote = {
  subtopicName: "Refraction at Spherical Surfaces and by Lenses",
  title: "Lenses: Power, Combinations and Aberrations",
  oneLineDefinition:
    "A thin lens obeys 1/v − 1/u = 1/f, with 1/f = (μ − 1)(1/R₁ − 1/R₂) and power P = 1/f in dioptre; lenses in contact add powers, lenses a distance d apart give 1/F = 1/f₁ + 1/f₂ − d/f₁f₂, and achromatic pairs and stops reduce chromatic and spherical aberration.",
  whyItMatters:
    "11 questions: four from 2022, one from 2024, five from 2025 and one from 2026. Two long answers derive equivalent focal length: of two lenses in contact (2022) and of two lenses a distance d apart (2025). The MCQs ask focal length from power (2022, 2025), the power of lenses in contact (2022, 2024), two equal lenses in contact (2025), a glass lens in water (2022), a lens in a liquid of its own index (2025) and how chromatic aberration is reduced (2025); 2026 asked what spherical aberration is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpro-lens-power",
      name: "Lens formula, lens maker's formula and power",
      intuition:
        "A lens bends light because it is denser than what surrounds it. Put it in a liquid nearly as dense as glass and it bends light far less; match the two exactly and it stops being a lens at all.",
      definition:
        "- **Lens formula:** \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\); magnification \\(m = \\dfrac{v}{u}\\).\n" +
        "- **Lens maker's formula:** \\(\\dfrac{1}{f} = \\left(\\dfrac{\\mu_{lens}}{\\mu_{medium}} - 1\\right)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\).\n" +
        "- In a denser surrounding the bracket \\((\\mu_{rel} - 1)\\) shrinks, so f grows; if \\(\\mu_{lens} = \\mu_{medium}\\), \\(f \\to \\infty\\) (the lens acts as a plane plate).\n" +
        "- **Power:** \\(P = \\dfrac{1}{f}\\) with f in **metre**; unit **dioptre** (D). Convex positive, concave negative.",
      formula: { label: "Lens maker's formula and power", latex: "\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad P = \\frac{1}{f}" },
      authoredExample: {
        prompt: "A glass lens (μ = 1.5) has focal length 20 cm in air. Find its focal length in a liquid of refractive index 1.25.",
        steps: [
          "In air \\(\\mu_{rel} - 1 = 0.5\\); in the liquid \\(\\mu_{rel} - 1 = \\dfrac{1.5}{1.25} - 1 = 0.2\\).",
          "\\(f \\propto \\dfrac{1}{\\mu_{rel} - 1}\\), so \\(f_l = 20 \\times \\dfrac{0.5}{0.2} = 50\\) cm.",
        ],
        answer: "50 cm",
      },
      selfCheckExample: {
        prompt: "A concave lens has focal length 25 cm. Find its power.",
        steps: ["\\(P = \\dfrac{1}{f} = \\dfrac{1}{-0.25} = -4\\) D."],
        answer: "−4 D",
      },
      practiceSet: [
        { prompt: "What is the SI unit of power of a lens?", answer: "Dioptre" },
        { prompt: "Is the power of a concave lens positive or negative?", answer: "Negative" },
        { prompt: "What happens to the focal length of a glass lens when it is put in water?", answer: "It increases" },
      ],
      pyqExampleId: "7ac3079d-9b74-4f53-8c0f-8310d4935f8e",
      traps: [
        {
          title: "Focal length in cm in P = 1/f",
          body: "Power in dioptre needs f in METRE. A 25 cm lens is 4 D, not 0.04 D.",
        },
        {
          title: "f falls in water",
          body: "Water reduces (μ_rel − 1), so a glass lens bends light LESS and its focal length INCREASES.",
        },
        {
          title: "Zero focal length in a matching liquid",
          body: "With μ_lens = μ_medium, 1/f = 0, so f is INFINITE: the light goes straight through.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpro-combination",
      name: "Lenses in combination: the equivalent lens",
      intuition:
        "Two lenses together bend a ray twice. When they touch, the two bends simply add, so their powers add. When they are apart, the ray reaches the second lens at a different height, which changes how much the second one bends it.",
      definition:
        "- **Equivalent lens:** a single lens that forms the image at the same place and of the same size as the combination.\n" +
        "- **In contact** (board derivation): lens 1 gives \\(\\dfrac{1}{v_1} - \\dfrac{1}{u} = \\dfrac{1}{f_1}\\); this image is the object for lens 2, \\(\\dfrac{1}{v} - \\dfrac{1}{v_1} = \\dfrac{1}{f_2}\\). Adding, \\(\\dfrac{1}{F} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}\\), and \\(P = P_1 + P_2\\).\n" +
        "- **Separated by d** (board derivation, by deviations \\(\\delta = h/f\\)): \\(\\dfrac{1}{F} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2} - \\dfrac{d}{f_1f_2}\\).\n" +
        "- Two equal lenses f in contact: \\(F = f/2\\).",
      formula: { label: "Equivalent focal length", latex: "\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}" },
      authoredExample: {
        prompt: "Two convex lenses of focal lengths 20 cm and 30 cm are placed 10 cm apart. Find the equivalent focal length. What would it be if they touched?",
        steps: [
          "\\(\\dfrac{1}{F} = \\dfrac{1}{20} + \\dfrac{1}{30} - \\dfrac{10}{600} = \\dfrac{3 + 2 - 1}{60} = \\dfrac{4}{60}\\), so \\(F = 15\\) cm.",
          "In contact: \\(\\dfrac{1}{F} = \\dfrac{5}{60}\\), so \\(F = 12\\) cm.",
        ],
        answer: "15 cm apart; 12 cm in contact",
      },
      selfCheckExample: {
        prompt: "Lenses of +5 D and −2 D are in contact. Find the power and focal length of the combination.",
        steps: ["\\(P = 5 - 2 = +3\\) D, so \\(F = \\dfrac{1}{3}\\) m ≈ 33.3 cm (converging)."],
        answer: "+3 D; about 33 cm",
      },
      practiceSet: [
        { prompt: "What is the power of two lenses of power P₁ and P₂ in contact?", answer: "P₁ + P₂" },
        { prompt: "Define an equivalent lens.", answer: "A single lens that forms the image at the same place and of the same size as the combination" },
      ],
      pyqExampleId: "3a2b1bba-1f8f-4fa9-b0ae-7ad6fdcc5d28",
      traps: [
        {
          title: "Focal lengths added",
          body: "It is the POWERS (1/f) that add. Two equal lenses in contact give F = f/2, not 2f.",
        },
        {
          title: "Plus sign on the d term",
          body: "For lenses apart, 1/F = 1/f₁ + 1/f₂ − d/f₁f₂: separating two convex lenses REDUCES the combined power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpro-aberration",
      name: "Spherical and chromatic aberration",
      intuition:
        "A real lens is not perfect. Rays through its edge focus a little nearer than rays through its middle, and violet light focuses nearer than red. Either way a point blurs into a patch.",
      definition:
        "- **Spherical aberration:** marginal rays (near the edge) focus closer to the lens than paraxial rays (near the axis), so a point gives a blurred patch. Reduced by **stops** that cut off marginal rays, or by suitable lens combinations.\n" +
        "- **Chromatic aberration:** μ is larger for violet than red, so \\(f_v < f_r\\) and colours focus at different points. Removed by an **achromatic combination**: a convex crown glass lens in contact with a concave flint glass lens, for which \\(\\dfrac{\\omega_1}{f_1} + \\dfrac{\\omega_2}{f_2} = 0\\).",
      formula: { label: "Condition for an achromatic doublet", latex: "\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0" },
      authoredExample: {
        prompt: "In an achromatic doublet the convex lens has focal length 15 cm and dispersive power 0.02. The concave lens has dispersive power 0.04. Find its focal length.",
        steps: [
          "\\(\\dfrac{0.02}{15} + \\dfrac{0.04}{f_2} = 0\\), so \\(f_2 = -\\dfrac{0.04 \\times 15}{0.02} = -30\\) cm.",
        ],
        answer: "−30 cm (a concave lens)",
      },
      selfCheckExample: {
        prompt: "For a convex lens, which colour has the shorter focal length: red or violet?",
        steps: ["μ is larger for violet, so violet is bent more and focuses closer: \\(f_v < f_r\\)."],
        answer: "Violet",
      },
      practiceSet: [
        { prompt: "How is spherical aberration reduced?", answer: "By using stops to cut off marginal rays (or by suitable lens combinations)" },
        { prompt: "What combination removes chromatic aberration?", answer: "An achromatic doublet: convex crown glass with concave flint glass" },
      ],
      pyqExampleId: "306c7be8-d4bf-4f82-a013-7b68d3b88239",
      traps: [
        {
          title: "The two aberrations swapped",
          body: "Spherical aberration comes from the lens SHAPE (edge against centre rays); chromatic from COLOUR (μ depends on wavelength). Each has its own cure.",
        },
        {
          title: "One convex lens cures chromatic aberration",
          body: "A single lens always has some. It takes a convex and a concave lens of different glasses, chosen so their dispersions cancel.",
        },
      ],
    },
  ],
};
