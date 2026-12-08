import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_LI_LIGHT_NOTE: SubtopicNote = {
  subtopicName: "Light",
  title: "Light",
  oneLineDefinition:
    "We see things when light from them reaches our eyes; light bounces off mirrors (reflection), bends between materials (refraction), and a prism or raindrops split white light into seven colours (dispersion).",
  whyItMatters:
    "All nine questions of the chapter are on this page: three on seeing and plane mirrors, four on dispersion and the bending of light in the sky (rainbow, mirage, which colour bends least), and two on the eye (myopia and persistence of vision).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9lili-mirror",
      name: "Seeing and plane mirrors",
      intuition:
        "Raise your right hand in front of a mirror: your image raises its left. The image looks as far behind the glass as you stand in front, it is upright and the same size, but you could never catch it on a screen, because no light actually reaches the spot behind the mirror.",
      definition:
        "- We see an object only when **light from it enters our eyes**.\n" +
        "- **Reflection**: angle of incidence = angle of reflection.\n" +
        "- A **plane mirror** image is **virtual** (cannot be caught on a screen), **erect**, the **same size**, as far behind the mirror as the object is in front, and **laterally inverted** (left and right swapped).\n" +
        "- A **real** image can be caught on a screen and is usually inverted; a plane mirror never forms one.",
      table: {
        columns: ["Plane mirror image", "Yes or no"],
        rows: [
          { cells: ["Virtual", "Yes"] },
          { cells: ["Erect (upright)", "Yes"] },
          { cells: ["Same size as the object", "Yes"] },
          { cells: ["Laterally inverted", "Yes"] },
          { cells: ["Real or inverted", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "You stand 2 m in front of a plane mirror. How far are you from your image?",
        steps: ["The image is 2 m behind the mirror."],
        answer: "4 m",
      },
      practiceSet: [
        { prompt: "Why is AMBULANCE written backwards on the front of an ambulance?", answer: "Lateral inversion makes it read correctly in a driver's mirror" },
        { prompt: "A ray hits a mirror at 30° to the normal. At what angle does it reflect?", answer: "30° to the normal" },
        { prompt: "Can a plane mirror image be caught on a screen?", answer: "No, it is virtual" },
        { prompt: "Why can't we see in a completely dark room?", answer: "No light reaches our eyes from the objects" },
      ],
      pyqExampleId: "e69d3a0d-44c2-4556-a3a1-b966c513e641",
      traps: [
        {
          title: "Erect against laterally inverted",
          body: "A plane mirror image is upright (not upside down) but left and right are swapped. Both are true at once.",
        },
        {
          title: "Counting only the distance to the mirror",
          body: "The image is as far BEHIND the mirror as you are in front, so the distance from you to it is double.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9lili-dispersion",
      name: "Dispersion, rainbows and light in the air",
      intuition:
        "White light is a team of seven colours travelling together. A prism bends each colour by a slightly different amount, so they fan out: red bends least, violet most. Raindrops do the same with sunlight, which is a rainbow. Layers of hot and cool air bend light too, giving mirages and twinkling stars.",
      definition:
        "- **Dispersion**: white light splitting into seven colours, **VIBGYOR** (violet, indigo, blue, green, yellow, orange, red).\n" +
        "- **Red** bends (deviates) **least**; **violet** bends **most**.\n" +
        "- A **rainbow** is dispersion of sunlight by raindrops; it appears opposite the sun.\n" +
        "- **Atmospheric refraction** (bending in air layers of different temperature): twinkling of stars, stars looking higher than they are, sunrise seen early and sunset late, and the **mirage** on a hot road (unequal heating of the air).",
      table: {
        columns: ["Sight in the sky", "Cause"],
        rows: [
          { cells: ["Rainbow", "Dispersion by raindrops"] },
          { cells: ["Twinkling of stars", "Atmospheric refraction"] },
          { cells: ["Early sunrise, late sunset", "Atmospheric refraction"] },
          { cells: ["Mirage on a hot road", "Refraction through unequally heated air"] },
          { cells: ["Blue sky", "Scattering of light by air"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which colour bends the most in a prism?",
        steps: ["The opposite end of VIBGYOR from red."],
        answer: "Violet",
      },
      practiceSet: [
        { prompt: "How many colours does white light split into?", answer: "Seven" },
        { prompt: "What causes stars to twinkle?", answer: "Atmospheric refraction" },
        { prompt: "On which side of the sky does a rainbow appear?", answer: "Opposite the sun" },
        { prompt: "Why does the sky look blue?", answer: "Air scatters blue light more" },
      ],
      pyqExampleId: "c8762c50-b1c9-4fb8-95a1-9a5761e7dd40",
      traps: [
        {
          title: "Dispersion for every sky sight",
          body: "Only the rainbow is dispersion. Twinkling, early sunrise and mirages come from refraction in air layers.",
        },
        {
          title: "Reading VIBGYOR backwards",
          body: "Violet is first in VIBGYOR and bends the most. Check which end of the spectrum the question names.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9lili-eye",
      name: "The human eye",
      intuition:
        "The eye is a camera: the lens focuses light onto the retina at the back. If the eyeball is a little too long or too short, the picture lands in front of or behind the retina, and a spectacle lens moves it back into place.",
      definition:
        "- **Myopia (short sight)**: near things clear, far things blurred; the image forms **in front of** the retina. Corrected by a **concave** lens.\n" +
        "- **Hypermetropia (long sight)**: far things clear, near things blurred; the image forms **behind** the retina. Corrected by a **convex** lens.\n" +
        "- **Persistence of vision**: an image stays on the retina for about **1/16 of a second**, so quick pictures in a film blend into motion.\n" +
        "- The **retina** has rods (dim light) and cones (colour); the **iris** controls the size of the pupil.",
      table: {
        columns: ["Defect", "Sees clearly", "Corrected by"],
        rows: [
          { cells: ["Myopia (short sight)", "Near things", "Concave lens"] },
          { cells: ["Hypermetropia (long sight)", "Far things", "Convex lens"] },
          { cells: ["Presbyopia (old age)", "Neither well", "Bifocal lens"] },
        ],
      },
      selfCheckExample: {
        prompt: "A boy cannot read the blackboard from the back of the class but reads his book easily. Which lens does he need?",
        steps: ["Far things are blurred: short sight."],
        answer: "A concave lens",
      },
      practiceSet: [
        { prompt: "Which lens corrects long sight?", answer: "Convex" },
        { prompt: "Which part of the eye controls the size of the pupil?", answer: "The iris" },
        { prompt: "Which cells of the retina sense colour?", answer: "Cones" },
        { prompt: "Why does a film of still pictures look like motion?", answer: "Persistence of vision" },
      ],
      pyqExampleId: "a5452ba3-39d3-48e9-9541-6e5696ad2087",
      traps: [
        {
          title: "Short sight means near things are blurred",
          body: "Short sight means you see only SHORT distances well; it is far things that blur.",
        },
        {
          title: "Swapping the lenses",
          body: "Match the lens to where the image falls: in front of the retina needs the light spread out a little, behind it needs the light gathered.",
        },
      ],
    },
  ],
};
