import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EY_ATMOSPHERIC_NOTE: SubtopicNote = {
  subtopicName: "Atmospheric Refraction",
  title: "Atmospheric Refraction",
  oneLineDefinition:
    "Starlight and sunlight bend as they pass through layers of air of changing density, which makes stars twinkle and lets us see the Sun about 2 minutes before sunrise and after sunset.",
  whyItMatters:
    "3 questions. MCQs asked the cause of advance sunrise and delayed sunset (2024) and of the twinkling of stars (2026). Question 19 of 2023 asked to explain why stars twinkle, together with why danger signals are red.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsey-star-twinkle",
      name: "Why stars twinkle and planets do not",
      intuition:
        "Look at a coin at the bottom of a bucket while someone stirs the water: the coin seems to wobble. The air above us is always moving too, its layers hotter and cooler. Light from a far star passes through them and keeps bending a little differently, so the star seems to flicker.",
      definition:
        "- **Atmospheric refraction:** the bending of light by the earth's atmosphere, whose layers have refractive indices that change from place to place. Hotter air is lighter and has a slightly smaller refractive index than cooler air.\n" +
        "- Starlight bends towards the normal as it enters the atmosphere, so a star seen near the horizon appears slightly higher than its actual position.\n" +
        "- The air keeps changing, so the apparent position of the star fluctuates and the amount of starlight entering the eye flickers. Stars are so far away that they act as **point-sized sources**, so this flicker is seen as twinkling.\n" +
        "- **Planets do not twinkle:** they are much closer and look like extended sources. The changes from their many points average out to zero.",
      formula: {
        label: "The cause of twinkling",
        latex: "\\text{changing air layers} \\Rightarrow \\text{changing refraction} \\Rightarrow \\text{flickering position and brightness}",
      },
      authoredExample: {
        prompt: "Explain why the planets in the night sky do not twinkle, though the stars do.",
        steps: [
          "A star is very far, so it is a point source; small changes in the bending of its light make it flicker.",
          "A planet is much closer and looks like a small disc, a collection of many point sources.",
          "The flicker from all these points averages out to zero, so the planet shines steadily.",
        ],
        answer: "Planets are near and act as extended sources, so the changes in their light average out and they do not twinkle",
      },
      selfCheckExample: {
        prompt: "Why do objects seen through the hot air above a fire seem to waver?",
        steps: [
          "The air just above the fire is hotter and lighter than the air higher up, so its refractive index is a little less.",
          "The hot air keeps moving, so light from the object is bent by changing amounts.",
        ],
        answer: "Moving layers of hot and cool air keep changing the refraction, so the apparent position of the object wavers",
      },
      practiceSet: [
        { prompt: "Does a star near the horizon appear higher or lower than its actual position? Why?", answer: "Slightly higher, because the atmosphere bends its light towards the normal" },
        { prompt: "Why are stars called point-sized sources of light?", answer: "They are very far away" },
        { prompt: "Hot air or cool air: which has the smaller refractive index?", answer: "Hot air" },
      ],
      pyqExampleId: "c5aac045-c57e-47bd-b51d-fa1b781072d4",
      traps: [
        {
          title: "Giving scattering or reflection as the cause",
          body: "Twinkling comes from refraction by the atmosphere. Scattering explains colours of the sky; it does not make stars twinkle.",
        },
        {
          title: "Leaving out 'point source'",
          body: "A full explanation of twinkling says that a star is a point source because it is so far away. That is the reason planets do not twinkle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsey-two-minutes",
      name: "Advance sunrise and delayed sunset",
      intuition:
        "When the Sun is still just below the horizon, the atmosphere bends its light over the edge of the earth towards us. So we see the Sun before it has really risen, and we keep seeing it for a little while after it has really set.",
      definition:
        "- The Sun is visible about **2 minutes before** the actual sunrise and about **2 minutes after** the actual sunset, because of atmospheric refraction.\n" +
        "- **Actual sunrise** is when the Sun actually crosses the horizon.\n" +
        "- So the day is about 4 minutes longer than it would be without an atmosphere.\n" +
        "- The apparent **flattening of the Sun's disc** at sunrise and sunset is also due to atmospheric refraction.",
      table: {
        columns: ["What we see", "Cause"],
        rows: [
          { cells: ["Stars twinkle", "Atmospheric refraction"] },
          { cells: ["Sun seen 2 minutes before sunrise and after sunset", "Atmospheric refraction"] },
          { cells: ["Sun's disc looks flattened at sunrise and sunset", "Atmospheric refraction"] },
          { cells: ["Clear sky is blue", "Scattering of light"] },
        ],
      },
      practiceSet: [
        { prompt: "About how many minutes before the actual sunrise is the Sun seen?", answer: "About 2 minutes" },
        { prompt: "By how much does atmospheric refraction lengthen the day?", answer: "About 4 minutes (2 at sunrise and 2 at sunset)" },
        { prompt: "Why does the Sun's disc look flattened at sunrise?", answer: "Because of atmospheric refraction" },
      ],
      pyqExampleId: "abbbfba7-1ed5-41d7-b8ba-7bb5f23062be",
      traps: [
        {
          title: "Saying the day gets 2 minutes longer",
          body: "We gain about 2 minutes in the morning AND about 2 in the evening, so the day is about 4 minutes longer.",
        },
        {
          title: "Picking dispersion",
          body: "No splitting into colours is involved. The Sun is seen early and late because its light is bent: atmospheric refraction.",
        },
      ],
    },
  ],
};
