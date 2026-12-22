import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PCO_TERRITORIES_NOTE: SubtopicNote = {
  subtopicName: "Union Territories and Delhi",
  title: "Union Territories and Delhi",
  oneLineDefinition:
    "How the President runs a Union Territory through an administrator, which territories have their own legislature, and the special scheme for Delhi under Article 239AA.",
  whyItMatters:
    "Eight questions in the bank, all on Part VIII: an Article from 239 to 241, the title of an administrator, which territory has an assembly, and what the 69th Amendment did for Delhi.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpcout-admin",
      name: "Who runs a Union Territory",
      intuition:
        "A State has its own elected government. A Union Territory is run by the Centre: the President governs it through an administrator. Only a few territories also have an elected assembly.",
      definition:
        "Part VIII, Articles 239 to 242:\n" +
        "- **Article 239**: every Union Territory is administered by the **President**, acting through an **administrator** he appoints.\n" +
        "- **Article 239A**: Parliament may create a **legislature and a council of ministers** for **Puducherry**.\n" +
        "- **Article 239B**: the administrator of Puducherry may issue **ordinances** when its legislature is **not in session**.\n" +
        "- **Article 240**: the President may make **regulations** for territories such as the Andaman and Nicobar Islands and Lakshadweep.\n" +
        "- **Article 241**: **High Courts** for Union Territories.\n\n" +
        "Since 26 January 2020 there are **eight** Union Territories. Three have an elected **legislative assembly**: **Delhi, Puducherry, and Jammu and Kashmir**. Dadra and Nagar Haveli and Daman and Diu were joined into one territory that day.",
      table: {
        columns: ["Union Territory", "Elected assembly", "Head"],
        rows: [
          { cells: ["Delhi", "Yes", "Lieutenant Governor"] },
          { cells: ["Puducherry", "Yes", "Lieutenant Governor"], pyqExampleId: "7900486a-ea32-45aa-a95e-5892400ce431" },
          { cells: ["Jammu and Kashmir", "Yes", "Lieutenant Governor"] },
          { cells: ["Ladakh", "No", "Lieutenant Governor"] },
          { cells: ["Andaman and Nicobar Islands", "No", "Lieutenant Governor"], pyqExampleId: "778267ca-7a6c-489b-8914-8b2989d9bd6a" },
          { cells: ["Chandigarh", "No", "Administrator (the Governor of Punjab)"] },
          { cells: ["Lakshadweep", "No", "Administrator"] },
          { cells: ["Dadra and Nagar Haveli and Daman and Diu", "No", "Administrator"] },
        ],
      },
      pyqExampleId: "60d05760-05ff-485a-a861-90165802aef7",
      selfCheckExample: {
        prompt: "Which Article lets the President make regulations for the Andaman and Nicobar Islands, and which Article deals with High Courts for Union Territories?",
        steps: ["Regulations for such territories come under Article 240.", "High Courts for Union Territories are under Article 241."],
        answer: "Article 240 for regulations; Article 241 for High Courts.",
      },
      practiceSet: [
        { prompt: "Through whom does the President administer a Union Territory under Article 239?", answer: "An administrator he appoints" },
        { prompt: "Name the three Union Territories that have an elected legislative assembly.", answer: "Delhi, Puducherry, and Jammu and Kashmir" },
        { prompt: "Which Article allows Parliament to create a legislature for Puducherry?", answer: "Article 239A" },
        { prompt: "Who acts as the Administrator of Chandigarh?", answer: "The Governor of Punjab" },
        { prompt: "How many Union Territories has India had since 26 January 2020?", answer: "Eight" },
      ],
      traps: [
        {
          title: "Ordinances in Puducherry come from Article 239B",
          body: "The President's ordinances are Article 123 and a Governor's are Article 213. The administrator of a territory with a legislature issues them under **Article 239B**, and only while that legislature is **not in session**.",
        },
        {
          title: "Lieutenant Governor is not every territory's title",
          body: "Delhi, Puducherry, Jammu and Kashmir, Ladakh and the Andaman and Nicobar Islands have a **Lieutenant Governor**. Chandigarh, Lakshadweep and Dadra and Nagar Haveli and Daman and Diu have an **Administrator**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcout-delhi",
      name: "Delhi under Article 239AA",
      intuition:
        "Delhi is a Union Territory with an elected government, but it is also the seat of the Union. So it got a scheme of its own: an assembly and a Chief Minister, with a few subjects kept back for the Centre.",
      definition:
        "- The **69th Amendment Act, 1991** inserted **Articles 239AA and 239AB**.\n" +
        "- **Article 239AA**: the Union Territory of Delhi is called the **National Capital Territory (NCT) of Delhi**. Its administrator is the **Lieutenant Governor**. It has an elected **Legislative Assembly** and a **Council of Ministers** headed by a **Chief Minister**.\n" +
        "- The assembly can make laws on State List and Concurrent List subjects **except police, public order and land**, which stay with the Centre.\n" +
        "- **Article 239AB**: the President may **suspend** these provisions if the constitutional machinery in Delhi fails.\n" +
        "- The **Government of National Capital Territory of Delhi Act, 1991** set up the assembly (70 seats) and the council of ministers. Before it, the **Delhi Administration Act, 1966** had given Delhi only a **Metropolitan Council**.\n" +
        "- The **70th Amendment (1992)** let the elected members of the Delhi and Puducherry assemblies vote in the **President's election**.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Official title", "National Capital Territory of Delhi"], pyqExampleId: "2c77a63f-257b-4c01-b79d-044448478567" },
          { cells: ["Article that gives the title", "239AA, inserted by the 69th Amendment, 1991"], pyqExampleId: "221721a4-9115-4dc1-b725-6c4dc23170c1" },
          { cells: ["Act that set up the assembly", "Government of NCT of Delhi Act, 1991"] },
          { cells: ["Seats in the assembly", "70"] },
          { cells: ["Subjects kept for the Centre", "Police, public order, land"] },
          { cells: ["Failure of machinery", "Article 239AB"] },
        ],
      },
      pyqExampleId: "1b0c9329-24a1-47e3-8634-e70e47c0d1da",
      selfCheckExample: {
        prompt: "The Delhi Legislative Assembly wants to pass a law on the State List subject of police. Can it? Give the reason.",
        steps: [
          "Article 239AA lets the Delhi assembly legislate on State List subjects with three exceptions.",
          "Police is one of them, along with public order and land.",
        ],
        answer: "No. Police, public order and land are kept for the Centre under Article 239AA.",
      },
      practiceSet: [
        { prompt: "How many seats does the Delhi Legislative Assembly have?", answer: "70" },
        { prompt: "Which Article lets the President suspend the Delhi provisions when the constitutional machinery fails?", answer: "Article 239AB" },
        { prompt: "Which amendment let the elected members of the Delhi and Puducherry assemblies vote for the President?", answer: "The 70th Amendment (1992)" },
        { prompt: "What did the Delhi Administration Act, 1966 give Delhi?", answer: "A Metropolitan Council" },
        { prompt: "Who is the administrator of the National Capital Territory of Delhi?", answer: "The Lieutenant Governor" },
      ],
      traps: [
        {
          title: "Territory, not Region",
          body: "The constitutional title is **National Capital Territory** of Delhi. The **National Capital Region** is a planning area set up under a 1985 Act; it is not Delhi's title under the Constitution.",
        },
        {
          title: "1991 is both the amendment and the Act",
          body: "The **69th Amendment, 1991** put Article 239AA into the Constitution. The **Government of NCT of Delhi Act, 1991** is the ordinary law that set up the assembly. A question on the Act wants the Act, not the amendment.",
        },
      ],
    },
  ],
};
