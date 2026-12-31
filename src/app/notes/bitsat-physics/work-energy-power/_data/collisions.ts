import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_WE_COLLISIONS_NOTE: SubtopicNote = {
  subtopicName: "Kinetic Energy, Momentum and Collisions",
  title: "Kinetic Energy, Momentum and Collisions",
  oneLineDefinition:
    "What changes and what stays the same when bodies bounce or break apart.",
  whyItMatters:
    "2 questions, 2 of them EASY. Momentum and the restitution rule are all you need.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpwe-restitution",
      name: "Coefficient of restitution and bouncing",
      intuition:
        "Restitution is the fraction of speed kept in a bounce. Height goes as speed squared, so height falls faster than speed.",
      definition:
        "- \\(e=\\dfrac{\\text{speed of separation}}{\\text{speed of approach}}\\).\n" +
        "- Impact speed from height \\(h\\): \\(\\sqrt{2gh}\\).\n" +
        "- After one bounce the speed is \\(e\\) times, and the height is \\(e^2h\\).\n" +
        "- \\(e=1\\) is elastic, \\(e=0\\) is perfectly inelastic.",
      visualizationSlug: "imat-collision-momentum",
      formula: {
        label: "Height after a bounce",
        latex: "h'=e^2h",
      },
      authoredExample: {
        prompt: "A ball dropped from 10 m bounces with \\(e=0.6\\). How high does it rise?",
        steps: [
          "\\(h'=0.36\\times10\\).",
        ],
        answer: "\\(3.6\\) m",
      },
      selfCheckExample: {
        prompt: "A ball falls from 9 m and rebounds to 4 m. Find \\(e\\).",
        steps: [
          "\\(e^2=\\dfrac49\\).",
        ],
        answer: "\\(\\dfrac23\\)",
      },
      practiceSet: [
        { prompt: "\\(e\\) for an elastic bounce?", answer: "\\(1\\)" },
        { prompt: "Impact speed from 5 m (\\(g=10\\))?", answer: "\\(10\\) m/s" },
        { prompt: "Speed 8 m/s, \\(e=0.75\\). Rebound speed?", answer: "\\(6\\) m/s" },
        { prompt: "Rebound height for \\(e=0\\)?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "0205108e-a12a-4efa-adee-51fd52bc6c88",
      traps: [
        {
          title: "Height scaled by e",
          body: "The height scales by \\(e^2\\). Using \\(e\\) gives a rebound that is too high.",
        },
        {
          title: "Kinetic energy confused with speed",
          body: "The energy kept is \\(e^2\\) of the original, not \\(e\\).",
        },
        {
          title: "Counting bounces",
          body: "After \\(n\\) bounces the height is \\(e^{2n}h\\). Count the bounces carefully.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwe-explosion",
      name: "Explosions and momentum",
      intuition:
        "The forces of an explosion are internal, so the total momentum just after equals that just before. At the top of a path that momentum is horizontal.",
      definition:
        "- Total momentum is conserved during an explosion.\n" +
        "- At the highest point, the velocity is \\(u\\cos\\theta\\), horizontal.\n" +
        "- Add momenta of pieces with their directions.\n" +
        "- Kinetic energy increases, coming from the explosive.",
      formula: {
        label: "Momentum balance",
        latex: "MV=m_1v_1+m_2v_2",
      },
      authoredExample: {
        prompt: "A 3 kg body at 4 m/s breaks into 1 kg at rest and 2 kg. Find the speed of the 2 kg piece.",
        steps: [
          "\\(3\\times4=2v\\).",
        ],
        answer: "\\(6\\) m/s",
      },
      selfCheckExample: {
        prompt: "A shell at the top of its path (speed 5 m/s) splits into equal halves; one drops from rest. Speed of the other?",
        steps: [
          "\\(m(5)=\\dfrac m2v\\).",
        ],
        answer: "\\(10\\) m/s",
      },
      practiceSet: [
        { prompt: "Is momentum conserved in an explosion?", answer: "Yes" },
        { prompt: "Is kinetic energy conserved in an explosion?", answer: "No" },
        { prompt: "2 kg at 6 m/s and 4 kg at \\(-3\\) m/s. Total momentum?", answer: "\\(0\\)" },
        { prompt: "Horizontal velocity at the top, \\(u=20\\), \\(\\theta=60^\\circ\\)?", answer: "\\(10\\) m/s" },
      ],
      pyqExampleId: "226db544-a439-495e-bcb5-fa5818d8c898",
      traps: [
        {
          title: "Launch speed at the top",
          body: "Only the horizontal part \\(u\\cos\\theta\\) remains at the highest point.",
        },
        {
          title: "Equal masses read as equal velocities",
          body: "Equal masses can still move very differently. Use the momentum equation.",
        },
      ],
    },
  ],
};
