import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EV_THEORY_NOTE: SubtopicNote = {
  subtopicName: "Evolution of Life Forms: A Theory",
  title: "Evolution of Life Forms: A Theory",
  oneLineDefinition:
    "Against the theory of special creation, Darwin argued from his voyage on H.M.S. Beagle that life forms changed slowly, with nature selecting those of higher reproductive fitness.",
  whyItMatters:
    "1 question, a match the column in the 2025 MP Board paper. Only one of its five pairs is from this chapter: Darwin goes with the Galapagos Islands. The other pairs test chapters on reproduction, microbes, biotechnology and ecosystems.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbev-darwin",
      name: "Special creation against Darwin's view",
      intuition:
        "Special creation says the living world was made once and never changes. Darwin looked at living animals, at fossils of animals now gone, and at how much they resembled each other, and saw a slow story of change instead.",
      definition:
        "- **Theory of special creation** (from religious writing) makes three claims: every species was created **as it is now**; the variety of life has **always been the same** and will stay so; and the earth is about **4000 years** old. These ideas were challenged in the nineteenth century.\n" +
        "- **Charles Darwin** sailed round the world on the ship **H.M.S. Beagle**. He concluded that living forms resemble one another, and also resemble forms that lived **millions of years** ago, many of which are now **extinct**.\n" +
        "- New forms arose and old ones died out at different times, so life forms evolved **gradually**.\n" +
        "- Every population has **built-in variation**. Individuals whose characters suit the climate, food and other conditions better **outbreed** the rest.\n" +
        "- **Fitness**, for Darwin, means only **reproductive fitness**: the fitter ones leave **more progeny**. Nature selects them, which he called **natural selection**, the mechanism of evolution.\n" +
        "- **Alfred Wallace**, a naturalist in the **Malay Archipelago**, reached similar conclusions at about the same time.\n" +
        "- On his voyage Darwin also visited the **Galapagos Islands**, home of **Darwin's finches**.\n" +
        "- The conclusion: the earth is not thousands but **billions of years** old, and its geological history matches its biological history.",
      table: {
        columns: ["Point", "Special creation", "Darwin"],
        rows: [
          { cells: ["Origin of species", "Created as they are today", "Arose by gradual change from earlier forms"] },
          { cells: ["Diversity over time", "Always the same", "Changes, with extinctions and new forms"] },
          { cells: ["Age of the earth", "About 4000 years", "Billions of years"] },
          { cells: ["Cause of change", "No change is thought to happen", "Natural selection of the reproductively fitter"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A strong deer that lives long but leaves no young, and a smaller deer that rears five fawns: which is fitter in Darwin's sense, and why?",
        steps: [
          "Darwin's fitness is reproductive fitness only.",
          "Strength and a long life count for nothing if no progeny are left.",
          "The smaller deer leaves more progeny, so it is fitter.",
        ],
        answer: "The smaller deer, because fitness means leaving more progeny",
      },
      practiceSet: [
        { prompt: "Name the ship on which Charles Darwin sailed round the world.", answer: "H.M.S. Beagle" },
        { prompt: "Where did Alfred Wallace work when he reached ideas like Darwin's?", answer: "The Malay Archipelago" },
        { prompt: "According to special creation, how old is the earth?", answer: "About 4000 years" },
        { prompt: "What did Darwin call the mechanism by which the fitter leave more progeny?", answer: "Natural selection" },
      ],
      pyqExampleId: "a8e6c42b-31ee-4f6a-8e65-00a221d96b5c",
      traps: [
        {
          title: "Fitness is not strength",
          body: "In Darwin's sense fitness means reproductive fitness: leaving more offspring. Writing \"the strongest survive\" without the word progeny misses the point.",
        },
        {
          title: "Darwin goes with the Galapagos",
          body: "In a match the column, Darwin pairs with the Galapagos Islands, where he saw the finches. The Malay Archipelago belongs to Wallace.",
        },
        {
          title: "Special creation has three claims",
          body: "A short note on special creation needs all three: species made as they are, diversity never changing, and an earth about 4000 years old.",
        },
      ],
    },
  ],
};
