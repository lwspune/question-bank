import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_RADIATION_NOTE: SubtopicNote = {
  subtopicName: "Adaptive Radiation",
  title: "Adaptive Radiation",
  oneLineDefinition:
    "Adaptive radiation is the evolution of different species in one geographical area from a single point, spreading into different habitats: Darwin's finches and Australian marsupials are the examples.",
  whyItMatters:
    "12 questions, 10 of them from board papers: three in 2023, five in 2025 and two in 2026. The board asks you to define adaptive radiation with an example, to recall Darwin's observations on the Galapagos finches, to pair Australian marsupials with their look-alike placental mammals, and to say whether human evolution is adaptive radiation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-finches",
      name: "Darwin's finches and adaptive radiation",
      intuition:
        "One kind of seed-eating finch reached an island. Its descendants spread into every food niche on offer, and their beaks changed to suit each one.",
      definition:
        "- On the **Galapagos Islands** Darwin observed small black birds, later called **Darwin's finches**. There were many varieties of finches on the same island, and he conjectured all evolved **on the island itself**.\n" +
        "- From the **original seed-eating** features, many other forms with **altered beaks** arose, enabling them to become **insectivorous** and **vegetarian** finches.\n" +
        "- **Adaptive radiation**: the evolution of different species in a given geographical area **starting from a point** and literally **radiating to other areas** of geography (habitats).\n" +
        "- Darwin's finches are one of the best examples; **Australian marsupials** are another.",
      table: {
        columns: ["Example", "Ancestor", "What radiated"],
        rows: [
          { cells: ["Darwin's finches, Galapagos", "Seed-eating finch", "Insectivorous and vegetarian finches with altered beaks"] },
          {
            cells: ["Australian marsupials", "One ancestral stock", "Many different marsupials within Australia"],
            pyqExampleId: "fa164e62-d5f3-4524-beca-9112e4348056",
            noteAmber: "NCERT exercise: describe one example of adaptive radiation.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A lizard species reaches an empty island chain and in time gives rise to tree-living, ground-living and rock-living species. What is this called, and why?",
        steps: [
          "Several species have evolved from one starting point in one geographical area.",
          "They have spread into different habitats.",
        ],
        answer: "Adaptive radiation: different species evolving from one point and radiating into different habitats of the area",
      },
      practiceSet: [
        { prompt: "On which islands did Darwin study finches?", answer: "The Galapagos Islands" },
        { prompt: "What kinds of finches arose from the original form?", answer: "Insectivorous and vegetarian finches" },
      ],
      pyqExampleId: "7323802b-ca37-4c21-a1f0-0873fbd2f4ba",
      traps: [
        {
          title: "Seed-eater was the ancestor",
          body: "The original finch was seed-eating. Insect-eating and vegetarian forms came later.",
        },
        {
          title: "One area, one starting point",
          body: "Adaptive radiation is spreading from one point within one geographical area into many habitats. Unrelated groups looking alike is convergence, not radiation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbev-marsupials",
      name: "Australian marsupials and placental look-alikes",
      intuition:
        "In isolated Australia, pouched mammals filled the jobs that placental mammals did elsewhere. A marsupial wolf hunts like a wolf, a numbat eats ants like an anteater, so they came to look alike without being close kin.",
      definition:
        "- A number of marsupials, each different from the other, evolved from an **ancestral stock** within the **Australian island continent**.\n" +
        "- When more than one adaptive radiation appears to have occurred in an isolated geographical area (representing different habitats), one can call this **convergent evolution**.\n" +
        "- **Placental mammals** in Australia also show adaptive radiation; each looks **similar** to a corresponding marsupial, e.g., **placental wolf** and **Tasmanian wolf** (marsupial).\n" +
        "- Pairs shown in NCERT's figure: mole and marsupial mole; anteater and numbat; mouse and marsupial mouse; lemur and spotted cuscus; flying squirrel and flying phalanger; bobcat and Tasmanian tiger cat; wolf and Tasmanian wolf.",
      table: {
        columns: ["Placental mammal", "Look-alike Australian marsupial"],
        rows: [
          { cells: ["Wolf", "Tasmanian wolf"] },
          { cells: ["Anteater", "Numbat (anteater)"] },
          {
            cells: ["Lemur", "Spotted cuscus"],
            pyqExampleId: "98d63015-5fe5-4c57-b0e6-029dc55e99e1",
            noteAmber: "Board 2025: a correct placental and marsupial pair.",
          },
          { cells: ["Flying squirrel", "Flying phalanger"] },
          { cells: ["Bobcat", "Tasmanian tiger cat"] },
          { cells: ["Mole", "Marsupial mole"] },
          { cells: ["Mouse", "Marsupial mouse"] },
        ],
      },
      selfCheckExample: {
        prompt: "Australian marsupials and placental mammals evolved separately. Why do pairs such as the marsupial mole and the placental mole look alike, and what is this called?",
        steps: [
          "Each line adapted to a similar habitat and way of life, so similar features were selected.",
          "Unrelated animals that look alike because of similar habitats show convergent evolution.",
        ],
        answer: "They adapted to similar habitats: convergent evolution",
      },
      practiceSet: [
        { prompt: "Which marsupial resembles the placental wolf?", answer: "The Tasmanian wolf" },
        { prompt: "Which marsupial resembles the bobcat?", answer: "The Tasmanian tiger cat" },
      ],
      pyqExampleId: "723bbc96-41ad-4561-b589-2dbb4e14a1ad",
      traps: [
        {
          title: "Keep the columns straight",
          body: "Lemur, anteater and bobcat are placental; spotted cuscus, numbat and Tasmanian tiger cat are marsupial. Options put a placental name in the marsupial column.",
        },
      ],
    },
  ],
};
