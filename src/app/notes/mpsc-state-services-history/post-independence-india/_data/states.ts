import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PI_STATES_NOTE: SubtopicNote = {
  subtopicName: "Integration and the Making of States",
  title: "Integration and the Making of States",
  oneLineDefinition:
    "The princely states that held out, where each merged, the liberation of Hyderabad, the States Reorganisation Commission and the order in which new states were made.",
  whyItMatters:
    "Eight questions in the bank, nearly half the chapter. Three ask for an order or a date. Learn each princely state with where it went, and each new state with its year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspist-princely",
      name: "The princely states and Hyderabad",
      intuition:
        "Most princely states (संस्थाने) joined India by August 1947; a few held out, and Hyderabad was taken by the army in 1948.",
      definition:
        "- **Baroda** and **Bikaner** joined the Constituent Assembly early, by **April 1947**. **Travancore**, which declared in June 1947 that it would be independent, and **Bhopal** still held out in **July 1947**.\n" +
        "- On merger (विलीनीकरण): **Mayurbhanj** went to **Orissa**, **Kolhapur** to the **Bombay Province**, **Rampur** to **Uttar Pradesh**, and **Bhopal** came under **central administration**.\n" +
        "- In the Hyderabad liberation struggle (हैदराबाद मुक्ती संग्राम), **Narayan Pawar** threw a bomb at the **Nizam** on **4 December 1947**.\n" +
        "- In **September 1948** the army took Hyderabad in **Operation Polo**, under **Major General J. N. Chaudhuri**, directed by **Lieutenant General Rajendrasinhji** (Rajendra Singh) of Southern Command.",
      table: {
        columns: ["Princely state", "What happened"],
        rows: [
          { cells: ["Travancore, Bhopal", "Still held out in July 1947"], pyqExampleId: "b4cb26b0-4453-46e8-ab24-ab079585ba92" },
          { cells: ["Mayurbhanj", "Merged into Orissa"], pyqExampleId: "ec2cf2b6-ed90-45a1-b18a-95bdc0df6c4c" },
          { cells: ["Kolhapur", "Merged into the Bombay Province"], pyqExampleId: "ec2cf2b6-ed90-45a1-b18a-95bdc0df6c4c" },
          { cells: ["Rampur", "Merged into Uttar Pradesh"], pyqExampleId: "ec2cf2b6-ed90-45a1-b18a-95bdc0df6c4c" },
          { cells: ["Bhopal", "Central administration"], pyqExampleId: "ec2cf2b6-ed90-45a1-b18a-95bdc0df6c4c" },
          { cells: ["Hyderabad, 4 December 1947", "Narayan Pawar's bomb at the Nizam"], pyqExampleId: "3fa76ac4-d327-426e-8277-9ffc726ccede" },
          { cells: ["Hyderabad, September 1948", "Operation Polo, Lt Gen Rajendrasinhji"], pyqExampleId: "96f00350-3e2d-4591-bd65-39b48e605118" },
        ],
      },
      pyqExampleId: "ec2cf2b6-ed90-45a1-b18a-95bdc0df6c4c",
      selfCheckExample: {
        prompt: "Which two of Baroda, Travancore, Bikaner and Bhopal were still unwilling to join India in July 1947?",
        steps: [
          "Baroda and Bikaner had joined the Constituent Assembly by April 1947.",
          "Travancore had declared it would be independent, and Bhopal's Nawab held out.",
        ],
        answer: "Travancore and Bhopal.",
      },
      practiceSet: [
        { prompt: "Into which province was Kolhapur merged?", answer: "The Bombay Province" },
        { prompt: "Who threw a bomb at the Nizam on 4 December 1947?", answer: "Narayan Pawar" },
        { prompt: "Name the army operation that took Hyderabad in 1948.", answer: "Operation Polo" },
      ],
      traps: [
        {
          title: "Baroda joined early",
          body: "**Baroda** is the first name in the list, but it joined the Constituent Assembly by **April 1947**. The hold-outs are **Travancore** and **Bhopal**.",
        },
        {
          title: "Rajendrasinhji, not Cariappa",
          body: "**K. M. Cariappa** became Army Chief in **1949**. The Lieutenant General who directed **Operation Polo** is **Rajendrasinhji**.",
        },
        {
          title: "Bhopal was not merged",
          body: "**Mayurbhanj**, **Kolhapur** and **Rampur** merged into a province. **Bhopal** was kept under **central administration**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspist-states",
      name: "Reorganising the states",
      intuition:
        "New states were drawn mostly on language, first by the States Reorganisation Commission (राज्य पुनर्रचना आयोग) and then one by one.",
      definition:
        "- The **States Reorganisation Commission** was appointed in **December 1953**, with **Fazl Ali** as chairman and **K. M. Panikkar** and **H. N. Kunzru** as members.\n" +
        "- It reported on **30 September 1955**. The **States Reorganisation Act** was enacted on **31 August 1956** and came into force on **1 November 1956**.\n" +
        "- New states in order: **Andhra Pradesh** (1953), **Maharashtra** (1960), **Nagaland** (1963), **Haryana** (1966), **Meghalaya** (1972), **Mizoram** (1987).",
      table: {
        columns: ["Event", "Date"],
        rows: [
          { cells: ["Commission appointed", "December 1953"], pyqExampleId: "37d310dd-03f4-45e7-812e-981b2f56281b" },
          { cells: ["Report submitted", "30 September 1955"], pyqExampleId: "37d310dd-03f4-45e7-812e-981b2f56281b" },
          { cells: ["Act enacted", "31 August 1956"], pyqExampleId: "37d310dd-03f4-45e7-812e-981b2f56281b" },
          { cells: ["Act in force", "1 November 1956"], pyqExampleId: "37d310dd-03f4-45e7-812e-981b2f56281b" },
          { cells: ["Andhra Pradesh, Maharashtra, Nagaland, Haryana", "1953, 1960, 1963, 1966"], pyqExampleId: "11fb5d51-3063-452e-a1eb-04b0f7e0f8ec" },
          { cells: ["Meghalaya, Mizoram", "1972, 1987"], pyqExampleId: "48887736-a250-4850-961d-80ab1ad1dc31" },
        ],
      },
      pyqExampleId: "11fb5d51-3063-452e-a1eb-04b0f7e0f8ec",
      selfCheckExample: {
        prompt: "Put Nagaland, Andhra Pradesh, Haryana and Maharashtra in the order they were made.",
        steps: [
          "Andhra Pradesh came in 1953 and Maharashtra in 1960.",
          "Nagaland followed in 1963 and Haryana in 1966.",
        ],
        answer: "Andhra Pradesh, Maharashtra, Nagaland, Haryana.",
      },
      practiceSet: [
        { prompt: "Who chaired the States Reorganisation Commission?", answer: "Fazl Ali" },
        { prompt: "On which date did the States Reorganisation Act come into force?", answer: "1 November 1956" },
        { prompt: "Which became a state first, Meghalaya or Mizoram?", answer: "Meghalaya, in 1972 (Mizoram in 1987)" },
      ],
      traps: [
        {
          title: "Pant was not a member",
          body: "**Govind Ballabh Pant** was Home Minister. The commission was **Fazl Ali**, **K. M. Panikkar** and **H. N. Kunzru**.",
        },
        {
          title: "1955 report, 1956 Act",
          body: "Options shift each date by a year or a month. The report came in **1955**; the Act was enacted in **August 1956** and took effect on **1 November 1956**, not 1 January 1957.",
        },
      ],
    },
  ],
};
