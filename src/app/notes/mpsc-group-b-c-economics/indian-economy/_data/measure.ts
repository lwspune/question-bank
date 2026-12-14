import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_MEASURE_NOTE: SubtopicNote = {
  subtopicName: "National Income and Its Measurement",
  title: "National Income and Its Measurement",
  oneLineDefinition:
    "What GDP, GNP and NNP mean, the three methods of measuring national income, why it is a flow, and how India estimates it: the financial year, the 1949 committee, base years and price indices.",
  whyItMatters:
    "Fourteen questions in the bank: seven on the concepts and methods, seven on how India estimates national income and industrial output.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgieme-concepts",
      name: "GDP, GNP and the three methods",
      intuition: "National income (राष्ट्रीय उत्पन्न) is a flow: the value of goods and services produced over a year.",
      definition:
        "- **GDP** (स्थूल देशांतर्गत उत्पादन): goods and services produced **within the country's territory**; it leaves out what nationals earn abroad.\n" +
        "- **GNP** adds net income from abroad. **NNP = GNP minus depreciation**, so NNP is always **less** than GNP.\n" +
        "- National income is a **flow**, measured over a period, not a stock.\n" +
        "- Three methods: **product (output)**, **income** and **expenditure**. There is no 'import-export method'. Each avoids **double counting**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Meaning of GDP", "Production within the country's own territory"], pyqExampleId: "a3545331-0618-4d73-9652-08cbb35470f3" },
          { cells: ["Not a method of estimating national income (2016)", "Import-export method"], pyqExampleId: "c74ff6f5-5477-459b-9384-68ba6cf84141" },
          { cells: ["Not a method of estimating national income (2018)", "Export-import method"], pyqExampleId: "bd6fcbc0-f783-427a-8ba1-667a90101364" },
          { cells: ["Concept national income is related to", "Flow"], pyqExampleId: "b14ad0ee-c5a5-4de7-842c-e6c0d11e507b" },
          { cells: ["Stock concept; NNP after depreciation; double counting avoided", "Second and third"], pyqExampleId: "4344da15-7304-4d6b-94fb-7f6b25e35995" },
          { cells: ["NNP always below GNP; GNP includes depreciation", "Both correct"], pyqExampleId: "9e1ae6da-6b9f-4d0d-a8fb-4a829400ed66" },
          { cells: ["Does GDP include nationals' income abroad?", "No"], pyqExampleId: "bb40b48d-884d-4241-95fb-9443cb8de1fd" },
        ],
      },
      pyqExampleId: "9e1ae6da-6b9f-4d0d-a8fb-4a829400ed66",
      selfCheckExample: {
        prompt: "How do you get NNP from GNP?",
        steps: ["GNP counts all output, including what replaces worn-out machines.", "Take out that replacement."],
        answer: "Subtract depreciation.",
      },
      practiceSet: [{ prompt: "Is national income a stock or a flow?", answer: "A flow" }],
      traps: [
        {
          title: "No import-export method",
          body: "The three methods are product, income and expenditure; 'import-export' is always the decoy.",
        },
        {
          title: "Territory, not nationals",
          body: "**GDP** is about where output is produced; income earned by Indians abroad belongs in **GNP**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgieme-estimation",
      name: "Estimating it in India",
      intuition: "India measures over the financial year and moves its base year every decade or so.",
      definition:
        "- The national income **year** is **1 April to 31 March**.\n" +
        "- The **National Income Committee** was set up in **August 1949** (P. C. Mahalanobis, D. R. Gadgil, V. K. R. V. Rao); first report **1951**, final **1954**.\n" +
        "- The CSO moved the base year from 1993-94 to **1999-2000**. The **IIP** base was 2004-05 in 2016 (2011-12 since 2017); IIP grew **5.8 per cent** in 2023-24.\n" +
        "- Difficulties: no data on **income distribution**, unreported **illegal income**, missing data on **small producers**, and a large **non-monetised** sector.\n" +
        "- **CPI-IW** covers **industrial workers** only and helps keep their wages fair.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Period called a 'year' for national income", "1 April to 31 March"], pyqExampleId: "61fd1d45-74e4-4e76-8d67-f377255a5a3e" },
          { cells: ["Difficulties in estimating national income", "Distribution data, illegal income, small producers"], pyqExampleId: "dcfdd82b-e7cb-4756-8907-31906d152980" },
          { cells: ["Incorrect about the National Income Committee", "Appointed in August 1948"], pyqExampleId: "3179bfbf-f35e-45b4-a9c8-46fa827a6386" },
          { cells: ["Base year that replaced 1993-94", "1999-2000"], pyqExampleId: "0b003739-cc40-4aeb-bf48-258e1d333aed" },
          { cells: ["IIP base year (2016)", "2004-05"], pyqExampleId: "49e05ba6-28e2-4e27-9707-968ae631f28e" },
          { cells: ["IIP 5.8% in 2023-24; mining up 13%", "Only the first"], pyqExampleId: "84a8da4e-199b-4a01-9a5d-b00f25a43fb7" },
          { cells: ["True of CPI-IW", "It helps industrial workers get fair wages"], pyqExampleId: "fd880121-2863-4a1e-b338-356dfd740097" },
        ],
      },
      pyqExampleId: "3179bfbf-f35e-45b4-a9c8-46fa827a6386",
      selfCheckExample: {
        prompt: "Who chaired India's first National Income Committee?",
        steps: ["It was set up in 1949.", "Its chairman also founded the Indian Statistical Institute."],
        answer: "P. C. Mahalanobis.",
      },
      practiceSet: [{ prompt: "Which base year did the CSO adopt after 1993-94?", answer: "1999-2000" }],
      traps: [
        {
          title: "1949, not 1948",
          body: "The National Income Committee dates from **August 1949**; its reports came in 1951 and 1954.",
        },
        {
          title: "Non-monetised is the problem",
          body: "The **monetised** sector is easy to measure; difficulty comes from the **non-monetised** one.",
        },
      ],
    },
  ],
};
