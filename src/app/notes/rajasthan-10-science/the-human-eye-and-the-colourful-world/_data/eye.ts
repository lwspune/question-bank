import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EY_EYE_NOTE: SubtopicNote = {
  subtopicName: "The Human Eye and Accommodation",
  title: "The Human Eye and Accommodation",
  oneLineDefinition:
    "The eye forms an image on the retina through the cornea and the eye lens; the iris sets the size of the pupil, and the ciliary muscles change the lens so that both near and far objects stay in focus.",
  whyItMatters:
    "2 questions, both one mark and both on the same part: a 2023 MCQ asked what the muscles of the iris control, and a 2024 item asked which part of the eye controls the size of the pupil. Learn every part with its one job, because the options swap the iris and the ciliary muscles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsey-eye-parts",
      name: "Parts of the eye and what each does",
      intuition:
        "The eye works like a camera. Light enters through a clear window, passes through an adjustable hole, is focused by a lens and falls on a screen that sends the picture to the brain. Each part of the eye does one of those jobs.",
      definition:
        "- **Cornea:** the thin clear membrane at the front; most of the refraction of light happens here.\n" +
        "- **Iris:** a dark muscular diaphragm behind the cornea that **controls the size of the pupil**.\n" +
        "- **Pupil:** the opening through which light enters; it regulates the amount of light. In dim light it opens wide; in bright light it becomes small.\n" +
        "- **Eye lens:** a jelly-like lens that gives the finer adjustment of focal length to form a real, inverted image on the retina.\n" +
        "- **Ciliary muscles:** change the curvature, and so the focal length, of the eye lens.\n" +
        "- **Retina:** a delicate membrane with light-sensitive cells; signals go to the brain through the **optic nerves**.",
      table: {
        columns: ["Part", "Its job"],
        rows: [
          { cells: ["Cornea", "Lets light in and does most of the bending of light"] },
          {
            cells: ["Iris", "Controls the size of the pupil"],
            pyqExampleId: "fc7bc704-dd25-415f-81dd-8c7e7a5fd1d7",
            noteAmber: "Board 2024 asked which part controls the size of the pupil: the iris.",
          },
          { cells: ["Pupil", "Controls how much light enters the eye"] },
          { cells: ["Ciliary muscles", "Change the curvature and focal length of the eye lens"] },
          { cells: ["Retina", "Screen on which the image forms; its cells send signals to the brain"] },
        ],
      },
      practiceSet: [
        { prompt: "On which part of the eye is the image formed?", answer: "The retina" },
        { prompt: "What kind of image does the eye lens form on the retina?", answer: "Real and inverted" },
        { prompt: "What happens to the pupil when you walk from bright sunlight into a dark room?", answer: "It becomes larger to let in more light" },
      ],
      pyqExampleId: "1b6490d3-40f1-473f-a2b3-0888579ea998",
      traps: [
        {
          title: "Iris or ciliary muscles",
          body: "The iris changes the size of the pupil. The ciliary muscles change the shape of the lens. The MCQ options put the two side by side.",
        },
        {
          title: "Pupil and iris mixed up",
          body: "The pupil is the hole; the iris is the coloured muscle around it that makes the hole bigger or smaller.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsey-power-of-focus",
      name: "Accommodation, near point and far point",
      intuition:
        "Look at your hand, then at a far tree. Both stay sharp because the eye lens changes its thickness in a moment. Looking far, the lens is thin; looking near, it becomes thicker. This automatic change has a name: accommodation.",
      definition:
        "- **Accommodation:** the ability of the eye lens to adjust its focal length.\n" +
        "- Looking at a distant object: the ciliary muscles relax, the lens becomes thin and its focal length increases.\n" +
        "- Looking at a near object: the ciliary muscles contract, the lens becomes thicker and its focal length decreases.\n" +
        "- **Near point** (least distance of distinct vision): about **25 cm** for a young adult with normal vision. **Far point:** infinity for a normal eye.\n" +
        "- **Cataract:** in old age the lens may become milky and cloudy; vision can be restored by surgery.",
      formula: {
        label: "Range of clear vision for a normal eye",
        latex: "25\\ \\text{cm} \\le \\text{distance of object} \\le \\infty",
      },
      authoredExample: {
        prompt: "A student reads a book and then looks at the blackboard across the room. What happens to the ciliary muscles and the eye lens in each case?",
        steps: [
          "Reading (a near object): the ciliary muscles contract, the lens becomes thicker and its focal length becomes shorter.",
          "Blackboard (a far object): the ciliary muscles relax, the lens becomes thinner and its focal length becomes longer.",
          "This change of focal length is accommodation.",
        ],
        answer: "Near: muscles contract, lens thick, short focal length; far: muscles relax, lens thin, long focal length",
      },
      selfCheckExample: {
        prompt: "Why can a normal eye not see clearly a printed page held 10 cm away?",
        steps: [
          "The near point of a normal eye is about 25 cm.",
          "The lens cannot become thick enough to focus an object nearer than that.",
        ],
        answer: "10 cm is nearer than the near point (about 25 cm), so the lens cannot focus it",
      },
      practiceSet: [
        { prompt: "What is the far point of a normal eye?", answer: "Infinity" },
        { prompt: "What is the least distance of distinct vision for a young adult?", answer: "About 25 cm" },
        { prompt: "What is cataract?", answer: "The eye lens becoming milky and cloudy in old age, causing loss of vision" },
      ],
      traps: [
        {
          title: "Thinking the lens gets thin for near objects",
          body: "It is the other way: a near object needs a thicker lens with a shorter focal length.",
        },
      ],
    },
  ],
};
