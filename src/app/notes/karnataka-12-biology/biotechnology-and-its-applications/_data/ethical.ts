import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BA_ETHICAL_NOTE: SubtopicNote = {
  subtopicName: "Ethical Issues",
  title: "Ethical Issues",
  oneLineDefinition:
    "GM research needs regulation, which in India is the work of GEAC, and patents on traditional bio-resources such as Basmati rice raise the problem of biopiracy.",
  whyItMatters:
    "1 question so far: a 1-mark MCQ in 2025 (Exam 1) asking the term for using bio-resources without authorisation or compensatory payment. The four options all begin with 'bio', so the exact definition is what wins the mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabba-patents",
      name: "GEAC, patents and biopiracy",
      intuition:
        "Farmers and forest people built up knowledge of rice, turmeric and neem over centuries. Taking it, patenting it and paying nothing is biopiracy.",
      definition:
        "- Manipulating living organisms cannot go on without regulation: ethical standards are needed, and GM organisms released into an ecosystem can have **unpredictable results**.\n" +
        "- The Indian Government set up **GEAC (Genetic Engineering Approval Committee)**, which decides on the **validity of GM research** and the **safety of introducing GM organisms** for public services.\n" +
        "- There is public anger that some companies get **patents** on products and technologies that use genetic materials, plants and biological resources long identified, developed and used by **farmers and indigenous people** of a region or country.\n" +
        "- India has an estimated **200,000 varieties of rice** and **27 documented varieties of Basmati**, known for its aroma and flavour. In **1997** an **American company** got patent rights on Basmati through the **US Patent and Trademark Office**. Its 'new' variety came from Indian farmers' varieties, crossed with **semi-dwarf varieties** and claimed as an invention.\n" +
        "- Attempts have also been made to patent uses, products and processes based on Indian herbal medicines such as **turmeric and neem**.\n" +
        "- **Biopiracy** is the use of bio-resources by multinational companies and other organisations **without proper authorisation** from the countries and people concerned and **without compensatory payment**.\n" +
        "- Industrialised nations are rich in money but poor in biodiversity and traditional knowledge; the developing and underdeveloped world is rich in both. Some nations are making laws against such exploitation, and the Indian Parliament has cleared the **second amendment of the Indian Patents Bill**, which takes these issues into account.",
      table: {
        columns: ["Term", "Meaning in this chapter"],
        rows: [
          {
            cells: ["Biopiracy", "Use of bio-resources without proper authorisation and without compensatory payment"],
            noteAmber: "Board 2025 (Exam 1) asked this term in a one-mark MCQ.",
          },
          { cells: ["GEAC", "Genetic Engineering Approval Committee: decides on GM research and safe release of GM organisms"] },
          { cells: ["Basmati patent", "Granted in 1997 to an American company on a variety derived from Indian farmers' varieties"] },
          { cells: ["Second amendment of the Indian Patents Bill", "India's law step that takes such issues into consideration"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company wants to release a new GM crop in Indian fields. Which body decides whether it is safe to introduce, and what else does that body judge?",
        steps: [
          "The Indian Government set up GEAC, the Genetic Engineering Approval Committee.",
          "GEAC decides on the safety of introducing GM organisms for public services and on the validity of GM research.",
        ],
        answer: "GEAC (Genetic Engineering Approval Committee); it also judges the validity of GM research",
      },
      practiceSet: [
        { prompt: "Through which office did an American company get patent rights on Basmati rice in 1997?", answer: "The US Patent and Trademark Office" },
        { prompt: "How many documented varieties of Basmati are grown in India?", answer: "27" },
        { prompt: "Name two Indian herbal medicines whose uses companies have tried to patent.", answer: "Turmeric and neem" },
      ],
      pyqExampleId: "c5e23b7e-27a7-4c08-80ba-ebdf224ee8c5",
      traps: [
        {
          title: "Biopiracy, not bioprospecting",
          body: "Bioprospecting, biofortification and bioprocessing sit beside it in the options. Only biopiracy carries both missing parts: no proper authorisation and no compensatory payment.",
        },
        {
          title: "The patented Basmati was not new",
          body: "The 'new' variety was derived from Indian farmers' varieties by crossing with semi-dwarf varieties, then claimed as an invention.",
        },
      ],
    },
  ],
};
