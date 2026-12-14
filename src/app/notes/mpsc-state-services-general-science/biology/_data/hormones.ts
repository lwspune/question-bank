import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones, Digestion and Reproduction",
  title: "Hormones, Digestion and Reproduction",
  oneLineDefinition:
    "Pituitary, adrenal and thyroid hormones, the odd hormone out, hormones of the menstrual cycle, descent of the testes, stomach juices and pH along the gut.",
  whyItMatters:
    "Eleven questions in the bank, eight of them on hormones and the glands that make them. Learn the pituitary's hormones first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbiho-hormones",
      name: "Hormones and glands",
      intuition: "Hormones (संप्रेरक) are chemical messages; the pituitary, under the brain, commands most of the other glands.",
      definition:
        "- **Pituitary** hormones: TSH, STH (growth hormone), ADH. **HCG** comes from the placenta.\n" +
        "- Damage to the **anterior pituitary** in a child stops **growth in height**.\n" +
        "- **Adrenal glands** sit **over the kidneys**. **Calcitonin** comes from the **thyroid**.\n" +
        "- **Insulin** is a protein hormone; glucocorticoids, progesterone and testosterone are steroids.\n" +
        "- The menstrual cycle: **FSH, LH, estrogen and progesterone**.\n" +
        "- The testes descend into the scrotum by about **birth**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Hormones of the pituitary among TSH, STH, HCG, ADH", "TSH, STH and ADH"], pyqExampleId: "86dcd1aa-6bd7-4deb-ae0b-3e7a76adbf99" },
          { cells: ["Anterior pituitary damaged in a 4-year-old", "He will not grow much in height"], pyqExampleId: "7a0375c1-ff3b-425a-835b-f01c0361f0d9" },
          { cells: ["Location of the adrenal glands", "Over the kidneys"], pyqExampleId: "5684e929-81ce-4df5-afaf-cbc35cb23abf" },
          { cells: ["Gland whose parafollicular cells make calcitonin", "Thyroid"], pyqExampleId: "e7ec9624-c90d-465b-9b0e-8c71405cfb7b" },
          { cells: ["Odd one among glucocorticoid, progesterone, testosterone, insulin", "Insulin"], pyqExampleId: "b9d220c0-bfc1-4afc-8d03-846aa3f28072" },
          { cells: ["Hormones that regulate the menstrual cycle", "FSH, LH, estrogen, progesterone"], pyqExampleId: "7e76302e-0d25-4df7-936e-23c4c34a32a1" },
          { cells: ["Testes descend into the scrotum by", "The time of birth"], pyqExampleId: "502cf082-e831-43c1-96c2-f9b0c77cadc2" },
        ],
      },
      pyqExampleId: "86dcd1aa-6bd7-4deb-ae0b-3e7a76adbf99",
      selfCheckExample: {
        prompt: "Which gland makes insulin?",
        steps: ["Insulin lowers blood sugar.", "It comes from the islets of Langerhans."],
        answer: "The pancreas.",
      },
      practiceSet: [{ prompt: "Where are the adrenal glands?", answer: "On top of the kidneys" }],
      traps: [
        {
          title: "HCG is from the placenta",
          body: "TSH, STH and ADH are pituitary hormones. **HCG** is made by the placenta in pregnancy.",
        },
        {
          title: "Insulin is not a steroid",
          body: "The other three are steroid hormones made from cholesterol. **Insulin** is a protein, so it is the odd one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbiho-digestion",
      name: "Digestion",
      intuition: "Food meets acid in the stomach and alkali after it, each with its own enzymes.",
      definition:
        "- The stomach secretes **HCl and pepsin**. Trypsin and amylopsin come from the **pancreas**.\n" +
        "- Along the gut the pH goes **acidic, then alkaline**.\n" +
        "- Milk of magnesia is an **antacid**, not an analgesic.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Gastric juices of the human stomach", "HCl and pepsin"], pyqExampleId: "1591d2fb-d635-42da-b2d7-fd54ce453b47" },
          { cells: ["pH from mouth to anus", "Acidic, then alkaline"], pyqExampleId: "6eb55df6-f1a3-4c8a-9ecb-9c0a26bc850e" },
          { cells: ["Stomach acid causes indigestion; milk of magnesia is an analgesic", "Only (a)"], pyqExampleId: "fff981d9-60df-42bf-bd0b-e96bd0a4508b" },
        ],
      },
      pyqExampleId: "1591d2fb-d635-42da-b2d7-fd54ce453b47",
      selfCheckExample: {
        prompt: "Which organ makes bile?",
        steps: ["Bile is stored in the gall bladder.", "It is made in the largest gland of the body."],
        answer: "The liver.",
      },
      practiceSet: [{ prompt: "Which enzyme does the stomach make?", answer: "Pepsin" }],
      traps: [
        {
          title: "Trypsin is pancreatic",
          body: "Trypsin and amylopsin come from the **pancreas**. The stomach gives **HCl and pepsin**.",
        },
        {
          title: "Antacid, not painkiller",
          body: "Milk of magnesia neutralises acid. Calling it an **analgesic** makes statement (b) wrong.",
        },
      ],
    },
  ],
};
