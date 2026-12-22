import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_OVULE_NOTE: SubtopicNote = {
  subtopicName: "Structure of Anatropous Ovule",
  title: "Structure of the Anatropous Ovule",
  oneLineDefinition:
    "The parts of the most common angiosperm ovule, from the funicle and integuments to the nucellus and the embryo sac within it, and the ploidy of each.",
  whyItMatters:
    "2 questions, one from each year: a match of ovule parts with their ploidy (9 April Shift II, 2025) and the order of parts from the innermost outward (21 April Shift II, 2026). Both need only the picture of the ovule as nested layers, plus the rule that the embryo sac cells are haploid and the tissues around them diploid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-ovule-layers",
      name: "Parts of the ovule and their ploidy",
      intuition:
        "Picture the ovule as a set of boxes, one inside the other. The two integuments are the outer wrapping, the nucellus is the packing inside, and the embryo sac sits in the nucellus with the egg inside it. Everything the parent plant built is diploid; only the embryo sac, the female gametophyte, is haploid.",
      definition:
        "- An ovule grows inside the ovary and hangs from the **placenta** by a small stalk, the **funicle (funiculus)**.\n" +
        "- The **hilum** is where the funicle joins the body of the ovule.\n" +
        "- In the **anatropous** ovule, the commonest type in angiosperms, the **micropyle points downward** and lies next to the funicle.\n" +
        "- The central tissue is the **nucellus** (parenchyma), wrapped usually by **two integuments**, outer and inner.\n" +
        "- The **micropyle** is the narrow opening at the apex. The **chalaza** is the base, opposite the micropyle.\n" +
        "- The **embryo sac** (female gametophyte) is an oval, multicellular body embedded in the nucellus.\n" +
        "- From the centre outward: **egg, embryo sac, nucellus, integuments**.\n" +
        "- Ovules per ovary vary: paddy, wheat and mango have one; tomato and lady's finger have many. *Michelia* has many free carpels (apocarpous); brinjal has fused carpels (syncarpous).",
      table: {
        columns: ["Part", "Where it is", "Ploidy"],
        rows: [
          { cells: ["Integuments (outer and inner)", "Outermost coverings", "2n"] },
          { cells: ["Nucellus", "Central tissue inside the integuments", "2n"] },
          { cells: ["Funicle", "Stalk joining the ovule to the placenta", "2n"] },
          { cells: ["Egg and two synergids", "Micropylar end of the embryo sac", "n"] },
          {
            cells: ["Antipodals (three)", "Chalazal end of the embryo sac", "n"],
            noteAmber: "MHT-CET 2025, 9 April Shift II: antipodals n, nucellus 2n, primary endosperm nucleus 3n.",
            pyqExampleId: "f9311663-3733-4326-9863-4ed7e5f8ecfd",
          },
          { cells: ["Secondary nucleus", "Centre of the embryo sac", "2n (two polar nuclei fused)"] },
          { cells: ["Primary endosperm nucleus", "Forms after fertilization", "3n"] },
        ],
      },
      pyqExampleId: "99995930-110b-4e08-b359-e6991c2edc10",
      selfCheckExample: {
        prompt: "Going from the outside of an ovule inward, name the first part that is haploid.",
        steps: [
          "The integuments come first, and they are diploid.",
          "Next is the nucellus, also diploid.",
          "Inside the nucellus lies the embryo sac, whose cells such as the antipodals and synergids are haploid.",
        ],
        answer: "The embryo sac (its cells are haploid).",
      },
      practiceSet: [
        { prompt: "What is the stalk that attaches an ovule to the placenta called?", answer: "The funicle (funiculus)" },
        { prompt: "In which ovule type does the micropyle face downward, next to the funicle?", answer: "Anatropous" },
        { prompt: "What is the base of the ovule, opposite the micropyle, called?", answer: "The chalaza" },
        { prompt: "Name a plant with many ovules in its ovary.", answer: "Tomato or lady's finger" },
      ],
      traps: [
        {
          title: "Embryo sac sits inside the nucellus",
          body: "Placing the **nucellus** inside the embryo sac is the tempting wrong order. The **embryo sac** is embedded **in** the nucellus, so the order out from the egg is egg, embryo sac, nucellus, integuments.",
        },
        {
          title: "Nucellus is diploid",
          body: "The nucellus surrounds a haploid embryo sac, but it is **parent tissue** and so **2n**. Only the embryo sac cells are n, and the secondary nucleus is 2n.",
        },
      ],
    },
  ],
};
