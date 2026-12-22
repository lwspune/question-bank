import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BA_ETHICS_NOTE: SubtopicNote = {
  subtopicName: "Ethical Issues",
  title: "GEAC, Biopatents and Biopiracy",
  oneLineDefinition:
    "Changing living things needs rules: GEAC judges GM research in India, a biopatent gives rights over a biological product, and biopiracy is using a country's bio-resources without permission or payment.",
  whyItMatters:
    "2 questions, both written: a short note on biopiracy, paired with one on restriction enzymes (2023, an OR), and the meaning of a biopatent (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbba-patents",
      name: "Regulation and biopatents",
      intuition:
        "A patent says 'this is mine, others may not sell it'. Trouble starts when the thing patented was really grown by farmers for centuries.",
      definition:
        "- Genetic modification can have **unpredictable results** when GM organisms enter an ecosystem, so ethical standards and regulation are needed.\n" +
        "- India set up **GEAC (Genetic Engineering Approval Committee)** to decide whether GM research is valid and whether releasing a GM organism for public services is safe.\n" +
        "- A **patent** is a right a government grants to an inventor, so that others cannot use the invention commercially. A **biopatent** is such a right over a **biological** item: an organism, a gene, a product or a process using them.\n" +
        "- The public is angry that companies get patents on products and technologies built on **genetic materials, plants and bio-resources** that farmers and indigenous people have long used.\n" +
        "- **Basmati case:** India has about **200,000 varieties of rice** and **27 documented varieties of Basmati**. In **1997** an **American company** got patent rights on Basmati through the **US Patent and Trademark Office**. Its 'new' variety came from crossing Indian Basmati with semi-dwarf varieties.\n" +
        "- Patents have also been tried on uses of Indian herbal medicines such as **turmeric** and **neem**.",
      table: {
        columns: ["Term or case", "Meaning or fact"],
        rows: [
          { cells: ["GEAC", "Genetic Engineering Approval Committee; judges GM research and the safety of releasing GM organisms"] },
          {
            cells: ["Biopatent", "A government right over a biological product, organism, gene or process, stopping others from selling it"],
            noteAmber: "Board 2024 asked what a biopatent is.",
          },
          { cells: ["Basmati patent", "Got by an American company in 1997 through the US Patent and Trademark Office"] },
          { cells: ["Varieties in India", "About 200,000 of rice; 27 documented of Basmati"] },
          { cells: ["Other targets", "Turmeric and neem, Indian herbal medicines"] },
        ],
      },
      selfCheckExample: {
        prompt: "A seed firm wants to release a GM mustard to farmers across India. Which body must clear it, and what does that body judge?",
        steps: [
          "In India, the release of a GM organism for public use is decided by GEAC.",
          "GEAC stands for Genetic Engineering Approval Committee.",
          "It judges whether the GM research is valid and whether the release is safe.",
        ],
        answer: "GEAC, which judges the validity of the GM research and the safety of releasing the GM crop",
      },
      practiceSet: [
        { prompt: "Expand GEAC.", answer: "Genetic Engineering Approval Committee" },
        { prompt: "How many documented varieties of Basmati are grown in India?", answer: "27" },
        { prompt: "Name two Indian herbal medicines on which patents have been attempted.", answer: "Turmeric and neem" },
      ],
      pyqExampleId: "2ec6c648-09cc-4d17-9d35-f1bf71782d0a",
      traps: [
        {
          title: "GEAC approves, it does not invent",
          body: "GEAC is a committee that decides on the validity and safety of GM work. Writing that it makes GM crops loses the mark.",
        },
        {
          title: "The patent office was American",
          body: "The Basmati patent came from the US Patent and Trademark Office in 1997, not from an Indian office.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbba-biopiracy",
      name: "Biopiracy and the law against it",
      intuition:
        "Rich nations have money but few native plants; poorer nations have the plants and the old knowledge. Taking that knowledge without asking or paying is biopiracy.",
      definition:
        "- **Biopiracy** is the use of **bio-resources** by **multinational companies and other organisations** **without proper authorisation** from the countries and people concerned, and **without compensatory payment**.\n" +
        "- **Industrialised nations** are rich in money but **poor in biodiversity and traditional knowledge**. **Developing and underdeveloped nations** are rich in both.\n" +
        "- Traditional knowledge about bio-resources saves **time, effort and expenditure** when a modern product is developed, which is why it is exploited.\n" +
        "- Because of the injustice and poor **benefit sharing**, some nations are making laws against unauthorised use of their bio-resources.\n" +
        "- The **Indian Parliament** cleared the **second amendment of the Indian Patents Bill**, which takes such issues into account, including patent terms, emergency provisions and research and development.\n" +
        "- **Restriction enzyme**, often paired with biopiracy in a short-notes OR, belongs to the chapter on biotechnology principles: an enzyme that cuts DNA at a specific **palindromic** sequence, as **EcoRI** cuts GAATTC between G and A.",
      table: {
        columns: ["Point for a short note", "What to write"],
        rows: [
          {
            cells: ["Definition", "Use of bio-resources by companies without authorisation or payment"],
            noteAmber: "Board 2023 asked for a short note on biopiracy, paired with restriction enzymes.",
          },
          { cells: ["Who is rich in bio-resources", "Developing and underdeveloped nations"] },
          { cells: ["Example", "Basmati patent in the US (1997); attempts on turmeric and neem"] },
          { cells: ["India's response", "Second amendment of the Indian Patents Bill"] },
        ],
      },
      selfCheckExample: {
        prompt: "A foreign company learns from tribal healers that a forest root heals wounds, makes a cream from it and sells it worldwide, paying the tribe nothing. Name this act and give two reasons it is unjust.",
        steps: [
          "Using a bio-resource and the traditional knowledge about it, without permission or payment, is biopiracy.",
          "The healers gave the knowledge that saved the company time, effort and money.",
          "They got no compensation and no share in the benefit, and they were never asked.",
        ],
        answer: "Biopiracy; the tribe was not asked for authorisation and received no payment or share of the benefit",
      },
      practiceSet: [
        { prompt: "Which nations are poor in biodiversity and traditional knowledge but rich in money?", answer: "The industrialised nations" },
        { prompt: "Which law did the Indian Parliament amend to deal with biopiracy?", answer: "The Indian Patents Bill (its second amendment)" },
        { prompt: "What sequence does EcoRI recognise?", answer: "GAATTC" },
      ],
      pyqExampleId: "0d81eb16-006e-4146-b751-3c6a024bfafb",
      traps: [
        {
          title: "Two missing things",
          body: "Biopiracy needs both: no authorisation and no compensation. A definition that names only one is incomplete.",
        },
        {
          title: "The developing world holds the resources",
          body: "Biodiversity and traditional knowledge are rich in developing countries such as India. Reversing the two groups of nations is a frequent slip.",
        },
      ],
    },
  ],
};
