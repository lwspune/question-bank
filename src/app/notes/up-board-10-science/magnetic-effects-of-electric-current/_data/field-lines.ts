import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_ME_FIELD_LINES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field and Field Lines",
  title: "Magnetic Field Lines and Their Properties",
  oneLineDefinition:
    "Magnetic field lines are closed curves that run from the north pole to the south pole outside a magnet; they never cross, and they crowd together where the field is strong.",
  whyItMatters:
    "8 questions, all written. Half ask for the properties of field lines, two ask why two lines can never intersect, and one each asks how lines show field strength and what a compass needle does in a field.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsme-field-lines",
      name: "Properties of magnetic field lines",
      intuition:
        "Sprinkle iron filings round a bar magnet and tap the paper: they line up along curves from one pole to the other. Those curves are the field lines, a map of which way a compass would point at every spot.",
      definition:
        "- **Magnetic field:** the region round a magnet in which its force can be felt. It has both **strength** and **direction**.\n" +
        "- **Magnetic field lines:** imaginary curves along which a free north pole would move. The **tangent** at any point gives the **direction** of the field there.\n" +
        "- Outside a magnet they go from the **north pole to the south pole**; inside, from south to north. So they are **closed curves**.\n" +
        "- **No two field lines ever intersect:** at a crossing the field would have two directions, and a compass needle there would have to point two ways at once, which is impossible.\n" +
        "- **Relative strength** is shown by how **close** the lines are: crowded lines (near the poles) mean a strong field, spread-out lines a weak one.\n" +
        "- In a **uniform** field the lines are parallel, straight and equally spaced.",
      table: {
        columns: ["Property", "What it tells you"],
        rows: [
          { cells: ["Closed curves, N to S outside, S to N inside", "Field lines have no start or end"] },
          { cells: ["Tangent at a point", "Direction of the field at that point"] },
          { cells: ["Never intersect", "The field has one direction at each point"] },
          { cells: ["Crowded together", "Strong field (near the poles)"] },
          { cells: ["Far apart", "Weak field"] },
          { cells: ["Parallel and equally spaced", "Uniform field"] },
        ],
      },
      practiceSet: [
        { prompt: "Where are the field lines of a bar magnet closest together?", answer: "Near the poles, where the field is strongest" },
        { prompt: "Inside a bar magnet, which way do the field lines run?", answer: "From the south pole to the north pole" },
        { prompt: "What does the tangent to a field line at a point give?", answer: "The direction of the magnetic field at that point" },
      ],
      pyqExampleId: "82e8ce7b-5c4c-41f2-93e8-77cf48bd0bd1",
      traps: [
        {
          title: "Lines start at N and stop at S",
          body: "Outside the magnet they run N to S, but they carry on inside from S to N. Field lines are closed curves.",
        },
        {
          title: "No reason given for not crossing",
          body: "Say why: at a crossing there would be two tangents, so two directions for the field, and a compass cannot point two ways.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsme-compass",
      name: "The compass needle",
      intuition:
        "A compass needle is a tiny bar magnet that is free to turn. Put it anywhere in a magnetic field and it swings round to lie along the field line there, so it is the simplest field detector there is.",
      definition:
        "- **Compass needle:** a small bar magnet pivoted at its centre so it can turn freely. Its north-seeking end is its **north pole**.\n" +
        "- In a magnetic field it feels a force, is **deflected**, and comes to rest **along the field line**, its north pole pointing in the **direction of the field**.\n" +
        "- So a compass is used to **trace field lines** and find the direction of a field.\n" +
        "- A compass needle near a current-carrying wire is deflected: this is how Oersted found that a current produces a magnetic field.",
      formula: {
        label: "A compass in a field",
        latex: "\\text{north pole of the needle} \\rightarrow \\text{direction of the magnetic field}",
      },
      authoredExample: {
        prompt: "A compass needle is placed near the north pole of a bar magnet. Which way does its north pole point?",
        steps: [
          "Field lines leave the north pole of the magnet.",
          "The needle's north pole points along the field.",
          "So it points away from the magnet's north pole.",
        ],
        answer: "Away from the bar magnet's north pole",
      },
      practiceSet: [
        { prompt: "What is a compass needle?", answer: "A small bar magnet pivoted so it can turn freely" },
        { prompt: "What is a compass used for in a magnetic field?", answer: "To trace field lines and find the direction of the field" },
      ],
      pyqExampleId: "98625a9a-73a9-4c83-a9a9-97a923c381fa",
      traps: [
        {
          title: "Needle pointing towards a north pole",
          body: "Like poles repel. The needle's north pole points away from a magnet's north pole and towards its south pole.",
        },
      ],
    },
  ],
};
