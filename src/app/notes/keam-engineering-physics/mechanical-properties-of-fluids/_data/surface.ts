import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_FL_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Surface Tension and Capillary Rise",
  title: "Surface Tension and Capillary Rise",
  oneLineDefinition:
    "Energy of a liquid surface, pressure inside bubbles and drops, and liquids in narrow tubes.",
  whyItMatters:
    "9 questions: 2 from KEAM Pharmacy and 7 from KEAM Engineering (3 from 2025). Count the surfaces: a film and a bubble have two.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepfl-energy",
      name: "Surface energy, drops and bubbles",
      intuition:
        "A liquid surface behaves like a stretched skin. Making more surface needs work, and a curved surface has a higher pressure inside.",
      definition:
        "- \\(S=\\dfrac Fl\\) in \\(N\\,m^{-1}\\). Work \\(=S\\times\\) increase in area.\n" +
        "- A soap film has two sides: \\(W=S\\times2\\Delta A\\).\n" +
        "- Excess pressure: drop \\(\\dfrac{2S}{r}\\), soap bubble \\(\\dfrac{4S}{r}\\).\n" +
        "- \\(n\\) equal droplets from a drop of radius \\(R\\): \\(r=\\dfrac{R}{n^{1/3}}\\), and \\(W=4\\pi R^2S(n^{1/3}-1)\\).\n" +
        "- Angle of contact: between the tangent to the liquid surface and the solid, measured inside the liquid.\n" +
        "- Air bubble inside a liquid has one surface: \\(\\dfrac{2S}{r}\\). At depth \\(h\\) the pressure in it is \\(P_a+\\rho gh+\\dfrac{2S}{r}\\).",
      formula: {
        label: "Splitting a drop",
        latex: "W=4\\pi R^2S\\left(n^{1/3}-1\\right)",
      },
      authoredExample: {
        prompt: "A drop of radius \\(R\\) is broken into 27 equal droplets. Find the work done.",
        steps: [
          "\\(n^{1/3}=3\\), so the area becomes 3 times.",
          "The increase is \\(2\\times4\\pi R^2\\).",
        ],
        answer: "\\(8\\pi R^2S\\)",
      },
      selfCheckExample: {
        prompt: "A soap film (\\(S=0.03\\) N/m) grows from \\(10\\text{ cm}^2\\) to \\(30\\text{ cm}^2\\). Find the work.",
        steps: [
          "\\(0.03\\times2\\times20\\times10^{-4}\\).",
        ],
        answer: "\\(1.2\\times10^{-4}\\) J",
      },
      practiceSet: [
        { prompt: "Bubbles of radius 1 and 4 cm: ratio of the excess pressures?", answer: "\\(4:1\\)" },
        { prompt: "Excess pressure in a drop compared with a bubble, same S and r?", answer: "half" },
        { prompt: "Shape of a small free drop?", answer: "sphere" },
        { prompt: "Angle of contact of a liquid that wets the glass?", answer: "less than 90°" },
      ],
      pyqExampleId: "5163cfa4-895d-4572-8049-bd31ea79c9c2",
      traps: [
        {
          title: "The second surface",
          body: "For a film, doubling the area is counted on both sides. Leaving out the factor 2 gives a surface tension two times too large.",
        },
        {
          title: "Smaller bubble, larger pressure",
          body: "Excess pressure is proportional to \\(\\dfrac1r\\). Joined bubbles send air from the small one to the large one.",
        },
        {
          title: "Increase, not total",
          body: "Subtract the area of the first drop. The final area alone gives a printed wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepfl-capillary",
      name: "Capillary rise",
      intuition:
        "The surface pulls the liquid up along the wall until the weight of the column balances the pull. A narrow tube has little liquid to lift.",
      definition:
        "- \\(h=\\dfrac{2S\\cos\\theta}{r\\rho g}\\).\n" +
        "- Same liquid: \\(h\\propto\\dfrac1r\\), so \\(h_1r_1=h_2r_2\\).\n" +
        "- Same tube: \\(h\\propto\\dfrac{S}{\\rho}\\).\n" +
        "- Mercury in glass has \\(\\theta>90^\\circ\\) and goes down.",
      visualizationSlug: "surface-tension-meniscus",
      formula: {
        label: "Capillary rise",
        latex: "h=\\dfrac{2S\\cos\\theta}{r\\rho g}",
      },
      authoredExample: {
        prompt: "Water rises 6 cm in a tube. A liquid of density \\(1200\\text{ kg m}^{-3}\\) has \\(\\dfrac35\\) of the surface tension of water and the same angle of contact. How high does it rise in the same tube?",
        steps: [
          "\\(6\\times\\dfrac35\\times\\dfrac{1000}{1200}\\).",
        ],
        answer: "3 cm",
      },
      selfCheckExample: {
        prompt: "A liquid rises 9 cm in a tube of radius 0.2 mm. How high in a tube of 0.6 mm?",
        steps: [
          "Three times the radius, a third of the height.",
        ],
        answer: "3 cm",
      },
      practiceSet: [
        { prompt: "Radius halved: rise?", answer: "doubled" },
        { prompt: "Rise for an angle of contact of 90°?", answer: "zero" },
        { prompt: "Tube shorter than the rise: does the liquid overflow?", answer: "no" },
        { prompt: "Radii 2:3: ratio of the rises?", answer: "\\(3:2\\)" },
      ],
      pyqExampleId: "0d224502-1141-483d-bb3c-67d30a7252de",
      traps: [
        {
          title: "Density below",
          body: "A lighter liquid rises higher. Dividing by \\(0.8\\) makes the height larger, not smaller.",
        },
        {
          title: "Inverse ratio",
          body: "The narrow tube has the higher column. The option with the same order as the radii is wrong.",
        },
      ],
    },
  ],
};
