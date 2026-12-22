import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_MI_AGRO_NOTE: SubtopicNote = {
  subtopicName: "Agro-based Industries",
  title: "Agro-based Industries: Cotton, Jute and Sugar",
  oneLineDefinition:
    "Agro-based industries turn farm produce into goods: cotton into cloth, jute into sacks and bags, sugarcane into sugar, and they grew up close to the farms that feed them.",
  whyItMatters:
    "2 questions, both MCQs on cotton textiles: the leading centre of cotton textiles (2024) and the city of India's first modern cotton mill (2025). Learn the cotton facts with their places, and the jute and sugar facts that sit beside them in the book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxmi-cotton-textile",
      name: "The cotton textile industry",
      intuition:
        "Cotton grows in the black soil of Maharashtra and Gujarat, and Mumbai had a port, money and workers. Put raw cotton, a port and labour in one place and a mill town is born. That is how Mumbai became the home of India's first successful mill.",
      definition:
        "- In ancient India cloth was made by **hand spinning and handloom weaving**. After the 18th century **power-looms** came in. During colonial rule our traditional industry suffered, as it could not compete with **mill-made cloth from England**.\n" +
        "- The **first successful textile mill** was set up in **Mumbai (Bombay) in 1854**.\n" +
        "- In its early years the industry was in the **cotton-growing belt of Maharashtra and Gujarat**: raw cotton, market, transport and port, labour and a **moist climate** helped.\n" +
        "- **Mumbai** grew into the leading centre of the cotton textile industry; Ahmedabad in Gujarat is another big centre.\n" +
        "- **Spinning** is still centralised in **Maharashtra, Gujarat and Tamil Nadu**, while **weaving** is spread out (handloom, powerloom and mill) so traditional skills and designs can be used.\n" +
        "- The textile industry is the only one in India that is **self-reliant and complete in the value chain**, from raw material to the finished product. **Khadi** gives work to weavers at home as a cottage industry.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          { cells: ["City of the first successful mill", "Mumbai (Bombay), 1854"], noteAmber: "Board 2025 asked where the first modern cotton mill was set up.", pyqExampleId: "f1840959-cab7-4080-9dcf-5391c0f203f6" },
          { cells: ["Leading centre of cotton textiles", "Mumbai"], noteAmber: "Board 2024 asked which city leads in cotton textiles.", pyqExampleId: "9fb33f48-505c-460a-858e-e1fe6706611b" },
          { cells: ["Early belt of the industry", "Cotton-growing areas of Maharashtra and Gujarat"] },
          { cells: ["States where spinning is centred", "Maharashtra, Gujarat, Tamil Nadu"] },
        ],
        caption: "Mumbai answers both the first-mill and the leading-centre question; Kolkata belongs to jute.",
      },
      selfCheckExample: {
        prompt: "Give three reasons why the cotton textile industry first grew in Maharashtra and Gujarat.",
        steps: [
          "Raw cotton was grown nearby in the cotton belt.",
          "There were markets, transport and port facilities for trade.",
          "Labour was available and the moist climate suited spinning.",
        ],
        answer: "Raw cotton nearby, markets with transport and ports, and labour with a moist climate",
      },
      practiceSet: [
        { prompt: "Why did India's traditional cotton industry suffer in colonial times?", answer: "It could not compete with mill-made cloth from England" },
        { prompt: "Which part of cotton textile work is spread out over many places: spinning or weaving?", answer: "Weaving" },
        { prompt: "Name the cottage industry based on hand-spun cloth.", answer: "Khadi" },
      ],
      pyqExampleId: "f1840959-cab7-4080-9dcf-5391c0f203f6",
      traps: [
        {
          title: "Kolkata for the first cotton mill",
          body: "Kolkata is the home of the jute industry. The first successful cotton mill came up in Mumbai.",
        },
        {
          title: "Surat as the leading centre",
          body: "Surat and Ahmedabad are important, but Mumbai is the leading cotton textile centre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxmi-jute-sugar",
      name: "The jute and sugar industries",
      intuition:
        "Jute and sugarcane are heavy and lose value if carried far, so mills sit close to the fields. Jute mills line the Hugli near Kolkata. Sugar mills dot the cane belt of Uttar Pradesh and Bihar.",
      definition:
        "**Jute:**\n" +
        "- India is the **largest producer** of raw jute and jute goods, and **second as exporter after Bangladesh**.\n" +
        "- Most mills are in **West Bengal**, along the **Hugli** river. The **first jute mill** was set up at **Rishra near Kolkata in 1855**.\n" +
        "- The Hugli basin has jute fields nearby, cheap water transport, rail and road links, plenty of water and cheap labour from **West Bengal, Bihar, Odisha and Uttar Pradesh**, and Kolkata's banks and port.\n" +
        "- After **Partition in 1947**, the mills stayed in India but **three-fourths** of the jute-growing area went to Bangladesh.\n" +
        "**Sugar:**\n" +
        "- India is **second** in the world in sugar and **first** in **gur and khandsari**.\n" +
        "- Sugarcane is **bulky** and loses **sucrose** in haulage, so mills stay near the cane fields: **Uttar Pradesh, Bihar**, Maharashtra, Karnataka, Tamil Nadu and others. About **60 per cent** of the mills are in **Uttar Pradesh and Bihar**.\n" +
        "- The work is **seasonal**, which suits the **cooperative sector**.\n" +
        "- Mills are now moving to the **southern and western states**, especially Maharashtra, where cane has more sucrose, a cooler climate gives a longer crushing season and cooperatives work better.",
      authoredExample: {
        prompt: "Why are sugar mills set up close to the sugarcane fields?",
        steps: [
          "Sugarcane is bulky, so carrying it far costs a lot.",
          "The cane loses its sucrose content during long haulage.",
          "So mills are placed near the fields, as in Uttar Pradesh and Bihar.",
        ],
        answer: "Because cane is bulky and loses sucrose if carried far",
      },
      selfCheckExample: {
        prompt: "Why are most jute mills found along the Hugli river? Give two reasons.",
        steps: [
          "The jute-growing areas are close by.",
          "The river gives cheap water transport, and Kolkata provides a port and banking for export.",
        ],
        answer: "Jute fields are nearby, and the river and Kolkata give cheap transport and a port",
      },
      practiceSet: [
        { prompt: "Where was the first jute mill of India set up?", answer: "At Rishra, near Kolkata" },
        { prompt: "In which two cane products is India first in the world?", answer: "Gur and khandsari" },
        { prompt: "Why do sugar mills suit the cooperative sector?", answer: "Because the industry is seasonal" },
      ],
      traps: [
        {
          title: "Jute mills placed in Mumbai",
          body: "Jute mills are along the Hugli in West Bengal. Mumbai is the cotton textile centre.",
        },
        {
          title: "Sugar mills moving north",
          body: "The shift is to the south and west, especially Maharashtra, because of higher sucrose and a longer crushing season.",
        },
      ],
    },
  ],
};
