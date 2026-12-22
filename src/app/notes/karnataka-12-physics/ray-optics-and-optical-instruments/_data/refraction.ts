import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_RO_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Total Internal Reflection",
  title: "Critical Angle and Total Internal Reflection",
  oneLineDefinition:
    "Light going from a denser to a rarer medium is totally reflected once its angle of incidence passes the critical angle ic, where sin ic = 1/n; so a lamp at the bottom of a tank lights up only a circle of radius h tan ic on the surface.",
  whyItMatters:
    "3 questions, one from each year. The March 2026 MCQ asked a condition for total internal reflection, 2025 asked both conditions for 2 marks, and the 2024 numerical part asked the radius of the circle of water surface through which light from a bulb at the bottom of a tank comes out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapro-tir-conditions",
      name: "Critical angle and the conditions for total internal reflection",
      intuition:
        "Inside a swimming pool, look up at the surface at a slant. Close to straight up you see the sky, but tilt your gaze far enough and the surface turns into a shining mirror showing the pool floor. Light trying to leave water at too steep a slant cannot get out at all; it all comes back.",
      definition:
        "- **Snell's law:** \\(\\dfrac{\\sin i}{\\sin r} = n_{21}\\). Going from an optically **denser** to a **rarer** medium, the ray bends **away** from the normal, so the angle of refraction is larger than the angle of incidence.\n" +
        "- **Critical angle \\(i_c\\):** the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is **90°** (the refracted ray grazes the surface).\n" +
        "- **Relation:** for a denser medium of refractive index n with respect to air, \\(n \\sin i_c = \\sin 90^\\circ = 1\\), so \\(\\sin i_c = \\dfrac{1}{n}\\).\n" +
        "- **Total internal reflection:** for an angle of incidence **greater** than \\(i_c\\), no light is refracted and all of it is reflected back into the denser medium.\n" +
        "- **The two conditions:** (1) light travels from an optically denser medium to an optically rarer medium; (2) the angle of incidence is greater than the critical angle for that pair of media.\n" +
        "- **Critical angles with air:** water 48.75°, crown glass 41.14°, diamond 24.41°. A larger n gives a smaller critical angle.\n" +
        "- **Uses:** optical fibres (core of higher refractive index than the cladding) and totally reflecting prisms.",
      formula: {
        label: "Critical angle",
        latex: "\\sin i_c = \\frac{1}{n}",
        symbols: [
          { symbol: "\\(i_c\\)", meaning: "critical angle, in the denser medium" },
          { symbol: "\\(n\\)", meaning: "refractive index of the denser medium with respect to the rarer" },
        ],
      },
      authoredExample: {
        prompt: "The critical angle of a glass with respect to air is 42°. Find the refractive index of the glass. One ray inside the glass meets the surface at 50° and another at 35°. What happens to each?",
        steps: [
          "Given: \\(i_c = 42^\\circ\\).",
          "Formula: \\(n = \\dfrac{1}{\\sin i_c}\\).",
          "Substitution: \\(n = \\dfrac{1}{\\sin 42^\\circ} = \\dfrac{1}{0.669} \\approx 1.49\\).",
          "50° is more than 42° and the light goes from glass to air, so that ray is totally reflected. 35° is less than 42°, so that ray comes out into the air, bending away from the normal.",
        ],
        answer: "n ≈ 1.49; the 50° ray is totally reflected, the 35° ray is refracted out",
      },
      selfCheckExample: {
        prompt: "Find the critical angle, with respect to air, of a medium of refractive index \\(\\sqrt{2}\\).",
        steps: ["\\(\\sin i_c = \\dfrac{1}{\\sqrt{2}}\\), so \\(i_c = 45^\\circ\\)."],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "What is the angle of refraction when light in a denser medium meets the surface exactly at the critical angle?", answer: "90°: the refracted ray grazes along the surface" },
        { prompt: "Can total internal reflection take place when light passes from air into water? Give the reason.", answer: "No. Light must travel from a denser to a rarer medium, and air is the rarer one" },
        { prompt: "Which has the smaller critical angle with air: water (n = 1.33) or diamond (n = 2.42)?", answer: "Diamond, since a larger n gives a smaller critical angle" },
      ],
      pyqExampleId: "bcff1ee6-6946-447a-bb48-d87ba0760c45",
      traps: [
        {
          title: "Rarer to denser",
          body: "Total internal reflection needs light going from a DENSER medium to a RARER one. The option 'from rarer medium to denser medium' is the one a hurried student ticks.",
        },
        {
          title: "Incidence along the normal",
          body: "A ray along the normal (angle of incidence 0°) passes straight through without bending. It is the opposite of what total internal reflection needs: an angle larger than the critical angle.",
        },
        {
          title: "Equal to the critical angle",
          body: "At exactly the critical angle the ray grazes the surface. Total internal reflection needs an angle GREATER than the critical angle; write 'greater than', not 'equal to'.",
        },
        {
          title: "One condition only",
          body: "A 2-mark answer wants both conditions: the direction (denser to rarer) and the angle (greater than the critical angle). Each one carries a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapro-light-circle",
      name: "The circle of light above a source under water",
      intuition:
        "A lamp at the bottom of a tank sends rays up in every direction. The ones that reach the surface steeply enough get out; the slanting ones meet the surface beyond the critical angle and are reflected back down. So from above you see a bright round patch, and outside it the surface is dark.",
      definition:
        "- A point source sits at depth h in a liquid of refractive index n. A ray that meets the surface at the critical angle \\(i_c\\) marks the edge of the patch of light.\n" +
        "- Inside the circle the angle of incidence is less than \\(i_c\\) and light comes out; outside it the angle is greater and the light is totally reflected.\n" +
        "- The edge ray, the vertical through the source and the surface form a right triangle, so the radius is \\(r = h \\tan i_c\\).\n" +
        "- Find \\(\\sin i_c = \\dfrac{1}{n}\\), then \\(\\tan i_c = \\dfrac{\\sin i_c}{\\sqrt{1 - \\sin^2 i_c}} = \\dfrac{1}{\\sqrt{n^2 - 1}}\\).\n" +
        "- If the area is asked, it is \\(\\pi r^2\\).",
      formula: {
        label: "Radius of the circle of light",
        latex: "r = h \\tan i_c = \\frac{h}{\\sqrt{n^2 - 1}}",
        symbols: [
          { symbol: "\\(h\\)", meaning: "depth of the source below the surface" },
          { symbol: "\\(r\\)", meaning: "radius of the circle through which light comes out" },
        ],
      },
      authoredExample: {
        prompt: "A point source of light lies 40 cm below the surface of a liquid of refractive index 5/3. Find the radius and the area of the circle on the surface through which light comes out.",
        steps: [
          "Given: \\(h = 40\\) cm, \\(n = \\dfrac{5}{3}\\).",
          "\\(\\sin i_c = \\dfrac{1}{n} = \\dfrac{3}{5} = 0.6\\), so \\(\\cos i_c = 0.8\\) and \\(\\tan i_c = \\dfrac{0.6}{0.8} = 0.75\\).",
          "Formula: \\(r = h \\tan i_c = 40 \\times 0.75 = 30\\) cm \\(= 0.30\\) m.",
          "Area \\(= \\pi r^2 = 3.14 \\times (0.30)^2 \\approx 0.283\\ \\text{m}^2\\).",
        ],
        answer: "Radius 30 cm; area about 0.283 m²",
      },
      selfCheckExample: {
        prompt: "A small lamp is 45 cm deep in a liquid of refractive index 1.25. Find the radius of the circle of light on the surface.",
        steps: [
          "\\(\\sin i_c = \\dfrac{1}{1.25} = 0.8\\), \\(\\cos i_c = 0.6\\), \\(\\tan i_c = \\dfrac{4}{3}\\).",
          "\\(r = 45 \\times \\dfrac{4}{3} = 60\\) cm.",
        ],
        answer: "60 cm",
      },
      practiceSet: [
        { prompt: "A source lies 20 cm deep in a liquid of refractive index \\(\\sqrt{2}\\). Find the radius of the circle of light on the surface.", answer: "20 cm, since \\(i_c = 45^\\circ\\) and \\(\\tan 45^\\circ = 1\\)" },
        { prompt: "A lamp in a tank is lowered to twice its depth. What happens to the radius of the circle of light?", answer: "It doubles, since \\(r = h \\tan i_c\\) and \\(i_c\\) does not change" },
      ],
      pyqExampleId: "03565c87-c07e-4cf6-a8f3-4df54ff809c0",
      traps: [
        {
          title: "Sine in place of tangent",
          body: "The radius is the side opposite the critical angle in a right triangle whose upright side is the depth, so r = h tan ic, not h sin ic.",
        },
        {
          title: "Radius given when area is asked",
          body: "Some versions of this question ask the AREA of the surface. Find r first, then give πr² with its unit (m² or cm²).",
        },
      ],
    },
  ],
};
