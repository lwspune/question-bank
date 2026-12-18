import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_HE_THEORIES_NOTE: SubtopicNote = {
  subtopicName: "Evolution and its Theories",
  title: "Evolution, Darwin, Lamarck and Human Evolution",
  oneLineDefinition:
    "Evolution is the gradual change in living organisms over a long duration; Darwin explained it by natural selection, Lamarck by the use and disuse of organs, and the book traces man's own journey over the last 7 crore years.",
  whyItMatters:
    "13 questions, six of them from board papers, one or more every year from 2022 to 2026: the objections to Darwin's theory (2022), Darwin's theory of natural selection (2023), the meaning of evolution as an MCQ and a true or false item (2024, 2025), Lamarckism with two examples and the blank for Hugo de Vries's mutation principle (2026). Human evolution comes only from the textbook exercises.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2he-evolution",
      name: "What evolution means",
      intuition:
        "Life did not appear in its present forms. Over a very long time, small slow changes piled up, simple living things gave rise to complex ones, and new species formed.",
      definition:
        "- **Evolution** is the **gradual change** occurring in living organisms over a **long duration**. It is a very slow process through which organisms develop.\n" +
        "- The book gives two more definitions: the **formation of new species** due to changes in specific characters over several generations, as a response to **natural selection**; and the **progressive development** of plants and animals from ancestors with different structure and function.\n" +
        "- The study of evolution covers all changes, from **stars and planets** in space to the **biosphere** on the Earth.\n" +
        "- Of the theories about the origin of life, the theory of **gradual development of living organisms** is accepted.\n" +
        "- **Theory of evolution:** the first living material (**protoplasm**) formed in the **ocean**; then a **unicellular** organism; slow, gradual changes gave larger and more complex organisms, over **at most 300 crore years**. The changes were all round and multi-dimensional, so many kinds of organisms evolved.",
      table: {
        columns: ["Idea", "What the book says"],
        rows: [
          {
            cells: ["Evolution", "Gradual change in living organisms over a long duration"],
            pyqExampleId: "e58a06b4-5ec7-4fb6-a922-56f515b4f11f",
            noteAmber: "Board 2025: true or false, and the answer is True.",
          },
          { cells: ["Evolution, as natural selection", "Formation of new species due to changes in characters over several generations"] },
          { cells: ["Accepted theory", "Gradual development of living organisms"] },
          { cells: ["Start of life", "Protoplasm formed in the ocean, then unicellular organisms"] },
          { cells: ["Time taken", "At most 300 crore years"] },
          {
            cells: ["Sudden changes", "Explained by the mutation theory of Hugo de Vries (1901)"],
            pyqExampleId: "7e53e64a-300c-4a39-a74e-920aca31adfa",
            noteAmber: "Board 2026 MCQ: the blank is Mutation.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "State the theory of evolution in brief.",
        steps: [
          "The first living material, protoplasm, was formed in the ocean.",
          "In due course a unicellular organism was formed.",
          "Slow, gradual changes in unicellular organisms gave larger and more complex organisms.",
          "These changes took at most 300 crore years and led to many kinds of organisms.",
        ],
        answer: "Life began as protoplasm in the ocean and changed slowly from unicellular to complex organisms",
      },
      practiceSet: [
        { prompt: "Which theory about the origin of life is accepted?", answer: "The theory of gradual development of living organisms" },
        { prompt: "Where was the first living material formed, according to the theory of evolution?", answer: "In the ocean (protoplasm)" },
        { prompt: "Besides living organisms, what else does the study of evolution include?", answer: "The changes in stars and planets in space, up to the biosphere on the Earth" },
      ],
      pyqExampleId: "680fdaa7-13e9-447e-888a-42bb154eb4ea",
      traps: [
        {
          title: "Evolution as a quick change",
          body: "Evolution is slow and gradual. 'Quick change' is the wrong option; the exercise word is gradual development.",
        },
        {
          title: "Mutation credited to Darwin",
          body: "The mutation theory that explained sudden changes is Hugo de Vries's (1901). Darwin's theory is natural selection.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-darwin",
      name: "Darwin's theory of natural selection",
      intuition:
        "More young are born than can survive, so they compete. Those with the right changes win and have young of their own. Over many generations, nature keeps choosing the fit, and new species appear.",
      definition:
        "- **Charles Robert Darwin (1809 to 1882)**, an English biologist, collected innumerable specimens of plants and animals and published the theory in his book **'Origin of Species'**. It preaches the **survival of the fittest**.\n" +
        "- All organisms **reproduce prolifically**.\n" +
        "- All organisms **compete** with each other in a life-threatening manner.\n" +
        "- Only those with the **modifications essential for winning** the competition survive.\n" +
        "- **Natural selection:** nature selects only those fit to live; the rest perish.\n" +
        "- The selected organisms reproduce and give rise to **new species** with their own characters.\n" +
        "- **Objections (board 2022):** natural selection is not the only factor responsible for evolution; Darwin did not explain useful and useless modifications; there is no explanation of slow changes and abrupt changes. Even so, his work is a milestone.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Book", "Origin of Species"] },
          { cells: ["Main idea", "Survival of the fittest through natural selection"] },
          { cells: ["Steps", "Prolific reproduction, life-threatening competition, survival of the fit, new species"] },
          {
            cells: ["Objection 1", "Natural selection is not the only factor responsible for evolution"],
            noteAmber: "Board 2022 asked for the objections: write these three.",
          },
          { cells: ["Objection 2", "No explanation of useful and useless modifications"] },
          { cells: ["Objection 3", "No explanation of slow changes and abrupt changes"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does 'survival of the fittest' mean in Darwin's theory?",
        steps: [
          "Organisms produce many young, who compete in a life-threatening way.",
          "Only those with the modifications needed to win survive; nature selects them.",
          "They alone reproduce and pass on their characters.",
        ],
        answer: "Only organisms fit for their surroundings survive and reproduce; the rest perish",
      },
      practiceSet: [
        { prompt: "In which book did Darwin publish his theory?", answer: "Origin of Species" },
        { prompt: "Give one objection raised against Darwin's theory.", answer: "Natural selection is not the only factor responsible for evolution" },
        { prompt: "What happens to the organisms that nature does not select?", answer: "They perish" },
      ],
      pyqExampleId: "5d75b033-ce5d-457e-b180-8c327f54f55b",
      traps: [
        {
          title: "Objections from another book",
          body: "The board marks the three objections the Balbharati book gives. Write those three, in its words, before anything else.",
        },
        {
          title: "Mixing Lamarck into Darwin",
          body: "Use and disuse of organs and the inheritance of acquired characters are Lamarck's ideas. Darwin's is natural selection.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-lamarck",
      name: "Lamarckism: use and disuse of organs",
      intuition:
        "Lamarck thought that what an animal does in its lifetime changes its body, and that the change is handed to its young. A part used a lot grows strong; a part left unused grows weak.",
      definition:
        "- **Jean-Baptiste Lamarck (1744 to 1829)**, a French naturalist, said the **activities of organisms** are responsible for their evolution.\n" +
        "- Morphological changes come from the **activity or laziness** of the organism: the principle of **use or disuse of organs**.\n" +
        "- A character **acquired** in the life span is passed to the next generation: the **theory of inheritance of acquired characters**, or **Lamarckism**.\n" +
        "- **Why it was rejected:** development by use and degeneration by disuse was accepted, but the passing on of such characters was rejected: many tests showed that changes brought about in us are not passed to the next generation.",
      table: {
        columns: ["Example", "Use or disuse", "Acquired character"],
        rows: [
          { cells: ["Giraffe", "Stretched its neck to browse leaves of tall plants for generations", "Very long neck"] },
          { cells: ["Ironsmith", "Frequent hammering", "Very strong shoulders"] },
          { cells: ["Ostrich and emu", "Wings not used", "Weak wings"] },
          { cells: ["Swan and duck", "Living in water", "Legs useful for swimming"] },
          {
            cells: ["Snakes", "Body modified for burrowing", "Lost their legs"],
            pyqExampleId: "4ddd0725-27ab-4ece-92e5-dfe6aa0f240e",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why was Lamarck's theory rejected?",
        steps: [
          "His idea that use develops an organ and disuse weakens it was accepted.",
          "His idea that such acquired changes pass to the next generation was tested many times.",
          "Changes brought about in a body were not passed to the young.",
        ],
        answer: "Acquired characters are not passed to the next generation",
      },
      practiceSet: [
        { prompt: "What is the other name of Lamarckism?", answer: "The theory of inheritance of acquired characters" },
        { prompt: "Name the principle Lamarck gave for changes in organs.", answer: "Use or disuse of organs" },
        { prompt: "Which part of Lamarck's theory was accepted?", answer: "That organs develop with use and degenerate with disuse" },
      ],
      pyqExampleId: "02ae86f0-1df3-4d7f-aa1a-120ea12ce9f4",
      traps: [
        {
          title: "Examples without the principle",
          body: "Naming the giraffe earns little unless you say how: use of the neck lengthened it, and the long neck was passed on. Give use or disuse, then inheritance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-human",
      name: "Human evolution",
      intuition:
        "Read it like a family history told backwards: from lemur-like ancestors, to tail-less apes, to apes that stood up and freed their hands, to the wise man who farmed, wrote and built cities.",
      definition:
        "- The story starts when the **last dinosaurs disappeared, about 7 crore years ago**, and monkey-like animals evolved from ancestors similar to modern **lemurs**.\n" +
        "- Some ape-like animals reached **South and North-East Asia** and became the **gibbon and orang-utan**; those that stayed in **Africa** gave the **gorilla and chimpanzee**.\n" +
        "- As forests declined in a dry climate, apes lived on land. Their **pelvic girdle** changed so they **stood erect** in grasslands, and their **hands became free**.\n" +
        "- The first record of a human-like animal is **Ramapithecus**, from **North India and East Africa**.\n" +
        "- **Neanderthal man** can be called the first example of wise man (**Homo sapiens**); upright man discovered **fire** while its brain developed.",
      table: {
        columns: ["About how long ago", "What happened"],
        rows: [
          { cells: ["7 crore years", "Last dinosaurs disappeared; monkey-like animals evolved from lemur-like ancestors"] },
          { cells: ["4 crore years", "Monkey-like animals of Africa lost their tail; bigger brain, better hands: ape-like animals"] },
          { cells: ["2.5 crore years", "Gorilla and chimpanzee evolved in Africa"] },
          { cells: ["2 crore years", "First human-like animals with erect posture, using their hands"] },
          { cells: ["40 lakh years", "A larger, more intelligent ape of South Africa"] },
          { cells: ["20 lakh years", "Morphology of the genus Homo: skilled human"] },
          { cells: ["15 lakh years", "Human walking with erect posture, perhaps in China and Indonesia"] },
          { cells: ["50 thousand years", "Cro-Magnon man; brain fit for the wise man (Homo sapiens)"] },
          { cells: ["10 thousand years", "Agriculture, cattle herds and cities"] },
          { cells: ["5000 years", "Art of writing invented; history begins"] },
          { cells: ["400 and 200 years", "Modern sciences emerged; industrial society established"] },
        ],
      },
      selfCheckExample: {
        prompt: "When did the first human-like animals with erect posture evolve, and what made standing erect possible?",
        steps: [
          "Forests declined because of a dry climate, so apes began to live on land.",
          "Their pelvic girdle developed so they could stand erect in grasslands.",
          "Their hands became free for use at any time. This happened about 2 crore years ago.",
        ],
        answer: "About 2 crore years ago, through a change in the pelvic girdle",
      },
      practiceSet: [
        { prompt: "Which apes evolved from the ape-like animals that reached South and North-East Asia?", answer: "Gibbon and orang-utan" },
        { prompt: "Which is the first record of a human-like animal, and where was it found?", answer: "Ramapithecus, from North India and East Africa" },
        { prompt: "About how long ago was the art of writing invented?", answer: "About 5000 years ago" },
      ],
      pyqExampleId: "d2f41ecd-3476-4bd6-8fb8-3a8b1dff6e4c",
      traps: [
        {
          title: "Mixing up the Asian and African apes",
          body: "Gibbon and orang-utan evolved in Asia; gorilla and chimpanzee in Africa.",
        },
        {
          title: "Dates in the wrong unit",
          body: "The early stages are counted in crore years, the later ones in lakh and thousand years. Copy the unit with the number.",
        },
      ],
    },
  ],
};
