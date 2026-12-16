import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BA_ETHICAL_NOTE: SubtopicNote = {
  subtopicName: "Ethical Issues",
  title: "Ethical Issues",
  oneLineDefinition:
    "GEAC regulates GM research and the release of GM organisms in India, while patents on traditional bio-resources such as Basmati and turmeric raise the problem of biopiracy.",
  whyItMatters:
    "8 questions, all from board papers: one in 2023, two in 2024, three in 2025 and two in 2026. The board asks what GEAC does, and about patents and biopiracy, with Basmati and turmeric as the cases.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbba-geac",
      name: "GEAC and the regulation of GM organisms",
      intuition:
        "A modified organism let loose cannot be called back, so someone must decide before it is released.",
      definition:
        "- The manipulation of living organisms cannot go on without **regulation**. Ethical standards are needed to judge the morality of human activities that might help or harm living organisms.\n" +
        "- Genetic modification of organisms can have **unpredictable results** when such organisms are **introduced into the ecosystem**.\n" +
        "- So the Indian Government has set up organisations such as **GEAC, the Genetic Engineering Approval Committee**.\n" +
        "- GEAC makes decisions on the **validity of GM research** and on the **safety of introducing GM organisms for public services**.",
      table: {
        columns: ["GEAC decides", "In other words"],
        rows: [
          {
            cells: ["Validity of GM research", "Whether the research should go ahead"],
            pyqExampleId: "b29e2fe4-59f3-45c8-a02b-3a71ae133aae",
            noteAmber: "Board 2025: two purposes of GEAC.",
          },
          { cells: ["Safety of introducing GM organisms for public services", "Whether a GM organism may be released, for example as food or medicine"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company wants to sell a food made from a new GM crop in India. Which body decides whether this is safe, and what is the other thing that body decides?",
        steps: [
          "The Indian Government set up GEAC to rule on GM organisms.",
          "GEAC decides the safety of introducing GM organisms for public services, and the validity of GM research.",
        ],
        answer: "GEAC; it also decides the validity of GM research",
      },
      practiceSet: [
        { prompt: "Write the full form of GEAC.", answer: "Genetic Engineering Approval Committee" },
        { prompt: "Who set up GEAC?", answer: "The Indian Government" },
      ],
      pyqExampleId: "943e4c8e-069a-4443-8a1a-9a2c2b10bf9c",
      traps: [
        {
          title: "GM effects can be unpredictable",
          body: "NCERT warns that GM organisms can have unpredictable results in an ecosystem. That risk is the reason for regulation.",
        },
        {
          title: "Engineering, not Environment",
          body: "The E in GEAC stands for Engineering: Genetic Engineering Approval Committee.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbba-biopiracy",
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
            pyqExampleId: "6ee53e46-134b-4793-8150-0d5d181a0a35",
            noteAmber: "Board 2026: the practice behind a foreign patent on turmeric.",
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
      pyqExampleId: "62da739b-325e-422f-822f-2dc264475a27",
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
