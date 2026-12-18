import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_GROUP18_NOTE: SubtopicNote = {
  subtopicName: "Group 18 Elements",
  title: "Group 18 Elements: Noble Gases and Xenon Compounds",
  oneLineDefinition:
    "The noble gases, why their atomic sizes look large, and why xenon forms the most compounds.",
  whyItMatters:
    "2 questions, both from the 2023 UP Board paper: an MCQ on the noble gas that forms the most compounds (xenon), and why the atomic size of noble gases is comparatively large.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcpb-noble-gases",
      name: "Size and compounds of the noble gases",
      intuition:
        "Noble gases do not bond, so their size cannot be measured from a bond length. It is measured from how close two separate atoms come in the solid, which is always farther apart than bonded atoms are. Their outer electrons are tightly held, but the largest of them, xenon, holds its electrons loosely enough for fluorine and oxygen to pull some away.",
      definition:
        "- **Group 18:** He, Ne, Ar, Kr, Xe, Rn; valence configuration ns² np⁶ (He 1s²); very high ionisation enthalpies, monatomic gases.\n" +
        "- **Large atomic size:** the size of a noble gas is its **van der Waals radius**, half the distance between two non-bonded neighbouring atoms. Other elements are measured by covalent or metallic radii, which are smaller because bonded atoms overlap. So the noble gases seem large.\n" +
        "- **Xenon forms the most compounds:** its ionisation enthalpy is the lowest among the stable noble gases (close to that of O₂, which let Bartlett make the first one, Xe⁺PtF₆⁻).\n" +
        "- Xenon fluorides XeF₂, XeF₄ and XeF₆ form by direct reaction with fluorine; oxides and oxyfluorides such as XeO₃ and XeOF₄ come from them by hydrolysis.",
      table: {
        columns: ["Point", "Fact", "Reason"],
        rows: [
          { cells: ["Atomic size", "Comparatively large", "Measured as van der Waals radius, not covalent radius"], pyqExampleId: "ef557b5e-90a2-474a-8640-0a0deac06be3" },
          { cells: ["Most compounds", "Xenon", "Lowest ionisation enthalpy of the stable noble gases"], pyqExampleId: "6f3bd3f7-00b2-443b-b5fc-cbfca0826869", noteAmber: "UP Board 2023 MCQ." },
          { cells: ["Xenon fluorides", "XeF₂, XeF₄, XeF₆", "Direct reaction with F₂ under set conditions"] },
        ],
      },
      practiceSet: [
        { prompt: "Which was the first true noble gas compound, and who made it?", answer: "Xe⁺PtF₆⁻, made by Neil Bartlett" },
        { prompt: "Why are noble gases monatomic?", answer: "Their valence shells are complete, so they have no tendency to bond" },
        { prompt: "Name two fluorides of xenon.", answer: "Any two of XeF₂, XeF₄ and XeF₆" },
      ],
      pyqExampleId: "ef557b5e-90a2-474a-8640-0a0deac06be3",
      traps: [
        {
          title: "\"More shells\" as the reason",
          body: "The noble gas is larger than the halogen just before it in the same period, so extra shells cannot be the reason. The reason is that a van der Waals radius is compared with covalent radii.",
        },
        {
          title: "Helium for most compounds",
          body: "Helium and neon form no known compounds; xenon, with the lowest ionisation enthalpy, forms the most.",
        },
      ],
    },
  ],
};
