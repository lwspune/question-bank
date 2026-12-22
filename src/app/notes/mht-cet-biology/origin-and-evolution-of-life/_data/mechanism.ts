import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Organic Evolution",
  title: "Mechanism of Organic Evolution",
  oneLineDefinition:
    "The forces that change a population's genes: mutation, recombination, gene flow and genetic drift, the three kinds of natural selection, and industrial melanism in the peppered moth.",
  whyItMatters:
    "10 questions: one from 2025 and nine from 2026. Three are on the three kinds of natural selection, among them the African seed cracker finches. Three are on industrial melanism, one asking which kind of selection it shows. Four test the sources of variation and genetic drift, including how small a population must be for drift to matter most.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboeme-variation",
      name: "Sources of genetic variation",
      intuition:
        "It is the population that evolves, not one animal. A population changes when the mix of its genes changes, and only four things can stir that mix: a new gene appears, old genes are shuffled, genes walk in or out, or chance wipes some away.",
      definition:
        "Evolution acts on populations: an individual only passes its variations to its young. **Genetic variation** is a change in genes and gene frequencies. Its causes:\n" +
        "- **Gene mutation:** a **sudden, permanent, heritable change** in a gene.\n" +
        "- **Gene recombination:** new combinations of alleles in sexual reproduction, from **crossing over** between non-sister chromatids, the separation of chromosomes at anaphase and the **random union of gametes**. It produces a **large number of variations** in natural populations.\n" +
        "- **Gene flow:** movement of genes into or out of a population, by **migration** of organisms, dispersal of gametes such as pollen, or transfer of DNA segments.\n" +
        "- **Genetic drift:** a change in allele frequency **by pure chance**, as when a **natural disaster** suddenly cuts a population down.\n" +
        "- **Chromosomal aberrations:** changes in the number or structure of chromosomes.",
      table: {
        columns: ["Source", "Cause"],
        rows: [
          { cells: ["Gene mutation", "Sudden permanent heritable change"] },
          { cells: ["Gene recombination", "Crossing over and random union of gametes"], pyqExampleId: "692fdc35-c69a-4170-8897-e59f4a331e4c" },
          { cells: ["Gene flow", "Migration of organisms or gametes"] },
          { cells: ["Genetic drift", "Chance events such as natural disasters"] },
        ],
      },
      pyqExampleId: "020d7ee4-8bde-470c-b646-b05523d760ac",
      selfCheckExample: {
        prompt: "Pollen from a hillside population of wild mustard is blown into a valley population and fertilises the plants there. Which source of variation is this?",
        steps: [
          "Genes from one population have entered another.",
          "Movement of genes into or out of a population, here by dispersal of gametes, is gene flow.",
        ],
        answer: "Gene flow.",
      },
      practiceSet: [
        { prompt: "Which source of variation comes from crossing over between non-sister chromatids?", answer: "Gene recombination" },
        { prompt: "What is a sudden, permanent, heritable change in a gene called?", answer: "A gene mutation" },
        { prompt: "Does an individual evolve, or a population?", answer: "A population" },
        { prompt: "A herd of deer moves into a new forest and mates with the local herd. Which source of variation is at work?", answer: "Gene flow, by migration" },
      ],
      traps: [
        {
          title: "Flow is migration; drift is chance",
          body: "**Gene flow** is caused by **migration**; **genetic drift** by **chance** events such as natural disasters. A match the column swaps these two more than any other pair.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboeme-drift",
      name: "Genetic drift, the founder effect and the bottleneck effect",
      intuition:
        "Toss a coin four times and you may well get three heads; toss it a thousand times and you will be close to half. Chance swings a small sample hard and a large one hardly at all. Genes in a small population behave like the four tosses.",
      definition:
        "- **Genetic drift** is any **random** change in allele frequency in a natural population **by chance**. It was first described by **Sewall Wright**, so it is also called the **Sewall Wright effect**.\n" +
        "- Drift is **random and directionless**: an allele may be lost or reduced, and another increased, for no reason of fitness.\n" +
        "- Its effect is **much greater in small populations** than in large ones.\n" +
        "- **Founder effect:** a few individuals break away from a large population and found a small new one in a new place. Its allele frequencies are suddenly different from the parent population.\n" +
        "- **Bottleneck effect:** a disaster such as a flood, tsunami or epidemic kills most of a population, and the few survivors start it again.",
      table: {
        columns: ["Point", "Answer"],
        rows: [
          { cells: ["Other name", "Sewall Wright effect"] },
          { cells: ["Direction", "Random, directionless"] },
          { cells: ["Population where it matters most", "Small"], pyqExampleId: "044ebd00-f087-4395-91ad-78321ef509a0" },
          { cells: ["A few settlers start a new population", "Founder effect"] },
          { cells: ["A disaster leaves a few survivors", "Bottleneck effect"] },
        ],
      },
      pyqExampleId: "036827ec-b4dd-418b-8494-a343e94b3083",
      selfCheckExample: {
        prompt: "Of two lizard populations, one of 300 on a small island and one of 40 million on the mainland, in which will chance shift allele frequencies faster, and why?",
        steps: [
          "Genetic drift is change by chance.",
          "Chance has a much larger effect when the number of individuals is small.",
          "So the island population of 300 will drift faster.",
        ],
        answer: "The island population of 300, because drift acts most strongly on small populations.",
      },
      practiceSet: [
        { prompt: "By whose name is genetic drift also known?", answer: "Sewall Wright (the Sewall Wright effect)" },
        { prompt: "A storm leaves 12 birds of a large flock alive, and they rebuild the flock. Which effect is this?", answer: "The bottleneck effect" },
        { prompt: "A few families settle a new island and found a population there. Which effect follows?", answer: "The founder effect" },
        { prompt: "Is genetic drift directional or directionless?", answer: "Directionless (random)" },
      ],
      traps: [
        {
          title: "Drift is strongest in SMALL populations",
          body: "The usual wrong statement is that drift matters more in **large** populations. It is the other way: the **smaller** the population, the **greater** the drift. Among sizes given, pick the smallest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboeme-selection",
      name: "Stabilizing, directional and disruptive selection",
      intuition:
        "Draw the spread of a trait as a hill: most individuals near the middle, few at the edges. Stabilizing selection trims both edges and makes the hill taller. Directional selection pushes the whole hill one way. Disruptive selection cuts the middle and leaves two hills.",
      definition:
        "**Natural selection** is the process by which better adapted individuals leave more offspring (differential reproduction). It comes in three kinds:\n" +
        "- **Stabilizing (balancing) selection:** more individuals take the **mean** value. It favours the **intermediate** forms and removes **both extremes**, as when babies of middle birth weight survive best. It **reduces variation**, does not cause evolutionary change, and shows a population **adapted to its environment**.\n" +
        "- **Directional selection:** more individuals take a value **other than the mean**. One extreme is removed and the other favoured, so the peak **shifts in one direction** over generations. Examples: **industrial melanism, DDT resistant mosquitoes**.\n" +
        "- **Disruptive selection:** more individuals take **peripheral values at both ends**. The extremes are favoured and the intermediates removed, so **two peaks** form. It is **rare**. Example: beak size in the **African seed cracker finches**, where large beaked birds eat large seeds, small beaked birds eat small seeds, and birds with middle sized beaks manage neither.",
      table: {
        columns: ["Kind", "Favours", "Curve after selection", "Example"],
        rows: [
          { cells: ["Stabilizing", "The mean (intermediates)", "One taller, narrower peak", "Human birth weight"], pyqExampleId: "db3e661e-3439-4bc1-8e5f-fea3c6c40b29" },
          { cells: ["Directional", "One extreme", "Peak shifts to one side", "Industrial melanism"], pyqExampleId: "4de3d2de-e198-45e9-9279-0949d7093d1c" },
          { cells: ["Disruptive", "Both extremes", "Two peaks", "African seed cracker finches"] },
        ],
      },
      pyqExampleId: "c30edd58-8733-4de4-a76a-c108b348bc62",
      selfCheckExample: {
        prompt: "In a field, a weedkiller is sprayed every year and the plants with the highest resistance survive best, so the average resistance rises each year. Which kind of selection is this?",
        steps: [
          "Only one end of the range, high resistance, is favoured.",
          "The other end is removed, so the peak of the curve moves toward high resistance.",
          "A peak shifting in one direction is directional selection.",
        ],
        answer: "Directional selection.",
      },
      practiceSet: [
        { prompt: "Which kind of selection reduces variation and keeps a population stable?", answer: "Stabilizing selection" },
        { prompt: "Which kind of selection forms two peaks in the distribution of a trait?", answer: "Disruptive selection" },
        { prompt: "What is another name for stabilizing selection?", answer: "Balancing selection" },
        { prompt: "Which kind of selection is the rarest?", answer: "Disruptive selection" },
      ],
      traps: [
        {
          title: "Directional does not favour the middle",
          body: "Favouring the **intermediate** and removing both extremes is **stabilizing** selection. A statement that gives this to directional selection is false; directional selection favours **one** extreme.",
        },
        {
          title: "The seed cracker finches are disruptive",
          body: "Finches make a student think of Darwin's finches or of stabilizing selection. The **African seed cracker finches** are the book's example of **disruptive** selection: both beak extremes win.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboeme-melanism",
      name: "Industrial melanism in the peppered moth",
      intuition:
        "A moth that rests on a tree trunk by day lives only if a bird cannot see it. When soot turned the trunks black, the black moths became the hidden ones, and in a few decades they outnumbered the pale ones.",
      definition:
        "Industrial melanism is one of the best examples of **natural selection**, and it is **directional selection**.\n" +
        "- **Before industrialisation** in Great Britain (about **1845**), the grey white winged moth ***Biston betularia*** was more common than the black winged ***Biston carbonaria***.\n" +
        "- The moths fly by night and rest on tree trunks by day. The pale moths were hidden against **lichen covered** trunks; the black ones were easily seen and eaten by birds.\n" +
        "- **During industrialisation** soot killed the lichens and blackened the trunks. Now the **black moths** were hidden and **increased**, and the pale ones were eaten and fell in number.",
      table: {
        columns: ["Time", "Tree trunks", "More common moth"],
        rows: [
          { cells: ["Before industrialisation", "Pale, covered with lichen", "Biston betularia (grey white)"], pyqExampleId: "dd800807-0413-428e-8ed0-69ebaa005d6b" },
          { cells: ["After industrialisation", "Black with soot", "Biston carbonaria (black)"] },
        ],
      },
      pyqExampleId: "45583db4-f07e-490d-bfc6-7c95a2db90f1",
      selfCheckExample: {
        prompt: "If the air of an industrial town is cleaned and lichens grow back on its trees, which moth should become more common again, and why?",
        steps: [
          "Lichen makes the trunks pale again.",
          "On pale trunks the grey white moths are hidden and the black ones are seen by birds.",
          "So birds eat more black moths, and the grey white form increases.",
        ],
        answer: "Biston betularia, the grey white moth, because it is hidden on lichen covered trunks.",
      },
      practiceSet: [
        { prompt: "What is the black winged peppered moth called?", answer: "Biston carbonaria" },
        { prompt: "What killed the lichens on the tree trunks of industrial Britain?", answer: "Black sooty smoke from the industries" },
        { prompt: "In industrial Britain, which predators ate the peppered moths that were not hidden on the tree trunks?", answer: "Birds" },
        { prompt: "Which kind of natural selection does industrial melanism show?", answer: "Directional selection" },
      ],
      traps: [
        {
          title: "Not drift, not migration",
          body: "The moth numbers changed because birds picked off the visible form. That is **natural selection**, and **directional**, not genetic drift, isolation or migration.",
        },
        {
          title: "Which moth came first",
          body: "**Before** industrialisation the pale ***Biston betularia*** was more common. The black ***Biston carbonaria*** rose only **after** soot darkened the trunks.",
        },
      ],
    },
  ],
};
