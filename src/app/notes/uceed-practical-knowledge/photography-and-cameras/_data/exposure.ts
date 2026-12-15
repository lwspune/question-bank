import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_PH_EXPOSURE_NOTE: SubtopicNote = {
  subtopicName: "Exposure, Aperture and Filters",
  title: "Exposure, Aperture and Filters",
  oneLineDefinition:
    "What aperture, shutter speed and ISO do to a photograph, how depth of field changes, how f-numbers run, and how colour filters change a black and white picture.",
  whyItMatters:
    "This page has 6 questions, from 2015 to 2026, 5 of them MODERATE. Each turns on one rule of exposure or depth of field, so knowing the rules exactly is the whole skill.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckph-aperture-dof",
      name: "Aperture, f-numbers and depth of field",
      intuition:
        "The aperture is the opening in the lens. A wide opening lets in a lot of light but keeps only a thin slice of the scene sharp; a tiny opening lets in little light but keeps near and far things sharp together.",
      definition:
        "- **f-number:** focal length divided by the opening's diameter. A **small** f-number (f/2) is a **wide** opening; a large one (f/16) is a narrow opening.\n" +
        "- **Full stops:** f/1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22; each multiplies by about 1.4 and halves the light. Cameras also mark thirds of a stop between them.\n" +
        "- **Depth of field:** the zone in front of and behind the focused subject that looks sharp.\n" +
        "- **Shallower depth of field (blurred background):** wider aperture, subject closer to the camera, or a longer focal length.\n" +
        "- **Deeper depth of field (everything sharp):** narrower aperture, subject farther away, or a shorter (wide-angle) lens.\n" +
        "- **Not depth of field:** shutter speed changes exposure and motion blur, not the zone of sharpness.",
      table: {
        columns: ["Change", "Light let in", "Depth of field"],
        rows: [
          { cells: ["Wider aperture (smaller f-number)", "More", "Shallower"] },
          { cells: ["Narrower aperture (larger f-number)", "Less", "Deeper"] },
          { cells: ["Move closer to the subject", "Same", "Shallower"] },
          { cells: ["Longer focal length", "Same", "Shallower"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which f-number keeps the most of a landscape sharp, from the flowers at your feet to the hills: f/2.8, f/5.6 or f/16?",
        steps: ["Larger f-number means narrower opening.", "Narrower opening gives deeper depth of field."],
        answer: "f/16",
      },
      practiceSet: [
        { prompt: "What full stop comes after f/5.6?", answer: "f/8" },
        { prompt: "Does f/2 or f/11 let in more light?", answer: "f/2" },
        { prompt: "Does a faster shutter speed change depth of field?", answer: "No, only exposure and motion blur" },
      ],
      pyqExampleId: "8468b990-5630-4387-afb6-d3c8a05a85a3",
      traps: [
        {
          title: "Small number, big hole",
          body: "The f-number is a ratio, so it runs backwards: f/2 is a wider opening than f/16.",
        },
        {
          title: "Subject always sharp",
          body: "In a set of photos taken at different apertures the focused subject stays sharp in all of them. Judge depth of field by how blurred the objects in front and behind are.",
        },
        {
          title: "Shutter is a distractor",
          body: "Options often list shutter speed beside aperture, distance and focal length. Only the last three change depth of field.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckph-shutter-filters",
      name: "Shutter speed, ISO and colour filters",
      intuition:
        "Exposure is how much light builds the picture. Three settings control it: how wide the opening is, how long it stays open, and how sensitive the sensor is. A colour filter changes which colours reach the sensor, which shows up as lighter and darker greys in black and white.",
      definition:
        "- **Shutter speed:** how long the shutter stays open, so how long light reaches the sensor. Fast (1/1000 s) freezes motion; slow (1 s) blurs it.\n" +
        "- **Aperture:** the size of the opening (previous concept).\n" +
        "- **ISO:** the sensor's sensitivity; high ISO brightens the picture but adds grain.\n" +
        "- **Colour filter:** passes its own colour and blocks its complementary colour. In black and white, objects of the filter's own colour come out **lighter**, and objects of the opposite colour come out **darker**.\n" +
        "- **Complementary pairs:** red and cyan (blue-green), green and magenta, blue and yellow.",
      table: {
        columns: ["Filter", "Lightens", "Darkens"],
        rows: [
          { cells: ["Red", "Reds, oranges", "Blues, greens"] },
          { cells: ["Yellow", "Yellows", "Blues, mildly"] },
          { cells: ["Green", "Foliage, greens", "Reds"] },
          { cells: ["Blue", "Blues", "Reds, yellows"] },
        ],
      },
      selfCheckExample: {
        prompt: "A red apple sits on green leaves. In a black and white photo through a green filter, which looks darker, the apple or the leaves?",
        steps: ["A green filter passes green, so the leaves record light.", "It blocks red, so the apple records dark."],
        answer: "The apple",
      },
      practiceSet: [
        { prompt: "What does shutter speed control?", answer: "How long light reaches the sensor" },
        { prompt: "What is the complementary colour of green?", answer: "Magenta" },
        { prompt: "What does a high ISO add to a photo?", answer: "Grain (noise)" },
      ],
      pyqExampleId: "2b3126e2-4c9b-49f5-90f2-386854001d6e",
      traps: [
        {
          title: "Aperture or shutter",
          body: "The size of the opening is aperture; the time it stays open is shutter speed. Questions swap the two descriptions in the options.",
        },
        {
          title: "Filter's own colour goes light",
          body: "A filter does not darken its own colour. It lets that colour through, so in black and white that colour turns pale.",
        },
        {
          title: "Compare greys, not colours",
          body: "In a black and white set, compare which object is darkest in each photo against the others, not against the colour original.",
        },
      ],
    },
  ],
};
