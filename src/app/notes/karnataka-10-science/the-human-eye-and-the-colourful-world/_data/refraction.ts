import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EY_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Atmospheric Refraction",
  title: "Atmospheric Refraction: Twinkling Stars and Early Sunrise",
  oneLineDefinition:
    "Air of changing density bends light a little on its way through the atmosphere, which makes stars twinkle, lets us see the sun before it rises and after it sets, and makes objects above a fire waver.",
  whyItMatters:
    "1 question: a 2025 MCQ asked why the sun is seen about two minutes before sunrise and after sunset. Two effects of atmospheric refraction were also asked in 2024, filed with the spectrum under dispersion.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsey-air-bending",
      name: "Effects of atmospheric refraction",
      intuition:
        "The air is not one even layer. It is denser near the ground and thinner high up, and hot air is thinner than cool air. Light passing through these layers keeps bending slightly, so things in the sky are not quite where they seem.",
      definition:
        "- **Atmospheric refraction:** light crossing layers of air whose refractive index changes little by little is bent again and again on its way.\n" +
        "- **Wavering above a fire:** hot air is less dense and has a slightly lower refractive index than the cooler air above, and it keeps moving, so objects seen through it flicker.\n" +
        "- **Twinkling of stars:** coming down through ever denser air, starlight is bent towards the normal, so a star low in the sky looks **slightly higher** than it really is. The conditions keep changing, so the apparent position and brightness of the point-sized star **flicker**.\n" +
        "- **Planets do not twinkle:** they are much closer and act as **extended sources**; the flickering from their many points averages out.\n" +
        "- **Advance sunrise and delayed sunset:** the sun is seen about **2 minutes before** actual sunrise and about **2 minutes after** actual sunset.\n" +
        "- The **apparent flattening** of the sun's disc at sunrise and sunset is due to the same effect.",
      table: {
        columns: ["What we see", "Why"],
        rows: [
          { cells: ["Stars twinkle", "Starlight keeps bending by changing amounts in moving air"] },
          { cells: ["Planets do not twinkle", "They are extended sources, so the changes average out"] },
          { cells: ["Sun seen before it rises and after it sets", "The air bends its light, so it is seen while still slightly below the horizon"], pyqExampleId: "d9796c8a-fbbc-43d0-ad38-c9d0a0325f2a", noteAmber: "A 2025 MCQ asked the cause" },
          { cells: ["Sun's disc looks flattened near the horizon", "Atmospheric refraction"] },
          { cells: ["Objects waver above a fire", "Hot, lighter air has a slightly lower refractive index"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do planets not twinkle?", answer: "They are close and act as extended sources, so the flickering of their many point sources averages out" },
        { prompt: "Does a star near the horizon look higher or lower than its true position?", answer: "Slightly higher" },
        { prompt: "Name one effect, other than twinkling, caused by atmospheric refraction.", answer: "Advance sunrise and delayed sunset (or the flattened look of the sun near the horizon)" },
      ],
      pyqExampleId: "d9796c8a-fbbc-43d0-ad38-c9d0a0325f2a",
      traps: [
        {
          title: "Scattering in place of refraction",
          body: "Early sunrise, late sunset and twinkling are due to REFRACTION (bending). Scattering explains the blue sky and the red danger light, a different set of effects.",
        },
        {
          title: "Planets said to twinkle",
          body: "Only stars twinkle, because they are so far away that they act as points of light. Planets shine steadily.",
        },
      ],
    },
  ],
};
