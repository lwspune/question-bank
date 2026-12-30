import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FE_MEANING_NOTE: SubtopicNote = {
  subtopicName: "What is Federalism",
  title: "What is Federalism: Features, Unitary Systems and Two Routes",
  oneLineDefinition:
    "Federalism is a system of government in which power is divided between a central authority and the units of the country.",
  whyItMatters:
    "13 questions. Nine came from board papers: one in 2023, one in 2024, three in 2025 and four in 2026. The board asked the features of federalism, its contrast with a unitary system, and which countries are coming together or holding together federations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxfe-meaning-features",
      name: "Meaning and features of federalism",
      intuition:
        "A federation has two governments over the same person, and neither is the servant of the other. The constitution says what each may do, and a court settles quarrels.",
      definition:
        "- **Federalism:** power is divided between a central authority and the constituent units. Usually there are two levels, one for the whole country and one for provinces or states, each enjoying its power **independently** of the other.\n" +
        "- **Tiers:** two or more levels of government.\n" +
        "- **Same citizens, separate jurisdiction:** each tier has its own field in law making, taxation and administration. **Jurisdiction** means the area over which someone has legal authority.\n" +
        "- **Guaranteed by the constitution:** the existence and authority of each tier is written there.\n" +
        "- **No one-sided change:** the basic provisions need the consent of both levels.\n" +
        "- **Courts as umpire:** they interpret the constitution and settle disputes, with the highest court having the last word.\n" +
        "- **Own money:** sources of revenue for each level are clearly specified, for financial autonomy.\n" +
        "- **Two aims:** to safeguard the unity of the country and to accommodate regional diversity. This needs agreement on the rules and **mutual trust**.",
      formula: {
        label: "A feature list you can recall",
        latex: "\\text{Tiers} \\mid \\text{Jurisdiction} \\mid \\text{Constitution} \\mid \\text{Consent} \\mid \\text{Courts} \\mid \\text{Revenue} \\mid \\text{Two aims}",
      },
      authoredExample: {
        prompt: "A country gives its provinces some powers by an ordinary law, and the national government can take them back whenever it likes. Is it a federation? Give reasons. (3 marks)",
        steps: [
          "Decision: it is not a federation.",
          "The powers of each tier must be written in the constitution, so that they are guaranteed.",
          "One level must not be able to change the arrangement on its own. Here the national government can, so the provinces are only its sub-units.",
        ],
        answer: "No. It is a unitary system, because the provinces' powers are not guaranteed",
      },
      pyqExampleId: "3242cf3b-fbd0-4abd-9ef5-8d9b2eefd96e",
      selfCheckExample: {
        prompt: "Why does a federation need courts with the power to interpret the constitution?",
        steps: [
          "Each level has its own field, and they may disagree about where one ends.",
          "Someone who is not a party to the quarrel has to decide.",
        ],
        answer: "To settle disputes between the levels about their powers, acting as an umpire",
      },
      practiceSet: [
        { prompt: "What are the two aims of a federal system?", answer: "To promote the unity of the country and to accommodate regional diversity" },
        { prompt: "What is the legal authority of a government over an area called?", answer: "Jurisdiction" },
        { prompt: "Which two things make an ideal federal system, apart from the written rules?", answer: "Mutual trust and agreement to live together" },
      ],
      traps: [
        {
          title: "Division among organs is not federalism",
          body: "Sharing among the legislature, executive and judiciary is horizontal. Federalism divides power between levels of government.",
        },
        {
          title: "Provinces alone do not make a federation",
          body: "Sri Lanka has provinces but is for all practical purposes unitary, because the national government holds all the powers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxfe-federal-unitary",
      name: "Federal and unitary governments compared",
      intuition:
        "The quickest test: can the centre give an order to a state on a state matter? If it can, the system is unitary.",
      definition:
        "- **Unitary:** either only one level of government, or sub-units subordinate to the central government.\n" +
        "- **Federal:** two or more levels, each with powers of its own, and each answerable separately to the people.\n" +
        "- **Belgium:** it shifted from unitary to federal in 1993, when the regional governments got constitutional powers that no longer depended on the centre.",
      table: {
        columns: ["Basis", "Federal", "Unitary"],
        rows: [
          { cells: ["Levels", "Two or more", "One, or sub-units under the centre"] },
          { cells: ["Orders from the centre", "Cannot order a state on state matters", "Can pass orders to provincial or local bodies"] },
          { cells: ["Answerable for state matters", "To the people, not to the centre", "To the central government"] },
          { cells: ["Change of powers", "Needs consent of both levels", "Centre can change them"] },
          { cells: ["Examples", "India, Belgium, USA", "Sri Lanka"] },
        ],
      },
      pyqExampleId: "bdd0267c-0e2e-4ab7-a19b-ec36e0ab9c49",
      selfCheckExample: {
        prompt: "In country X the capital sends an order to a provincial government and it must obey. What kind of system is this, and why?",
        steps: [
          "The provincial government cannot act on its own authority.",
          "A sub-unit that takes orders is subordinate to the centre.",
        ],
        answer: "Unitary, because the sub-unit is subordinate to the central government",
      },
      practiceSet: [
        { prompt: "To whom is a State government in a federation answerable for its own subjects?", answer: "To the people, and not to the central government" },
        { prompt: "In which year did Belgium's change from unitary to federal take place?", answer: "1993" },
        { prompt: "Which of Belgium and Sri Lanka stayed unitary?", answer: "Sri Lanka" },
      ],
      traps: [
        {
          title: "Calling a unitary state one with no local government",
          body: "A unitary state may have provinces and local bodies. What makes it unitary is that they are subordinate to the centre.",
        },
        {
          title: "Listing differences on one side only",
          body: "Differentiate questions want both columns for every point, with an example of each system.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxfe-two-routes",
      name: "Coming together and holding together",
      intuition:
        "Ask who started it. Small states joining to be safer is coming together. One large country dividing power to stay whole is holding together.",
      definition:
        "The balance of power between centre and states differs from one federation to another and depends mostly on the **history** of its formation.",
      table: {
        columns: ["Point", "Coming together", "Holding together"],
        rows: [
          { cells: ["How it forms", "Independent states join on their own", "A large country divides its power"] },
          { cells: ["Aim", "Pool sovereignty, keep identity, be more secure", "Accommodate diversity and stay united"] },
          { cells: ["Power of states", "Usually equal and strong against the centre", "Centre tends to be stronger, units often unequal"] },
          { cells: ["Examples", "USA, Switzerland, Australia", "India, Spain, Belgium"] },
        ],
        caption: "In 2023 and 2026 the board asked you to pick a coming together federation from a list.",
      },
      pyqExampleId: "920d01bd-3f75-497c-a903-39dd999beab4",
      selfCheckExample: {
        prompt: "Three small independent states decide to form one union for better defence, each keeping its own identity. Which route is this, and what would you expect about their powers?",
        steps: [
          "Independent units joining of their own will is the coming together route.",
          "In such federations the units usually have equal powers.",
        ],
        answer: "Coming together, with the states usually equal in power and strong against the centre",
      },
      practiceSet: [
        { prompt: "Name the three countries given as examples of holding together federations.", answer: "India, Spain and Belgium" },
        { prompt: "In which type of federation do some units often have special powers?", answer: "Holding together federations" },
        { prompt: "Is the United States of America a coming together or a holding together federation?", answer: "Coming together" },
      ],
      traps: [
        {
          title: "Putting Spain with the coming together group",
          body: "Spain is holding together, along with India and Belgium.",
        },
        {
          title: "Equal powers for all Indian states",
          body: "India is holding together. Some states enjoy special powers, and the Union is stronger than the states.",
        },
      ],
    },
  ],
};
