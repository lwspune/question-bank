import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Population Interactions",
  title: "Population Interactions: Mutualism to Predation",
  oneLineDefinition:
    "The interspecific interactions by their effect on each species (gain, loss or no effect): mutualism, competition, parasitism, predation, commensalism and amensalism, with the textbook's examples and the defences of plants against herbivores.",
  whyItMatters:
    "The most asked page of the chapter: 13 questions, 5 from the board. Clown fish and sea anemone (2024), mutualism (2024), the orchid on a mango tree (2025), chemical defences of plants (2025) and commensalism with two examples (2026). Naming an interaction from its example is the core skill.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbop-interaction-types",
      name: "The interactions by their plus, minus and zero signs",
      intuition:
        "Ask two questions of any pair: does the first species gain, lose or stay the same, and the second? The pair of signs names the interaction. Plus-plus is mutualism, plus-zero commensalism, plus-minus parasitism or predation, minus-minus competition, minus-zero amensalism.",
      definition:
        "Interactions may be **intraspecific** (within one population) or **interspecific** (between different species). Interspecific ones are grouped as neutralism, negative, positive, and both positive and negative.\n\n" +
        "The interactions and the textbook's examples:\n" +
        "- **Mutualism (+ +):** obligatory and interdependent; both benefit. **Lichens** (a fungus with algae or cyanobacteria); plants and their **pollinators** and seed dispersers, rewarded with pollen, nectar or fruit. Flower and pollinator often **co-evolve** (humming birds and their flowers).\n" +
        "- **Competition (− −):** both lose. Flamingos and resident fish compete for zooplankton in the shallow **creeks of Mumbai's west coast**. Competition can happen even when resources are plentiful, by interference: **leopards do not hunt near a lion pride**.\n" +
        "- **Parasitism (+ −):** the parasite benefits, the host is harmed. **Ectoparasites:** lice on humans, ticks on dogs, copepods on marine fish, and *Cuscuta* (no chlorophyll or leaves) on hedge plants. *Plasmodium vivax* needs a mosquito **vector**. **Brood parasitism:** the Asian **koel** lays its eggs in the nest of the **crow**, and its eggs look like the host's.\n" +
        "- **Predation (+ −):** the predator benefits, the prey is killed. Predators keep prey in check and keep species diversity high; **biological control** of pests rests on this. Predators are **prudent**: over-exploiting prey would end both.\n" +
        "- **Commensalism (+ 0):** one benefits, the other is neither harmed nor helped. An **orchid** growing as an epiphyte on a **mango** branch; the **cattle egret** catching insects flushed out by grazing cattle; the **clown fish** sheltering among the stinging tentacles of a **sea anemone**.\n" +
        "- **Amensalism (− 0):** one is harmed, the other unaffected.",
      table: {
        columns: ["Interaction", "Species A", "Species B", "Example"],
        rows: [
          {
            cells: ["Mutualism", "+", "+", "Lichen (fungus and alga)"],
            pyqExampleId: "727a9bd6-b819-48c2-b48d-9aac97850b89",
          },
          { cells: ["Competition", "−", "−", "Flamingos and fish feeding on zooplankton"] },
          {
            cells: ["Parasitism", "+", "−", "Cuscuta on hedge plants; koel eggs in a crow's nest"],
            pyqExampleId: "1f8d036f-03ec-490d-b75f-886e3447d86e",
          },
          { cells: ["Predation", "+", "−", "Tiger and deer; sparrow eating seeds"] },
          {
            cells: ["Commensalism", "+", "0", "Orchid on mango; cattle egret; clown fish and sea anemone"],
            pyqExampleId: "3f626df5-e9da-4dcf-81b0-b05dfd311c50",
          },
          { cells: ["Amensalism", "−", "0", "One harmed, the other unaffected"] },
        ],
        caption: "+ benefited, − harmed, 0 not affected.",
      },
      pyqExampleId: "1d48398a-3881-4b88-abe8-4921fe378fc6",
      selfCheckExample: {
        prompt: "Name the interaction: a crow feeding the hatchling of a koel.",
        steps: [
          "The koel lays its eggs in the crow's nest and the crow raises its young.",
          "The koel gains and the crow loses effort on its own brood: plus-minus, by a bird using another's nest.",
        ],
        answer: "Brood parasitism.",
      },
      practiceSet: [
        { prompt: "Name the interaction between clown fish and sea anemone.", answer: "Commensalism: the fish gets protection, the anemone gains nothing" },
        { prompt: "Name the interaction between humming birds and their host flowering plants.", answer: "Mutualism (with co-evolution)" },
        { prompt: "Give one example of interspecific competition.", answer: "Flamingos and resident fish competing for zooplankton in the creeks of Mumbai's west coast" },
        { prompt: "Describe commensalism giving two examples.", answer: "One species benefits and the other is neither harmed nor benefited: an orchid as an epiphyte on a mango tree, and the cattle egret foraging beside grazing cattle" },
        { prompt: "Which statement best explains parasitism?", answer: "One species is benefited and the other is harmed" },
      ],
      traps: [
        {
          title: "Clown fish and sea anemone is commensalism here",
          body: "The textbook gives clown fish and sea anemone as **commensalism**: the fish is protected, and the anemone does not appear to benefit. Some other books call it mutualism; the board key follows this textbook.",
        },
        {
          title: "Orchid on mango is not parasitism",
          body: "The epiphytic orchid only grows **on** the branch for support and light; it takes nothing from the tree. That is commensalism, not parasitism (compare *Cuscuta*, which feeds on its host).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbop-predation-defence",
      name: "Competition rules, prey defences and plant defences",
      intuition:
        "Predator and prey are locked in an arms race: every better hunter selects for a better hider. Plants cannot run, so they arm themselves with thorns or with poisons that make the grazer sick.",
      definition:
        "Competition:\n" +
        "- **Gause's competitive exclusion principle:** two closely related species competing for the same resources cannot coexist indefinitely; the inferior one is eliminated. This holds when resources are **limiting**.\n" +
        "- With enough resources, species evolve ways to coexist, such as **resource partitioning** (feeding at different times).\n\n" +
        "Predation and defences:\n" +
        "- **Biological control** of agricultural pests rests on the ability of a predator to regulate its prey population. Without frogs, locusts multiply and destroy crops.\n" +
        "- An exotic species with no natural predator turns **invasive** (zebra mussels in North America).\n" +
        "- Prey defences: **camouflage** (cryptic colouring in some insects and frogs) and speed. The **Monarch butterfly** is distasteful to birds because of a chemical it takes in as a caterpillar by feeding on a poisonous weed.\n" +
        "- Plant defences against herbivores: **morphological**, chiefly **thorns** (*Acacia*, cactus); **chemical**, poisons that make the herbivore sick. *Calotropis* makes highly poisonous **cardiac glycosides**, so cattle and goats never browse it. **Nicotine, caffeine, quinine, strychnine and opium** are secondary metabolites made as defences against grazers and browsers.",
      table: {
        columns: ["Defence", "Kind", "Example"],
        rows: [
          { cells: ["Thorns", "Morphological", "Acacia, cactus"] },
          {
            cells: ["Cardiac glycosides", "Chemical", "Calotropis"],
            pyqExampleId: "c4e4b7b4-c1fd-45d1-815d-39378bdd4cde",
          },
          { cells: ["Secondary metabolites", "Chemical", "Nicotine, caffeine, quinine, strychnine, opium"] },
          { cells: ["Camouflage", "Prey (animal)", "Cryptically coloured insects and frogs"] },
          { cells: ["Distasteful chemical", "Prey (animal)", "Monarch butterfly"] },
        ],
      },
      pyqExampleId: "a90e6f54-c922-450b-87d9-13837fffbbdc",
      selfCheckExample: {
        prompt: "What is the ecological process behind the biological control of pest insects?",
        steps: [
          "Biological control releases or protects a natural enemy of the pest.",
          "The enemy eats the pest and keeps its numbers down.",
        ],
        answer: "Predation: a predator regulates the prey (pest) population.",
      },
      practiceSet: [
        { prompt: "State Gause's competitive exclusion principle.", answer: "Two closely related species competing for the same resources cannot coexist indefinitely; the competitively inferior one is eliminated" },
        { prompt: "Why do cattle and goats never browse Calotropis?", answer: "It produces highly poisonous cardiac glycosides" },
        { prompt: "What is camouflage?", answer: "Cryptic colouring that lets prey such as some insects and frogs avoid being detected by predators" },
        { prompt: "Why are predators called prudent?", answer: "Over-exploiting their prey would make the prey and then the predator itself extinct" },
      ],
      traps: [
        {
          title: "Chemical defences need named chemicals",
          body: "\"Three chemical defences\" means three named substances with their plant, such as cardiac glycosides in *Calotropis*, nicotine, and quinine. Thorns are a **morphological** defence and do not count.",
        },
      ],
    },
  ],
};
