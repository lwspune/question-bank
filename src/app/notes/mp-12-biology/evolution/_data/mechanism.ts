import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EV_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Evolution",
  title: "Mechanism of Evolution",
  oneLineDefinition:
    "Evolution works through heritable variation and natural selection, with de Vries adding sudden large mutations; homologous and analogous organs are the anatomical evidence that separates divergent from convergent evolution.",
  whyItMatters:
    "1 question, a 2026 MP Board short-notes question on three terms at once: natural selection, homology and analogy. Each note needs a definition and a named example, so learn the three together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbev-selection",
      name: "Natural selection and mutation",
      intuition:
        "Every generation is a sieve. Individuals differ a little, the surroundings decide which differences help, and those who carry the helpful ones leave more young. Change the surroundings and the sieve picks differently.",
      definition:
        "- **Natural selection** (Darwin): members of a population **vary**, most variations are **inherited**, resources are **limited**, so there is **competition**. Those with variations that suit the habitat better **leave more progeny**, and over many generations the population changes.\n" +
        "- Fitness is **reproductive fitness**, and it rests on characters that are **inherited**: there must be a **genetic basis** for selection.\n" +
        "- **Industrial melanism** in England: moths collected in the **1850s** were mostly **white-winged**; in **1920**, after industrialisation, **dark-winged (melanised)** moths were more common. Soot darkened the tree trunks and killed the pale lichens, so predators picked off the moths that did not match the bark. In rural areas melanic moths stayed few. No variant is wiped out completely.\n" +
        "- **Anthropogenic evolution**: heavy use of **herbicides, pesticides** and **antibiotics** selects resistant varieties within **months or years**, not centuries.\n" +
        "- **Hugo de Vries**, working on the **evening primrose**, proposed **mutation**: large differences that arise **suddenly**. He held that mutation, not small variation, causes evolution, and called a single large step **saltation**.\n" +
        "- Darwin's variations are **small and directional**, and his evolution is **gradual**; mutations are **random and directionless**.\n" +
        "- Natural selection can be **stabilising** (more individuals take the mean value), **directional** (more take a value away from the mean) or **disruptive** (more take values at both ends).",
      table: {
        columns: ["Point", "Darwin", "Hugo de Vries"],
        rows: [
          { cells: ["Source of change", "Small heritable variations", "Sudden large mutations"] },
          { cells: ["Direction", "Directional", "Random and directionless"] },
          { cells: ["Pace", "Gradual", "Single large step (saltation)"] },
          { cells: ["Studied", "Voyage on H.M.S. Beagle", "Evening primrose"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A crop field is sprayed with the same pesticide for many seasons. After a few years most of the insects in it are no longer killed by it. Explain this with natural selection.",
        steps: [
          "The insect population already had heritable variation, and a few were resistant.",
          "Spraying killed the others, so the resistant insects left most of the progeny.",
          "Season after season the share of resistant insects rose: evolution by human action, in years, not centuries.",
        ],
        answer: "The pesticide selected the resistant variants already present, which then multiplied",
      },
      practiceSet: [
        { prompt: "Which plant did Hugo de Vries study?", answer: "Evening primrose" },
        { prompt: "What did de Vries call speciation by a single large mutation?", answer: "Saltation" },
        { prompt: "Which moths became more common in England after industrialisation?", answer: "The dark-winged (melanised) moths" },
        { prompt: "Name the three ways natural selection can act on a trait.", answer: "Stabilising, directional and disruptive" },
      ],
      pyqExampleId: "3b060ce4-22ba-46ad-aa3f-f535bb10338a",
      traps: [
        {
          title: "The moths did not turn dark",
          body: "Soot did not darken any moth. Dark moths were already present; they simply survived better on dark bark and became the majority.",
        },
        {
          title: "Mutation is not directional",
          body: "Darwin's variations are small and directional. De Vries's mutations are random and directionless. Swapping the two words is a common slip.",
        },
        {
          title: "Selection needs inherited characters",
          body: "A change that is not inherited, such as muscle built by exercise, cannot be selected. Natural selection works only on heritable variation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpbev-homology",
      name: "Homologous and analogous organs",
      intuition:
        "Ask two questions about any pair of organs: are they built on the same plan, and do they do the same job? Same plan but different jobs means shared ancestry. Same job but different plans means unrelated groups that met the same need.",
      definition:
        "- **Homologous organs** have the **same basic structure** and origin but may do **different jobs**. The same structure developed in different directions to meet different needs: **divergent evolution**. Homology points to **common ancestry**.\n" +
        "- NCERT's animal example: the **forelimbs** of whales, bats, cheetahs and humans, which all have **humerus, radius, ulna, carpals, metacarpals and phalanges**. Others: **vertebrate hearts** and **brains**. Plant example: the **thorn** of Bougainvillea and the **tendril** of Cucurbita.\n" +
        "- **Analogous organs** do the **same job** and look alike but are **not anatomically similar**: **convergent evolution**, different structures evolving for the same function.\n" +
        "- Analogy examples: the **wings** of a butterfly and a bird, the **eye** of an octopus and of mammals, the **flippers** of penguins and dolphins, and **sweet potato** (a root) with **potato** (a stem).\n" +
        "- Similar habitats select similar adaptive features in different groups, which is why analogous organs arise.\n" +
        "- **Biochemical** likeness (similar proteins and genes doing one job in different organisms) also points to common ancestry.",
      authoredExample: {
        prompt:
          "Classify each pair as homologous or analogous, and name the kind of evolution: (i) the heart of a frog and the heart of a rabbit; (ii) the flipper of a penguin and the flipper of a dolphin; (iii) the sweet potato and the potato.",
        steps: [
          "(i) Both are vertebrate hearts built on one basic plan: homologous, from divergent evolution.",
          "(ii) A bird's flipper and a mammal's flipper do one job, swimming, but are built differently: analogous, from convergent evolution.",
          "(iii) Both store food, but the sweet potato is a root and the potato is a stem: analogous, from convergent evolution.",
        ],
        answer: "(i) Homologous (divergent); (ii) analogous (convergent); (iii) analogous (convergent)",
      },
      selfCheckExample: {
        prompt:
          "A bat uses its forelimb to fly and a whale uses its forelimb to swim. Why are these forelimbs called homologous even though their jobs differ?",
        steps: [
          "Both forelimbs have the same bones: humerus, radius, ulna, carpals, metacarpals and phalanges.",
          "Same structure with different functions is the test for homology.",
        ],
        answer: "They share the same basic bone plan, so they are homologous despite different jobs",
      },
      practiceSet: [
        { prompt: "Homology is the result of which kind of evolution?", answer: "Divergent evolution" },
        { prompt: "Is the sweet potato a root or a stem modification?", answer: "A root modification" },
        { prompt: "Give one plant example of homologous organs.", answer: "The thorn of Bougainvillea and the tendril of Cucurbita" },
      ],
      traps: [
        {
          title: "Same job does not mean homologous",
          body: "Organs that do the same job but differ in structure are analogous. Homology is decided by structure and origin, never by function.",
        },
        {
          title: "Each short note wants an example",
          body: "A note on homology or analogy without a named pair is incomplete. Add one example for each term, and name divergent or convergent evolution.",
        },
      ],
    },
  ],
};
