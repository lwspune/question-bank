import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EO_PRODUCTS_NOTE: SubtopicNote = {
  subtopicName: "Excretion and Excretory Products",
  title: "Excretion and Excretory Products",
  oneLineDefinition:
    "Which animals give out ammonia, urea, uric acid or guanine, how the liver makes urea and uric acid, and the excretory structures from flatworms to crustaceans.",
  whyItMatters:
    "11 questions: two from the 2025 shifts and nine from 2026. Five ask which animals are ammonotelic, ureotelic, uricotelic or guanotelic, among them the tadpole against the adult frog. Four ask about the pathways in the liver: where the ornithine cycle runs, how many ATP it spends and how birds make uric acid. Two match animal groups with their excretory structures.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeopr-modes",
      name: "Ammonotelic, ureotelic, uricotelic and guanotelic animals",
      intuition:
        "Breaking down amino acids leaves ammonia, a poison. How an animal gets rid of it depends on how much water it can spend. A fish in a pond can let ammonia wash away. A bird on land, or a chick inside an egg, cannot, so it turns ammonia into uric acid that leaves almost dry.",
      definition:
        "Animals are named by the main nitrogenous waste they excrete:\n" +
        "- **Ammonotelic:** ammonia. It is the **most toxic** and very soluble, so it needs **a lot of water** and leaves by diffusion into the surrounding water.\n" +
        "- **Ureotelic:** urea. It is **less toxic** and soluble in water, so it needs a moderate amount of water.\n" +
        "- **Uricotelic:** uric acid. It is the **least toxic** of the three and nearly insoluble, so it leaves as a paste or pellets with **very little water**.\n" +
        "- **Guanotelic:** guanine, given out by **spiders and scorpions**.\n\n" +
        "The habitat decides the mode. Water dwellers spend water freely; land animals save it. A frog shows both: the **tadpole lives in water and is ammonotelic**, and the **adult frog is ureotelic**.",
      table: {
        columns: ["Mode", "Waste", "Animals the papers name"],
        rows: [
          { cells: ["Ammonotelic", "Ammonia", "Aquatic invertebrates, bony fishes, larval amphibians (tadpoles)"] },
          { cells: ["Ureotelic", "Urea", "Cartilaginous fishes (sharks, rays), adult amphibians, many aquatic reptiles, mammals"] },
          { cells: ["Uricotelic", "Uric acid", "Birds, land snails, insects, land reptiles"] },
          { cells: ["Guanotelic", "Guanine", "Spiders and scorpions"] },
        ],
      },
      pyqExampleId: "e3197c62-69b6-40fd-a1b3-6c59291f732e",
      selfCheckExample: {
        prompt: "A whale and a tadpole both live in water. Which of them is ammonotelic, and why is the other not?",
        steps: [
          "The tadpole is a larval amphibian. It lives in water and lets ammonia diffuse away, so it is ammonotelic.",
          "The whale is a mammal. All mammals, aquatic ones included, make urea in the liver, so it is ureotelic.",
        ],
        answer: "The tadpole is ammonotelic; the whale, a mammal, is ureotelic.",
      },
      practiceSet: [
        { prompt: "Which nitrogenous waste is the least toxic and leaves with the least water?", answer: "Uric acid" },
        { prompt: "A shark and a rohu fish both live in water. Which one is ureotelic?", answer: "The shark, a cartilaginous fish; the rohu, a bony fish, is ammonotelic" },
        { prompt: "What waste do scorpions mainly excrete?", answer: "Guanine (they are guanotelic)" },
        { prompt: "Name the excretory mode of a land snail.", answer: "Uricotelic" },
      ],
      traps: [
        {
          title: "Two kinds of fish, two modes",
          body: "**Bony fishes** are **ammonotelic**, but **cartilaginous fishes (sharks and rays)** are **ureotelic**. An option that puts sharks with ammonia, or bony fishes with urea, is wrong.",
        },
        {
          title: "Land snails are not like aquatic molluscs",
          body: "A hurried student pairs land snails with ammonia because snails are molluscs. **Land snails are uricotelic**, like birds and insects.",
        },
        {
          title: "Spiders give out guanine",
          body: "Spiders and scorpions are **guanotelic**, not uricotelic. In a match the column, guanine goes with them alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeopr-urea",
      name: "Urea and uric acid: the ornithine cycle and the inosinic acid pathway",
      intuition:
        "Ammonia is made in every cell, but it is changed into a safer waste in one place: the liver. The liver hands the urea or uric acid to the blood, and the kidneys then throw it out. So the factory is the liver and the exit is the kidney.",
      definition:
        "**Urea** is made in the **liver** by the **ornithine cycle**, also called the **Krebs-Henseleit cycle**, after the two scientists who worked it out. In outline:\n" +
        "- Ammonia and carbon dioxide join **ornithine** to form **citrulline**.\n" +
        "- Citrulline takes up a second amino group and becomes **arginine**.\n" +
        "- The enzyme **arginase** splits arginine into **urea** and ornithine, and the ornithine starts the cycle again.\n" +
        "- **Three ATP** are used for every molecule of urea made.\n\n" +
        "Urea is **less toxic than ammonia and soluble in water**. It goes from the liver into the blood and is removed by the kidneys.\n\n" +
        "In **birds**, ammonia is converted into **uric acid in the liver** by the **inosinic acid pathway**, and the uric acid is excreted through the kidney.",
      table: {
        columns: ["Question the papers ask", "Answer"],
        rows: [
          { cells: ["Organ where urea is made", "Liver (not the kidney)"] },
          { cells: ["Other name of the ornithine cycle", "Krebs-Henseleit cycle"] },
          { cells: ["Enzyme that releases urea", "Arginase, acting on arginine"] },
          { cells: ["ATP used per urea molecule", "Three"] },
          { cells: ["Uric acid in birds", "Made in the liver by the inosinic acid pathway"] },
        ],
      },
      pyqExampleId: "529d15c8-5211-45eb-9f69-438535a4b9b6",
      selfCheckExample: {
        prompt: "Put these in the order the ornithine cycle forms them: arginine, citrulline, urea.",
        steps: [
          "Ornithine first combines with ammonia and carbon dioxide, giving citrulline.",
          "Citrulline gains another amino group and becomes arginine.",
          "Arginase splits arginine, releasing urea and giving back ornithine.",
        ],
        answer: "Citrulline, then arginine, then urea.",
      },
      practiceSet: [
        { prompt: "Which enzyme splits arginine to release urea?", answer: "Arginase" },
        { prompt: "Which compound is given back at the end of the cycle, ready to start it again?", answer: "Ornithine" },
        { prompt: "In which organ do birds turn ammonia into uric acid?", answer: "The liver" },
        { prompt: "By which pathway do birds form uric acid?", answer: "The inosinic acid pathway" },
      ],
      traps: [
        {
          title: "The kidney removes urea; it does not make it",
          body: "Because urea leaves in urine, a hurried student picks **kidney**. The ornithine cycle runs in the **liver**; the kidney only filters urea out of the blood.",
        },
        {
          title: "Uric acid needs its own pathway",
          body: "Birds do not use the urea cycle or the Krebs cycle to make uric acid. They use the **inosinic acid pathway**, in the **liver**, not the pancreas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeopr-organs",
      name: "Excretory structures across the animal kingdom",
      intuition:
        "The simplest animals need no special organ: every cell touches water and waste just diffuses out. Once a body has a front, a back and two matching sides, it grows proper tubes to collect waste, and each group has its own named tube.",
      definition:
        "- **Protozoans** such as Amoeba and Paramecium have **contractile vacuoles**, which mainly pump out extra water.\n" +
        "- **Sponges and cnidarians** have no excretory organs: wastes **diffuse** out through the body surface.\n" +
        "- **True excretory organs** are found in **bilaterally symmetrical** animals.\n" +
        "- **Protonephridia** with **flame cells** occur mostly in animals with **no true body cavity**, such as **Platyhelminthes** (flatworms).\n" +
        "- **Metanephridia** (nephridia) are found in annelids such as the **earthworm**.\n" +
        "- **Malpighian tubules**, a set of blind ended tubules, are found in **insects** such as ants and cockroaches.\n" +
        "- **Green glands** (antennal glands) are found in **crustaceans** such as the prawn.\n" +
        "- **Echinoderms** have **no specialised excretory organs**.\n" +
        "- **Vertebrates** have **kidneys**.",
      table: {
        columns: ["Structure", "Animal group", "Example"],
        rows: [
          { cells: ["Protonephridia (flame cells)", "Platyhelminthes", "Planaria, tapeworm"] },
          { cells: ["Metanephridia", "Annelids", "Earthworm"] },
          { cells: ["Malpighian tubules", "Insects", "Cockroach, ant"] },
          { cells: ["Green glands", "Crustaceans", "Prawn"] },
          { cells: ["Kidneys", "Vertebrates", "Frog, human"] },
        ],
      },
      pyqExampleId: "6caa9eb9-99ff-4385-82cb-0fa9247f97df",
      selfCheckExample: {
        prompt: "A statement says: echinoderms excrete through green glands. Correct it.",
        steps: [
          "Green glands are the excretory organs of crustaceans such as the prawn.",
          "Echinoderms have no specialised excretory organs.",
        ],
        answer: "Green glands belong to crustaceans; echinoderms have no special excretory organs.",
      },
      practiceSet: [
        { prompt: "Which cells are found in protonephridia?", answer: "Flame cells" },
        { prompt: "In which kind of animals are true excretory organs first found: radially or bilaterally symmetrical?", answer: "Bilaterally symmetrical animals" },
        { prompt: "How do sponges get rid of their wastes?", answer: "By diffusion through the body surface; they have no excretory organs" },
        { prompt: "What are the excretory organs of a cockroach called?", answer: "Malpighian tubules" },
      ],
      traps: [
        {
          title: "Sponges have no contractile vacuoles for waste",
          body: "Contractile vacuoles belong to **protozoans**. In **sponges** wastes simply **diffuse** out, so a statement giving sponges contractile vacuoles is false.",
        },
        {
          title: "Earthworm and flatworm do not share a tube",
          body: "Both are worms, but the **flatworm** has **protonephridia** and the **earthworm** has **metanephridia**. A match that swaps them is the usual distractor.",
        },
      ],
    },
  ],
};
