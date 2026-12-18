import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_WC_RTI_NOTE: SubtopicNote = {
  subtopicName: "Right to Information",
  title: "Right to Information: Transparency and the Rights Based Approach",
  oneLineDefinition:
    "The Right to Information (RTI 2005) lets citizens know how the government works; it brought transparency and accountability, and it belongs to the rights based approach to reform.",
  whyItMatters:
    "Five questions, two of them from board papers: explain the concept of the Right to Information (2020) and a true or false on whether RTI increased secrecy in government (2025). The exercise adds the same two items and the rights based approach.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspwc-rti",
      name: "Right to Information",
      intuition:
        "In a democracy the government works for the citizens, so citizens have a right to know what it does. RTI turns that idea into a right, and an open government has less room for secrecy.",
      definition:
        "**Citizen empowerment** is the essential condition of democracy. It is necessary to create opportunities for **citizens' participation and interaction** with the government.\n" +
        "- Increased communication between citizens and government **strengthens democracy** and builds a **relationship of trust** between them.\n" +
        "- Citizens have a **right to know** about the functioning of the government.\n" +
        "- The Government of India gave the **Right to Information** to the citizens to ensure **transparency and accountability**, which are the **hallmarks of good governance**.\n" +
        "- RTI has made the government **more transparent** and has **reduced the element of secrecy** in the working of the government.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Name and year", "Right to Information (RTI 2005)"] },
          { cells: ["Basis", "Citizens have a right to know about the functioning of the government"] },
          { cells: ["Aim", "Transparency and accountability, the hallmarks of good governance"] },
          { cells: ["Effect on secrecy", "Reduced the element of secrecy; government more transparent"], pyqExampleId: "0aadb692-beac-4cf6-a204-c67840d76871", noteAmber: "Board 2025 asked this as a true or false item (False)." },
          { cells: ["Effect on democracy", "More communication and trust between citizens and government"], pyqExampleId: "25df1b0a-46bf-4101-916c-85325962cd9a", noteAmber: "Board 2020 asked RTI as explain the concept." },
        ],
      },
      pyqExampleId: "0aadb692-beac-4cf6-a204-c67840d76871",
      selfCheckExample: {
        prompt: "Why does the book call citizen empowerment the essential condition of democracy, and how does RTI help it?",
        steps: [
          "Democracy needs citizens to take part and interact with the government.",
          "Citizens have a right to know how the government functions.",
          "RTI gives them that right, which increases communication and builds trust.",
        ],
        answer: "Democracy works only when citizens take part and interact with the government; RTI empowers them by letting them know how the government functions, which builds trust and strengthens democracy.",
      },
      practiceSet: [
        { prompt: "Which two qualities does RTI ensure, called the hallmarks of good governance?", answer: "Transparency and accountability" },
        { prompt: "What builds a relationship of trust between citizens and government, according to the book?", answer: "Increased communication between them" },
        { prompt: "What is the essential condition of democracy, according to the book?", answer: "Citizen empowerment" },
      ],
      traps: [
        {
          title: "Explain the concept in three parts",
          body: "For \"explain the concept: Right to Information\", write the **basis** (citizens' right to know), the **aim** (transparency and accountability) and the **effect** (less secrecy, more trust, stronger democracy). A single line on the Act's year scores little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspwc-rights-approach",
      name: "Rights based approach",
      intuition:
        "There are two ways to see development: as a favour the government does for people, or as something people are entitled to. India moved from the first view to the second.",
      definition:
        "In the decades after independence, progress was made towards more and more **democratisation** of India. However, in this process citizens were considered as **beneficiaries**.\n\n" +
        "In the last few decades, **development is considered as the right of the citizens**. This is the **rights based approach**.\n" +
        "- After the year **2000**, the whole approach towards democratic reforms changed.\n" +
        "- Democratic reforms are considered as **'rights' of citizens**.\n" +
        "- Accordingly, citizens in India have got the **Right to Information, education and food security**.\n" +
        "- These rights have **strengthened democracy** in India.",
      table: {
        columns: ["Period", "How citizens were seen"],
        rows: [
          { cells: ["Decades after independence", "As beneficiaries of what the government did"] },
          { cells: ["After 2000", "Development and reforms as rights of citizens"] },
          { cells: ["Rights citizens got", "Right to Information, education and food security"] },
        ],
      },
      pyqExampleId: "1f6521d3-9c6d-4598-bdf6-793a0af2d665",
      selfCheckExample: {
        prompt: "Name the three rights citizens in India got under the rights based approach, and say what they did to democracy.",
        steps: [
          "After 2000, democratic reforms began to be seen as rights of citizens.",
          "Citizens got the Right to Information, education and food security.",
        ],
        answer: "The Right to Information, education and food security; they have strengthened democracy in India.",
      },
      practiceSet: [
        { prompt: "How were citizens considered in the decades just after independence?", answer: "As beneficiaries" },
        { prompt: "After which year did the approach towards democratic reforms change?", answer: "After the year 2000" },
        { prompt: "Under the rights based approach, how is development considered?", answer: "As the right of the citizens" },
      ],
      traps: [
        {
          title: "Beneficiary versus right holder",
          body: "The heart of the concept is the shift from citizens as **beneficiaries** to development as a **right of citizens**. An answer that only lists rights without this contrast misses the concept.",
        },
      ],
    },
  ],
};
