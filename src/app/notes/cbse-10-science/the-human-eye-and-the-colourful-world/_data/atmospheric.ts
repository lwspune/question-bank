import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EY_ATMOSPHERIC_NOTE: SubtopicNote = {
  subtopicName: "Atmospheric Refraction",
  title: "Atmospheric Refraction: Twinkling Stars and Early Sunrise",
  oneLineDefinition:
    "Air of changing density bends starlight and sunlight by small, shifting amounts, so stars twinkle, appear a little higher than they are, and the sun is seen about two minutes before it rises and after it sets.",
  whyItMatters:
    "2 questions, both NCERT exercise questions: why stars twinkle and why planets do not. No board paper from 2023 to 2026 asked this section, but the same idea explains the advanced sunrise and the wavering air over a fire.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsey-twinkling",
      name: "Twinkling of stars and the advanced sunrise",
      intuition:
        "Look at a road on a hot day and the scene behind it shimmers, because the hot air above the road keeps changing how much it bends light. The whole atmosphere does this to starlight, all night long.",
      definition:
        "- The atmosphere is a medium whose **optical density changes** with height and temperature, and its layers are **always moving**. Light passing through it is **refracted** by changing amounts: **atmospheric refraction**.\n" +
        "- **Air over a fire** looks wavering because the hot air above it is optically rarer than the cooler air further up.\n" +
        "- **Stars twinkle:** a star is so far away that it is a **point source**. Its light keeps changing direction slightly, so the amount entering the eye **flickers**: the star looks brighter, then fainter.\n" +
        "- A star also **appears slightly higher** than its real position, because its light bends towards the normal as it enters denser air near the earth.\n" +
        "- **Planets do not twinkle:** they are much **closer**, so a planet is an **extended source**, a collection of many point sources. Their flickers average out.\n" +
        "- **Advanced sunrise and delayed sunset:** the sun is seen about **2 minutes before** it actually rises and about **2 minutes after** it sets, because refraction lifts its image above the horizon.",
      formula: {
        label: "Atmospheric refraction",
        latex: "\\text{changing optical density of air} \\rightarrow \\text{changing bending} \\rightarrow \\text{flicker}",
      },
      authoredExample: {
        prompt: "Why do stars twinkle?",
        steps: [
          "Starlight is refracted by layers of air whose optical density keeps changing.",
          "A star is a point source, so the slightly changing path makes the light reaching the eye flicker.",
          "The star seems to grow brighter and fainter by turns: it twinkles.",
        ],
        answer: "Atmospheric refraction of light from a point source through air of changing optical density",
      },
      selfCheckExample: {
        prompt: "Why do planets not twinkle?",
        steps: [
          "A planet is close, so it is an extended source made of many point sources.",
          "The changes in light from these sources cancel each other.",
        ],
        answer: "The flicker from the many point sources averages out to zero",
      },
      practiceSet: [
        { prompt: "Name the phenomenon behind the twinkling of stars.", answer: "Atmospheric refraction" },
        { prompt: "By about how long is sunrise advanced by atmospheric refraction?", answer: "About 2 minutes" },
        { prompt: "Why does the air just above a fire seem to waver?", answer: "Hot air is optically rarer and its density keeps changing, so the light from behind is refracted by changing amounts" },
        { prompt: "Does a star appear higher or lower than its true position?", answer: "Slightly higher" },
      ],
      pyqExampleId: "7f943736-4d7a-41a6-af63-7c3ad9eac0b7",
      traps: [
        {
          title: "Blaming scattering for twinkling",
          body: "Twinkling is atmospheric refraction; scattering explains the blue sky and the red sun at sunrise.",
        },
      ],
    },
  ],
};
