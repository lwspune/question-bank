import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EY_EYE_NOTE: SubtopicNote = {
  subtopicName: "The Human Eye and Accommodation",
  title: "The Eye, the Ciliary Muscles and the Near Point",
  oneLineDefinition:
    "The eye lens makes a real, inverted image on the retina, and the ciliary muscles change the lens's focal length so that a normal eye sees clearly from about 25 cm out to infinity.",
  whyItMatters:
    "4 questions. Two blanks (2024 and 2026) want the near point, 25 cm. A 2025 MCQ asks which part changes the focal length of the lens, and a 2025 written answer asks why a normal eye cannot see clearly closer than 25 cm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsey-eye-parts",
      name: "Parts of the eye and the job of each",
      intuition:
        "Follow the light. It passes the clear front window, goes through a hole whose size a coloured ring controls, is focused by a soft lens, and lands on a screen of light-sensitive cells at the back. The brain does the rest.",
      definition:
        "- **Cornea:** the thin clear skin bulging at the front. Light enters here, and most of the bending of light happens here.\n" +
        "- **Iris:** a dark muscle ring behind the cornea. It sets the size of the **pupil**, so it controls **how much light** goes in.\n" +
        "- **Eye lens:** made of a soft, jelly-like material. It adjusts the focus and forms a **real, inverted** image on the retina.\n" +
        "- **Ciliary muscles:** hold the lens and change its **curvature**, and so its **focal length**.\n" +
        "- **Retina:** a delicate layer with a very large number of light-sensitive cells. They turn light into electrical signals.\n" +
        "- **Optic nerve:** carries those signals to the brain, which lets us see the object as it really is.",
      table: {
        columns: ["Part of the eye", "What it does"],
        rows: [
          { cells: ["Cornea", "Lets light in and bends it the most"] },
          { cells: ["Iris", "Changes the size of the pupil"] },
          { cells: ["Pupil", "The opening that lets light into the eye"] },
          { cells: ["Eye lens", "Focuses the light and forms the image"] },
          {
            cells: ["Ciliary muscles", "Change the curvature, and so the focal length, of the lens"],
            pyqExampleId: "409bd0f6-537a-4907-86da-1790b37e00d8",
            noteAmber: "Board 2025 asked which part changes the focal length of the eye lens.",
          },
          { cells: ["Retina", "The screen where the image forms"] },
          { cells: ["Optic nerve", "Takes the signals to the brain"] },
        ],
      },
      practiceSet: [
        { prompt: "On which part of the eye is the image formed?", answer: "On the retina" },
        { prompt: "Which part of the eye controls the amount of light that enters it?", answer: "The iris (by changing the size of the pupil)" },
        { prompt: "Is the image on the retina erect or inverted?", answer: "Inverted (and real)" },
      ],
      pyqExampleId: "409bd0f6-537a-4907-86da-1790b37e00d8",
      traps: [
        {
          title: "Picking the iris for focal length",
          body: "The iris only changes the size of the pupil. The part that makes the lens thicker or thinner, and so changes its focal length, is the ciliary muscles.",
        },
        {
          title: "The pupil as a muscle",
          body: "The pupil is just the opening. It has no muscle of its own: the iris around it widens or narrows it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsey-near-point",
      name: "Accommodation, the near point and the far point",
      intuition:
        "Bring your thumb slowly towards your nose. At first it stays sharp, because the ciliary muscles squeeze the lens fatter. Then, a little closer than a ruler's length, it blurs: the lens cannot get any fatter. That limit is your near point.",
      definition:
        "- **Accommodation:** the ability of the eye lens to **adjust its focal length**, so that both near and far objects are focused on the retina.\n" +
        "- **Looking far:** the ciliary muscles **relax**, the lens becomes **thin**, its focal length **increases**.\n" +
        "- **Looking near:** the ciliary muscles **contract**, the lens becomes **thick** (more curved), its focal length **decreases**.\n" +
        "- The focal length **cannot be made smaller than a certain limit**.\n" +
        "- **Near point** (also called the **least distance of distinct vision**): the closest distance at which an object is seen clearly without strain. For a young adult with normal vision it is about **25 cm**.\n" +
        "- **Far point:** the farthest point the eye sees clearly. For a normal eye it is at **infinity**.",
      formula: {
        label: "Range of clear vision of a normal eye",
        latex: "\\text{near point} \\approx 25\\ \\text{cm} \\qquad \\text{far point} = \\infty",
      },
      authoredExample: {
        prompt: "Riya reads her phone and then looks out of the window at a hill far away. What happens to her ciliary muscles and her eye lens?",
        steps: [
          "The hill is a distant object, so the eye needs a longer focal length.",
          "The ciliary muscles relax.",
          "The lens becomes thinner, its focal length increases, and the hill is focused on the retina.",
        ],
        answer: "The ciliary muscles relax; the lens becomes thinner and its focal length increases",
      },
      selfCheckExample: {
        prompt: "Sunil is watching a match far across the ground. He then looks down at the scorecard in his hand. Do his ciliary muscles contract or relax, and does the focal length of his eye lens go up or down?",
        steps: [
          "The scorecard is a near object, so the lens must bend light more strongly.",
          "The ciliary muscles contract and the lens becomes more curved (thicker).",
          "A thicker lens has a shorter focal length.",
        ],
        answer: "The muscles contract; the focal length goes down",
      },
      practiceSet: [
        { prompt: "What is the far point of a normal eye?", answer: "Infinity" },
        { prompt: "What do the ciliary muscles do when you look at a nearby object?", answer: "They contract, so the lens becomes thicker and its focal length decreases" },
        { prompt: "Give another name for the least distance of distinct vision.", answer: "The near point of the eye" },
      ],
      pyqExampleId: "3f4fb63f-8c0e-4258-920b-61bd348b838f",
      traps: [
        {
          title: "Contracting muscles make the lens thin",
          body: "It is the other way round. Contracted ciliary muscles make the lens thicker, for near objects. Relaxed muscles make it thinner, for far objects.",
        },
        {
          title: "Near point without its unit",
          body: "The near point is a distance in centimetres. A bare number in the blank, or the wrong unit such as metres, loses the mark.",
        },
        {
          title: "Reason without the limit",
          body: "When asked why a normal eye cannot see an object held too close, give the key point: the focal length of the eye lens cannot be made smaller than a certain minimum, so the image would fall behind the retina.",
        },
      ],
    },
  ],
};
