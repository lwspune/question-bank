import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction in Animals",
  title: "Asexual Reproduction in Animals: Gemmules and Budding",
  oneLineDefinition:
    "Reproduction by one parent with no gametes: the gemmule of sponges, which waits out bad seasons, and the bud of Hydra, corals and some ascidians.",
  whyItMatters:
    "3 questions, all from 2026 (24 April Shift I, 26 April Shift I and 10 May Shift I). Two were statement pairs on the gemmule (internal or external, sponge or coelenterate, which cells form what) and one asked which animals bud. Learn the four facts of the gemmule and these are quick marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-gemmule-budding",
      name: "Gemmule formation and budding",
      intuition:
        "A sponge in a drying pond cannot run away, so it packs a ball of sleeping cells inside a hard coat and lets the old body die. When the rains return, the ball wakes up as a new sponge. A Hydra in good weather does something simpler: it grows a small Hydra on its side.",
      definition:
        "**Asexual reproduction** needs one parent, no meiosis and no gametes. The young are copies of the parent (**clones**). It is common in lower animals.\n\n" +
        "**Gemmule formation** (sponges, e.g. *Spongilla*):\n" +
        "- A gemmule is an **internal bud**, formed **only in sponges**.\n" +
        "- Inside it is a mass of dormant cells, the **archaeocytes**; these grow into the new sponge.\n" +
        "- The archaeocytes are coated by a thick resistant layer **secreted by amoebocytes**.\n" +
        "- It forms to survive **unfavourable** conditions and hatches when water and temperature become favourable.\n\n" +
        "**Budding:**\n" +
        "- Occurs normally in **favourable** conditions.\n" +
        "- Seen in coelenterates (*Hydra*, corals) and in **some colonial ascidians**.\n" +
        "- In *Hydra* the bud is an **outgrowth on the body surface**, towards the basal end; it grows tentacles and detaches.",
      table: {
        columns: ["Feature", "Gemmule", "Bud of Hydra"],
        rows: [
          { cells: ["Where it forms", "Inside the body (internal bud)", "On the body surface (external bud)"] },
          { cells: ["Animal", "Sponges only, e.g. Spongilla", "Hydra, corals, some colonial ascidians"], pyqExampleId: "a28bd41f-6055-42ae-abc0-f0332d19b3d2" },
          { cells: ["Season", "Unfavourable", "Favourable"] },
          { cells: ["Cells that make the young", "Archaeocytes", "Body cells of the parent"] },
          { cells: ["Protective coat", "Secreted by amoebocytes", "None"] },
        ],
      },
      pyqExampleId: "ff9bad3c-510f-4cf5-992c-6279408fda3f",
      selfCheckExample: {
        prompt: "A freshwater sponge forms small hard balls in its body as winter comes. In spring each ball gives a new sponge. Name the balls, the season they beat, and the cells inside that build the new sponge.",
        steps: [
          "A bud formed inside a sponge's body is a gemmule.",
          "It is made to get through unfavourable conditions, here the winter.",
          "The dormant cells packed inside are archaeocytes, and they develop into the new individual.",
        ],
        answer: "Gemmules; the unfavourable season; archaeocytes.",
      },
      practiceSet: [
        { prompt: "In which group of animals are gemmules formed?", answer: "Only in sponges (e.g. Spongilla)" },
        { prompt: "Which cells secrete the resistant coat of a gemmule?", answer: "Amoebocytes" },
        { prompt: "Is the bud of Hydra formed inside or outside the body?", answer: "Outside, as an outgrowth towards the basal end" },
        { prompt: "Besides Hydra and corals, which animals show budding?", answer: "Some colonial ascidians" },
      ],
      traps: [
        {
          title: "Gemmule: internal, sponge, bad season",
          body: "Statement pairs swap one word at a time: **external** for internal, **coelenterate** for sponge, **favourable** for unfavourable. A gemmule is an **internal** bud of **sponges** made for the **unfavourable** season; budding in *Hydra* is the external one, in good weather.",
        },
        {
          title: "Archaeocytes grow, amoebocytes coat",
          body: "The **archaeocytes** inside develop into the new sponge. The **amoebocytes** only secrete the protective layer around them. Do not give the job of one to the other.",
        },
      ],
    },
  ],
};
