import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EY_ATMOSPHERIC_NOTE: SubtopicNote = {
  subtopicName: "Atmospheric Refraction",
  title: "Atmospheric Refraction: Why Stars Twinkle and Planets Do Not",
  oneLineDefinition:
    "The air's refractive index keeps changing from layer to layer and moment to moment, so the light of a far-away star flickers, while a nearer planet shines steadily.",
  whyItMatters:
    "2 questions, both written answers on the same idea: why stars twinkle (2025) and why planets do not twinkle (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsey-twinkling",
      name: "Twinkling of stars",
      intuition:
        "Look at a road far ahead on a hot afternoon: the things beyond it seem to shiver. Warm and cool air are bending the light by changing amounts. Starlight crosses the whole atmosphere, and because a star is only a tiny dot of light, even a small wobble makes it flicker.",
      definition:
        "- **Atmospheric refraction:** the bending of light by the Earth's atmosphere. Layers of air differ in temperature and density, so they have **different refractive indices**.\n" +
        "- Starlight is refracted **again and again** as it comes down through these layers. The atmosphere bends it **towards the normal**, so a star seen near the horizon looks slightly **higher** than it really is.\n" +
        "- The air is never still: its physical conditions keep changing. So the **apparent position** of the star keeps shifting a little.\n" +
        "- The **amount of starlight** entering the eye also keeps changing: the star looks brighter one moment and fainter the next.\n" +
        "- A star is very far away, so it is almost a **point source** of light, and these changes show. This flickering is **twinkling**.\n" +
        "- The same refraction lets us see the Sun about **2 minutes before** it actually rises and about **2 minutes after** it actually sets.",
      formula: {
        label: "The chain of reasons for twinkling",
        latex: "\\text{changing air layers} \\rightarrow \\text{changing refraction} \\rightarrow \\text{position and brightness flicker}",
      },
      authoredExample: {
        prompt: "A tree seen through the hot air rising above a bonfire seems to waver. Why?",
        steps: [
          "The air just above the fire is hotter and lighter (less dense) than the cooler air above it.",
          "Hotter air has a slightly smaller refractive index, so light from the tree is bent as it crosses these layers.",
          "The hot air keeps moving, so the bending keeps changing and the tree's apparent position shifts to and fro.",
        ],
        answer: "Atmospheric refraction on a small scale: the refractive index of the moving hot air keeps changing",
      },
      selfCheckExample: {
        prompt: "Would stars twinkle if they were seen from the surface of the Moon, which has no air? Give the reason.",
        steps: [
          "Twinkling is caused by refraction in the changing layers of air.",
          "With no atmosphere there is nothing to refract the starlight on its way.",
        ],
        answer: "No. Without an atmosphere there is no atmospheric refraction, so the stars shine steadily",
      },
      practiceSet: [
        { prompt: "Name the phenomenon that causes stars to twinkle.", answer: "Atmospheric refraction of starlight" },
        { prompt: "Does a star near the horizon appear higher or lower than its true position?", answer: "Slightly higher" },
        { prompt: "About how many minutes before actual sunrise is the Sun first seen?", answer: "About 2 minutes" },
      ],
      pyqExampleId: "23d60700-cbad-420e-a8e9-602549cde601",
      traps: [
        {
          title: "Twinkling put down to scattering",
          body: "Twinkling is a bending of light, so its cause is atmospheric refraction. Scattering is the reason for the blue sky, not for twinkling.",
        },
        {
          title: "Half the reason",
          body: "A full answer gives both effects: the apparent position flickers and the amount of light entering the eye changes. It also says why a star shows them: it is a point source.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsey-planets-steady",
      name: "Why planets do not twinkle",
      intuition:
        "One candle in a breeze flickers, but a hall lit by a hundred candles looks steady, because when one dims another brightens. A planet is near enough to look like a small disc, a crowd of light points, so the flickers cancel.",
      definition:
        "- Planets are **much closer** to the Earth than stars.\n" +
        "- So a planet is seen as an **extended source**, not a point.\n" +
        "- Think of the planet as a **collection of a large number of point sources** of light.\n" +
        "- Each point flickers on its own, but the total change in light from all of them **averages out to zero**.\n" +
        "- So the twinkling cancels and the planet shines steadily.",
      formula: {
        label: "Star and planet compared",
        latex: "\\text{star: point source} \\rightarrow \\text{twinkles} \\qquad \\text{planet: extended source} \\rightarrow \\text{steady}",
      },
      authoredExample: {
        prompt: "Moonlight also comes down through the same restless air as starlight. Why does the full Moon not twinkle?",
        steps: [
          "The Moon is very near the Earth, so we see it as a large disc, an extended source.",
          "Treat the disc as a huge number of point sources of light.",
          "The flicker from each point is different, and over the whole disc the changes average out, so the Moon looks steady.",
        ],
        answer: "It is an extended source, so the changes in light from its many points cancel out",
      },
      selfCheckExample: {
        prompt: "A planet and a star are both bright dots in the night sky. Which of the two is an extended source, and what does that mean?",
        steps: [
          "The planet is much nearer, so it has a size we can treat as many points.",
          "An extended source is one made of a large number of point sources.",
        ],
        answer: "The planet; it behaves as a large number of point sources of light",
      },
      practiceSet: [
        { prompt: "Is a star a point source or an extended source of light?", answer: "A point source (it is very far away)" },
        { prompt: "What happens to the total variation of light from all the points of a planet?", answer: "It averages out to zero" },
      ],
      pyqExampleId: "63073371-47ee-4e61-8d94-daee6da1c12a",
      traps: [
        {
          title: "Planets are farther than stars",
          body: "It is the reverse. Planets are much closer to us than stars, and being close is exactly what makes them look like extended sources.",
        },
        {
          title: "Saying only that planets are near",
          body: "Nearness is the start. The marks are in the next steps: an extended source, many point sources, and the changes averaging out to zero.",
        },
      ],
    },
  ],
};
