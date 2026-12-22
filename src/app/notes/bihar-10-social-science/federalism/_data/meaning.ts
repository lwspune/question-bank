import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_FE_MEANING_NOTE: SubtopicNote = {
  subtopicName: "What is Federalism",
  title: "What Is Federalism: Dual Government, Its Features and Unitary Countries",
  oneLineDefinition:
    "Federalism is a way of governing a country in which power is split between a government for the whole country and governments for its parts, and the constitution, not the centre, gives each its share.",
  whyItMatters:
    "7 questions. The Bihar paper asked for the difference between federal and unitary government in 2024 and the meaning of a dual governance system in 2025. Its MCQs asked which countries are unitary (2024 and 2025), which country is not federal (2025), the year the West Indies Federation was set up (2024) and which point is not a federal feature (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxfe-dual-government",
      name: "Dual government and the features of a federation",
      intuition:
        "Picture a large housing society. One committee runs the whole society: the main gate, the water tank, the boundary wall. Each building has its own committee for its stairs and lights. Both serve the same families, and the society's written rules say who does what. A federation works like that, with a constitution as the rule book.",
      definition:
        "- **Federalism:** power is divided between a **central authority** and the **constituent units** (States or provinces) of the country.\n" +
        "- **Dual governance system:** there are **two levels** of government. The **Union (central) government** looks after matters of common national interest; the **State governments** run most of the daily work of their States.\n" +
        "- Each level gets its power from the **constitution**, so neither level is a servant of the other. Both rule the **same citizens**, each in its own field.\n" +
        "- A federation aims at two things together: to keep the country **united** and to make room for its **regional diversity**.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          {
            cells: [
              "Division of powers",
              "The constitution shares out subjects of law making, taxes and administration between the levels.",
            ],
          },
          {
            cells: [
              "Supremacy of the constitution",
              "The constitution is the highest law. The powers of each level are written in it and are guaranteed by it.",
            ],
          },
          {
            cells: [
              "Rigid constitution",
              "Its basic provisions cannot be changed by one level alone. Both levels must agree to a change.",
            ],
          },
          {
            cells: [
              "Independent judiciary",
              "Courts read the constitution and settle disputes between the levels. The highest court works as the umpire.",
            ],
          },
          {
            cells: [
              "Own sources of money",
              "Each level has its own taxes and sources of income, so it is not dependent on the other.",
            ],
          },
        ],
        caption: "In a federation the constitution is rigid, not flexible: an option that says flexible constitution is the odd one out.",
      },
      selfCheckExample: {
        prompt: "Why does a federation need an independent judiciary?",
        steps: [
          "In a federation two levels of government hold powers given by the constitution.",
          "The two levels may disagree about who has the power over a subject.",
          "An independent court reads the constitution and settles such a dispute, so neither level can grab power.",
        ],
        answer: "To settle disputes over powers between the levels, as an umpire",
      },
      practiceSet: [
        { prompt: "How many levels of government does a dual governance system have?", answer: "Two: the Union (central) government and the State governments" },
        { prompt: "From where do the Union and the State governments of a federation get their powers?", answer: "From the constitution" },
        { prompt: "What are the two aims of a federal system?", answer: "To keep the country united and to make room for regional diversity" },
        { prompt: "Can one level of a federation change the basic provisions of the constitution alone?", answer: "No. Both levels must agree" },
      ],
      pyqExampleId: "b343744e-2e0d-4caa-a77e-e91345cb08df",
      traps: [
        {
          title: "Flexible constitution as a federal feature",
          body: "A federal constitution is rigid: one level cannot change its basic rules alone. Division of powers, supremacy of the constitution and an independent judiciary are the real features.",
        },
        {
          title: "Dual government means two parties",
          body: "Dual governance means two levels of government (Union and State), each with its own powers. It has nothing to do with two political parties sharing power.",
        },
        {
          title: "The States get power from the centre",
          body: "In a federation the constitution gives the States their powers. The centre cannot hand them out or take them back on its own.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxfe-unitary-countries",
      name: "Federal and unitary government, with examples",
      intuition:
        "In a unitary country one government at the top holds the power and lends some of it to lower units as it likes. In a federal country the lower units hold their own share by right, written in the constitution.",
      definition:
        "- **Unitary government:** there is only **one level** of government, or the lower units work **under** the central government, which can change their powers.\n" +
        "- Unitary countries asked in the Bihar paper: **England (Great Britain), France and China**.\n" +
        "- Federal countries: **India, the USA, Australia, Spain**, Belgium and Switzerland.\n" +
        "- **Coming together federation:** independent States join to form a bigger unit, and the States stay strong (the **USA, Switzerland, Australia**).\n" +
        "- **Holding together federation:** a big country shares its power with its States, and the centre stays stronger (**India, Spain, Belgium**).\n" +
        "- **West Indies Federation:** a federation of British colonies in the Caribbean, set up in **1958**. It broke up in 1962.",
      table: {
        columns: ["Point", "Federal government", "Unitary government"],
        rows: [
          {
            cells: [
              "Levels",
              "Two or more levels, each with its own field.",
              "One level, or lower units that work under the centre.",
            ],
          },
          {
            cells: [
              "Powers of the units",
              "Fixed by the constitution; the centre cannot take them away alone.",
              "Given by the centre, which can change or withdraw them.",
            ],
          },
          {
            cells: [
              "Constitution",
              "Usually written and rigid.",
              "Can be changed more easily by the centre.",
            ],
          },
          {
            cells: [
              "Courts",
              "A court settles disputes between the levels.",
              "No such disputes, so no court is needed for them.",
            ],
          },
          {
            cells: ["Examples", "India, USA, Australia, Spain", "England, France, China"],
            noteAmber: "Board 2025 asked which country does not have a federal system: China, among India, Spain and the USA.",
            pyqExampleId: "c2766554-3ed9-4142-a3cc-55b85b7816dd",
          },
        ],
        caption: "Write each difference as a pair: what the federal side does and what the unitary side does.",
      },
      selfCheckExample: {
        prompt: "Spain and Switzerland are both federations. Which one is a holding together federation, and what does that mean for its centre?",
        steps: [
          "Switzerland formed when independent units came together, so it is a coming together federation.",
          "Spain was one big country that shared power with its regions, so it is a holding together federation.",
          "In a holding together federation the central government is the stronger one.",
        ],
        answer: "Spain; its central government is stronger than the units",
      },
      practiceSet: [
        { prompt: "Name a federation in which independent States came together on their own.", answer: "The USA (or Switzerland, or Australia)" },
        { prompt: "In which kind of government can the centre change the powers of the lower units by itself?", answer: "Unitary government" },
        { prompt: "Is Australia a unitary country or a federation?", answer: "A federation" },
      ],
      pyqExampleId: "4a6cbcb2-b7d0-4103-9f77-f742a92b56c1",
      traps: [
        {
          title: "A difference with one side only",
          body: "\"In a federation power is divided\" is half a point. Add the unitary side in the same line: one level of government, or units under the centre.",
        },
        {
          title: "England as a federation",
          body: "England (Great Britain) is unitary, like France and China. When all three appear with \"All of these\", the answer is all of these.",
        },
        {
          title: "India as a coming together federation",
          body: "India was one country that shared its power with States. It is a holding together federation, with a stronger centre, not one formed by States joining.",
        },
      ],
    },
  ],
};
