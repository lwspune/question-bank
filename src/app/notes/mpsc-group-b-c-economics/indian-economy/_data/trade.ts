import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_TRADE_NOTE: SubtopicNote = {
  subtopicName: "Foreign Trade and Investment",
  title: "Foreign Trade and Investment",
  oneLineDefinition:
    "What India exports and imports and from whom, the rare years of trade surplus, export zones from Kandla in 1965 to the SEZs, and where foreign direct investment comes from.",
  whyItMatters:
    "Twenty questions in the bank: twelve on the composition and direction of trade, eight on export zones, export bodies and FDI.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgietr-trade",
      name: "Exports, imports and partners",
      intuition: "Exports (निर्यात) are led by manufactured and engineering goods; imports (आयात) by crude oil, then gold.",
      definition:
        "- **Manufactured goods** lead exports; **engineering goods** were the top group in 2008-09 and 2018-19. In 1990-91 **gems and jewellery** led.\n" +
        "- 2013-14 export order: manufactured goods, petroleum products, agriculture, others, minerals.\n" +
        "- **Gold** is the biggest import after **crude oil**. **China** is the top source of imports; in 2016-17 the order was China, USA, UAE, Saudi Arabia.\n" +
        "- The trade balance was positive in only **1972-73 and 1976-77** (1949-50 to 2012-13).\n" +
        "- The **balance of payments** is kept by **double entry**; **terms of trade** is the price ratio of exports to imports.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Largest export sector, 2013-14", "Manufactured goods"], pyqExampleId: "5567b9d7-f845-43f0-99f2-de450ff6b4f4" },
          { cells: ["Export components in descending order, 2013-14", "Manufactured, petroleum, agriculture, others, minerals"], pyqExampleId: "dbec9547-1063-4d86-8e4e-bd70e8b2d19f" },
          { cells: ["Major export group, 2008-09", "Engineering products"], pyqExampleId: "9a2bab07-67a8-4ed8-8de4-b53391f445be" },
          { cells: ["Top export items in 1990-91", "Gems and jewellery"], pyqExampleId: "0fee7f80-8d3b-4a8e-9a03-de0646c27234" },
          { cells: ["Rank of USA, China, Saudi Arabia, UAE by imports", "China, Saudi Arabia, UAE, USA"], pyqExampleId: "1412fa87-c4e4-4ad1-91b1-3d8961cb2f60" },
          { cells: ["Only years of a positive trade balance", "1972-73 and 1976-77"], pyqExampleId: "42c93027-dc35-49e9-b812-95c7a1bc97df" },
          { cells: ["Major import after crude oil (2016)", "Gold"], pyqExampleId: "95f7d259-6793-4f73-ab3d-2cef55d0e16b" },
          { cells: ["Import partners in order, 2016-17", "China, USA, UAE, Saudi Arabia, Indonesia, South Korea, Iraq"], pyqExampleId: "c150ab79-54ce-4291-93ae-be5038912fbe" },
          { cells: ["First in export earnings, 2018-19", "Engineering goods"], pyqExampleId: "fd4ba394-f6e6-4a80-94fe-11e7555fa17d" },
          { cells: ["Price differences; terms of trade; BoP double entry", "All correct"], pyqExampleId: "49ea596b-a9df-47a1-b7c0-7ce96e3ad021" },
        ],
      },
      pyqExampleId: "42c93027-dc35-49e9-b812-95c7a1bc97df",
      selfCheckExample: {
        prompt: "What is India's largest import after crude oil?",
        steps: ["Oil leads by a wide margin.", "The next item is a precious metal."],
        answer: "Gold.",
      },
      practiceSet: [{ prompt: "In which two years did India have a trade surplus?", answer: "1972-73 and 1976-77" }],
      traps: [
        {
          title: "Two years only",
          body: "Recent years never had a surplus; the two are **1972-73 and 1976-77**.",
        },
        {
          title: "Minerals come last",
          body: "In the 2013-14 export order, **minerals** sit at the bottom, after 'others'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgietr-zones",
      name: "Export zones and FDI",
      intuition: "Kandla is first twice: Asia's first export processing zone and India's first special economic zone (विशेष आर्थिक क्षेत्र).",
      definition:
        "- **Kandla** (Gujarat): Asia's first **Export Processing Zone**, **1965**, and India's first **SEZ**.\n" +
        "- SEZs exist to create **economic activity, exports and jobs**; agriculture has **agri export zones** instead.\n" +
        "- Export bodies include **Export Promotion Councils, APEDA and Commodity Boards** (not IDFC).\n" +
        "- **Mauritius** is the top FDI source; 2005-15 order: Mauritius, Singapore, UK, Japan. In 2017-18 **communication services** drew the most FDI (23.6 per cent).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["SEZs promote exports; FM Narasimha Rao; agri export zones", "First and third"], pyqExampleId: "737fca0c-007e-4ad8-bf76-3b73d7c53116" },
          { cells: ["Not an objective of SEZs", "Development of agriculture"], pyqExampleId: "134edf12-e752-4841-8514-d51f27ec1a70" },
          { cells: ["Sector with the highest FDI share in 2017-18", "Communication services"], pyqExampleId: "2a59a259-dad3-43cc-8d6d-268f55d576d7" },
          { cells: ["Main source of FDI into India", "Mauritius"], pyqExampleId: "635e7a3d-8019-4100-969b-cd3c84c4459b" },
          { cells: ["FDI sources in descending order, 2005-15", "Mauritius, Singapore, UK, Japan"], pyqExampleId: "1a1739d8-b3b9-4d37-891c-a2300c9e9c82" },
          { cells: ["India's first SEZ", "Kandla, Gujarat"], pyqExampleId: "9709fc95-e2d0-428d-95cd-5aef6cd10910" },
          { cells: ["Asia's first Export Processing Zone, 1965", "Kandla"], pyqExampleId: "9abb3790-19cb-4ce5-b5a6-47d688cff89c" },
          { cells: ["Bodies set up to promote exports", "EPCs, APEDA, Commodity Boards"], pyqExampleId: "b5381233-9e00-4dc7-8bec-4d9882b4e3fd" },
        ],
      },
      pyqExampleId: "9abb3790-19cb-4ce5-b5a6-47d688cff89c",
      selfCheckExample: {
        prompt: "Which country has been the largest source of FDI into India?",
        steps: ["Much investment is routed through a tax-treaty country.", "It is an island nation in the Indian Ocean."],
        answer: "Mauritius.",
      },
      practiceSet: [{ prompt: "Where was Asia's first Export Processing Zone set up?", answer: "Kandla, Gujarat (1965)" }],
      traps: [
        {
          title: "Rao was Prime Minister",
          body: "A line calling **Narasimha Rao** the Finance Minister in 1991 is wrong; he was Prime Minister.",
        },
        {
          title: "Santacruz came later",
          body: "Santacruz (Mumbai) was an early zone, but the **first** was **Kandla**.",
        },
      ],
    },
  ],
};
