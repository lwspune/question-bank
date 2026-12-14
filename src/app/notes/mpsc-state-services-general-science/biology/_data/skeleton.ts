import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_SKELETON_NOTE: SubtopicNote = {
  subtopicName: "Bones, Muscles and Nerves",
  title: "Bones, Muscles and Nerves",
  oneLineDefinition:
    "The number and kinds of bones, what the skeleton does, matching bones of arm and leg, fat tissue, muscle ache, the sliding filament theory and ions in nerve cells.",
  whyItMatters:
    "Ten questions in the bank, six of them on bones. Learn the five kinds of bone and the count of 206.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbisk-bones",
      name: "Bones and tissues",
      intuition: "Bones (हाडे) hold, protect, move, store minerals and make blood; the arm and leg are built on the same plan.",
      definition:
        "- An adult has **206** bones of **five** kinds; vertebrae and facial bones are **irregular**.\n" +
        "- **Long** bones bear weight and help movement; **flat** bones protect organs.\n" +
        "- The skeleton protects, makes blood (**haematopoiesis**), helps movement and stores minerals.\n" +
        "- Arm and leg: shoulder and hip, humerus and femur, elbow and knee, radio-ulna and tibio-fibula. The femur is the only leg bone among humerus, radius and scapula.\n" +
        "- **Adipose** tissue makes, stores and uses fat.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["208 bones in an adult; vertebrae and facial bones irregular", "Only (b)"], pyqExampleId: "55e1a209-3562-48b7-b7e9-445513d45efd" },
          { cells: ["Five kinds of bone; long bones bear weight; flat bones protect tendons", "a and b"], pyqExampleId: "fac75f33-cbfb-4701-856e-b4d7866530f7" },
          { cells: ["Functions of the skeleton", "All four"], pyqExampleId: "a1c60859-7edb-428c-8678-bf9ca7be07d5" },
          { cells: ["Match shoulder, humerus, elbow, radio-ulna", "Hip, femur, knee, tibio-fibula"], pyqExampleId: "9b94224a-720c-4205-b3ae-a80cb968ac12" },
          { cells: ["Odd one among humerus, femur, radius, scapula", "Femur"], pyqExampleId: "1fc66d68-04f5-40c2-82a3-5fc1c7ae7969" },
          { cells: ["Tissue that makes, stores and uses fat", "Adipose tissue"], pyqExampleId: "d99c2e60-06fa-4aec-9e60-046107f34e59" },
        ],
      },
      pyqExampleId: "55e1a209-3562-48b7-b7e9-445513d45efd",
      selfCheckExample: {
        prompt: "Does a newborn baby have more or fewer bones than an adult?",
        steps: ["Many of a baby's bones are separate pieces.", "They fuse as the child grows."],
        answer: "More.",
      },
      practiceSet: [{ prompt: "Which bone of the leg matches the humerus?", answer: "The femur" }],
      traps: [
        {
          title: "206, not 208",
          body: "The adult skeleton has **206** bones, so statement (a) is false and only (b) holds.",
        },
        {
          title: "Flat bones guard organs",
          body: "The skull and ribs are flat bones; they protect the **brain** and **heart**, not tendons.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbisk-muscles",
      name: "Muscles and nerves",
      intuition: "Muscles (स्नायू) shorten as filaments slide; nerves fire by moving sodium and potassium.",
      definition:
        "- Muscles ache after hard work from **lactic acid**.\n" +
        "- The **sliding filament theory** (Huxley and Niedergerke) is the modern account of contraction.\n" +
        "- Inside cells **K⁺ is high** and **Na⁺ is low**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Chemical behind aching muscles", "Lactic acid"], pyqExampleId: "42d3e0fd-8195-40a7-9fc5-c9a9c601f8a3" },
          { cells: ["Sliding filament theory: modern, by Huxley and Niedergerke", "Both true"], pyqExampleId: "83505d97-e489-48aa-b15d-6764350800ff" },
          { cells: ["K⁺ and Na⁺ inside cells", "High, low"], pyqExampleId: "05082db9-137f-4d40-afe8-399e083545ee" },
        ],
      },
      pyqExampleId: "42d3e0fd-8195-40a7-9fc5-c9a9c601f8a3",
      selfCheckExample: {
        prompt: "When a nerve fires, which ion rushes into the cell first?",
        steps: ["Sodium is high outside the cell.", "When channels open it flows in."],
        answer: "Sodium.",
      },
      practiceSet: [{ prompt: "Which ion is at high concentration inside cells?", answer: "Potassium" }],
      traps: [
        {
          title: "Lactic, not formic",
          body: "Formic acid is in ant stings. Muscles short of oxygen make **lactic acid**.",
        },
        {
          title: "Potassium in, sodium out",
          body: "The sodium-potassium pump keeps **K⁺ high inside** and **Na⁺ high outside**. The options reverse it.",
        },
      ],
    },
  ],
};
