import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_RO_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Prism",
  title: "Prism",
  oneLineDefinition:
    "Deviation, minimum deviation, dispersion, and total internal reflection in a prism.",
  whyItMatters:
    "7 questions: 1 from KEAM Pharmacy and 6 from KEAM Engineering (5 of them EASY). The two angles inside add up to the angle of the prism.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepro-minimum",
      name: "Refraction through a prism",
      intuition:
        "The deviation changes with the angle of incidence and has one least value. There the ray goes through in a symmetric way.",
      definition:
        "- \\(r_1+r_2=A\\) and \\(\\delta=i+e-A\\).\n" +
        "- Minimum deviation: \\(i=e\\), \\(r_1=r_2=\\dfrac A2\\).\n" +
        "- \\(\\mu=\\dfrac{\\sin\\dfrac{A+\\delta_m}{2}}{\\sin\\dfrac A2}\\).\n" +
        "- If \\(\\delta_m=A\\): \\(\\mu=2\\cos\\dfrac A2\\).\n" +
        "- Total reflection at the second face when \\(r_2\\) reaches the critical angle.",
      visualizationSlug: "jee-prism-min-deviation",
      formula: {
        label: "Prism formula",
        latex: "\\mu=\\dfrac{\\sin\\dfrac{A+\\delta_m}{2}}{\\sin\\dfrac A2}",
      },
      authoredExample: {
        prompt: "A prism of angle \\(60^\\circ\\) has \\(\\mu=\\sqrt3\\). Find the angle of minimum deviation.",
        steps: [
          "\\(\\sin\\dfrac{60^\\circ+\\delta_m}{2}=\\dfrac{\\sqrt3}{2}\\).",
          "\\(\\dfrac{60^\\circ+\\delta_m}{2}=60^\\circ\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A ray is at minimum deviation in a prism of angle \\(60^\\circ\\). Find the angle of refraction at the first face.",
        steps: [
          "\\(\\dfrac A2\\).",
        ],
        answer: "\\(30^\\circ\\)",
      },
      practiceSet: [
        { prompt: "\\(i=50^\\circ\\), \\(e=40^\\circ\\), \\(A=60^\\circ\\): deviation?", answer: "\\(30^\\circ\\)" },
        { prompt: "Critical angle for μ = √2?", answer: "\\(45^\\circ\\)" },
        { prompt: "Number of angles of incidence with minimum deviation?", answer: "one" },
        { prompt: "Ray inside an equilateral prism at minimum deviation?", answer: "parallel to the base" },
      ],
      pyqExampleId: "822c8f87-0a29-42c6-be15-3867007a2ac4",
      traps: [
        {
          title: "Equal to the angle of emergence",
          body: "At the lowest point \\(i=e\\). The angles of refraction inside are equal to each other, not to \\(i\\).",
        },
        {
          title: "Which angle is asked",
          body: "Inside the prism use \\(r_1+r_2=\\) the angle between the two faces. If the figure marks another corner, take the last step to that angle.",
        },
        {
          title: "Half angles",
          body: "Both sines contain half angles. \\(\\sin A\\) in place of \\(\\sin\\dfrac A2\\) is the most common slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepro-dispersion",
      name: "Dispersion",
      intuition:
        "Glass slows violet light more than red. So violet has the larger refractive index and is bent the most.",
      definition:
        "- Thin prism: \\(\\delta=(\\mu-1)A\\).\n" +
        "- \\(\\mu_V>\\mu_R\\), so \\(\\delta_V>\\delta_R\\).\n" +
        "- Angular dispersion \\(=(\\mu_V-\\mu_R)A\\).\n" +
        "- White light on a prism: reflection, refraction, deviation and dispersion. No interference.",
      visualizationSlug: "opt-prism-dispersion",
      formula: {
        label: "Thin prism",
        latex: "\\delta=(\\mu-1)A",
      },
      authoredExample: {
        prompt: "A thin prism of \\(5^\\circ\\) has \\(\\mu=1.5\\). Find the deviation.",
        steps: [
          "\\(0.5\\times5^\\circ\\).",
        ],
        answer: "\\(2.5^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A thin prism of \\(10^\\circ\\) has \\(\\mu_V=1.54\\) and \\(\\mu_R=1.52\\). Find the angular dispersion.",
        steps: [
          "\\(0.02\\times10^\\circ\\).",
        ],
        answer: "\\(0.2^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Least deviated colour?", answer: "red" },
        { prompt: "Fastest colour in glass?", answer: "red" },
        { prompt: "Colour with the largest refractive index?", answer: "violet" },
        { prompt: "Do colours separate in vacuum?", answer: "no" },
      ],
      pyqExampleId: "4c0944e8-fe0e-4bd6-90a0-8211d96b5162",
      traps: [
        {
          title: "Blue or violet",
          body: "Both are bent strongly, and both are printed. Violet has the shorter wavelength.",
        },
        {
          title: "Interference",
          body: "A prism separates colours by refraction. It does not make fringes.",
        },
      ],
    },
  ],
};
