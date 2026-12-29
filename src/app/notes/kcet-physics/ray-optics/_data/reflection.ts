import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_RY_REFLECTION_NOTE: SubtopicNote = {
  subtopicName: "Reflection and Refraction",
  title: "Reflection and Refraction",
  oneLineDefinition:
    "Mirrors, bending of light at a surface, and light that cannot get out.",
  whyItMatters:
    "9 questions, 4 of them from 2026. Measure every angle from the normal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpry-mirrors",
      name: "Reflection and mirrors",
      intuition:
        "A mirror throws a ray back at the same angle, like a ball from a wall. A curved mirror follows the same rule at each point. That is why parallel rays meet at one point.",
      definition:
        "- Angle of incidence \\(=\\) angle of reflection, both from the normal.\n" +
        "- Angle with the mirror: \\(90^\\circ-i\\). Deviation: \\(180^\\circ-2i\\).\n" +
        "- \\(f=\\dfrac R2\\), \\(\\dfrac1v+\\dfrac1u=\\dfrac1f\\), \\(m=-\\dfrac vu\\).\n" +
        "- Ray parallel to the axis goes through F. Ray through C comes back on itself.\n" +
        "- Convex mirror: always a virtual, erect, smaller image of a real object.\n" +
        "- Slab silvered at the back: the ray leaves at the angle \\(i\\), as from a plane mirror.",
      visualizationSlug: "opt-convex-mirror-rays",
      formula: {
        label: "Deviation by a mirror",
        latex: "\\delta=180^\\circ-2i",
      },
      authoredExample: {
        prompt: "An object is 30 cm in front of a concave mirror of focal length 20 cm. Find the image and the magnification.",
        steps: [
          "\\(\\dfrac1v=-\\dfrac1{20}+\\dfrac1{30}=-\\dfrac1{60}\\), \\(v=-60\\) cm.",
          "\\(m=-\\dfrac{-60}{-30}\\).",
        ],
        answer: "60 cm in front, real, m = −2",
      },
      selfCheckExample: {
        prompt: "A ray meets a plane mirror at \\(70^\\circ\\) to its surface. Find the deviation.",
        steps: [
          "\\(i=20^\\circ\\): \\(180^\\circ-40^\\circ\\).",
        ],
        answer: "140°",
      },
      practiceSet: [
        { prompt: "Radius 24 cm: focal length?", answer: "12 cm" },
        { prompt: "Mirror for the rear view of a car?", answer: "Convex" },
        { prompt: "Object between F and a concave mirror: image?", answer: "Virtual, larger" },
        { prompt: "i = 0: deviation?", answer: "180°" },
      ],
      pyqExampleId: "1cf9b429-ab13-446d-b9b1-b259012b118f",
      traps: [
        {
          title: "Silvered slab, no new angle",
          body: "The refractive index 1.5 is not needed. The ray bends in and bends out by the same amount, so only the reflection counts: \\(90^\\circ\\).",
        },
        {
          title: "Deviation is not the angle between the rays",
          body: "At \\(i=30^\\circ\\) the two rays make \\(60^\\circ\\), but the light has turned by \\(120^\\circ\\) from its old way.",
        },
        {
          title: "Always virtual",
          body: "A concave mirror and a convex lens give virtual images only for near objects. \"Always\" leaves only the convex mirror.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpry-refraction",
      name: "Refraction and apparent depth",
      intuition:
        "Light is slower in glass. A ray that enters at an angle turns towards the normal, as a cart turns when one wheel gets into sand. So a coin in water looks nearer than it is.",
      definition:
        "- \\(n=\\dfrac cv\\) and \\(n_1\\sin i=n_2\\sin r\\).\n" +
        "- \\(n\\) depends on both media and on the colour, not on the angle.\n" +
        "- \\(n=\\dfrac{\\text{real depth}}{\\text{apparent depth}}\\).\n" +
        "- Shift seen from above: \\(t\\left(1-\\dfrac1n\\right)\\).\n" +
        "- Frequency stays the same. Speed and wavelength are divided by \\(n\\).",
      visualizationSlug: "jee-apparent-depth",
      formula: {
        label: "Travelling microscope",
        latex: "n=\\dfrac{\\text{real depth}}{\\text{apparent depth}}",
      },
      authoredExample: {
        prompt: "A microscope reads 2.0 cm for a mark, 4.0 cm for the mark through a liquid, and 10.0 cm for dust on the liquid. Find \\(n\\).",
        steps: [
          "Real depth: 8 cm. Apparent depth: 6 cm.",
        ],
        answer: "\\(\\dfrac43\\)",
      },
      selfCheckExample: {
        prompt: "Light of 600 nm goes from air into glass with \\(n=1.5\\). Find the wavelength in the glass.",
        steps: [
          "\\(\\dfrac{600}{1.5}\\).",
        ],
        answer: "400 nm",
      },
      practiceSet: [
        { prompt: "Speed of light for n = 2?", answer: "\\(1.5\\times10^8\\) m/s" },
        { prompt: "Pool 4 m deep, n = 4/3: apparent depth?", answer: "3 m" },
        { prompt: "Does the frequency change in glass?", answer: "No" },
        { prompt: "Ray along the normal: bent?", answer: "No" },
      ],
      pyqExampleId: "ef537335-c5c0-4700-b381-6973a4b80235",
      traps: [
        {
          title: "Both depths from the dust",
          body: "Take each difference from the last reading: \\(8.123-5.123\\) and \\(8.123-6.123\\). The difference between the first two readings is only the shift.",
        },
        {
          title: "Double angle",
          body: "\\(i=2r\\) gives \\(\\sin2r=2\\sin r\\cos r\\), so \\(\\cos r=\\dfrac n2\\). The angle asked is \\(i\\), so do not lose the 2 in front.",
        },
        {
          title: "The ratio stays",
          body: "When the angle grows, both sines grow in the same ratio. So \\(n\\) does not depend on the angle of incidence.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpry-tir",
      name: "Total internal reflection",
      intuition:
        "Light that wants to leave glass bends away from the normal. At some angle it already runs along the surface. Beyond this angle it cannot get out, and all of it is reflected.",
      definition:
        "- Only from the denser to the rarer medium.\n" +
        "- \\(\\sin C=\\dfrac{n_{rarer}}{n_{denser}}=\\dfrac{v_{denser}}{v_{rarer}}\\).\n" +
        "- For air outside: \\(\\sin C=\\dfrac1n\\).\n" +
        "- Red: smallest \\(n\\), largest \\(C\\). Violet: smallest \\(C\\).\n" +
        "- Uses: optical fibres, prisms in binoculars, sparkle of diamond.",
      formula: {
        label: "Critical angle",
        latex: "\\sin C=\\dfrac{v_{denser}}{v_{rarer}}",
      },
      authoredExample: {
        prompt: "Light has a speed of \\(1.8\\times10^8\\) m/s in A and \\(2.4\\times10^8\\) m/s in B. Find \\(\\sin C\\) and say from which side total reflection is possible.",
        steps: [
          "\\(\\dfrac{1.8}{2.4}\\).",
          "A is denser.",
        ],
        answer: "0.75, from A to B",
      },
      selfCheckExample: {
        prompt: "A glass has a critical angle of \\(30^\\circ\\) in air. Find \\(n\\).",
        steps: [
          "\\(\\dfrac1{\\sin30^\\circ}\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "From air to water: total reflection?", answer: "Impossible" },
        { prompt: "n = √2: critical angle?", answer: "45°" },
        { prompt: "Which colour has the smallest critical angle?", answer: "Violet" },
        { prompt: "Larger n: critical angle?", answer: "Smaller" },
      ],
      pyqExampleId: "417b9dea-c1ea-4ac2-a159-34fb44c03fdf",
      traps: [
        {
          title: "B must be faster",
          body: "Light goes from A to B with a critical angle, so B is rarer and light is faster there. \\(\\dfrac V{\\sin\\theta}\\) is larger than \\(V\\), as it must be.",
        },
        {
          title: "Small n, large C",
          body: "Red is bent least, so it needs the largest angle before it is caught. Students often choose violet, because it is bent most.",
        },
      ],
    },
  ],
};
