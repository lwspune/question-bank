import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_CR_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Consumer Rights",
  title: "The Rights of a Consumer and the Quality Logos",
  oneLineDefinition:
    "Every consumer has the rights to safety, information, choice, redressal, representation and consumer education, and logos such as ISI, Agmark and Hallmark assure the quality of what is bought.",
  whyItMatters:
    "2 questions. The 2025 paper asked how to use the right to choose, with an example, and the 2026 paper asked in an MCQ which items carry the Agmark logo.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxcr-six-rights",
      name: "The six rights, each with an example",
      intuition:
        "Each right answers one worry of a buyer. Is it safe? What is in it? Can I pick freely? Will I get my money back? Will anyone hear me? Do I know all this? Learn one example for each.",
      definition:
        "- **Right to safety:** to be protected against goods and services that are hazardous to life and property. A pressure cooker's safety valve must be of high quality.\n" +
        "- **Right to information:** to know the particulars of what we buy: ingredients, price, batch number, date of manufacture, expiry date and the maker's address. A seller cannot charge more than the **MRP** (maximum retail price). The **RTI (Right to Information) Act** of October 2005 extended this right to the work of government departments.\n" +
        "- **Right to choose:** any consumer, of any age or gender, may choose whether to continue receiving a service, and cannot be forced to buy one thing along with another.\n" +
        "- **Right to seek redressal:** to get justice against unfair trade practices, and compensation depending on the degree of damage.\n" +
        "- **Right to representation:** COPRA lets consumers be represented in the consumer commissions.\n" +
        "- **Right to consumer education:** to learn what one's rights are and how to use them.",
      table: {
        columns: ["Right", "Example from the book"],
        rows: [
          { cells: ["Right to safety", "A student was crippled by wrong anaesthesia in a clinic, and the National Commission made the hospital pay compensation"] },
          { cells: ["Right to information", "An engineering graduate used the RTI Act to learn why her job result was late, and got her call letter"] },
          {
            cells: ["Right to choose", "A coaching institute refused a refund to a student who left after one year; the District Commission ordered it to pay"],
            noteAmber: "Board 2025 asked how to use this right, with an example. The gas dealer who forces a stove with a new connection is the book's other example.",
            pyqExampleId: "2e3f06b7-b347-4231-91ab-9613b6d170ab",
          },
          { cells: ["Right to seek redressal", "A father's money order never reached his daughter, and he took the post office to a district commission"] },
          { cells: ["Right to representation", "Consumer forums and residents' welfare associations take up cases for their members"] },
        ],
        caption: "The book lists six rights under COPRA: choice, information, redressal, representation, safety and consumer education.",
      },
      selfCheckExample: {
        prompt: "A shopkeeper says he will sell you a toothpaste only if you also buy a toothbrush. Which right is denied, and why?",
        steps: [
          "You are being forced to buy something you do not want along with the product you asked for.",
          "This takes away your freedom to pick only what you need.",
        ],
        answer: "The right to choose, because the toothbrush is forced on the buyer",
      },
      practiceSet: [
        { prompt: "A buyer gets an electric shock from a new iron. Which right is involved?", answer: "The right to safety" },
        { prompt: "What does MRP stand for?", answer: "Maximum retail price" },
        { prompt: "Which Act of October 2005 gives citizens information about the functions of government departments?", answer: "The RTI (Right to Information) Act" },
        { prompt: "A consumer reads every detail on a pack before buying. Which right is she using?", answer: "The right to information" },
      ],
      pyqExampleId: "2e3f06b7-b347-4231-91ab-9613b6d170ab",
      traps: [
        {
          title: "Giving a right with no example",
          body: "\"Give an example\" carries marks of its own. Write the right in one line and then one real situation, such as a stove forced with a gas connection.",
        },
        {
          title: "Thinking MRP is a fixed price",
          body: "MRP is the highest price a seller may charge. The book says a consumer may even bargain to pay less than the MRP.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxcr-logos",
      name: "ISI, Agmark and Hallmark: the quality logos",
      intuition:
        "A logo is a promise. The organisation behind it lets a producer print it only if the product meets its quality standards, so the buyer can trust it without testing it.",
      definition:
        "- Logos such as **ISI, Agmark and Hallmark** assure consumers of quality.\n" +
        "- The organisations that issue them allow producers to use a logo **only if they follow certain quality standards**.\n" +
        "- Following these standards is **not compulsory** for all producers.\n" +
        "- It **is mandatory** for products that affect health and safety, or are of mass consumption, such as **LPG cylinders, food colours and additives, cement and packaged drinking water**.\n" +
        "- The **Bureau of Indian Standards** develops standards for goods and services.",
      table: {
        columns: ["Logo", "Used on"],
        rows: [
          { cells: ["ISI", "Industrial and electrical goods, such as an electric iron or an LPG cylinder"] },
          {
            cells: ["Agmark", "Agricultural products, such as edible oil and cereals"],
            noteAmber: "Board 2026 asked which items carry Agmark. The answer is agricultural products, not electrical goods or gold.",
            pyqExampleId: "7b7eaac1-9074-48ba-8bf6-6caabc839261",
          },
          { cells: ["Hallmark", "Gold jewellery"] },
        ],
        caption: "Honey and edible oil look for Agmark; a gold ring looks for Hallmark.",
      },
      selfCheckExample: {
        prompt: "Which logo should you look for when buying (a) a packet of wheat flour, (b) a gold chain?",
        steps: [
          "Wheat flour is an agricultural product, so Agmark.",
          "A gold chain is jewellery, so Hallmark.",
        ],
        answer: "(a) Agmark, (b) Hallmark",
      },
      practiceSet: [
        { prompt: "Name two products for which quality certification is compulsory in India.", answer: "Any two of LPG cylinders, food colours and additives, cement, packaged drinking water" },
        { prompt: "Which body develops standards for goods and services in India?", answer: "The Bureau of Indian Standards" },
        { prompt: "Is it compulsory for every producer to follow quality standards?", answer: "No. It is compulsory only for products affecting health and safety or of mass consumption" },
      ],
      pyqExampleId: "7b7eaac1-9074-48ba-8bf6-6caabc839261",
      traps: [
        {
          title: "Swapping Agmark and Hallmark",
          body: "Agmark is for farm products such as cereals and edible oil. Hallmark is for jewellery. ISI is for industrial and electrical goods.",
        },
        {
          title: "Choosing all of these",
          body: "Each logo has its own field, so one logo is never on all kinds of goods. Pick the single matching field.",
        },
      ],
    },
  ],
};
