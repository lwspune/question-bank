import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_ME_INDUCTION_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Induction",
  title: "Electromagnetic Induction with a Magnet and a Coil",
  oneLineDefinition:
    "A changing magnetic field through a coil produces a current in it, shown by a galvanometer; the current flows only while the magnet or the coil moves, and reverses when the motion reverses.",
  whyItMatters:
    "1 question: in 2024 the paper asked what a galvanometer joined to a coil shows when a bar magnet is pushed in, pulled out and held still. The present NCERT book leaves this topic out, so a short answer from this page is enough.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsme-induction",
      name: "Induced current from a moving magnet or coil",
      intuition:
        "A magnet near a coil does nothing while both sit still. Move one of them and the field through the coil changes, and that change pushes a current round the coil for as long as the motion lasts.",
      definition:
        "- **Electromagnetic induction:** when the magnetic field through a coil **changes**, a current is **induced** in the coil. Michael Faraday discovered it.\n" +
        "- A **galvanometer** joined to the coil shows the induced current by a deflection of its needle.\n" +
        "- The field can be changed by moving a magnet towards or away from the coil, moving the coil, or switching the current in a nearby coil on or off.\n" +
        "- Moving the magnet (or the coil) the **opposite way** gives a deflection in the **opposite direction**.\n" +
        "- If neither moves, the field does not change and there is **no current**.\n" +
        "- Karnataka asked this in 2024, though the present NCERT book (from 2023) leaves it out: learn the three cases and give it less time than the rest of the chapter.",
      authoredExample: {
        prompt: "A coil joined to a galvanometer is moved quickly towards the north pole of a magnet held still, and then stopped. Describe what the galvanometer shows.",
        steps: [
          "While the coil moves, the field through it changes, so a current is induced and the needle deflects.",
          "Once the coil stops, the field no longer changes and the needle comes back to zero.",
          "It is the relative motion of the coil and the magnet that matters, so moving the coil works as well as moving the magnet.",
        ],
        answer: "A deflection while the coil moves, none once it stops",
      },
      selfCheckExample: {
        prompt: "Two coils are wound on the same cardboard tube. Coil A is joined to a battery and a key, coil B to a galvanometer. What does the galvanometer show when the key is pressed and then kept pressed?",
        steps: [
          "Pressing the key starts the current in A, so the field through B changes: the needle deflects for a moment.",
          "With the key kept pressed, the current in A is steady and the field does not change: the needle returns to zero.",
        ],
        answer: "A short deflection, then zero",
      },
      practiceSet: [
        { prompt: "What instrument shows that a current has been induced in a coil?", answer: "A galvanometer" },
        { prompt: "What happens to the direction of the deflection when a magnet is pulled out of a coil instead of pushed in?", answer: "It is reversed" },
        { prompt: "Why is there no induced current when a magnet rests inside a coil?", answer: "The field through the coil is not changing" },
      ],
      pyqExampleId: "32f9899e-2917-4348-91f5-7642f6a7be1e",
      traps: [
        {
          title: "Current claimed while the magnet rests in the coil",
          body: "A magnet sitting still inside a coil induces nothing. Only a change in the field, from motion, gives a current.",
        },
        {
          title: "Same deflection for in and out",
          body: "Pushing the magnet in and pulling it out move the needle in opposite directions. Say \"opposite direction\" for the second case.",
        },
      ],
    },
  ],
};
