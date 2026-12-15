import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RC_IDEAS_NOTE: SubtopicNote = {
  subtopicName: "Main Idea, Tone and Inference",
  title: "Main Idea, Tone and Inference",
  oneLineDefinition:
    "Questions on the passage as a whole: its central idea or title, the author's view or a character's attitude, what a phrase suggests, and how the passage's rule applies to a new case.",
  whyItMatters:
    "These are fewer than the fact questions but cannot be answered by finding one line. Each needs the whole passage held in mind.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrcid-main",
      name: "Central idea and title",
      intuition:
        "The central idea is what every paragraph is about. A title names that idea, not the first paragraph's topic and not one example.",
      definition:
        "- Say in one line what **each paragraph** is about.\n" +
        "- The central idea is the thread that runs through **all** of them.\n" +
        "- Reject an option that fits only the **opening** paragraph, only **one example**, or something **wider** than the passage covers.\n" +
        "- A good title is usually neither the narrowest nor the widest option.",
      table: {
        columns: ["Passage", "Too narrow or too wide", "Central idea or title"],
        rows: [
          { cells: ["Humans from Dryopithecus and Ramapithecus to Homo sapiens", "One species, or all of biology", "Origin of humans and their evolution from primates"], pyqExampleId: "60769b39-c216-45ab-83c1-1147dec3e20b" },
          { cells: ["Opens on communication technology, then trade and exports", "Communication revolution: only the opening", "Foreign trade and economic development"], pyqExampleId: "75a13e91-85ad-4eec-a281-03f5494f2c66" },
          { cells: ["Names, judgement, bias and quota samples", "Statistical analysis: wider than the passage", "Non-probability sampling"], pyqExampleId: "82e41e9d-6f7f-46dc-ab5d-d6993d678180" },
        ],
      },
      pyqExampleId: "75a13e91-85ad-4eec-a281-03f5494f2c66",
      selfCheckExample: {
        prompt: "A passage starts with a story about one village well, then spends three paragraphs on water policy across the state. Best title: (a) A Village Well, (b) Water Policy in the State, (c) Water on Earth?",
        steps: [
          "The well is the opening example only.",
          "Water on Earth is far wider than the passage.",
          "Three of four paragraphs are on state water policy.",
        ],
        answer: "(b) Water Policy in the State.",
      },
      practiceSet: [
        { prompt: "An option for the title matches the first paragraph exactly. Why be careful?", answer: "The first paragraph may only introduce the topic; the title must fit the whole passage" },
      ],
      traps: [
        {
          title: "The opening paragraph",
          body: "MPSC passages often open with a hook (a technology, a story) and then move on. The option built from the hook is the commonest wrong title.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcid-tone",
      name: "Views, attitudes and phrases",
      intuition:
        "An author's view or a character's attitude is shown by what they do and the words chosen. Choose the option that every detail in the passage supports, and nothing contradicts.",
      definition:
        "- For an **attitude**, list what the person does: checks, prepares, worries, avoids.\n" +
        "- For **what a phrase suggests**, read the sentences around it: the phrase means what fits there.\n" +
        "- For **according to the author**, find the author's own sentence; a view the author reports from someone else is not the author's.\n" +
        "- Reject an option with **one** detail against it, even if others fit.",
      table: {
        columns: ["Question", "Evidence", "Answer"],
        rows: [
          { cells: ["Smita's attitude to her project", "She double-checks the checklist and her charts and model", "Methodical and committed"], pyqExampleId: "e22bc69c-f130-424b-9e5b-e42d5f012ec8" },
          { cells: ["What 'glancing nervously at the cloudy sky' suggests about her mother", "She waits with an umbrella", "She is worried about the weather"], pyqExampleId: "0a658e8a-d61b-4d33-9ad1-447c2ff60063" },
          { cells: ["What non-recognition of technology in law means, per the author", "It is 'a disservice to the inevitable'", "Not recognising the existing reality"], pyqExampleId: "25435898-eb5b-46b4-a349-0be60c3c1963" },
        ],
      },
      pyqExampleId: "e22bc69c-f130-424b-9e5b-e42d5f012ec8",
      selfCheckExample: {
        prompt: "A character re-reads her answers twice and leaves early to reach the hall on time. Is she careless, careful, or bored?",
        steps: [
          "Re-reading twice shows care.",
          "Leaving early shows planning.",
          "Nothing shows boredom or carelessness.",
        ],
        answer: "Careful.",
      },
      practiceSet: [
        { prompt: "An attitude option fits three details but one detail goes against it. Keep it or reject it?", answer: "Reject it: the right option has no detail against it" },
      ],
      traps: [
        {
          title: "Reported view, not the author's",
          body: "An author often quotes others before giving a view. 'According to the author' means the author's own position.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcid-apply",
      name: "Apply the passage's rule",
      intuition:
        "Some passages define terms, such as force, criminal force and assault, and the question gives a new case. Test the case against each definition in turn.",
      definition:
        "- Write the passage's definitions as short tests: **force** needs motion reaching the person; **criminal force** needs that force used without consent to cause harm; **assault** is a gesture that makes the person expect force.\n" +
        "- Run the case through each test. The answer is the term whose every condition is met.\n" +
        "- If a condition is missing (the dog has not yet moved), the stronger term fails.",
      table: {
        columns: ["Case", "Test that fails", "Answer"],
        rows: [
          { cells: ["A starts to unmuzzle a fierce dog so Y fears an attack", "No force has reached Y yet", "Assault"], pyqExampleId: "1ec5f6c4-ebcd-45f5-af1a-5ce52a5f8bd7" },
          { cells: ["A pushes Y in the street without consent, to injure", "None: force used, without consent, to harm", "Criminal force"], pyqExampleId: "d8d4cede-d5d9-49f0-b54b-1b5f3cd1faad" },
          { cells: ["Which act does not come from narrow perception of beauty", "Respecting everyone fails the narrow-perception test", "Respecting every person unconditionally"], pyqExampleId: "6a52b7e5-3d66-4099-8466-b6cbb04d24aa" },
        ],
      },
      pyqExampleId: "1ec5f6c4-ebcd-45f5-af1a-5ce52a5f8bd7",
      selfCheckExample: {
        prompt: "The passage defines a 'renewable' resource as one that is replaced naturally within a human lifetime. Is timber from a fast-growing plantation renewable under this rule?",
        steps: [
          "The test: replaced naturally within a human lifetime.",
          "A fast-growing plantation regrows in years.",
        ],
        answer: "Yes, it passes the passage's test.",
      },
      practiceSet: [
        { prompt: "In a rule question, whose definition do you use: the passage's or your textbook's?", answer: "The passage's" },
      ],
      traps: [
        {
          title: "Choosing the stronger term",
          body: "When two terms differ by one condition, the stronger one (criminal force over force, force over assault) is tempting. Check that its extra condition is actually met.",
        },
      ],
    },
  ],
};
