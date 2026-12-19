import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_SE_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Industries",
  title: "Classification of Industries",
  oneLineDefinition:
    "The four ways industries are classified: by source of raw material, by nature of output, by capital investment and by ownership, with the book's examples for each.",
  whyItMatters:
    "Twenty-six questions, twenty-three from board papers, more than any other page in the chapter: every year asks odd-one-out items, chains, capital-investment orders, diagrams and notes on these classes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgse-raw-material-classes",
      name: "By raw material and by output",
      intuition:
        "Ask where the raw material came from (field, sea, forest, mine, animal) and what the product is for (other factories or the consumer).",
      definition:
        "**By source of raw material**\n" +
        "- **Agro-based**: farm produce; sugar mills, cotton textile mills, food processing.\n" +
        "- **Marine-based**: fish and other sea produce; canning, fish oil, sea-shell ornaments.\n" +
        "- **Forest-based**: wood for paper and timber; resins, gums, dyes, fragrant oils, turpentine.\n" +
        "- **Mineral-based**: minerals from mining; petrochemicals, **iron and steel**, aluminium.\n" +
        "- **Pastoral-based**: animals; leather goods (bags, chappals, shoes), dairy (cheese, curd, sweets), silk and woollen clothes, meat processing.\n\n" +
        "**By nature of output**\n" +
        "- **Basic or heavy industries**: produce material used by other industries; iron and steel makes steel for automobiles and machinery.\n" +
        "- **Consumer goods or light industries**: goods **ready for direct consumption**; watches, electronic goods, textiles, **pharmaceuticals**.\n" +
        "- **Ancillary industries**: parts and components for heavy articles like trucks, buses, tractors; nails, tyres, iron sheets.",
      table: {
        columns: ["Class", "Raw material from", "Example"],
        rows: [
          { cells: ["Agro-based", "Farms", "Sugar mills"], pyqExampleId: "cd7bde27-df8d-4d52-ab6d-0c565f311a95" },
          { cells: ["Mineral-based", "Mines", "Iron and steel, aluminium"], pyqExampleId: "1624113d-abc5-491b-92b3-98717a901ffb" },
          { cells: ["Pastoral-based", "Animals", "Dairy, leather, wool"], pyqExampleId: "e7fcb73a-3f42-4cc2-9448-080637c0f0e6" },
          { cells: ["Forest-based", "Forests", "Paper, resins, turpentine"] },
          { cells: ["Marine-based", "Seas", "Fish canning, fish oil"] },
        ],
      },
      pyqExampleId: "564e475f-dbf3-4859-bb92-bd938d171db5",
      selfCheckExample: {
        prompt: "A factory makes tyres for a truck manufacturer. Which class of industry by output is it?",
        steps: ["Its product becomes a part of another industry's product."],
        answer: "An ancillary industry.",
      },
      practiceSet: [
        { prompt: "Which class makes goods ready for direct consumption?", answer: "Consumer goods or light industries" },
        { prompt: "Is woollen textile a mineral-based industry?", answer: "No, it is pastoral-based" },
        { prompt: "Name two forest-based products other than paper.", answer: "Any two of timber, resins, gums, dyes, fragrant oils and turpentine" },
      ],
      traps: [
        {
          title: "Wool and silk are pastoral",
          body: "Woollen and silk clothes come from **animals**, so they are **pastoral-based**, not agro-based or mineral-based.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgse-size-ownership",
      name: "By capital investment and by ownership",
      intuition:
        "Two more questions about any factory: how much money is in it, and who owns it.",
      definition:
        "**By capital investment** (India)\n" +
        "- **Large-scale**: investment of **more than ₹10 crore**; iron and steel, power, cotton textiles.\n" +
        "- **Medium**: plant and machinery over ₹5 crore up to ₹10 crore; cycles, TVs, radios.\n" +
        "- **Small**: over ₹25 lakh up to ₹5 crore; bottles, small toys, paper.\n" +
        "- **Micro**: up to **₹25 lakh**; pens, dairy products.\n" +
        "- **Cottage or household**: manual production at home with local raw material, little capital, for local markets; potters, weavers, blacksmiths, carpenters. Skilled work, some exported, such as **Paithani sarees**.\n\n" +
        "**By ownership**\n" +
        "- **Public sector**: owned by the State, which invests and markets; **BHEL**.\n" +
        "- **Private sector**: owned by an individual or partners, who take the profit; **TISCO**.\n" +
        "- **Joint sector**: government and individuals, or two governments; **MNGL**.\n" +
        "- **Co-operative sector**: members pool resources and share profit and loss; many textile, sugar and milk units, **AMUL**.\n" +
        "- **MNCs**: operations in more than one country; Hindustan Lever (headquarters London), ONGC (Dehradun).",
      table: {
        columns: ["Class", "Investment in plant and machinery", "Example"],
        rows: [
          { cells: ["Micro", "Up to ₹25 lakh", "Pens, dairy products"] },
          { cells: ["Small", "₹25 lakh to ₹5 crore", "Bottles, small toys, paper"], pyqExampleId: "1d791370-c1e4-4c92-94c0-4463c257fd20" },
          { cells: ["Medium", "₹5 crore to ₹10 crore", "Cycles, TVs, radios"] },
          { cells: ["Large", "More than ₹10 crore", "Iron and steel, power"], pyqExampleId: "935a0cc2-06d7-43c7-9ce9-96bab6173379" },
        ],
      },
      pyqExampleId: "d05aabb4-4a49-400a-9c3e-0435e89caf52",
      selfCheckExample: {
        prompt: "AMUL is owned by its members, who share its profits and losses. Which sector is it in?",
        steps: ["Members pooling resources is the mark of one sector."],
        answer: "The co-operative sector.",
      },
      practiceSet: [
        { prompt: "Which sector does BHEL belong to?", answer: "The public sector" },
        { prompt: "Arrange by capital, lowest first: medium, micro, large, small.", answer: "Micro, small, medium, large" },
        { prompt: "Name two groups engaged in cottage industry.", answer: "Any two of potters, weavers, blacksmiths and carpenters" },
      ],
      traps: [
        {
          title: "Ancillary is not an ownership class",
          body: "Ownership classes are **public, private, joint, co-operative** and **MNC**. **Ancillary** is a class by **output**, so it is the odd one out in an ownership list.",
        },
      ],
    },
  ],
};
