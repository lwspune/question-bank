import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Interactions Between Species",
  title: "Interactions Between Species",
  oneLineDefinition:
    "The kinds of interaction between two species, marked by who gains and who loses, how plants defend themselves against grazers, and what competition does to closely related species.",
  whyItMatters:
    "This page has 4 of the chapter's 8 questions. One matches interaction types with their effects, one asks for a plant's chemical defence, and two are on competition: the principle itself and how rivals can still coexist.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbop-interactions",
      name: "Types of population interaction",
      intuition:
        "Write a plus, a minus or a zero for each of the two species: plus if it gains, minus if it is harmed, zero if it is unaffected. Each pairing of signs has a name, and that one table answers every match list.",
      definition:
        "- **Mutualism** (+, +): both species benefit. Lichens (fungus and alga), mycorrhizae (fungus and plant roots), the fig tree and its pollinating wasp, the orchid *Ophrys* and the bee it attracts.\n" +
        "- **Commensalism** (+, 0): one benefits, the other is unaffected. An orchid growing as an epiphyte on a mango branch; barnacles on a whale's back; cattle egrets foraging near grazing cattle; clown fish living among sea anemone tentacles.\n" +
        "- **Amensalism** (−, 0): one species is harmed, the other is unaffected.\n" +
        "- **Parasitism** (+, −) and **predation** (+, −): one benefits at the expense of the other. Cuscuta on hedge plants; the human liver fluke; the cuckoo laying eggs in a crow's nest (brood parasitism). The prickly pear cactus in Australia was controlled by a cactus-feeding predator moth.\n" +
        "- **Competition** (−, −): both are harmed.\n" +
        "- **Plant defences** against herbivores: thorns (*Acacia*, cactus) and chemicals. Nicotine, caffeine, quinine, strychnine and opium are produced by plants as defences against grazers and browsers. The weed *Calotropis*, growing in abandoned fields, makes highly poisonous chemicals, so cattle and goats never browse on it.\n" +
        "- The monarch butterfly is distasteful to its predator because of a chemical it takes up from a poisonous weed it fed on as a caterpillar.",
      table: {
        columns: ["Interaction", "Species A", "Species B"],
        rows: [
          { cells: ["Mutualism", "+", "+"] },
          { cells: ["Commensalism", "+", "0"] },
          { cells: ["Amensalism", "−", "0"] },
          { cells: ["Parasitism, predation", "+", "−"] },
          { cells: ["Competition", "−", "−"] },
        ],
      },
      selfCheckExample: {
        prompt: "Cattle egrets catch insects stirred up by grazing cattle, and the cattle are not affected. What is this interaction?",
        steps: ["The egret gains (+); the cattle neither gain nor lose (0)."],
        answer: "Commensalism",
      },
      practiceSet: [
        { prompt: "What are the signs for parasitism?", answer: "+ and −" },
        { prompt: "Which interaction is a lichen?", answer: "Mutualism" },
        { prompt: "What kind of parasitism does the cuckoo show?", answer: "Brood parasitism" },
      ],
      pyqExampleId: "6db89246-444d-48cd-9513-2f3b83de27b1",
      traps: [
        {
          title: "Commensalism versus amensalism",
          body: "In commensalism one gains and the other is unaffected (+, 0). In amensalism one is harmed and the other is unaffected (−, 0).",
        },
        {
          title: "Orchid on a mango tree is not a parasite",
          body: "The epiphytic orchid only uses the branch for support; the tree is unaffected. That is commensalism, not parasitism.",
        },
        {
          title: "The monarch's poison comes from its food",
          body: "The monarch butterfly does not make its distasteful chemical itself; it takes it up from a poisonous weed eaten as a caterpillar.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbop-competition",
      name: "Competition",
      intuition:
        "Two species that need exactly the same thing cannot share it for ever: the better competitor slowly pushes the other out. Yet nature is full of close relatives living side by side, because they find ways not to need exactly the same thing.",
      definition:
        "- **Competition** happens when closely related species, or even unrelated ones, compete for the same resources that are limiting. In interference competition, the feeding efficiency of one species is reduced by the presence of the other, even if resources are plentiful.\n" +
        "- **Gause's 'Competitive Exclusion Principle'**: two closely related species competing for the same resources cannot co-exist indefinitely, and the competitively inferior one will be eliminated eventually.\n" +
        "- Example: the Abingdon tortoise of the Galápagos became extinct within a decade after goats were introduced on the island, apparently due to the greater browsing efficiency of the goats.\n" +
        "- Species facing competition may evolve mechanisms that promote coexistence rather than exclusion. MacArthur showed that five closely related species of warblers living on the same tree could avoid competing and coexist, because of behavioural differences in their foraging activities.\n" +
        "- Competitive release: a species whose distribution is restricted by a superior competitor expands its range when the competitor is removed.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Competitive exclusion", "The inferior competitor is eliminated (Gause)"] },
          { cells: ["Interference competition", "One species reduces the other's feeding efficiency"] },
          { cells: ["Competitive release", "A species expands when its competitor is removed"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did the Abingdon tortoise disappear after goats reached its island?",
        steps: ["Both fed on the same plants.", "The goats browsed more efficiently."],
        answer: "The goats outcompeted it for food",
      },
      practiceSet: [
        { prompt: "Who gave the competitive exclusion principle?", answer: "Gause" },
        { prompt: "What is competitive release?", answer: "A species expanding its range once its superior competitor is removed" },
        { prompt: "How many species of warblers did MacArthur study on one tree?", answer: "Five" },
      ],
      pyqExampleId: "0d840a40-863c-4c30-869d-4e211287e548",
      traps: [
        {
          title: "Competition harms both",
          body: "In competition both species lose (−, −), even the one that eventually wins.",
        },
        {
          title: "Exclusion is Gause, growth is Verhulst-Pearl",
          body: "The competitive exclusion principle is Gause's. The logistic growth equation is Verhulst-Pearl's, and population growth outstripping food is Malthus's.",
        },
        {
          title: "Unrelated species can compete too",
          body: "Competition is not only between close relatives; flamingoes and fishes in a South American lake compete for the same zooplankton.",
        },
      ],
    },
  ],
};
