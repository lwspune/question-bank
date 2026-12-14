import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EY_EYE_NOTE: SubtopicNote = {
  subtopicName: "The Human Eye and Accommodation",
  title: "The Human Eye and Accommodation",
  oneLineDefinition:
    "The eye is a camera whose lens changes shape: light enters through the cornea, the iris sets the size of the pupil, the eye lens focuses a real, inverted image on the retina, and the ciliary muscles change the lens's focal length so that near and far objects are both seen clearly.",
  whyItMatters:
    "25 questions, seventeen of them from the board papers. The parts of the eye and accommodation were each asked every year from 2023 to 2026, mostly as one-mark MCQs: which part refracts most, which controls the light, which changes the lens, and what the ciliary muscles do for a near object.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsey-eye-parts",
      name: "Parts of the eye and what each does",
      intuition:
        "Follow the light in: through a clear window (cornea), past an adjustable hole (pupil, set by the iris), through a lens that can change its thickness, onto a screen at the back (retina), whose message goes to the brain along a cable (optic nerve).",
      definition:
        "- The eyeball is nearly spherical, about **2.3 cm** across.\n" +
        "- Light enters through the **cornea**, a thin transparent membrane that bulges out at the front. **Most of the refraction** of light entering the eye happens at the **outer surface of the cornea**.\n" +
        "- The **iris** is a dark muscular diaphragm behind the cornea that **controls the size of the pupil**. The **pupil** **regulates and controls the amount of light** entering the eye: it widens in dim light and narrows in bright light.\n" +
        "- The **crystalline eye lens** only **fine-tunes** the focus to different distances.\n" +
        "- The lens forms a **real, inverted** image on the **retina**, a light-sensitive screen whose cells send electrical signals along the **optic nerve** to the brain, which interprets them.",
      table: {
        columns: ["Part", "What it does"],
        rows: [
          { cells: ["Cornea", "Lets light in; does most of the refraction"] },
          { cells: ["Iris", "Controls the size of the pupil"] },
          { cells: ["Pupil", "Regulates the amount of light entering"] },
          { cells: ["Eye lens", "Fine adjustment of focus; forms the image"] },
          { cells: ["Ciliary muscles", "Change the curvature and focal length of the lens"] },
          {
            cells: ["Retina", "Light-sensitive screen where the image forms"],
          },
          { cells: ["Optic nerve", "Carries the signals to the brain"] },
        ],
      },
      practiceSet: [
        { prompt: "At which surface does most of the refraction of light entering the eye occur?", answer: "The outer surface of the cornea" },
        { prompt: "Which part controls the size of the pupil?", answer: "The iris" },
        { prompt: "Where is the image formed in the eye, and what is its nature?", answer: "On the retina; real and inverted" },
        { prompt: "What does the pupil do in bright light?", answer: "It becomes smaller, letting in less light" },
      ],
      pyqExampleId: "bfb5fe65-3e69-41cb-a551-8c96af9ef467",
      traps: [
        {
          title: "Most refraction at the eye lens",
          body: "Most of the bending happens at the outer surface of the cornea; the eye lens only fine-tunes the focus (board 2024 and 2025).",
        },
        {
          title: "Iris and pupil mixed up",
          body: "The iris is the muscle; the pupil is the opening it controls. The pair that admits different amounts of light is the iris and the pupil (board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsey-accommodation",
      name: "Accommodation: near point and far point",
      intuition:
        "To look at your palm the eye lens must bend light more, so the ciliary muscles squeeze and the lens bulges. To look at the sky they relax, and the lens flattens out.",
      definition:
        "- **Accommodation** (power of accommodation) is the ability of the eye lens to **adjust its focal length** so that both near and distant objects form clear images on the retina.\n" +
        "- It is done by the **ciliary muscles**. For a **distant** object they **relax**: the lens becomes **thin**, its focal length **increases**. For a **near** object they **contract**: the lens becomes **thick**, its focal length **decreases**.\n" +
        "- The distance from the lens to the retina is **fixed**, so the eye focuses by changing the focal length, not the image distance. When an object moves away, the image distance stays the same.\n" +
        "- **Near point** (least distance of distinct vision): the closest point seen clearly without strain, about **25 cm** for a young adult. The focal length cannot be made shorter than a limit, so objects nearer than 25 cm look blurred.\n" +
        "- **Far point**: the farthest point seen clearly, **infinity** for a normal eye. So a normal eye sees clearly from **25 cm to infinity**.",
      formula: {
        label: "Range of a normal eye",
        latex: "\\text{near point} \\approx 25\\ \\text{cm}, \\qquad \\text{far point} = \\infty",
      },
      authoredExample: {
        prompt: "You look up from a book to a distant hill. What happens to the ciliary muscles, the eye lens and its focal length?",
        steps: [
          "For a distant object the lens must bend light less.",
          "The ciliary muscles relax, so the lens becomes thinner.",
          "A thinner lens has a longer focal length; the image stays on the retina.",
        ],
        answer: "Ciliary muscles relax; lens becomes thin; focal length increases",
      },
      selfCheckExample: {
        prompt: "Why can a normal eye not see clearly an object placed 10 cm away?",
        steps: [
          "The ciliary muscles can make the focal length only so short.",
          "The near point of a normal eye is about 25 cm.",
        ],
        answer: "10 cm is closer than the near point (25 cm); the lens cannot shorten its focal length enough",
      },
      practiceSet: [
        { prompt: "Define the power of accommodation of the eye.", answer: "The ability of the eye lens to adjust its focal length to see near and far objects clearly" },
        { prompt: "What are the near point and far point of a normal eye?", answer: "About 25 cm and infinity" },
        { prompt: "What happens to the image distance in the eye when an object moves away?", answer: "Nothing; it stays equal to the lens-to-retina distance, the focal length changes instead" },
        { prompt: "Which part changes the focal length of the eye lens?", answer: "The ciliary muscles" },
      ],
      pyqExampleId: "24649af7-ef47-4a81-b316-9d43c9abf94b",
      traps: [
        {
          title: "Contracting ciliary muscles make the lens thin",
          body: "Contracting ciliary muscles make the lens thick, for near objects; relaxing makes it thin, for distant ones (board 2025 and 2026).",
        },
        {
          title: "Changing the image distance",
          body: "The eye cannot move its lens; it keeps the image distance fixed and changes the focal length.",
        },
      ],
    },
  ],
};
