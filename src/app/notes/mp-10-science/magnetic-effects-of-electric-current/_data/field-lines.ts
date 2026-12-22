import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_FIELD_LINES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field and Field Lines",
  title: "Magnetic Field Lines and MRI",
  oneLineDefinition:
    "Field lines map a magnetic field: they leave the north pole, enter the south pole, close up inside the magnet and never cross; MRI uses the weak fields inside the body to make pictures of organs.",
  whyItMatters:
    "7 questions, one or more every year from 2023 to 2026. Written answers in 2023 and 2025 and a 2024 true or false ask why two field lines never cross (the 2025 one also wants the unit of field strength), a 2025 answer asks for two properties, a 2026 true or false asks if the lines are closed curves, and 2024 and 2026 ask what MRI stands for and where it is used.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsme-line-properties",
      name: "Properties of field lines and the unit of field",
      intuition:
        "Lay a bar magnet under a card, shake iron filings over it and tap the card. The filings settle into curved paths from one end to the other. Each path shows the way a small compass would point if you placed it there.",
      definition:
        "- **Magnetic field:** the space round a magnet where its pull or push can be felt. It has a **size** (strength) and a **direction**.\n" +
        "- **Direction of the field** at a point: the way the **north pole** of a compass needle moves when placed there.\n" +
        "- **Field lines** come out of the **north pole** and go into the **south pole** outside the magnet. Inside the magnet they run from **south to north**. So every field line is a **closed curve**.\n" +
        "- Where the lines are **close together**, the field is **strong** (near the poles). Where they are far apart, it is weak.\n" +
        "- **No two field lines cross.** At a crossing, a compass needle would have to point in two directions at the same time, and that cannot happen.\n" +
        "- The SI unit of magnetic field strength is the **tesla (T)**.",
      table: {
        columns: ["Property of field lines", "Reason or meaning"],
        rows: [
          { cells: ["They leave N and enter S outside the magnet", "A compass north pole is pushed away from N and pulled towards S"] },
          { cells: ["Inside the magnet they go from S to N", "So each line joins up with itself: a closed curve"] },
          { cells: ["They never cross each other", "The field has only one direction at a point"] },
          { cells: ["Crowded lines show a strong field", "The force on another pole placed there is larger"] },
          { cells: ["Unit of field strength", "Tesla (T)"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: magnetic field lines start at the north pole and end at the south pole.", answer: "False. They carry on inside the magnet from south to north, so they have no ends" },
        { prompt: "Near which part of a bar magnet is the field strongest, and how do the field lines show it?", answer: "Near the poles; the lines are most crowded there" },
        { prompt: "Name the SI unit of magnetic field strength.", answer: "The tesla (T)" },
      ],
      pyqExampleId: "6c667109-4652-4609-8f53-758f5c2a2507",
      traps: [
        {
          title: "Saying \"they do not cross\" with no reason",
          body: "A written answer needs the reason: at a crossing the compass needle would point two ways at once, which is impossible.",
        },
        {
          title: "Calling the lines open",
          body: "Outside the magnet the lines go N to S, but they continue inside from S to N. So the statement \"field lines are closed curves\" is true.",
        },
        {
          title: "Gauss or weber for the unit",
          body: "In SI units, magnetic field strength is measured in tesla (T). Write the full name and the symbol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsme-mri",
      name: "Magnetism in medicine: MRI",
      intuition:
        "Every electric current makes a magnetic field, and your nerves carry tiny currents. So your own body makes very weak magnetic fields, mostly from the heart and the brain. MRI turns such fields inside the body into pictures a doctor can read.",
      definition:
        "- **MRI** stands for **Magnetic Resonance Imaging**.\n" +
        "- Weak ion currents moving along **nerve cells** make magnetic fields inside the body. They are about **one-billionth** of the earth's magnetic field.\n" +
        "- The two organs where this field is large enough to matter are the **heart** and the **brain**.\n" +
        "- The magnetic field inside the body is used to form **images of body parts**. Doctors study these images to **diagnose diseases**.\n" +
        "- So MRI is used in **medicine**, for **medical diagnosis**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Full form of MRI", "Magnetic Resonance Imaging"] },
          { cells: ["Field used", "Magnetic field inside the body"] },
          { cells: ["What it produces", "Images of internal body parts"] },
          { cells: ["Field where it is used", "Medicine, for diagnosing diseases"] },
          { cells: ["Organs with a significant field", "Heart and brain"] },
        ],
      },
      practiceSet: [
        { prompt: "Which two organs of the human body produce a significant magnetic field?", answer: "The heart and the brain" },
        { prompt: "What carries the tiny currents that produce magnetic fields in the body?", answer: "Nerve cells (ion currents along the nerves)" },
      ],
      pyqExampleId: "9ebb13e4-4fad-4f7d-bf47-6362c2b970dc",
      traps: [
        {
          title: "\"Magnetic Ray Imaging\"",
          body: "The R is Resonance. Write Magnetic Resonance Imaging in full, with no word missing.",
        },
        {
          title: "Only the full form for a two-part answer",
          body: "When the paper asks \"what is MRI and where is it used\", give both: the full form with what it does, and its use in medicine for diagnosis.",
        },
      ],
    },
  ],
};
