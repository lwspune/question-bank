import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Evidences for Evolution",
  title: "Evidences for Evolution",
  oneLineDefinition:
    "Fossils, embryos, comparative anatomy (homologous and analogous organs), shared proteins and genes, and selection seen in our own time (industrial melanism, resistant pests and microbes) show that evolution has happened.",
  whyItMatters:
    "5 questions, in all three years. Homologous organs come up three times: the difference from analogous organs with an animal example each (2024, 3 marks), a definition with an example (2026, 2 marks) and an MCQ on the potato (2026). Lichen as the indicator of industrial pollution was a 2024 blank, and two examples of evolution by anthropogenic action a 2025 short answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabev-homolog",
      name: "Homologous and analogous organs",
      intuition:
        "Ask two questions of any pair of organs: are they built alike, and do they do the same job? Built alike but used differently means one ancestor's organ was bent to new uses. Built differently but used alike means unrelated groups solved the same problem.",
      definition:
        "- Evidence for evolution comes from **fossils** (remains of hard parts in rock layers of different ages; their age is found by radioactive dating), **embryology** (proposed by Ernst Haeckel from the gill slits of all vertebrate embryos, and disapproved by **Karl Ernst von Baer**, who found that embryos never pass through the adult stages of other animals) and **comparative anatomy and morphology**.\n" +
        "- **Homologous organs** have the **same basic structure** but do **different jobs**. The forelimbs of **whales, bats, cheetah and human** all carry humerus, radius, ulna, carpals, metacarpals and phalanges. The same structure developed in different directions for different needs: **divergent evolution**. **Homology indicates common ancestry.**\n" +
        "- More homology: **vertebrate hearts or brains**; in plants, the **thorns of Bougainvillea and tendrils of Cucurbita** (both modified stems).\n" +
        "- **Analogous organs** are **not anatomically similar** but do **similar jobs**: **convergent evolution**, different structures evolving for the same function because a similar habitat selected similar features.\n" +
        "- Analogy: **wings of butterfly and of birds**, the **eye of the octopus and of mammals**, the **flippers of penguins and dolphins**, and **sweet potato (root modification) and potato (stem modification)**.\n" +
        "- Similar **proteins and genes** doing one function in diverse organisms point to shared ancestry too: biochemical evidence.",
      table: {
        columns: ["Point", "Homologous organs", "Analogous organs"],
        rows: [
          { cells: ["Structure and origin", "Same basic structure", "Different structure"] },
          { cells: ["Function", "Different", "Similar"] },
          { cells: ["Evolution shown", "Divergent", "Convergent"] },
          { cells: ["What it tells us", "Common ancestry", "Similar habitat selected similar features"] },
          { cells: ["Animal example", "Forelimbs of whale, bat, cheetah and human", "Wings of butterfly and bird"] },
          { cells: ["Plant example", "Thorns of Bougainvillea, tendrils of Cucurbita", "Sweet potato (root) and potato (stem)"] },
          { cells: ["One more example", "Vertebrate hearts or brains", "Flippers of penguin and dolphin"] },
        ],
      },
      selfCheckExample: {
        prompt: "The eye of an octopus and the eye of a goat both form images. Are they homologous or analogous, and which kind of evolution do they show?",
        steps: [
          "The two eyes do the same job, seeing.",
          "They are built differently and arose in unrelated groups (a mollusc and a mammal).",
          "Same job with different structure is analogy, the result of convergent evolution.",
        ],
        answer: "Analogous organs, a result of convergent evolution",
      },
      practiceSet: [
        { prompt: "Are the hearts of a frog and a pigeon homologous or analogous?", answer: "Homologous (vertebrate hearts share one basic plan)" },
        { prompt: "Name the six bone groups found in the forelimbs of whale, bat, cheetah and human.", answer: "Humerus, radius, ulna, carpals, metacarpals and phalanges" },
        { prompt: "Which kind of evolution gives rise to analogous organs?", answer: "Convergent evolution" },
        { prompt: "Who disapproved Haeckel's embryological evidence?", answer: "Karl Ernst von Baer" },
      ],
      pyqExampleId: "922518b2-292e-4aa7-bb90-f7274a93d41b",
      traps: [
        {
          title: "The potato is a stem",
          body: "The potato is a modified stem, so it is homologous to other stem modifications such as the tendrils of Cucurbita, and analogous to the sweet potato, a root. The 2026 MCQ offered the reverse order as option (a).",
        },
        {
          title: "Homology goes with divergent",
          body: "Homologous organs come from divergent evolution and analogous organs from convergent evolution. Statement questions swap the two words.",
        },
        {
          title: "Flying does not make wings homologous",
          body: "A butterfly's wing and a bird's wing both fly but are built differently: analogous. Judge by structure and origin, never by use alone.",
        },
        {
          title: "Answer the side asked",
          body: "When the question says \"one example for each in animals\", give the forelimbs and the wings, not a plant pair. A difference table needs the same point on both sides, row by row.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabev-melanism",
      name: "Industrial melanism and evolution by human action",
      intuition:
        "Nature did not paint the moths. Both colours were already in the population; the soot only changed which colour the birds could see, and so which colour survived to breed.",
      definition:
        "- In England, a moth collection of the **1850s** (before industrialisation) had more **white-winged** moths than dark-winged (melanised) ones. A collection made after industrialisation, from the same area, had more **dark-winged** moths.\n" +
        "- The reason: **predators spot a moth against a contrasting background.** Before industrialisation a thick growth of almost white **lichen** covered the trees, so white moths hid and dark moths were picked out. Later, smoke and soot darkened the trunks, so the dark moths hid and the white ones were eaten.\n" +
        "- **Lichens** are **indicators of industrial pollution**: they will not grow in polluted areas.\n" +
        "- In rural areas without industry the count of melanic moths stayed low. In a mixed population the better adapted survive and increase, and **no variant is completely wiped out**.\n" +
        "- **Evolution by anthropogenic action** (caused by humans): excess use of **herbicides and pesticides** has selected **resistant weeds and pests**; antibiotics and drugs have selected **resistant microbes and cells**, in **months or years, not centuries**.\n" +
        "- These show evolution is **not directed**: it is a stochastic process based on chance events in nature and chance mutation in organisms.\n" +
        "- Human breeding of plants and animals (many breeds of dog that are still dogs) is another line of argument: if people can make new breeds in hundreds of years, nature could do the same in millions.",
      table: {
        columns: ["Example", "What humans changed", "What got selected"],
        rows: [
          { cells: ["Peppered moth in England", "Soot darkened tree trunks", "Dark-winged (melanised) moths"] },
          { cells: ["Weeds and pests", "Heavy use of herbicides and pesticides", "Resistant varieties"] },
          { cells: ["Microbes", "Use of antibiotics and drugs", "Resistant microbes, within months or years"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a village far from factories, an investigator counts peppered moths on lichen-covered trees. Which form will be common, and why?",
        steps: [
          "With no industry, there is no soot and the trunks keep their white lichen.",
          "Against that pale background predators pick out dark moths.",
          "So the white-winged moths survive and stay common; melanic moths stay few.",
        ],
        answer: "White-winged moths, because they are camouflaged on the lichen and dark moths are eaten",
      },
      practiceSet: [
        { prompt: "Why do moth populations show that no variant is wiped out completely?", answer: "Both colours remain in the population; selection only changes which colour is common" },
        { prompt: "Resistant mosquitoes appear within a few years of heavy insecticide spraying. What kind of evolution is this?", answer: "Evolution by anthropogenic (human) action" },
        { prompt: "Is evolution a directed process?", answer: "No. It is stochastic, based on chance events and chance mutation" },
      ],
      pyqExampleId: "1b6c8ef2-3c4f-4e81-bf8f-3a54c3ca9cb7",
      traps: [
        {
          title: "The moths did not turn dark",
          body: "No moth changed colour from the soot. Dark moths already existed; the darker trunks made predators eat the white ones, so the dark form increased.",
        },
        {
          title: "Lichen, not honey bee",
          body: "The natural indicator of industrial pollution is lichen, because it will not grow in polluted air. The 2024 word list placed it among honey bee, oxytocin and polyembryony.",
        },
        {
          title: "Anthropogenic means caused by people",
          body: "For anthropogenic examples write industrial melanism, herbicide and pesticide resistance, or antibiotic resistance. Darwin's finches are natural, not human-made, evolution.",
        },
      ],
    },
  ],
};
