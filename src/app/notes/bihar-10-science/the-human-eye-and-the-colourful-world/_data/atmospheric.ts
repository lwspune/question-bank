import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EY_ATMOSPHERIC_NOTE: SubtopicNote = {
  subtopicName: "Atmospheric Refraction",
  title: "Atmospheric Refraction: Twinkling Stars and Steady Planets",
  oneLineDefinition:
    "Layers of air of changing density keep bending starlight by changing amounts, so a point-like star flickers, while a planet, a disc of many points, shines steadily; the same bending shows the Sun before it really rises.",
  whyItMatters:
    "2 questions, both in 2025: an MCQ asked which property of light makes stars twinkle, and a written answer asked why planets do not twinkle. Both rest on atmospheric refraction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsey-twinkling",
      name: "Atmospheric refraction and the twinkling of stars",
      intuition:
        "Look at a coin at the bottom of a bucket of rippling water: it seems to shake. Our air is like that water. Its layers keep moving and changing, so light from a far-off star wobbles on its way to us.",
      definition:
        "- **Atmospheric refraction** is the bending of light by the Earth's atmosphere, whose layers have different densities and keep changing.\n" +
        "- Starlight is bent more and more as it enters denser, lower air, so a star appears **slightly higher** than it really is.\n" +
        "- The air is not still, so the **apparent position** of a star keeps shifting a little, and the **amount of light** entering the eye keeps changing.\n" +
        "- The star looks brighter one moment and fainter the next. This flicker is **twinkling**, and the phenomenon behind it is **refraction**, not reflection or scattering.\n" +
        "- The same refraction makes the Sun visible about **2 minutes before** the actual sunrise and about **2 minutes after** the actual sunset.",
      table: {
        columns: ["Effect", "What we see", "Cause"],
        rows: [
          { cells: ["Twinkling of stars", "Stars flicker in brightness", "Atmospheric refraction"] },
          { cells: ["Star seen higher", "Apparent position above the real one", "Bending of light in the atmosphere"] },
          { cells: ["Advance sunrise and delayed sunset", "Sun seen about 2 minutes early and 2 minutes late", "Atmospheric refraction"] },
          { cells: ["Wavering air over a fire", "Objects behind hot air seem to shake", "Refraction by air of changing density"] },
        ],
      },
      practiceSet: [
        { prompt: "Does a star appear higher or lower than its real position?", answer: "Slightly higher" },
        { prompt: "About how many minutes before the actual sunrise is the Sun seen?", answer: "About 2 minutes" },
        { prompt: "Why does an object seen through the hot air above a fire seem to waver?", answer: "The hot air has a changing density, so it bends the light by changing amounts" },
      ],
      pyqExampleId: "e65eca7e-0a7f-429c-a382-e0133bb24859",
      traps: [
        {
          title: "Twinkling put down to scattering",
          body: "Scattering explains the colour of the sky. Twinkling comes from REFRACTION by moving layers of air.",
        },
        {
          title: "Twinkling blamed on the star",
          body: "A star does not switch itself on and off. Its light only seems to flicker because our atmosphere keeps changing the path of that light.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsey-planets",
      name: "Why planets do not twinkle",
      intuition:
        "One candle seen through a shaking window flickers, but a whole row of candles behind the same window looks steady: when one dims, another brightens, and the total hardly changes. A planet is the row of candles.",
      definition:
        "- Stars are very far away, so each one acts as a **point source** of light. When refraction shifts its light, the whole of it shifts, and it twinkles.\n" +
        "- Planets are **much closer** to the Earth, so each one is seen as an **extended source**, a small disc.\n" +
        "- An extended source can be taken as a **collection of a large number of point sources**.\n" +
        "- The changes in the light from all these points **average out to zero**: when some dim, others brighten.\n" +
        "- So the total light entering the eye stays steady, and planets **do not twinkle**.\n" +
        "- A full answer has three steps: a star is a point source; a planet is an extended source of many points; the variations from these points cancel out.",
      table: {
        columns: ["Point", "Star", "Planet"],
        rows: [
          { cells: ["Distance from Earth", "Very far", "Much nearer"] },
          { cells: ["Seen as", "A point source", "An extended source (a small disc)"] },
          { cells: ["Effect of moving air", "Its light flickers", "Changes from its many points average out"] },
          { cells: ["Twinkles?", "Yes", "No"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of source of light is a star, as seen from the Earth?", answer: "A point source" },
        { prompt: "Why does a planet behave as an extended source?", answer: "It is much closer to the Earth, so it is seen as a small disc made of many points" },
        { prompt: "Which shines steadily in the night sky: the planet Venus or a distant star?", answer: "Venus, because a planet is an extended source" },
      ],
      pyqExampleId: "c48f4505-b45a-42ea-9b60-853d3262734e",
      traps: [
        {
          title: "Planets said to make their own light",
          body: "Planets only reflect sunlight. That is not why they are steady. They are steady because they are extended sources, whose many points average out the flicker.",
        },
        {
          title: "Saying the atmosphere does not bend planet light",
          body: "Light from a planet IS refracted by the same moving air. The flicker of each point is still there, but the points cancel each other out.",
        },
      ],
    },
  ],
};
