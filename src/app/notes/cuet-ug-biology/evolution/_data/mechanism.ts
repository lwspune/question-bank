import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_EV_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Evolution and the History of Life",
  title: "Mechanism of Evolution and the History of Life",
  oneLineDefinition:
    "The Hardy-Weinberg principle and the five factors that disturb it, mutation and saltation against Darwin's small variations, the geological periods and the march of life on land, and the ancestors of modern humans.",
  whyItMatters:
    "This page has 7 of the chapter's 14 questions. Two are on Hardy-Weinberg, one on saltation, two ask you to order geological periods and early land plants (one of them the only HARD Biology question), and two are on human ancestors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbev-hardy-weinberg",
      name: "The Hardy-Weinberg principle",
      intuition:
        "If nothing disturbs a population, the proportions of its alleles stay exactly the same, generation after generation. Evolution is whatever breaks that balance, and there are five forces that can.",
      definition:
        "- In a given population the frequency of occurrence of an allele (or gene) can be found, and it stays **fixed**: allele frequencies are **stable and constant from generation to generation**.\n" +
        "- The **gene pool**, the total genes and their alleles in a population, therefore stays constant. This is **genetic equilibrium**.\n" +
        "- The allele frequencies add up to one: p + q = 1, where p and q are the frequencies of the two alleles. The genotype frequencies are p², 2pq and q², and p² + 2pq + q² = 1.\n" +
        "- Five factors disturb the equilibrium: **gene migration** (gene flow), **genetic drift**, **mutation**, **genetic recombination** and **natural selection**.\n" +
        "- **Genetic drift** is a change in frequency that happens by chance. When a few individuals found a new population with very different frequencies, the original drifted population becomes **founders**: the founder effect.\n" +
        "- A change in allele frequencies means the population is **evolving**.",
      table: {
        columns: ["Factor", "What it does"],
        rows: [
          { cells: ["Gene migration", "Genes move in or out with individuals"] },
          { cells: ["Genetic drift", "Frequencies change by chance"] },
          { cells: ["Mutation", "New alleles appear"] },
          { cells: ["Recombination", "New combinations during meiosis"] },
          { cells: ["Natural selection", "Some genotypes leave more offspring"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a population the frequency of allele A is 0.7. What is the frequency of allele a?",
        steps: ["p + q = 1, so q = 1 − 0.7."],
        answer: "0.3",
      },
      practiceSet: [
        { prompt: "What is genetic drift?", answer: "A change in allele frequency that happens by chance" },
        { prompt: "What does a change in allele frequencies tell you?", answer: "The population is evolving" },
        { prompt: "What does 2pq stand for?", answer: "The frequency of heterozygotes" },
      ],
      pyqExampleId: "2a3f76af-14b5-4fc3-a4b6-6272d0fcf330",
      traps: [
        {
          title: "Equilibrium means no change",
          body: "Under Hardy-Weinberg the allele frequencies and the gene pool stay constant. A gene pool that keeps changing means the equilibrium is broken.",
        },
        {
          title: "Drift is chance, selection is not",
          body: "Genetic drift changes frequencies at random; natural selection changes them because some genotypes survive and reproduce better.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbev-variation-selection",
      name: "Variation, mutation and natural selection",
      intuition:
        "Darwin saw evolution as many tiny, slow changes piling up. Hugo de Vries, watching one plant, saw something else: large changes that appear in one step. Both kinds of variation give natural selection something to choose from.",
      definition:
        "- **Lamarck** said evolution was driven by the use and disuse of organs (the giraffe stretching its neck), and that such acquired characters are inherited. This is not accepted.\n" +
        "- **Darwin**: variations are small and directional, and **natural selection** chooses the fittest; fitness means reproductive fitness, leaving more progeny.\n" +
        "- **Hugo de Vries**, working on the evening primrose (*Oenothera lamarckiana*), proposed that it is **mutation**, not minor variation, that causes evolution. Mutations are random and directionless. He called single-step large mutations **saltation**: mutations caused speciation.\n" +
        "- **Types of natural selection**: **stabilising** (more individuals keep the mean value), **directional** (more individuals take a value other than the mean), **disruptive** (more individuals take values at both ends).\n" +
        "- **Industrial melanism**: in England, before industrialisation white-winged peppered moths were more common; after it, dark-winged ones were, because soot-darkened tree trunks hid them from predators.\n" +
        "- Herbicide- and pesticide-resistant varieties and antibiotic-resistant microbes show evolution in a few years.",
      table: {
        columns: ["Scientist", "Idea"],
        rows: [
          { cells: ["Lamarck", "Use and disuse of organs"] },
          { cells: ["Darwin", "Small variations; natural selection"] },
          { cells: ["Hugo de Vries", "Mutation; saltation"] },
        ],
      },
      selfCheckExample: {
        prompt: "After industrialisation in England, which form of the peppered moth increased?",
        steps: ["Soot darkened the tree trunks.", "Dark moths were hidden from birds and survived better."],
        answer: "The dark-winged (melanic) form",
      },
      practiceSet: [
        { prompt: "On which plant did Hugo de Vries work?", answer: "The evening primrose" },
        { prompt: "Which type of selection favours both extremes?", answer: "Disruptive selection" },
        { prompt: "Whose theory used the giraffe's neck as an example?", answer: "Lamarck's" },
      ],
      pyqExampleId: "65f8c7c4-1437-4db3-97e4-5073771e6296",
      traps: [
        {
          title: "Darwin's variations are small, mutations are not",
          body: "Darwin's variations are small and directional; de Vries' mutations are random, directionless and can be large.",
        },
        {
          title: "Fitness means offspring",
          body: "In natural selection, fitness is reproductive fitness: those who leave more progeny are selected, not simply the strongest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbev-history",
      name: "Geological periods and the history of life",
      intuition:
        "Geologists split Earth's history into eras and the eras into periods. Learn them as a stack: the Palaeozoic at the bottom, the Mesozoic of the dinosaurs in the middle, the Cenozoic of the mammals on top.",
      definition:
        "- **Palaeozoic era**, oldest to youngest: Cambrian, Ordovician, Silurian, Devonian, **Carboniferous**, Permian.\n" +
        "- **Mesozoic era**: **Triassic**, **Jurassic**, Cretaceous.\n" +
        "- **Cenozoic era**: **Tertiary**, Quaternary.\n" +
        "- Invertebrates were formed and active about 500 million years ago; jawless fish evolved around 350 million years ago; sea weeds and a few plants existed around 320 million years ago. The first organisms to invade land were plants.\n" +
        "- Lobefin fish (coelacanth, caught in South Africa in 1938) gave the first amphibians. Reptiles followed; dinosaurs dominated the Mesozoic and disappeared about 65 million years ago. Mammals then spread, first as small shrew-like forms.",
      table: {
        columns: ["Era", "Periods (oldest first)"],
        rows: [
          { cells: ["Palaeozoic", "Cambrian, Ordovician, Silurian, Devonian, Carboniferous, Permian"] },
          { cells: ["Mesozoic", "Triassic, Jurassic, Cretaceous"] },
          { cells: ["Cenozoic", "Tertiary, Quaternary"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which period of the Mesozoic is the youngest?",
        steps: ["The Mesozoic runs Triassic, Jurassic, Cretaceous."],
        answer: "Cretaceous",
      },
      practiceSet: [
        { prompt: "In which era did the dinosaurs live?", answer: "The Mesozoic" },
        { prompt: "Which fish gave rise to the first amphibians?", answer: "Lobefins (such as the coelacanth)" },
        { prompt: "Which came first on land, plants or animals?", answer: "Plants" },
      ],
      pyqExampleId: "93569d31-f873-42e0-a1b9-09659b606051",
      traps: [
        {
          title: "Triassic before Jurassic",
          body: "Within the Mesozoic the order is Triassic, Jurassic, Cretaceous. 'Jurassic' is better known, but it is not the oldest.",
        },
        {
          title: "Read which way the question runs",
          body: "Some questions ask from latest to oldest, others from oldest to latest. Write the stack down, then read it in the direction asked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbev-human",
      name: "The origin and evolution of man",
      intuition:
        "Human evolution is a story told through a short list of fossil names, each with a rough date and a brain size. Learn them as a timeline from 15 million years ago to today.",
      definition:
        "- About **15 million years ago**: ***Dryopithecus*** and ***Ramapithecus***, hairy primates that walked like gorillas and chimpanzees. Of the two, one was more ape-like and the other more man-like.\n" +
        "- About **2 million years ago**: ***Australopithecines***, in the East African grasslands; they probably hunted with stone weapons but essentially ate fruit.\n" +
        "- ***Homo habilis***, probably the first human-like being, with a brain of 650 to 800 cc; probably did not eat meat.\n" +
        "- About **1.5 million years ago**: ***Homo erectus*** (fossils found in Java), with a large brain of about 900 cc; probably ate meat.\n" +
        "- **Neanderthal man**, brain about 1400 cc, lived in the near east and central Asia between 100,000 and 40,000 years ago; used hides to protect the body and buried the dead.\n" +
        "- ***Homo sapiens*** arose in Africa and moved across continents. Modern Homo sapiens arose during the ice age between 75,000 and 10,000 years ago; agriculture came about 10,000 years ago.",
      table: {
        columns: ["Ancestor", "When", "Brain or note"],
        rows: [
          { cells: ["Dryopithecus, Ramapithecus", "15 mya", "Hairy, walked like apes"] },
          { cells: ["Australopithecines", "2 mya", "East African grasslands"] },
          { cells: ["Homo habilis", "", "650 to 800 cc"] },
          { cells: ["Homo erectus", "1.5 mya", "About 900 cc"] },
          { cells: ["Neanderthal man", "100,000 to 40,000 years ago", "About 1400 cc; buried the dead"] },
          { cells: ["Homo sapiens", "75,000 to 10,000 years ago", "Arose in Africa"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which human ancestor first had a brain of about 900 cc?",
        steps: ["Homo habilis had 650 to 800 cc; the next ancestor in line had more."],
        answer: "Homo erectus",
      },
      practiceSet: [
        { prompt: "Where were Homo erectus fossils found?", answer: "Java" },
        { prompt: "Which ancestor buried the dead?", answer: "Neanderthal man" },
        { prompt: "Where did Homo sapiens arise?", answer: "Africa" },
      ],
      pyqExampleId: "ce0e5fb1-eac7-4424-b1da-db01fbce3d92",
      traps: [
        {
          title: "Homo habilis did not eat meat",
          body: "NCERT says Homo habilis probably did not eat meat, while Homo erectus probably did.",
        },
        {
          title: "Neanderthals are not our direct ancestors",
          body: "Neanderthal man lived alongside early Homo sapiens; modern Homo sapiens arose in Africa and spread out.",
        },
      ],
    },
  ],
};
