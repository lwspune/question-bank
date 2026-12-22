import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FE_MEANING_NOTE: SubtopicNote = {
  subtopicName: "What is Federalism",
  title: "What is Federalism",
  oneLineDefinition:
    "Federalism is a system in which power is divided between a government for the whole country and governments of its states or provinces, each with powers of its own that the constitution guarantees.",
  whyItMatters:
    "3 questions, all written answers. 2023 asked for 4 marks the meaning of federalism and the two ways federations are formed, with examples; 2024 asked two main features for 2 marks; 2026 asked the difference between federal and unitary government for 4 marks. Learn the features as a list, and both comparisons as side-by-side points.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxfe-key-features",
      name: "The key features of a federation",
      intuition:
        "A federation is like a school with a principal and class teachers. Each has a fixed job written in the school rules. The principal cannot simply take over a class teacher's job, and both answer to the same students and parents.",
      definition:
        "- **Federalism:** power is shared between a **central authority** and the country's **constituent units** (states or provinces). Usually there are two levels: one government for the whole country, which handles a few subjects of national interest, and governments of provinces or states, which run much of the day-to-day administration.\n" +
        "- Both levels enjoy their power **independent of each other**, and both are separately **answerable to the people**.\n" +
        "- **Jurisdiction:** the area over which someone has legal authority. It may be marked by geographical boundaries or by kinds of subjects.\n" +
        "- A federation has two aims at once: to **protect the unity of the country** and to **make room for regional diversity**. So the levels must agree on rules of power sharing and **trust** each other to keep them.\n" +
        "- **For 2 marks**, write any two features from the table, each with a word on what it means.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          {
            cells: ["Two or more tiers", "There are at least two levels of government"],
            noteAmber: "Board 2024 asked any two main features of federal government for 2 marks.",
          },
          { cells: ["Same citizens, separate subjects", "The tiers rule the same people, but each has its own area of law-making, taxation and administration"] },
          { cells: ["Written in the constitution", "Each tier's powers are listed in the constitution, so its existence and authority are guaranteed"] },
          { cells: ["No one-sided change", "Basic provisions of the constitution can be changed only with the consent of both levels"] },
          { cells: ["Courts as umpire", "Courts interpret the constitution; the highest court settles disputes between levels"] },
          { cells: ["Own sources of money", "The revenue sources of each level are fixed, so each has financial autonomy"] },
        ],
      },
      practiceSet: [
        { prompt: "What is jurisdiction?", answer: "The area over which someone has legal authority, marked by boundaries or by kinds of subjects" },
        { prompt: "What are the two aims of a federal system?", answer: "To safeguard and promote the unity of the country, and to accommodate regional diversity" },
        { prompt: "Who acts as the umpire if two levels of government disagree over their powers?", answer: "The highest court" },
      ],
      pyqExampleId: "34947b91-7b05-40a9-b3eb-f09137426ca4",
      traps: [
        {
          title: "Each tier rules different people",
          body: "Both tiers govern the SAME citizens. What differs is the list of subjects each one handles.",
        },
        {
          title: "The centre can change the states' powers alone",
          body: "In a federation the basic provisions cannot be changed by one level on its own; both levels must agree.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxfe-two-routes",
      name: "Coming together and holding together",
      intuition:
        "Some families join hands because each is safer together: that is coming together. Some big families split the work among branches so that everyone stays under one roof: that is holding together. Federations are made in these two ways.",
      definition:
        "- The balance of power between the centre and the states differs from one federation to another. It depends mainly on **how the federation was formed**.\n" +
        "- **Coming together:** independent states join on their own to make a bigger unit. By pooling sovereignty and keeping their identity, they gain security.\n" +
        "- **Holding together:** a large country decides to divide its power between its states and the national government.\n" +
        "- **For a 4-mark answer**, write the meaning of federalism first, then each route with its feature and its examples.",
      table: {
        columns: ["Point", "Coming together", "Holding together"],
        rows: [
          {
            cells: ["How it forms", "Independent states join to form a bigger unit", "A large country divides power between its states and the national government"],
            noteAmber: "Board 2023 asked the meaning of federalism and these two methods, with examples, for 4 marks.",
          },
          { cells: ["Power of the states", "The member states are usually equal, and strong in front of the federal government", "The central government tends to be more powerful; units often have unequal powers"] },
          { cells: ["Special powers", "Not the usual pattern", "Some units are given special powers"] },
          { cells: ["Examples", "The USA, Switzerland, Australia", "India, Spain, Belgium"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do independent states come together to form a federation?", answer: "By pooling sovereignty and keeping their identity, they can increase their security" },
        { prompt: "Name two holding together federations.", answer: "Any two of India, Spain and Belgium" },
        { prompt: "In which kind of federation do the units usually have equal power?", answer: "Coming together federations" },
      ],
      pyqExampleId: "9a8da152-3ff4-4f24-a04d-46c042d8c50b",
      traps: [
        {
          title: "India called a coming together federation",
          body: "India is a holding together federation, like Spain and Belgium. The USA, Switzerland and Australia came together.",
        },
        {
          title: "All states equal in every federation",
          body: "In holding together federations the centre is usually stronger and units often have unequal powers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxfe-federal-unitary",
      name: "Federal and unitary government",
      intuition:
        "In a unitary system the central government is like a head office that can give orders to every branch. In a federal system the state is not a branch office: it has powers of its own, and the centre cannot order it about.",
      definition:
        "- **Unitary system:** either there is **only one level** of government, or the sub-units are **under** the central government, which can send its orders down to the provincial or local level.\n" +
        "- **Federal system:** the central government **cannot order** the state government to do something. The state has powers of its own for which it is not answerable to the centre. Both are answerable to the people.\n" +
        "- **Example of a change:** Belgium's regional governments once had powers that the central government could withdraw. In **1993** they were given constitutional powers no longer dependent on the centre, so Belgium moved from a unitary to a federal form.\n" +
        "- **Sri Lanka**, for all practical purposes, stays a unitary system in which the national government has all the powers; Tamil leaders want it to become federal.",
      formula: {
        label: "The test of a federation",
        latex: "\\text{Can the centre order the state and change its powers alone?} \\begin{cases} \\text{yes} \\rightarrow \\text{unitary} \\\\ \\text{no} \\rightarrow \\text{federal} \\end{cases}",
      },
      authoredExample: {
        prompt: "Belgium shifted from a unitary to a federal form of government. Explain what changed.",
        steps: [
          "Regional governments already existed in Belgium, with their roles and powers.",
          "But those powers had been given by the central government, which could take them back, so the system was unitary.",
          "In 1993 the regional governments were given powers by the constitution itself, no longer dependent on the central government.",
          "Now the centre could not withdraw them alone, so Belgium became federal.",
        ],
        answer: "In 1993 Belgium's regional governments got constitutional powers the centre could not withdraw, so it became federal",
      },
      selfCheckExample: {
        prompt: "Is Sri Lanka a federal or a unitary system in practice, and what do Tamil leaders want?",
        steps: [
          "For all practical purposes the national government of Sri Lanka has all the powers.",
          "So it is a unitary system; Tamil leaders want it to become federal.",
        ],
        answer: "Unitary in practice; Tamil leaders want a federal system",
      },
      practiceSet: [
        { prompt: "In which type of government can the centre pass orders to provincial or local governments?", answer: "A unitary government" },
        { prompt: "To whom are the central and the state governments answerable in a federation?", answer: "Each is separately answerable to the people" },
        { prompt: "In a unitary system, how many levels of government are there?", answer: "Either only one level, or sub-units that are subordinate to the central government" },
      ],
      pyqExampleId: "feb27861-eb4c-4de0-a9d2-87f5a63a6766",
      traps: [
        {
          title: "A unitary country has no local government",
          body: "A unitary country may have provinces or local bodies. The point is that they are subordinate: the centre can order them.",
        },
        {
          title: "Only one side of the difference written",
          body: "A 4-mark \"difference\" answer must say what each system does on each point: who can give orders, whose powers are guaranteed, and an example of each.",
        },
      ],
    },
  ],
};
