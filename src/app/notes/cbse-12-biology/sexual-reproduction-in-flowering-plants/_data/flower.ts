import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_SR_FLOWER_NOTE: SubtopicNote = {
  subtopicName: "The Flower",
  title: "The Flower: Where Sexual Reproduction Happens",
  oneLineDefinition:
    "The flower as the site of sexual reproduction in angiosperms: the androecium of stamens that makes the male gametophyte and the gynoecium of pistils that makes the female gametophyte.",
  whyItMatters:
    "1 question, the NCERT exercise that asks where the male and female gametophytes develop. The board does not ask this page on its own, but every later page builds on it: the anther, the ovule and the embryo sac all live inside the parts named here.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbsr-flower",
      name: "Stamen and pistil: the two reproductive whorls",
      intuition:
        "A flower is a shoot built for sexual reproduction. Its outer whorls (sepals and petals) protect and attract. The inner two whorls do the work: the stamens make pollen, and the pistils hold the ovules. Keep the two sides apart in your head, male in the anther, female in the ovule, and every term in this chapter falls into place.",
      definition:
        "- The **androecium** is the whorl of **stamens**: the male reproductive organ. Each stamen has a stalk, the **filament**, and a terminal **anther**.\n" +
        "- The **male gametophyte** (the pollen grain) develops inside the **microsporangia (pollen sacs)** of the **anther**.\n" +
        "- The **gynoecium** is the female reproductive part. It may be a single pistil (**monocarpellary**) or more than one (**multicarpellary**). Each pistil has a **stigma**, a **style** and an **ovary**.\n" +
        "- The **female gametophyte** (the embryo sac) develops inside the **ovule** (megasporangium), within the ovary, in the tissue called the **nucellus**.",
      table: {
        columns: ["Part", "Whorl", "What forms there"],
        rows: [
          {
            cells: ["Anther (microsporangium)", "Androecium (male)", "Microspores, which become pollen grains: the male gametophytes"],
            pyqExampleId: "1e49599a-2183-4e59-82a2-a9440c5f6d2d",
            noteAmber: "The NCERT exercise asks you to name the part for each gametophyte: anther for the male, ovule for the female.",
          },
          { cells: ["Filament", "Androecium (male)", "No gametophyte: it is the stalk that bears the anther"] },
          { cells: ["Ovule (megasporangium)", "Gynoecium (female)", "The megaspore, which becomes the embryo sac: the female gametophyte"] },
          { cells: ["Stigma and style", "Gynoecium (female)", "No gametophyte: the stigma receives pollen and the style carries the pollen tube"] },
        ],
      },
      selfCheckExample: {
        prompt: "A flower has its anthers removed before they open. Which gametophyte can this flower no longer produce, and which one can it still produce?",
        steps: [
          "The male gametophyte, the pollen grain, develops in the anther, so without anthers no pollen forms.",
          "The female gametophyte, the embryo sac, develops in the ovule inside the ovary, which is untouched.",
        ],
        answer: "It cannot produce the male gametophyte (pollen); it can still produce the female gametophyte (embryo sac) in its ovules",
      },
      practiceSet: [
        { prompt: "Name the two parts of a stamen.", answer: "The filament (stalk) and the anther" },
        { prompt: "Name the three parts of a pistil.", answer: "Stigma, style and ovary" },
        { prompt: "What is a multicarpellary gynoecium?", answer: "A gynoecium with more than one pistil (carpel)" },
      ],
      pyqExampleId: "1e49599a-2183-4e59-82a2-a9440c5f6d2d",
      traps: [
        {
          title: "\"The pollen grain develops in the filament\"",
          body: "The filament is only the stalk. The pollen grains develop inside the microsporangia of the anther.",
        },
        {
          title: "\"The embryo sac develops in the ovary wall\"",
          body: "The embryo sac develops inside the ovule, in its nucellus. The ovary only contains the ovules.",
        },
      ],
    },
  ],
};
