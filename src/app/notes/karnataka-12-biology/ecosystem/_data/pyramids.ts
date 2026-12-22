import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EC_PYRAMIDS_NOTE: SubtopicNote = {
  subtopicName: "Ecological Pyramids",
  title: "Ecological Pyramids",
  oneLineDefinition:
    "An ecological pyramid stacks the trophic levels as bars, producers at the base and top consumers at the apex, measured by number, biomass or energy; only the energy pyramid can never be inverted.",
  whyItMatters:
    "4 questions, one in 2024, one in 2025 and two in 2026, every one a 3-mark answer asking you to construct or sketch a pyramid: an upright pyramid of biomass twice (2024 and 2026), a pyramid of numbers in a grassland (2026), and an inverted pyramid of numbers from given counts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabec-pyrnumbers",
      name: "Pyramid of numbers: upright and inverted",
      intuition:
        "Count the living things at each feeding level. Usually there are many plants, fewer plant eaters and very few top hunters, unless one huge plant feeds a crowd.",
      definition:
        "- An **ecological pyramid** shows the relationship between trophic levels in terms of **number, biomass or energy**. The **base** is the **producers** (first trophic level) and the **apex** the **tertiary or top level consumer**.\n" +
        "- The count must include **all organisms** at a trophic level. Counting only a few individuals gives a wrong picture.\n" +
        "- In a **grassland** the pyramid of numbers is **upright**: nearly 6 million plants support only three top carnivores.\n" +
        "- A **big tree** fed on by many insects, which feed small birds, which feed larger birds, gives a pyramid of numbers that is **not upright**: the producer bar is a single tree, so it is narrower than the insect bar above it.\n" +
        "- **How to draw it for 3 marks:** stacked horizontal bars, one per trophic level, each bar's width matching its count; label each bar PP (primary producer), PC (primary consumer), SC (secondary consumer), TC (tertiary consumer), write the count beside it, and title it 'Pyramid of numbers' with the ecosystem named.",
      table: {
        columns: ["Ecosystem", "Shape", "Why"],
        rows: [
          {
            cells: ["Grassland", "Upright", "Grasses outnumber grasshoppers, which outnumber frogs, which outnumber hawks"],
            noteAmber: "Board 2026 (Exam 2) asked you to sketch and label this pyramid.",
            pyqExampleId: "097ccd9c-143d-4a28-a8ae-7faf8048a34a",
          },
          {
            cells: ["A big tree and the animals on it", "Inverted at the base", "A few large producers support many small herbivores"],
            noteAmber: "Board 2025 gave fewer producers than primary consumers and asked for the pyramid: draw it inverted.",
            pyqExampleId: "9a4947b0-ca7a-45e3-9c22-7a68f9260f2e",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "One banyan tree supports 2,500 caterpillars, which feed 60 small birds, which feed 5 hawks. Describe the shape of the pyramid of numbers.",
        steps: [
          "Producer bar: 1 tree, the narrowest bar at the base.",
          "Primary consumer bar: 2,500 caterpillars, the widest bar, just above the base.",
          "Then 60 small birds and 5 hawks, each bar narrower going up.",
          "The base is narrower than the level above it, so the pyramid of numbers is not upright.",
        ],
        answer: "Not upright: a narrow tree bar under a broad caterpillar bar, then narrowing to the hawks",
      },
      practiceSet: [
        { prompt: "Which trophic level forms the base of every ecological pyramid?", answer: "The producers, the first trophic level" },
        { prompt: "In a grassland pyramid of numbers, which trophic level has the fewest individuals?", answer: "The tertiary (top) consumers" },
      ],
      pyqExampleId: "097ccd9c-143d-4a28-a8ae-7faf8048a34a",
      traps: [
        {
          title: "An unlabelled sketch loses marks",
          body: "In a 3-mark sketch the shape, the labels and the values each carry marks. Label every bar from PP at the base to TC at the top; bars alone are not enough.",
        },
        {
          title: "Read the counts before drawing",
          body: "When a question gives fewer producers than primary consumers, the producer bar must be drawn narrower. Drawing the usual upright shape from habit loses the question.",
        },
        {
          title: "Count every organism at a level",
          body: "A pyramid must include all the organisms at a trophic level. A few chosen individuals give a false shape.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabec-pyrbiomass",
      name: "Pyramid of biomass on land and in the sea",
      intuition:
        "Weigh the living matter at each feeding level. On land the plants are heavy and plentiful; in the sea the tiny plankton are eaten so fast that at any moment they weigh less than the animals feeding on them.",
      definition:
        "- Each trophic level has a certain mass of living material at a particular time, called the **standing crop**. It is measured as the mass of living organisms (**biomass**) or the number in a unit area.\n" +
        "- Biomass is expressed as **fresh or dry weight**; **dry weight** is the more accurate measure.\n" +
        "- In a **terrestrial ecosystem** the pyramid of biomass is **upright**, with a sharp decrease in biomass at higher trophic levels.\n" +
        "- In the **sea** the pyramid of biomass is **generally inverted**, because the biomass of fishes far exceeds that of phytoplankton: a small standing crop of phytoplankton supports a large standing crop of zooplankton.\n" +
        "- **How to draw it for 3 marks:** stacked bars from PP at the base to TC at the top, a value beside each bar in **kg m⁻²** (dry weight), values falling going up for land, and a title naming the ecosystem.",
      table: {
        columns: ["Ecosystem", "Pyramid of biomass", "Reason"],
        rows: [
          {
            cells: ["Terrestrial, such as a grassland or forest", "Upright", "Producers have far more biomass than herbivores, and herbivores more than carnivores"],
            noteAmber: "Board 2024 asked you to construct, and 2026 (Exam 1) to sketch and label, this upright pyramid.",
            pyqExampleId: "3996bcb5-a6f5-40b4-ac65-f1fae866ccb1",
          },
          { cells: ["Sea", "Generally inverted", "A small standing crop of phytoplankton supports a large standing crop of zooplankton and fishes"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Dry weights in a meadow, per square metre: grasses 620 g, grasshoppers and rabbits 48 g, frogs and snakes 6 g, hawks 0.8 g. Name the pyramid and its shape.",
        steps: [
          "The values are masses of living matter, so this is a pyramid of biomass.",
          "Going up: 620 g, then 48 g, then 6 g, then 0.8 g. Each bar is smaller than the one below.",
          "The base is the widest bar, so the pyramid is upright, as expected on land.",
        ],
        answer: "An upright pyramid of biomass",
      },
      practiceSet: [
        { prompt: "Where is the pyramid of biomass generally inverted?", answer: "In the sea" },
        { prompt: "Which measure of biomass is more accurate, fresh weight or dry weight?", answer: "Dry weight" },
      ],
      pyqExampleId: "3996bcb5-a6f5-40b4-ac65-f1fae866ccb1",
      traps: [
        {
          title: "A biomass value needs its unit",
          body: "A biomass bar with a bare number is incomplete. Write the unit, such as kg m⁻² of dry weight, beside every value.",
        },
        {
          title: "Inverted biomass belongs to the sea",
          body: "Do not draw an inverted biomass pyramid for a terrestrial ecosystem. On land it is upright; it is the sea where it is generally inverted.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kabec-pyrenergy",
      name: "Pyramid of energy and the 10 per cent law",
      intuition:
        "At every step up the food chain, most of the energy is lost as heat. The bars can only get narrower, so this pyramid can never stand on its head.",
      definition:
        "- The **pyramid of energy is always upright** and can **never be inverted**, because some energy is always **lost as heat** when it flows from one trophic level to the next.\n" +
        "- Each bar shows the energy present at a trophic level **in a given time or annually per unit area**.\n" +
        "- By the **10 per cent law**, only about 10 per cent of the energy is passed on to each trophic level from the level below it.\n" +
        "- In an ideal pyramid of energy, the primary producers convert only **1 per cent** of the energy in the sunlight available to them into NPP.\n" +
        "- **Limits of all ecological pyramids:** they do not take into account a species belonging to two or more trophic levels; they assume a simple food chain and do not accommodate a food web; and saprophytes are given no place in them.",
      formula: {
        label: "Energy at the next trophic level by the 10 per cent law",
        latex: "E_{n+1}=\\dfrac{10}{100}\\times E_{n}",
        symbols: [
          { symbol: "\\(E_{n}\\)", meaning: "Energy held at one trophic level" },
          { symbol: "\\(E_{n+1}\\)", meaning: "Energy passed on to the level just above it" },
        ],
      },
      authoredExample: {
        prompt:
          "The producers of a pond hold 15,000 kJ per square metre per year. Using the 10 per cent law, find the energy at the next three trophic levels and say whether this pyramid can be inverted.",
        steps: [
          "Primary consumers: \\(\\dfrac{10}{100}\\times 15000=1500\\) kJ.",
          "Secondary consumers: \\(\\dfrac{10}{100}\\times 1500=150\\) kJ.",
          "Tertiary consumers: \\(\\dfrac{10}{100}\\times 150=15\\) kJ.",
          "Energy falls at every step because some is lost as heat, so the bars narrow upward.",
        ],
        answer: "1,500 kJ, 150 kJ and 15 kJ per square metre per year; the pyramid is upright and can never be inverted",
      },
      selfCheckExample: {
        prompt: "The herbivores of a field hold 640 J. Using the 10 per cent law, how much energy did the producers below them hold, and how much reaches the carnivores that eat the herbivores?",
        steps: [
          "Herbivores get 10 per cent of the producers' energy, so producers hold \\(640\\times 10=6400\\) J.",
          "Carnivores get 10 per cent of the herbivores' energy: \\(\\dfrac{10}{100}\\times 640=64\\) J.",
        ],
        answer: "Producers 6,400 J; carnivores 64 J",
      },
      practiceSet: [
        {
          prompt: "A hawk at the fourth trophic level receives 2 kJ. By the 10 per cent law, how much energy did the producers hold?",
          answer: "2,000 kJ, since 2 kJ is 10 per cent of 10 per cent of 10 per cent of the producers' energy",
        },
        {
          prompt: "Why are saprophytes a limitation of ecological pyramids?",
          answer: "They play a vital role in the ecosystem but are given no place in the pyramids",
        },
      ],
      traps: [
        {
          title: "Only the energy pyramid is never inverted",
          body: "Number and biomass pyramids can be inverted (a big tree, the sea). Energy is lost as heat at each step, so the energy pyramid is always upright.",
        },
        {
          title: "1 per cent and 10 per cent are different facts",
          body: "Producers turn about 1 per cent of the available sunlight into NPP. The 10 per cent law is about energy passed from one trophic level to the next.",
        },
      ],
    },
  ],
};
