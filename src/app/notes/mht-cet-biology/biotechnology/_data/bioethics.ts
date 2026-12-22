import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BI_BIOETHICS_NOTE: SubtopicNote = {
  subtopicName: "Bioethics",
  title: "Bioethics",
  oneLineDefinition:
    "The study of right and wrong in what we do with living things, the worries biotechnology raises about animals, species and safety, and who regulates GMOs in India.",
  whyItMatters:
    "1 question, EASY, from a 2026 shift: which term deals with biological events in relation to socially acceptable moral duty, conduct and judgement. Its options were biopiracy, bioethics, biotechnology and biopatent, so learn the four bio words side by side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbibe-bioethics",
      name: "Bioethics and the four bio words",
      intuition:
        "Every new power raises the question of whether we should use it. Cloning a pet, choosing a baby's genes, putting a human gene into a cow: science says these can be done, ethics asks if they ought to be. Bioethics is that question asked about life and living things.",
      definition:
        "- **Ethics** deals with matters of **socially acceptable moral duty, conduct and judgement**. Its standards differ between cultures and change with time.\n" +
        "- **Bioethics** studies the **moral vision, decisions and policies of human behaviour in relation to biological phenomena or events**.\n" +
        "- It deals with questions of life such as in vitro fertilisation, sperm banks, gene therapy, cloning, gene manipulation, euthanasia, keeping people in a coma alive and prenatal genetic selection.\n\n" +
        "Concerns the book lists about biotechnology:\n" +
        "- Great **suffering caused to animals**.\n" +
        "- **Violation of the integrity of species** by transgenosis.\n" +
        "- **Transfer of human genes into animals** and the reverse.\n" +
        "- Risk to the **environment, health and biodiversity** from careless use.\n\n" +
        "In India the **Genetic Engineering Approval Committee (GEAC)** decides on the validity of research with GMOs and on the safety of GMOs for public use.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          { cells: ["Bioethics", "Moral duty, conduct and judgement applied to biological events"] },
          { cells: ["Biotechnology", "Using living things or their processes to make useful products"] },
          { cells: ["Biopatent", "A patent granted for a biological invention such as a GM strain or a DNA sequence"] },
          { cells: ["Biopiracy", "Taking a natural product or traditional knowledge and patenting it with no benefit to its home country"] },
        ],
      },
      pyqExampleId: "cdde337a-a8ec-443d-8228-a340b2249282",
      selfCheckExample: {
        prompt: "Doctors and families argue whether a patient in a long coma should be kept alive on machines. Which field studies questions like this one?",
        steps: [
          "The question is about what is right to do with a human life, not how to do it.",
          "Moral judgement applied to biological events is bioethics.",
        ],
        answer: "Bioethics.",
      },
      practiceSet: [
        { prompt: "Which Indian committee decides on research with GMOs and their safety for the public?", answer: "The Genetic Engineering Approval Committee (GEAC)" },
        { prompt: "What does transgenosis violate, according to the bioethical concerns?", answer: "The integrity of species" },
        { prompt: "Name two areas of life that bioethics deals with.", answer: "Any two of in vitro fertilisation, sperm banks, gene therapy, cloning, euthanasia, prenatal genetic selection" },
        { prompt: "Which of the four bio words means stealing traditional knowledge through a patent?", answer: "Biopiracy" },
      ],
      traps: [
        {
          title: "Moral words point to bioethics",
          body: "When the stem says **moral duty, conduct and judgement**, the answer is **bioethics**. Biopatent and biopiracy are about patents, and biotechnology is about making products.",
        },
      ],
    },
  ],
};
