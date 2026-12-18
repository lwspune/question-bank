import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_BA_ETHICAL_NOTE: SubtopicNote = {
  subtopicName: "Ethical Issues",
  title: "Ethical Issues",
  oneLineDefinition:
    "Patents on traditional bio-resources such as Basmati and turmeric raise the problem of biopiracy: using a nation's bio-resources without proper authorisation or compensation.",
  whyItMatters:
    "4 UP Board questions, one every year from 2023 to 2026: biopiracy three times and what a patent is once.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbba-biopiracy",
      name: "Patents and biopiracy",
      intuition:
        "Knowledge built by farmers over centuries should not become a foreign company's property for free.",
      definition:
        "- There is public anger that some companies are being granted **patents** for products and technologies using genetic materials, plants and biological resources long identified, developed and used by **farmers and indigenous people** of a region or country.\n" +
        "- India has an estimated **200,000 varieties of rice**, and **27 documented varieties of Basmati**, which is distinct for its aroma and flavour and has been grown for centuries.\n" +
        "- In **1997** an **American company** got patent rights on **Basmati rice** through the **US Patent and Trademark Office**. Its 'new' variety had been derived from Indian farmers' varieties: Indian Basmati crossed with **semi-dwarf varieties** and claimed as an invention. The patent extends to functional equivalents, so others selling Basmati could be restricted.\n" +
        "- Attempts have also been made to patent uses, products and processes based on Indian traditional herbal medicines, such as **turmeric and neem**.\n" +
        "- **Biopiracy** is the use of bio-resources by multinational companies and other organisations **without proper authorisation** from the countries and people concerned, and **without compensatory payment**.\n" +
        "- Industrialised nations are rich financially but poor in biodiversity and traditional knowledge; the developing and underdeveloped world is rich in both. Some nations are making laws against such exploitation, and the Indian Parliament has cleared the **second amendment of the Indian Patents Bill**, which takes these issues into consideration.",
      table: {
        columns: ["Term or case", "What NCERT says"],
        rows: [
          {
            cells: ["Biopiracy", "Use of bio-resources without proper authorisation or compensatory payment"],
          },
          { cells: ["Turmeric and neem", "Attempts to patent uses of Indian traditional herbal medicines"] },
          { cells: ["Second amendment of the Indian Patents Bill", "Takes such issues into consideration"] },
        ],
      },
      selfCheckExample: {
        prompt: "A foreign firm uses a forest community's knowledge of a herb to make a medicine, with no permission and no payment. Name the practice, and the step India's Parliament has taken on such issues.",
        steps: [
          "Using bio-resources without authorisation and without compensatory payment is biopiracy.",
          "The Indian Parliament cleared the second amendment of the Indian Patents Bill, which takes such issues into consideration.",
        ],
        answer: "Biopiracy; the second amendment of the Indian Patents Bill",
      },
      practiceSet: [
        { prompt: "About how many varieties of rice are estimated to grow in India?", answer: "200,000" },
        { prompt: "Which part of the world is rich in biodiversity and traditional knowledge, according to NCERT?", answer: "The developing and underdeveloped world" },
      ],
      pyqExampleId: "9f81193a-864d-4cd0-9fd5-48a40b17a70f",
      traps: [
        {
          title: "Biopiracy has two parts",
          body: "It is use of bio-resources without proper authorisation and without compensatory payment to the countries and people concerned.",
        },
        {
          title: "The 'new' Basmati was not new",
          body: "The patented variety was derived from Indian farmers' varieties, crossed with semi-dwarf varieties and claimed as an invention.",
        },
      ],
    },
  ],
};
