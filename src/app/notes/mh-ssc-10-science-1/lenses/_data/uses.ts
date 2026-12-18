import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_LN_USES_NOTE: SubtopicNote = {
  subtopicName: "Uses of Lenses",
  title: "Uses of Lenses: Microscopes, Telescopes and More",
  oneLineDefinition:
    "A convex lens of small focal length is a simple microscope; two convex lenses make a compound microscope or a refracting telescope; concave lenses are used in peep holes, torches, spectacles and laser equipment.",
  whyItMatters:
    "5 questions, three of them from board papers, and all three ask the same reason: why a simple microscope is used for watch repairs (2016, 2022, 2024). The textbook adds that reason too, and the working of an astronomical telescope.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ln-microscope",
      name: "Simple and compound microscopes",
      intuition:
        "A tiny watch part held at 25 cm looks too small to work on, and bringing it closer only blurs it. A convex lens close to the eye gives a bigger, upright image you can see clearly.",
      definition:
        "- **Simple microscope (magnifying lens):** a convex lens with a small focal length. An object placed close to it, within its focus, gives a **virtual, erect and bigger** image. It can give an image about **20 times** larger.\n" +
        "- **Uses:** watch repair, testing precious gems and finding their defects.\n" +
        "- **Apparent size** depends on the angle the object subtends at the eye, so a small object must be brought near the eye to be seen clearly.\n" +
        "- **Compound microscope:** two convex lenses, the **objective** (smaller cross-section, smaller focal length) and the **eyepiece** (bigger cross-section, larger focal length), fitted in a metal tube so that the distance between them can be changed, with their axes along one line.\n" +
        "- Magnification happens in **two stages**: the image formed by the objective acts as the object for the eyepiece. The combined effect gives higher magnification, enough for blood cells, plant and animal cells and bacteria.\n" +
        "- **Reason, board style:** watch parts are very small (fact); a simple microscope, a convex lens of small focal length, gives a virtual, erect and magnified image of an object within its focus (principle); so the repairer sees the minute parts clearly while repairing (conclusion).",
      table: {
        columns: ["Point", "Simple microscope", "Compound microscope"],
        rows: [
          { cells: ["Lenses", "One convex lens of small focal length", "Two convex lenses: objective and eyepiece"] },
          { cells: ["Image", "Virtual, erect, about 20 times larger", "Magnified in two stages"] },
          {
            cells: ["Used for", "Watch repair, testing gems", "Blood cells, plant and animal cells, bacteria"],
            noteAmber: "Board 2016, 2022 and 2024 each asked why watch repairers use a simple microscope.",
            pyqExampleId: "ab3aaf29-e30b-4ffe-a818-7dc349d17b85",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why are bacteria studied under a compound microscope and not a simple microscope?",
        steps: [
          "A simple microscope magnifies only about 20 times, not enough for minute living beings.",
          "A compound microscope magnifies in two stages, giving a much higher magnification.",
        ],
        answer: "Bacteria are too minute; only the two-lens compound microscope magnifies them enough",
      },
      practiceSet: [
        { prompt: "Name the two lenses of a compound microscope.", answer: "The objective and the eyepiece, both convex" },
        { prompt: "Which lens of a compound microscope has the smaller focal length?", answer: "The objective" },
        { prompt: "Give two uses of a simple microscope.", answer: "Watch repair, and testing precious gems for defects" },
      ],
      pyqExampleId: "ab3aaf29-e30b-4ffe-a818-7dc349d17b85",
      traps: [
        {
          title: "A reason that only restates the question",
          body: "'Watch parts are small, so a microscope is used' misses the principle. Say what the lens does: a convex lens of small focal length forms a virtual, erect, magnified image.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ln-telescope",
      name: "Telescopes and other uses of lenses",
      intuition:
        "A telescope's front lens is wide so that it can gather as much of the faint light from a star as possible; the small lens near the eye then magnifies the image the front lens makes.",
      definition:
        "- A **telescope** shows distant objects clearly in magnified form. Those used for stars and planets are **astronomical telescopes**.\n" +
        "- Two types: the **refracting telescope** uses lenses; the **reflecting telescope** uses mirrors and also lenses.\n" +
        "- In the refracting telescope the **objective** has a **large diameter** and **larger focal length**, so the maximum light from a distant object is collected. The **eyepiece** is smaller with a smaller focal length.\n" +
        "- The image formed by the objective acts as the object for the eyepiece, which forms the final image. Both lenses sit in a metal tube with the distance between them adjustable and their axes on one line. The same objective with different eyepieces gives different magnifications.\n" +
        "- **Concave lenses** are used in medical equipment, scanners and CD players (which use laser light), the peep hole in a door, spectacles for nearsightedness, a torch (to spread the light of a small bulb), and in front of or inside the eyepiece of a camera, telescope or microscope.\n" +
        "- **Convex lenses** are used in cameras, projectors, spectrographs and spectacles for farsightedness.",
      table: {
        columns: ["Lens", "Where it is used", "What it does there"],
        rows: [
          {
            cells: ["Objective of a refracting telescope", "Front of the telescope", "Large diameter collects the most light from a distant object"],
            pyqExampleId: "bd0a135c-c8c9-44f6-bde0-a4d9049d34c9",
          },
          { cells: ["Eyepiece of a telescope", "Near the eye", "Forms the final magnified image"] },
          { cells: ["Concave lens in a peep hole", "Front door", "Lets us see a large area outside"] },
          { cells: ["Concave lens in a torch", "In front of the bulb", "Spreads the light widely"] },
          { cells: ["Convex lens", "Camera, projector, spectrograph", "Forms images"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does the objective lens of a telescope have a large diameter?",
        steps: [
          "Light from a distant star is faint.",
          "A wide lens collects the maximum amount of light from it.",
        ],
        answer: "So that it collects the maximum light from the distant object",
      },
      practiceSet: [
        { prompt: "Name the two types of telescope.", answer: "Refracting (uses lenses) and reflecting (uses mirrors and also lenses)" },
        { prompt: "Why is a concave lens used in a torch?", answer: "To spread widely the light produced by the small bulb" },
        { prompt: "Which type of lens is used in the peep hole of a door?", answer: "One or more concave lenses" },
      ],
      pyqExampleId: "bd0a135c-c8c9-44f6-bde0-a4d9049d34c9",
      traps: [
        {
          title: "Swapping the telescope and microscope objectives",
          body: "A telescope's objective is large with a long focal length; a compound microscope's objective is small with a short focal length.",
        },
        {
          title: "Calling every lens in a camera convex",
          body: "Cameras mainly use convex lenses, but a concave lens is added in front of or inside the eyepiece for good quality images.",
        },
      ],
    },
  ],
};
