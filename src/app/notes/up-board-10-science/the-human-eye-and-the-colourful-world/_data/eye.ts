import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EY_EYE_NOTE: SubtopicNote = {
  subtopicName: "The Human Eye and Accommodation",
  title: "The Human Eye and the Power of Accommodation",
  oneLineDefinition:
    "The eye lens forms a real, inverted image on the retina, and the ciliary muscles change its focal length so that a normal eye sees clearly from 25 cm to infinity.",
  whyItMatters:
    "7 questions. Four long answers ask for the power of accommodation, often with the near point and far point. The MCQs ask which part forms the image, which part controls the light, and the range of clear vision.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsey-eye-parts",
      name: "Parts of the eye and what each does",
      intuition:
        "The eye is a camera. The cornea and lens are its lens, the iris is the shutter that sets how wide the opening is, and the retina is the film where the picture lands.",
      definition:
        "- Light enters through the **cornea**, a thin transparent bulge at the front, which does most of the bending.\n" +
        "- The **iris** is a dark muscular ring that controls the size of the **pupil**, and so the **amount of light** entering the eye: small pupil in bright light, wide pupil in dim light.\n" +
        "- The **eye lens** fine-tunes the focus and forms a **real, inverted** image on the **retina**.\n" +
        "- The retina's light-sensitive cells send signals along the **optic nerve** to the brain, which sees the image the right way up.",
      table: {
        columns: ["Part", "Job"],
        rows: [
          { cells: ["Cornea", "Lets light in and does most of the refraction"] },
          { cells: ["Iris", "Controls the size of the pupil"] },
          { cells: ["Pupil", "The opening through which light enters"] },
          { cells: ["Eye lens", "Fine-tunes the focus; forms the image"] },
          { cells: ["Ciliary muscles", "Change the curvature of the lens"] },
          { cells: ["Retina", "Screen on which the image is formed"] },
          { cells: ["Optic nerve", "Carries the signals to the brain"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of image does the eye lens form on the retina?", answer: "Real and inverted" },
        { prompt: "What happens to the pupil when you walk into a dark room?", answer: "The iris opens it wide to let in more light" },
        { prompt: "Which nerve carries the signals from the retina to the brain?", answer: "The optic nerve" },
      ],
      pyqExampleId: "86b480cc-805c-44f9-9db3-b87f99d2d833",
      traps: [
        {
          title: "Iris and pupil swapped",
          body: "The pupil is only the hole. The iris is the muscle around it that changes its size, so the iris controls the light.",
        },
        {
          title: "The lens as the screen",
          body: "The lens forms the image; the retina is where the image is formed. A question asking where the image forms wants the retina.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsey-accommodation",
      name: "Power of accommodation, near point and far point",
      intuition:
        "Hold a finger close and then look at a far wall: your eye refocuses without you noticing. The ciliary muscles squeeze the lens fatter for near things and let it relax thin for far things. That automatic refocusing is accommodation.",
      definition:
        "- **Power of accommodation:** the ability of the eye lens to **adjust its focal length** so that both near and distant objects are focused on the retina.\n" +
        "- For a **distant** object the ciliary muscles **relax**: the lens becomes **thin**, its focal length **increases**.\n" +
        "- For a **near** object the ciliary muscles **contract**: the lens becomes **thick**, its focal length **decreases**.\n" +
        "- **Near point** (least distance of distinct vision): the nearest point seen clearly, **25 cm** for a normal young eye.\n" +
        "- **Far point:** the farthest point seen clearly, **infinity** for a normal eye.",
      formula: {
        label: "Range of clear vision, normal eye",
        latex: "25\\ \\text{cm (near point)} \\;\\rightarrow\\; \\infty\\ \\text{(far point)}",
      },
      authoredExample: {
        prompt: "You look up from a book to a tree far away. What do the ciliary muscles and the eye lens do?",
        steps: [
          "The tree is a distant object, so the lens needs a longer focal length.",
          "The ciliary muscles relax.",
          "The lens becomes thinner and its focal length increases, so the tree is focused on the retina.",
        ],
        answer: "The muscles relax; the lens becomes thin and its focal length increases",
      },
      practiceSet: [
        { prompt: "What is the least distance of distinct vision for a normal eye?", answer: "25 cm" },
        { prompt: "Does the eye lens become thick or thin when you look at a near object?", answer: "Thick (focal length decreases)" },
        { prompt: "Where is the far point of a normal eye?", answer: "At infinity" },
      ],
      pyqExampleId: "e07280a5-13d4-4f76-a485-4e0e5ab9b7f1",
      traps: [
        {
          title: "Thin lens for near objects",
          body: "It is the other way round. Near objects need a thick lens with a short focal length; distant objects need a thin one.",
        },
        {
          title: "Only the definition",
          body: "A full answer says how it happens: ciliary muscles contract or relax, the lens thickens or thins, the focal length falls or rises.",
        },
      ],
    },
  ],
};
