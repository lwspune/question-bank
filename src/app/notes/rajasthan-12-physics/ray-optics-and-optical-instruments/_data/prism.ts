import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_RO_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction Through a Prism",
  title: "The Prism Formula, Minimum Deviation and the Rainbow",
  oneLineDefinition:
    "In a prism r₁ + r₂ = A and the deviation is δ = i + e − A; δ is least when the ray passes symmetrically, which gives n₂₁ = sin((A + Dm)/2) / sin(A/2), and Dm = (n₂₁ − 1)A for a thin prism.",
  whyItMatters:
    "4 questions: two from 2023, one from 2025 and one from 2026. Both written ones are long derivations with a ray diagram: the refractive index of the prism from the angle of minimum deviation (2023, an OR) and the thin-prism result Dm = (n₂₁ − 1)A with the meaning of the angle of deviation (2025). The 2026 MCQ asked which graph shows deviation against angle of incidence, and a 2023 blank asked how many times light is refracted and reflected inside a raindrop in the primary rainbow.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpro-prism-formula",
      name: "Angle of deviation, minimum deviation and the thin prism",
      intuition:
        "A ray going through a glass prism is bent twice, at the face where it enters and the face where it leaves, both times towards the base. As you turn the prism, the total bend falls, stops at a lowest value, and rises again. At that lowest bend the ray goes through evenly, and the two angles A and Dm are enough to find the glass's refractive index.",
      definition:
        "- **Angle of deviation** \\(\\delta\\): the angle between the direction of the incident ray and the direction of the emergent ray.\n" +
        "**Board derivation** (prism ABC of angle A; ray PQ falls on face AB at i, refracts at \\(r_1\\), meets face AC at \\(r_2\\) and leaves along RS at e; the normals at Q and R meet at N):\n" +
        "- In the quadrilateral AQNR the angles at Q and R are \\(90^\\circ\\), so \\(A + \\angle QNR = 180^\\circ\\).\n" +
        "- In triangle QNR, \\(r_1 + r_2 + \\angle QNR = 180^\\circ\\). Comparing: \\(r_1 + r_2 = A\\).\n" +
        "- Deviation at the two faces: \\(\\delta = (i - r_1) + (e - r_2) = i + e - A\\).\n" +
        "- At **minimum deviation** \\(D_m\\) the ray passes symmetrically: \\(i = e\\), \\(r_1 = r_2 = r\\). So \\(r = \\dfrac{A}{2}\\) and \\(D_m = 2i - A\\), \\(i = \\dfrac{A + D_m}{2}\\).\n" +
        "- Snell's law at the first face: \\(n_{21} = \\dfrac{\\sin i}{\\sin r} = \\dfrac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}\\).\n" +
        "- **Thin prism** (small A): \\(D_m\\) is also small and \\(\\sin\\theta \\approx \\theta\\), so \\(n_{21} = \\dfrac{A + D_m}{A}\\), giving \\(D_m = (n_{21} - 1)A\\). A thin prism deviates light only a little.\n" +
        "- **The i and δ graph** is a U-shaped curve with one lowest point, \\(D_m\\), not a straight line.",
      formula: {
        label: "Prism formula",
        latex: "n_{21} = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\frac{A}{2}}, \\qquad \\delta = i + e - A, \\qquad D_m = (n_{21} - 1)A\\ \\text{(thin prism)}",
        symbols: [
          { symbol: "\\(A\\)", meaning: "angle of the prism" },
          { symbol: "\\(D_m\\)", meaning: "angle of minimum deviation" },
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of the prism material relative to the surroundings" },
        ],
      },
      authoredExample: {
        prompt: "A prism of angle 60° is made of glass of refractive index 1.6. Find its angle of minimum deviation and the angle of incidence at minimum deviation.",
        steps: [
          "Given: \\(A = 60^\\circ\\), \\(n = 1.6\\).",
          "Formula: \\(\\sin\\left(\\dfrac{A + D_m}{2}\\right) = n \\sin\\dfrac{A}{2}\\).",
          "Substitution: \\(\\sin\\left(\\dfrac{60^\\circ + D_m}{2}\\right) = 1.6 \\times \\sin 30^\\circ = 0.8\\), so \\(\\dfrac{60^\\circ + D_m}{2} \\approx 53.1^\\circ\\).",
          "So \\(D_m \\approx 106.3^\\circ - 60^\\circ = 46.3^\\circ\\), and the angle of incidence is \\(i = \\dfrac{A + D_m}{2} \\approx 53.1^\\circ\\).",
        ],
        answer: "Dm ≈ 46.3°; angle of incidence ≈ 53.1°",
      },
      selfCheckExample: {
        prompt: "A thin glass prism of angle 6° has refractive index 1.54. Find the deviation it produces at minimum deviation.",
        steps: ["\\(D_m = (n - 1)A = 0.54 \\times 6^\\circ = 3.24^\\circ\\)."],
        answer: "About 3.2°",
      },
      practiceSet: [
        { prompt: "A prism of angle 72° is set for minimum deviation. What is the angle of refraction at each face inside it?", answer: "36°, since r = A/2" },
        { prompt: "Write the relation between the angles of refraction r₁ and r₂ inside a prism and the angle of the prism A.", answer: "r₁ + r₂ = A" },
        { prompt: "What is the shape of the graph of angle of deviation against angle of incidence for a prism?", answer: "A U-shaped curve with one lowest point at the angle of minimum deviation" },
      ],
      pyqExampleId: "334d518a-ff8e-49c6-bba1-822186993964",
      traps: [
        {
          title: "Halves left out",
          body: "Both angles in the prism formula are halved: sin((A + Dm)/2) on top and sin(A/2) below. Writing sin(A + Dm) / sin A loses the mark.",
        },
        {
          title: "Dm = (n − 1)A for every prism",
          body: "That result needs the small-angle step sin θ ≈ θ, so it holds only for a THIN prism. Say so in the proof; for a 60° prism use the full formula.",
        },
        {
          title: "r₁ + r₂ = 180° − A",
          body: "180° − A is the angle between the two NORMALS at N. The two angles of refraction add up to A itself.",
        },
        {
          title: "Straight-line graph",
          body: "Deviation does not rise steadily with the angle of incidence. It first falls, reaches Dm, then rises: pick the U-shaped curve.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpro-rainbow",
      name: "The rainbow: refraction and reflection in raindrops",
      intuition:
        "A raindrop is a tiny round prism. Sunlight bends on entering it, splitting into colours because violet bends more than red, bounces off the back of the drop, and bends again on the way out. Millions of drops, each sending one colour to your eye, make the bow.",
      definition:
        "- A rainbow is seen with the **sun behind the observer** and the rain in front. It is caused by **dispersion** (refraction that separates the colours) together with reflection inside water drops.\n" +
        "- **Primary rainbow:** light is **refracted twice** (in and out of the drop) and **reflected once** inside it.\n" +
        "- **Secondary rainbow:** light is reflected **twice** inside the drop, so it is fainter and its colour order is reversed.\n" +
        "- This topic came in the 2023 paper. The present NCERT book has dropped its section on the rainbow, so give it little time.",
      table: {
        columns: ["Point", "Primary rainbow", "Secondary rainbow"],
        rows: [
          { cells: ["Refractions in the drop", "Two (on entering and on leaving)", "Two (on entering and on leaving)"], noteAmber: "Board 2023 asked, as a blank, how many times light is refracted and reflected in the primary rainbow." },
          { cells: ["Reflections inside the drop", "One", "Two"] },
          { cells: ["Colour order", "Red outside, violet inside", "Violet outside, red inside"] },
          { cells: ["Brightness", "Brighter", "Fainter, because light is lost at the extra reflection"] },
          { cells: ["Angle at the eye", "About 40° (violet) to 42° (red)", "About 50° (red) to 53° (violet)"] },
        ],
      },
      practiceSet: [
        { prompt: "Where must the sun be for an observer to see a rainbow?", answer: "Behind the observer, with the raindrops in front" },
        { prompt: "Why is a secondary rainbow fainter than the primary one?", answer: "Its light is reflected twice inside each drop, and some light is lost at each reflection" },
      ],
      pyqExampleId: "7a9bba1b-c182-40c1-8f29-1c3f3c31c18b",
      traps: [
        {
          title: "Rainbow from scattering",
          body: "The rainbow is DISPERSION with internal reflection in raindrops. Scattering is what makes the sky blue.",
        },
        {
          title: "Counts swapped",
          body: "In the primary bow, light is refracted TWICE and reflected ONCE. Writing 'once' and 'twice' the other way describes neither bow.",
        },
      ],
    },
  ],
};
