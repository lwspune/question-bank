import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_STATE_NOTE: SubtopicNote = {
  subtopicName: "State Government",
  title: "State Government",
  oneLineDefinition:
    "People elect MLAs to the Legislative Assembly; the party with more than half the seats forms the government, and its ministers and departments must answer to the Assembly for their work.",
  whyItMatters:
    "3 questions, from three Paper II papers: 15 December 2024, 8 February 2026 and 1 March 2026. The papers ask what a majority is, whether government departments answer to the elected MLAs, and what kind of medicines doctors are asked to prescribe.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspst-assembly",
      name: "MLAs, majority and the Legislative Assembly",
      intuition:
        "The MLAs are the people's eyes inside the government: they can ask any minister what the departments have done with public money.",
      definition:
        "- A state is divided into **constituencies**. The people of each constituency elect one **Member of the Legislative Assembly (MLA)**.\n" +
        "- A party that wins **more than half** of the constituencies has a **majority** and forms the government; it is the **ruling party**. The other members form the **opposition**.\n" +
        "- The **Chief Minister** and other **ministers** come from the ruling party (or a coalition). They head the government **departments**, such as health or public works.\n" +
        "- The **Legislative Assembly** is where MLAs **debate, ask questions** and **approve** the government's decisions and spending. So the work of a department such as the **Public Works Department** is not free of the Assembly's control.\n" +
        "- Ministers also explain the government's work outside the Assembly, for example at **press conferences**, and people can raise problems through the media and protests.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          { cells: ["A party with more than half the seats has a majority", "True"] },
          { cells: ["Winning only the large or the important constituencies gives a majority", "False"] },
          { cells: ["People elect MLAs as their representatives", "True"] },
          { cells: ["Government departments need no approval from the Assembly", "False"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A state has 120 constituencies. Party P wins 58 seats, party Q wins 40 and party R wins 22. Does any party have a majority on its own?",
        steps: [
          "A majority needs more than half of 120 seats, that is at least 61 seats.",
          "Party P has 58, which is less than 61; Q and R have fewer still.",
          "So no single party has a majority; a coalition would be needed.",
        ],
        answer: "No. A majority needs at least 61 seats, and no party has that",
      },
      practiceSet: [
        { prompt: "Whom do the people of a constituency elect to the Legislative Assembly?", answer: "One MLA (Member of the Legislative Assembly)." },
        { prompt: "What are the members who are not in the ruling party called?", answer: "The opposition." },
        { prompt: "Who heads the state government?", answer: "The Chief Minister." },
        { prompt: "In a 90-seat Assembly, how many seats does a party need for a majority?", answer: "At least 46 (more than half of 90)." },
      ],
      pyqExampleId: "335ee6fa-039b-428b-8f89-1c12c61d1abc",
      traps: [
        {
          title: "More than half, nothing less",
          body: "A majority is more than half the seats. Large, important or one-fourth of the constituencies is not a majority.",
        },
        {
          title: "Departments answer to the Assembly",
          body: "A statement that a department's work needs no approval from the MLAs is false; the Assembly approves spending and questions ministers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspst-health",
      name: "The state government and medicines",
      intuition:
        "Two strips of the same medicine can differ a lot in price only because one carries a brand name.",
      definition:
        "- Public health is a **state** subject, so the state's **health department**, under the health minister, runs government hospitals and health centres.\n" +
        "- A **generic medicine** has the **same active ingredient** as a branded one but **costs much less**.\n" +
        "- The **National Medical Commission's Code of Medical Ethics** says every physician should prescribe medicines by their **generic names**, so that patients can buy the cheaper equivalent.",
      table: {
        columns: ["Kind of medicine", "What it is"],
        rows: [
          { cells: ["Generic", "Sold under the name of its active ingredient, at a low price"] },
          { cells: ["Branded", "The same ingredient sold under a company's brand name, often costlier"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A doctor writes the name of the active ingredient instead of a costly brand on a poor patient's prescription. Why is this helpful?",
        steps: [
          "Writing the ingredient's name lets the patient buy any generic medicine with that ingredient.",
          "Generic medicines cost much less but work the same.",
        ],
        answer: "The patient can buy a cheaper generic medicine that works the same",
      },
      practiceSet: [
        { prompt: "Is public health a Union subject or a state subject?", answer: "A state subject." },
        { prompt: "Does a generic medicine contain a different active ingredient from the branded one?", answer: "No. The active ingredient is the same." },
        { prompt: "Which department of the state government runs government hospitals?", answer: "The health department." },
        { prompt: "Which body's code asks doctors to prescribe by generic names?", answer: "The National Medical Commission." },
      ],
      pyqExampleId: "b31cc5c1-6cec-48f0-8b40-a44ad52f814b",
      traps: [
        {
          title: "Generic, not preventive or international",
          body: "The prescribing rule names generic medicines. Preventive, international or superfluous are distractors.",
        },
      ],
    },
  ],
};
