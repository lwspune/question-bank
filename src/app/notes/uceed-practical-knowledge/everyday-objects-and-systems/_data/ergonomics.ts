import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_EO_ERGONOMICS_NOTE: SubtopicNote = {
  subtopicName: "Stability, Grip and Ergonomics",
  title: "Stability, Grip and Ergonomics",
  oneLineDefinition:
    "Whether a chair, table or stool stays upright, how a body keeps its balance, and how products are sized and shaped to fit the human body.",
  whyItMatters:
    "This page has 8 questions, from 2016 to 2023, 7 of them MODERATE. Two ideas answer nearly all of them: the centre of gravity over the base, and designing for the right range of bodies.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckeo-stability",
      name: "Centre of gravity and stability",
      intuition:
        "Anything stays upright while the point straight below its centre of gravity lies inside the area its feet or legs enclose on the floor. Push it until that point leaves the area, and it tips.",
      definition:
        "- **Base of support:** the area enclosed by all the points touching the floor. Three or more contacts not in a line make an area; two contacts, or contacts in a line, make only a line it can tip across.\n" +
        "- **Stable:** the centre of gravity sits low and well inside the base, so a small push cannot move it outside.\n" +
        "- **Loads shift the centre of gravity:** a person on a stool's top step, or a box held in front of the body, moves the combined centre toward the load. The base must reach under it.\n" +
        "- **Bodies balance by leaning:** carrying a heavy load in front, a person leans back so the combined centre stays above the feet.\n" +
        "- **Wide and low beats tall and narrow.**",
      table: {
        columns: ["Design", "Stability"],
        rows: [
          { cells: ["Legs at the corners of a broad base", "Stable"] },
          { cells: ["All contacts along one line", "Tips across that line"] },
          { cells: ["Top step overhanging its legs", "Tips when stood on"] },
          { cells: ["Low, heavy base", "Hard to tip"] },
        ],
      },
      selfCheckExample: {
        prompt: "A lamp stands on a single round foot 20 cm across. Its centre of gravity is 10 cm off the foot's centre, pulled sideways by its arm. Does it stand?",
        steps: ["The foot reaches 10 cm from its centre in every direction.", "A centre 10 cm off sits exactly on the edge, about to tip."],
        answer: "Only just; any push toward the arm tips it",
      },
      practiceSet: [
        { prompt: "What decides whether an object tips?", answer: "Whether its centre of gravity stays above its base" },
        { prompt: "A man carries a heavy box in front of him. Which way does he lean?", answer: "Backward" },
        { prompt: "Why is a stool whose legs are all in a line unstable?", answer: "It has no area of base, only a line to tip across" },
      ],
      pyqExampleId: "2e08248b-6d80-44a7-98e7-8e4850595d17",
      traps: [
        {
          title: "Check every direction",
          body: "A design may be stable front to back but tip sideways. The base must surround the centre of gravity in every direction.",
        },
        {
          title: "Load moves the centre",
          body: "Judge stability with the person or load in place, not the empty object.",
        },
        {
          title: "Looks sturdy, tips anyway",
          body: "Thick legs do not help if they meet the floor inside the overhang. Look at where the contacts are, not how heavy the parts look.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckeo-body-fit",
      name: "Designing for the body",
      intuition:
        "Bodies vary, so a product is sized for a chosen range of people. A door must clear the tallest; a shelf must be reachable by the shortest. Handles and work heights should keep joints in their natural, relaxed positions.",
      definition:
        "- **Percentiles:** the 95th percentile is the size only 5 out of 100 people exceed; the 5th percentile is the size only 5 out of 100 fall below.\n" +
        "- **Clearance (doors, legroom):** use the large end, the 95th percentile of the taller group.\n" +
        "- **Reach (shelves, switches):** use the small end, the 5th percentile of the shorter group.\n" +
        "- **Neutral wrist:** a handle should let the wrist stay straight in line with the forearm during the action.\n" +
        "- **Power grip:** the strongest hold, fingers wrapped round the object and closing on the thumb; a fingertip pinch is for precision, not force.\n" +
        "- **Work layout:** keep frequent actions within easy reach, low effort and no twisting or turning.",
      table: {
        columns: ["Design for", "Use"],
        rows: [
          { cells: ["Clearance (door, bed length)", "Largest users, 95th percentile"] },
          { cells: ["Reach (top shelf, switch)", "Smallest users, 5th percentile"] },
          { cells: ["Force (tool handle)", "Power grip, straight wrist"] },
          { cells: ["Repeated task", "Within reach, no twisting"] },
        ],
      },
      selfCheckExample: {
        prompt: "A designer sets the height of a bus's overhead grab rail. Which users should be able to reach it?",
        steps: ["It is a reach, not a clearance.", "Size it for the shorter users, the small end of the range."],
        answer: "The shortest users (5th percentile, usually women)",
      },
      practiceSet: [
        { prompt: "Which percentile sets a bed's length?", answer: "The 95th percentile of the taller users" },
        { prompt: "Which grip gives the most force?", answer: "A power grip, fingers wrapped round" },
        { prompt: "Where should a packer's bin be?", answer: "Within easy reach, without twisting" },
      ],
      pyqExampleId: "8e418f40-80d2-4a26-8e69-16f284d3f016",
      traps: [
        {
          title: "Average fits nobody",
          body: "Designing for the average leaves half the users unserved. Clearance uses the large end and reach the small end.",
        },
        {
          title: "Wrong group",
          body: "For a door, use the taller group (men); for a high shelf, the shorter group (women).",
        },
        {
          title: "Bent wrist",
          body: "A handle that looks neat but bends the wrist during use is a poor design, however strong it is.",
        },
      ],
    },
  ],
};
