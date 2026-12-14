import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_OVULE_NOTE: SubtopicNote = {
  subtopicName: "Structure of Anatropous Ovule",
  title: "The Carpel and the Anatropous Ovule",
  oneLineDefinition:
    "The carpel and its ovules, the parts of an anatropous ovule seen in its L.S., and the cells of the embryo sac with what each becomes after fertilization.",
  whyItMatters:
    "3 questions. One was set in the board paper of July 2024: name the type of ovule in a figure, name the first cell of the embryo sac, and identify and give the function of two labelled parts. The textbook adds an odd-one-out on parts of the ovule and a long answer: draw the L.S. of an anatropous ovule and give the fate of each cell of the embryo sac.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-ovule-parts",
      name: "Parts of an anatropous ovule",
      intuition:
        "An ovule is a small parcel inside the ovary. A stalk ties it to the wall, two coats wrap a soft core, and a tiny door at one end lets the pollen tube in. In the commonest kind, the anatropous ovule, the whole body is turned upside down, so the door (micropyle) faces down, right beside the stalk.",
      definition:
        "The carpel:\n" +
        "- The female whorl is the **gynoecium (pistil)**; each member is a **carpel (megasporophyll)** with three parts: **ovary, style and stigma**.\n" +
        "- Many free carpels: **apocarpous** (*Michelia*). Many carpels fused: **syncarpous** (brinjal).\n" +
        "- One ovule in the ovary: **uniovulate** (paddy, wheat, mango). Many ovules: **multiovulate** (tomato, lady's finger).\n\n" +
        "The ovule:\n" +
        "- Each ovule is attached to the **placenta** by a small stalk, the **funiculus (funicle)**. The place where the funiculus joins the body of the ovule is the **hilum**.\n" +
        "- The commonest type in angiosperms is **anatropous**: the **micropyle points downwards and lies next to the funiculus**.\n" +
        "- The central parenchyma, the **nucellus**, is usually covered by two **integuments**, outer and inner.\n" +
        "- The **micropyle** is a narrow opening at the apex. The **chalaza** is the base of the ovule, directly opposite the micropyle.\n" +
        "- The **embryo sac** (female gametophyte), an oval, multicellular structure, lies embedded in the nucellus.\n\n" +
        "Labels for the L.S. (book Fig. 1.6): chalaza, nucellus, outer integument, inner integument, embryo sac, antipodals, secondary nucleus, synergids, egg, micropyle, hilum, funicle, placenta.",
      table: {
        columns: ["Part", "What it is", "Note"],
        rows: [
          { cells: ["Funiculus (funicle)", "Small stalk of the ovule", "Attaches the ovule to the placenta"] },
          { cells: ["Hilum", "Place where the funiculus joins the body of the ovule", "Lies next to the micropyle in an anatropous ovule"] },
          { cells: ["Integuments", "Two protective coverings, outer and inner", "Surround the nucellus; later form the seed coat"] },
          { cells: ["Nucellus", "Central parenchymatous tissue", "The embryo sac lies embedded in it"] },
          {
            cells: ["Micropyle", "Narrow opening at the apex of the ovule", "Points downwards in an anatropous ovule; the pollen tube usually enters here"],
            noteAmber: "Board July 2024 asked to identify the ovule type and the parts labelled in its figure.",
          },
          { cells: ["Chalaza", "Base of the ovule, opposite the micropyle", "The antipodal cells lie at this end of the embryo sac"] },
          { cells: ["Embryo sac", "Oval, multicellular female gametophyte", "Its first cell is the functional megaspore"] },
        ],
      },
      pyqExampleId: "7541253d-bef5-4610-9609-ec8dc4ddb011",
      selfCheckExample: {
        prompt: "Name the two protective coverings of an ovule and the tissue they surround.",
        steps: [
          "The ovule has an outer and an inner integument.",
          "They cover the central parenchymatous tissue, the nucellus.",
        ],
        answer: "The outer and inner integuments; they surround the nucellus.",
      },
      practiceSet: [
        { prompt: "What is the base of the ovule, directly opposite the micropyle, called?", answer: "The chalaza" },
        { prompt: "Give one example each of an apocarpous and a syncarpous flower.", answer: "*Michelia* (apocarpous); brinjal (syncarpous)" },
        { prompt: "Name two uniovulate and two multiovulate plants.", answer: "Uniovulate: paddy, wheat (or mango); multiovulate: tomato, lady's finger" },
        { prompt: "By what stalk is an ovule attached to the placenta?", answer: "The funiculus (funicle)" },
      ],
      traps: [
        {
          title: "Hilum and micropyle are different",
          body: "The **hilum** is where the stalk joins the ovule; the **micropyle** is the opening at the apex. In an anatropous ovule they lie side by side, which is why students mix them up.",
        },
        {
          title: "A bare diagram earns little",
          body: "For \"draw the L.S. of an anatropous ovule\", give the title and label at least the funicle, hilum, micropyle, both integuments, nucellus, chalaza and the cells of the embryo sac. Missing labels cost marks one by one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-sac-fate",
      name: "Cells of the embryo sac and their fate",
      intuition:
        "Just before fertilization the embryo sac has seven cells in three groups: three at the micropyle end, one big central cell, and three at the chalaza end. Only two of them have a future. The egg becomes the embryo and the central cell becomes the food store. The rest have done their job and fade away.",
      definition:
        "- **Egg apparatus** (micropylar end): one **egg cell** and two **synergids**, all haploid. The synergids carry the **filiform apparatus**.\n" +
        "- **Central cell:** the large cell whose two polar nuclei fuse into the diploid **secondary nucleus**.\n" +
        "- **Antipodal cells:** three haploid cells at the **chalazal end**.\n" +
        "- After fertilization the egg forms the zygote and the secondary nucleus forms the primary endosperm nucleus; **the other cells of the embryo sac disorganize sooner or later**.",
      table: {
        columns: ["Component", "Number, ploidy and place", "Fate after fertilization"],
        rows: [
          { cells: ["Egg cell", "One, haploid, micropylar end", "Fuses with one male gamete (syngamy) to form the diploid zygote, which becomes the embryo"] },
          { cells: ["Synergids", "Two, haploid, beside the egg", "The pollen tube enters one of them; they then disorganize"] },
          { cells: ["Central cell with secondary nucleus", "One, diploid nucleus, centre of the sac", "Fuses with the second male gamete (triple fusion) to form the triploid primary endosperm nucleus, which forms the endosperm"] },
          { cells: ["Antipodal cells", "Three, haploid, chalazal end", "Disorganize"] },
        ],
      },
      pyqExampleId: "6e4c3dd3-f07d-4cc6-90e8-df0f2914d3ad",
      selfCheckExample: {
        prompt: "Which cells of the embryo sac make up the egg apparatus, and at which end of the sac do they lie?",
        steps: [
          "The three cells nearest the micropyle form the egg apparatus.",
          "They are one egg cell and two synergids.",
        ],
        answer: "One egg cell and two synergids, at the micropylar end.",
      },
      practiceSet: [
        { prompt: "Which nucleus of the embryo sac is diploid before fertilization?", answer: "The secondary (definitive) nucleus of the central cell" },
        { prompt: "Which cells of the embryo sac lie at the chalazal end?", answer: "The three antipodal cells" },
        { prompt: "Which cell of the embryo sac does the pollen tube enter?", answer: "One of the synergids" },
      ],
      traps: [
        {
          title: "Synergids help, they do not fuse",
          body: "The pollen tube enters a **synergid** and bursts there, but no male gamete fuses with the synergid. One gamete fuses with the **egg**, the other with the **secondary nucleus**.",
        },
        {
          title: "Fate of every component",
          body: "A \"fate after fertilization\" answer must cover all four groups. Writing only the egg and the secondary nucleus leaves out the synergids and antipodals, which **disorganize**.",
        },
      ],
    },
  ],
};
