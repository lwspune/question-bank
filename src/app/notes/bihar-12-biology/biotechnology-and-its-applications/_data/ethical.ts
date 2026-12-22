import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BA_ETHICAL_NOTE: SubtopicNote = {
  subtopicName: "Ethical Issues",
  title: "Ethical Issues: GEAC, Patents and Biopiracy",
  oneLineDefinition:
    "GM organisms need checking before release, and patents on traditional bio-resources such as Basmati raise the problem of biopiracy: use without permission or payment.",
  whyItMatters:
    "3 questions, two in 2024 and one in 2026, all MCQs: the body that decides on GM research and release, how many Basmati varieties India grows, and the rice the patented American Basmati was crossed with.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbba-gmrules",
      name: "Why GM organisms need a regulator: GEAC",
      intuition:
        "A changed organism let loose in a field cannot be called back, so someone has to check it before it goes out.",
      definition:
        "- Changing living organisms cannot go on **without regulation**. **Ethical standards** are needed to judge whether an activity helps or harms living things.\n" +
        "- Beyond the moral question there is a biological one: a genetically modified organism can give **unpredictable results** once it enters an **ecosystem**.\n" +
        "- So the Government of India has set up bodies such as **GEAC**, which NCERT expands as the **Genetic Engineering Approval Committee** (its present official name is the Genetic Engineering Appraisal Committee).\n" +
        "- GEAC decides on the **validity of GM research** and the **safety of introducing GM organisms** for public services.\n" +
        "- Using living organisms for food and medicine has also raised problems over the **patents** granted for them.",
      table: {
        columns: ["Concern", "What it means"],
        rows: [
          { cells: ["Ethical", "Standards are needed to judge whether changing an organism helps or harms life"] },
          { cells: ["Biological", "A GM organism may act unpredictably in an ecosystem"] },
          { cells: ["Regulation in India", "GEAC rules on GM research and on releasing GM organisms"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A GM mustard grows very well in a closed laboratory. Why must it still be checked before farmers sow it in open fields?",
        steps: [
          "Genetic modification can give unpredictable results once an organism enters an ecosystem.",
          "A body such as GEAC must therefore judge whether its release is safe.",
        ],
        answer: "Its effects in an open ecosystem are unpredictable, so its safety must be judged before release",
      },
      practiceSet: [
        {
          prompt: "Give the full form of GEAC as NCERT prints it.",
          answer: "Genetic Engineering Approval Committee",
        },
        {
          prompt: "Name the two things GEAC decides about.",
          answer: "The validity of GM research and the safety of introducing GM organisms for public services",
        },
      ],
      pyqExampleId: "9bdd505e-c0b0-449a-8f81-08125ab7df62",
      traps: [
        {
          title: "GEAC is the decision body",
          body: "NCERT names GEAC as the body that decides on GM research and on releasing GM organisms. A science department or the patent office is not the answer.",
        },
        {
          title: "The risk named is ecological",
          body: "The biological worry NCERT gives is unpredictable results when a GM organism enters an ecosystem, not the cost of the research.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbba-basmati",
      name: "Basmati, patents and biopiracy",
      intuition:
        "A crop that farmers grew and improved for centuries should not become one company's invention for free.",
      definition:
        "- There is public anger that some companies get **patents** on products and technologies built on genetic material, plants and other bio-resources long identified, developed and used by **farmers and indigenous people**.\n" +
        "- India has an estimated **200,000 varieties of rice**, one of the richest rice diversities in the world. **27 documented varieties of Basmati**, known for their aroma and flavour, are grown here, and Basmati appears in old texts, folklore and poetry.\n" +
        "- In **1997** an **American company** got **patent rights on Basmati rice** through the **US Patent and Trademark Office**, which let it sell a 'new' Basmati in the US and abroad.\n" +
        "- The 'new' variety came from Indian farmers' varieties: Indian Basmati had been **crossed with semi-dwarf varieties**, and the result was claimed as an invention.\n" +
        "- Attempts have also been made to patent uses of Indian herbal medicines such as **turmeric and neem**.\n" +
        "- **Biopiracy** is the use of bio-resources by multinational companies and other organisations **without proper authorisation** from the countries and people concerned, and **without compensatory payment**.\n" +
        "- Industrial nations are rich in money but poor in biodiversity and traditional knowledge; developing nations are rich in both. India's Parliament cleared the **second amendment of the Indian Patents Bill** to deal with such issues.",
      table: {
        columns: ["Case or term", "What it involves"],
        rows: [
          { cells: ["Basmati rice", "Indian Basmati crossed with semi-dwarf varieties, then patented in the US as new"] },
          { cells: ["Turmeric and neem", "Attempts to patent uses of Indian traditional herbal medicines"] },
          { cells: ["Biopiracy", "Use of bio-resources without proper authorisation and without compensatory payment"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A foreign firm patents a skin cream based on a herb that a tribal village has used for generations. It neither asked the village nor paid it. Name the practice and the two things that were missing.",
        steps: [
          "Using a people's bio-resources in this way is biopiracy.",
          "Biopiracy means use without proper authorisation and without compensatory payment.",
        ],
        answer: "Biopiracy: there was no proper authorisation and no compensatory payment",
      },
      practiceSet: [
        { prompt: "Name two Indian herbal medicines whose uses others have tried to patent.", answer: "Turmeric and neem" },
        {
          prompt: "Which change in the law did India's Parliament clear to deal with biopiracy?",
          answer: "The second amendment of the Indian Patents Bill",
        },
        { prompt: "About how many varieties of rice are estimated to grow in India?", answer: "200,000" },
      ],
      pyqExampleId: "7c772d7f-54bc-4364-82e5-830444678139",
      traps: [
        {
          title: "Semi-dwarf, not a named variety",
          body: "The patented rice came from crossing Indian Basmati with semi-dwarf varieties. Named rice varieties in the options are distractors.",
        },
        {
          title: "Basmati count and rice count are different",
          body: "27 is the number of documented Basmati varieties. About 200,000 is the number of all rice varieties in India.",
        },
        {
          title: "Biopiracy has two conditions",
          body: "Use without proper authorisation and without compensatory payment. A definition with only one of the two is incomplete.",
        },
      ],
    },
  ],
};
