import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BC_LOSS_NOTE: SubtopicNote = {
  subtopicName: "Loss of Biodiversity",
  title: "Loss of Biodiversity",
  oneLineDefinition:
    "Species now vanish 100 to 1,000 times faster than before humans, through four causes called the Evil Quartet: habitat loss and fragmentation, over-exploitation, alien species invasions and co-extinctions.",
  whyItMatters:
    "3 questions, all short objective items. The 2025 paper had an MCQ on what drives plants and animals to extinction. The 2023 paper asked one reason for deforestation and an MCQ naming a greenhouse gas, two topics from the old Environmental Issues chapter that the present NCERT book has dropped.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbbc-quartet",
      name: "The Evil Quartet and the sixth extinction",
      intuition:
        "Four human habits push species out: destroying their homes, taking too many of them, bringing in outsiders that beat them, and losing the partner they cannot live without.",
      definition:
        "- New species are hardly being added by speciation, but species keep being lost, and **human activities** are the main reason.\n" +
        "- The **IUCN Red List (2004)** records **784 extinctions** in the last 500 years (338 vertebrates, 359 invertebrates, 87 plants), among them the **dodo** of Mauritius, the **quagga** of Africa, the **thylacine** of Australia and **Steller's sea cow** of Russia. More than **15,500** species now face the threat of extinction, and **amphibians** look the most vulnerable.\n" +
        "- Life has seen **five mass extinctions** before. The **sixth**, going on now, differs in its **rate**: **100 to 1,000 times faster** than in pre-human times.\n" +
        "- Losing biodiversity in a region can bring **lower plant production**, **less resistance** to disturbances such as drought, and **more variable** ecosystem processes such as water use and pest and disease cycles.\n" +
        "- The four causes are nicknamed **'The Evil Quartet'**:\n" +
        "- **Habitat loss and fragmentation**, the **most important** cause. Tropical rain forests once covered more than 14 per cent of the land surface and now cover no more than 6 per cent. Breaking a habitat into small pieces hurts mammals and birds that need large territories and animals that migrate.\n" +
        "- **Over-exploitation**, when 'need' becomes 'greed': **Steller's sea cow** and the **passenger pigeon** were hunted out, and many marine fishes are over-harvested today.\n" +
        "- **Alien species invasions**: an introduced species turns invasive and wipes out native ones. The **Nile perch** in **Lake Victoria** ended more than 200 species of cichlid fish; **Parthenium**, **Lantana** and **water hyacinth** are invasive weeds; the illegally brought **African catfish (Clarias gariepinus)** threatens our native catfishes.\n" +
        "- **Co-extinctions**: species tied to a lost species in an **obligatory** way die with it, such as the parasites of a host fish, or a plant and its only pollinator.",
      table: {
        columns: ["Cause", "An example from the book"],
        rows: [
          { cells: ["Habitat loss and fragmentation", "Amazon forest cleared for soya beans and cattle pasture"] },
          { cells: ["Over-exploitation", "Passenger pigeon and Steller's sea cow"] },
          { cells: ["Alien species invasions", "Nile perch in Lake Victoria; Parthenium, Lantana, water hyacinth"] },
          { cells: ["Co-extinctions", "Parasites lost along with their host fish"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A freshwater turtle is caught in such large numbers for meat and the pet trade that it disappears from its rivers. Which cause of biodiversity loss is this?",
        steps: [
          "Nothing destroyed its home and no newcomer replaced it.",
          "People took far more than the population could replace: need turned into greed.",
        ],
        answer: "Over-exploitation",
      },
      practiceSet: [
        { prompt: "Which cause of biodiversity loss is the most important?", answer: "Habitat loss and fragmentation" },
        { prompt: "How is the sixth extinction different from the earlier five?", answer: "Its rate: 100 to 1,000 times faster than in pre-human times, because of human activities" },
        { prompt: "Which animals suffer most when a forest is broken into small patches?", answer: "Mammals and birds that need large territories, and migratory animals" },
        { prompt: "A host fish dies out and its unique parasites vanish too. What is this called?", answer: "Co-extinction" },
      ],
      pyqExampleId: "d1935233-5d7c-4a3a-9414-57c3b28006b6",
      traps: [
        {
          title: "Conservation is never a cause",
          body: "Zoos, botanical gardens and seed banks (ex situ conservation) save species. In a list of causes of extinction, the conservation method is the odd one out.",
        },
        {
          title: "Check the Hindi when the English looks wrong",
          body: "The 2025 English print dropped a 'not' from this question, so three options seemed to fit. The paper says the Hindi version is valid when the two differ: read it and answer that.",
        },
        {
          title: "Hunting is over-exploitation",
          body: "Hunting, over-fishing and over-harvesting all come under over-exploitation, one of the four causes. Do not write it as a fifth cause.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbbc-deforest",
      name: "Deforestation and greenhouse gases (old syllabus)",
      intuition:
        "Cut a forest and you lose a species home and a store of carbon at the same time.",
      definition:
        "- These two topics come from the **Environmental Issues** chapter, which the present NCERT book has **dropped**. The 2023 Rajasthan paper still asked both, so learn the short answers below and spend little time beyond them.\n" +
        "- **Deforestation** is turning forest land into land for other uses. Its causes:\n" +
        "- **Conversion of forest to farmland**, to feed a growing population: the main cause.\n" +
        "- Trees felled for **timber** and **firewood**, and forest cleared for **cattle ranching**.\n" +
        "- **Slash and burn (jhum) cultivation**: farmers cut and burn trees, grow crops on the ash, and move on.\n" +
        "- Its effects: more carbon dioxide in the air, loss of biodiversity as habitats go, soil erosion, a disturbed water cycle and, at the extreme, desertification.\n" +
        "- Rajasthan's own story of saving trees: in 1731, when the king of Jodhpur's men came to fell trees for a new palace, **Amrita Devi Bishnoi** hugged a tree and was cut down with it; her three daughters and hundreds of Bishnois gave their lives the same way.\n" +
        "- **Greenhouse gases** trap heat radiated by the earth and warm it. The main ones are **carbon dioxide**, **methane**, **CFCs** and **nitrous oxide**. Nitrogen and oxygen, the bulk of the air, are **not** greenhouse gases.",
      table: {
        columns: ["Greenhouse gas", "Share of global warming (old NCERT figure)"],
        rows: [
          { cells: ["Carbon dioxide", "60 per cent"] },
          { cells: ["Methane", "20 per cent"] },
          { cells: ["CFCs", "14 per cent"] },
          { cells: ["Nitrous oxide", "6 per cent"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Villagers in a hill forest cut a patch of trees, burn them, grow millet on the ashes for two years and then shift to a new patch. Name the practice and say why it counts as deforestation.",
        steps: [
          "Cutting and burning trees to farm the cleared land is slash and burn cultivation, called jhum.",
          "The forest is replaced by farmland patch after patch, so tree cover is lost.",
        ],
        answer: "Slash and burn (jhum) cultivation, which removes forest to make farmland",
      },
      practiceSet: [
        { prompt: "Which greenhouse gas contributes most to global warming?", answer: "Carbon dioxide" },
        { prompt: "Name two greenhouse gases other than carbon dioxide.", answer: "Any two: methane, CFCs, nitrous oxide" },
        { prompt: "Give the main cause of deforestation.", answer: "Conversion of forest land to agricultural land to feed a growing population" },
      ],
      pyqExampleId: "4a2d6aab-7a34-4898-8c52-c32414a9da00",
      traps: [
        {
          title: "Carbon monoxide is not a main greenhouse gas",
          body: "Carbon monoxide is a poisonous pollutant from incomplete burning. The main greenhouse gases are carbon dioxide, methane, CFCs and nitrous oxide.",
        },
        {
          title: "One reason means one explained reason",
          body: "\"Explain one reason\" wants a cause and how it removes trees, such as forests cleared for farmland to feed more people. A bare list of four words is not an explanation.",
        },
      ],
    },
  ],
};
