import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EY_ATMOSPHERIC_NOTE: SubtopicNote = {
  subtopicName: "Atmospheric Refraction",
  title: "Atmospheric Refraction: Twinkling Stars and Early Sunrise",
  oneLineDefinition:
    "The air's refractive index changes from layer to layer and moment to moment, so starlight flickers and the Sun is seen about two minutes before it rises and after it sets.",
  whyItMatters:
    "6 questions. Twinkling of stars is two MCQs and a long answer. The other three are long answers on early sunrise and delayed sunset (printed as pre-sunrise and post-sunset), with a diagram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsey-twinkling",
      name: "Twinkling of stars",
      intuition:
        "Look at a coin at the bottom of a pool while someone ripples the water: it wobbles. The air above us ripples all the time with heat, and a star is so far away that it is a single point of light, so even small ripples make it flicker.",
      definition:
        "- **Atmospheric refraction:** the refraction of light by the Earth's atmosphere, whose layers differ in temperature and density, and so in refractive index.\n" +
        "- A star is very far away, so it acts as a **point source** of light.\n" +
        "- The air's refractive index keeps changing, so the starlight is refracted by different amounts from moment to moment.\n" +
        "- The star's **apparent position** shifts slightly and the **amount of light** entering the eye keeps changing: it looks brighter, then fainter. This is **twinkling**.\n" +
        "- **Planets do not twinkle:** they are much nearer and look like extended sources, so the changes from their many points cancel out.\n" +
        "- Stars also look slightly **higher** than their real position, because their light bends as it comes down through denser air.",
      formula: {
        label: "Why a star twinkles",
        latex: "\\text{point source} + \\text{changing refractive index of air} \\rightarrow \\text{flickering position and brightness}",
      },
      authoredExample: {
        prompt: "Why does Venus not twinkle although it shines like a star?",
        steps: [
          "Venus is a planet, much nearer to us than any star.",
          "It is seen as a small disc, an extended source made of many point sources.",
          "The flicker from each point averages out over the disc, so the total light stays steady.",
        ],
        answer: "It is an extended source, so the changes cancel out",
      },
      practiceSet: [
        { prompt: "Name the phenomenon that makes stars twinkle.", answer: "Atmospheric refraction" },
        { prompt: "Why does a star behave as a point source?", answer: "It is very far away" },
        { prompt: "Does a star appear higher or lower than its real position?", answer: "Slightly higher" },
      ],
      pyqExampleId: "ac2b316b-b937-459e-b387-c53b94bc1686",
      traps: [
        {
          title: "Calling it scattering",
          body: "Twinkling is a bending of light by changing air layers, which is refraction. Scattering explains the colour of the sky, not twinkling.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsey-sunrise",
      name: "Early sunrise and delayed sunset",
      intuition:
        "At dawn the Sun is still just below the horizon, but the air bends its light down over the curve of the Earth towards you. Your eye assumes the light came straight, so you see the Sun above the horizon a little early.",
      definition:
        "- The air near the Earth is **denser** than the air higher up, so its refractive index **increases downwards**.\n" +
        "- When the Sun is just **below the horizon**, its light passes from rarer to denser layers and keeps **bending towards the normal**, reaching our eyes.\n" +
        "- We see the Sun along the arriving ray, **above the horizon**.\n" +
        "- So the Sun is seen about **2 minutes before** actual sunrise (**advance sunrise**) and about **2 minutes after** actual sunset (**delayed sunset**).\n" +
        "- Day length increases by about **4 minutes**.\n" +
        "- **Diagram:** the Earth with an observer, the horizon line, the real Sun below the horizon, its light curving through the atmosphere to the observer, and the apparent Sun above the horizon along the final ray.",
      formula: {
        label: "Gain in daylight",
        latex: "2\\ \\text{min (early sunrise)} + 2\\ \\text{min (late sunset)} \\approx 4\\ \\text{min}",
      },
      authoredExample: {
        prompt: "If the Earth had no atmosphere, would the day be longer or shorter? By about how much?",
        steps: [
          "Without air there is no atmospheric refraction.",
          "The Sun would be seen only when it is truly above the horizon.",
          "We would lose the 2 minutes at sunrise and the 2 minutes at sunset.",
        ],
        answer: "Shorter, by about 4 minutes",
      },
      practiceSet: [
        { prompt: "By how many minutes does atmospheric refraction advance sunrise?", answer: "About 2 minutes" },
        { prompt: "Which way does sunlight bend as it passes into denser air layers near the Earth?", answer: "Towards the normal" },
        { prompt: "What is the real position of the Sun when we first see it at sunrise?", answer: "Slightly below the horizon" },
      ],
      pyqExampleId: "97946971-f1d0-490d-982e-f589f565e56e",
      traps: [
        {
          title: "Two minutes in total",
          body: "The gain is about 2 minutes at each end of the day, so the day is about 4 minutes longer in all.",
        },
        {
          title: "Diagram without the apparent Sun",
          body: "Draw both the real Sun below the horizon and the apparent Sun above it, joined by the curved path of the light.",
        },
      ],
    },
  ],
};
