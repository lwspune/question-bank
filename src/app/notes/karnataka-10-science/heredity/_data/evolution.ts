import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_HE_EVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "Evolution and Evidence for Evolution",
  title: "Tracing Evolution: Organs, Fossils and DNA",
  oneLineDefinition:
    "Evolutionary relationships are traced through homologous organs, analogous organs, fossils and comparisons of DNA, while changes in body tissues during an organism's life are not passed on because they do not reach the DNA of the germ cells.",
  whyItMatters:
    "2 questions, both written, from 2023 and 2024. The 2023 paper asked for the tools used to trace evolutionary relationships; the 2024 paper asked how human hands and bird wings help, the methods of dating fossils, and why changes in non-reproductive tissues are not inherited. The present NCERT book no longer covers evolution, and the paper has not asked it since 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktshe-tools",
      name: "Homologous and analogous organs",
      intuition:
        "Two organs can look alike for two very different reasons. Either the animals got the same basic plan from a shared ancestor and then used it for different jobs, or the animals are not close relatives at all and just solved the same problem.",
      definition:
        "- **Homologous organs:** the **same basic structure** but **different functions**. The forelimbs of frogs, lizards, birds and humans are built on the same plan of bones but are used for different jobs. They show a **common ancestor**.\n" +
        "- **Analogous organs:** **different structure** but the **same function**. The wings of birds and bats both help in flying, but a bird's wing is feathers along the whole arm, while a bat's wing is a fold of skin stretched between long fingers. They do not show close relationship.\n" +
        "- **Fossils:** preserved traces of organisms that lived long ago. They show what earlier forms were like.\n" +
        "- **Molecular phylogeny:** comparing the DNA of organisms. The more distantly related two organisms are, the more their DNA differs.",
      table: {
        columns: ["Tool", "What it compares", "Example"],
        rows: [
          { cells: ["Homologous organs", "Same structure, different function", "Forelimbs of frog, lizard, bird and human"] },
          { cells: ["Analogous organs", "Different structure, same function", "Wings of a bird and a bat"] },
          { cells: ["Fossils", "Remains of past organisms", "Dated by depth in the earth or by isotopes"] },
          { cells: ["Molecular phylogeny", "DNA of different organisms", "More DNA differences mean a more distant relative"] },
        ],
      },
      practiceSet: [
        { prompt: "The wings of a bat and the wings of a bird do the same job but are built differently. What are such organs called?", answer: "Analogous organs" },
        { prompt: "What do homologous organs tell us about the animals that have them?", answer: "That they evolved from a common ancestor" },
        { prompt: "What does molecular phylogeny compare?", answer: "The DNA of different organisms" },
      ],
      pyqExampleId: "07568ed6-ca3d-462e-a94d-11a7225290e7",
      traps: [
        {
          title: "Homologous and analogous reversed",
          body: "Homologous: same structure, different function. Analogous: different structure, same function. Remember that \"homo\" means same, and it is the structure that is the same.",
        },
        {
          title: "Bird and bat wings called homologous",
          body: "As wings they are analogous: same job, built differently. Only the limb bones underneath follow one plan.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktshe-fossils",
      name: "Dating fossils and acquired traits",
      intuition:
        "The earth is like a pile of newspapers that has grown for millions of years: the deeper you dig, the older the page. Isotopes then act as a clock inside the fossil itself.",
      definition:
        "- **Relative dating by depth:** fossils found in layers close to the surface are more recent than fossils found in deeper layers.\n" +
        "- **Dating by isotopes:** the age is found from the **ratio of different isotopes of the same element** in the fossil material (carbon dating is one such method).\n" +
        "- **Acquired traits** are changes in the body during life, in non-reproductive tissues: a beetle that gets little food loses weight, a mouse whose tail is cut has no tail.\n" +
        "- These changes do not alter the **DNA of the germ cells**, and only germ-cell DNA passes to the young. So **acquired traits are not inherited**: mice whose tails are cut in every generation still have young with tails.\n" +
        "- **Inherited traits** come from changes in the DNA of the germ cells, and these can be passed on.",
      table: {
        columns: ["Method or idea", "What it says"],
        rows: [
          { cells: ["Depth of the layer", "A fossil nearer the surface is younger than one deeper down"] },
          { cells: ["Isotope ratio", "The ratio of isotopes of one element in the fossil gives its age"] },
          { cells: ["Acquired trait", "A change in body tissue during life; not passed on"] },
          { cells: ["Inherited trait", "A change in the DNA of germ cells; passed on"] },
        ],
      },
      practiceSet: [
        { prompt: "Two fossils are dug out of the same spot, one at a shallow depth and one much deeper. Which is older?", answer: "The deeper one" },
        { prompt: "Why is the weight lost by a starving beetle not passed on to its young?", answer: "The change is in its body tissue, not in the DNA of its germ cells" },
        { prompt: "Which cells' DNA is passed on to the next generation?", answer: "The DNA of the germ cells" },
      ],
      pyqExampleId: "b55b90da-6208-4b5f-8acf-458e8340ae4e",
      traps: [
        {
          title: "Only one dating method written",
          body: "\"Explain the methods\" wants both: depth in the earth, and the ratio of isotopes in the fossil. One method gets half the marks.",
        },
        {
          title: "A learned skill passed on",
          body: "A skill or a change gained during life, such as strong muscles from exercise, is an acquired trait. It does not reach the germ cells, so the children do not get it.",
        },
      ],
    },
  ],
};
