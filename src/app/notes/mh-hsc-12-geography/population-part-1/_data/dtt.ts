import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P1_DTT_NOTE: SubtopicNote = {
  subtopicName: "Demographic Transition Theory",
  title: "Demographic Transition Theory: The Five Stages",
  oneLineDefinition:
    "How a country's birth and death rates change as it develops, the five stages of the demographic transition graph and the countries the book places in each.",
  whyItMatters:
    "Twenty-four questions, six from board papers: explain the theory (2026), draw stages 1 and 2 (2024), distinguish stage 1 from stage 5 (2025), a stage 3 country and a population explosion chain (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp1-dtt-graph",
      name: "Reading and drawing the demographic transition graph",
      intuition:
        "Two lines run across time: birth rate and death rate. The space between them, shaded, shows whether the population is growing or shrinking, and how fast.",
      definition:
        "To draw the graph:\n\n" +
        "- Take **Time** on the X-axis and **Birth and death rates (per 1000 people)** on the Y-axis, from 0 to 40.\n" +
        "- Divide it into **five stages**: 1 High stationary, 2 Early expanding, 3 Late expanding, 4 Low stationary, 5 Declining.\n" +
        "- Draw the **birth rate** line (blue in the book) and the **death rate** line (black in the book).\n" +
        "- Shade the gap where births exceed deaths (stages 2 to 4) as **natural increase** (green in the book).\n" +
        "- Shade the gap in stage 5, where deaths exceed births, as **natural decrease** (blue in the book).\n" +
        "- Add the **total population** curve, a title and a key.",
      table: {
        columns: ["Stage", "Birth rate", "Death rate", "Gap shown"],
        rows: [
          { cells: ["1 High stationary", "High", "High", "Almost none, growth stable"], pyqExampleId: "b61e3719-1c24-44db-bd68-89d6c7077167" },
          { cells: ["2 Early expanding", "High, constant", "Falling fast", "Widest natural increase"], pyqExampleId: "117a9e2b-227a-49b7-9808-ed2d1455d6d0" },
          { cells: ["3 Late expanding", "Falling", "Still falling", "Narrowing natural increase"] },
          { cells: ["4 Low stationary", "Low", "Low", "Very small, growth minimal"] },
          { cells: ["5 Declining", "Very low", "Slightly higher", "Natural decrease"], pyqExampleId: "cd0542bc-804f-4c33-b459-b3e5def12e77" },
        ],
      },
      pyqExampleId: "df742efc-35ae-494e-b7a4-d8c1c123e3b9",
      selfCheckExample: {
        prompt: "A country has a crude birth rate of 30 and a crude death rate of 26, both still high. Which stage is it in?",
        steps: ["Both rates are high, but births now exceed deaths.", "Births staying high while deaths start to fall marks stage 2."],
        answer: "Stage 2, the early expanding stage.",
      },
      practiceSet: [
        { prompt: "In which stage does the death rate exceed the birth rate?", answer: "Stage 5, the declining stage" },
        { prompt: "What does the shaded area between the lines in stages 2 to 4 show?", answer: "Natural increase in population" },
        { prompt: "What is shown on the Y-axis of the graph?", answer: "Birth and death rates per 1000 people" },
      ],
      traps: [
        {
          title: "Label everything",
          body: "A diagram question loses marks for a **missing title, unlabelled axes, unnamed stages or no key** for the two lines and the shaded parts. Label all of them.",
        },
        {
          title: "Rates, not numbers of people",
          body: "The Y-axis shows **rates per thousand**, not population. The total population is a separate curve.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-dtt-early-stages",
      name: "Stages 1, 2 and 3",
      intuition:
        "First medicine arrives and deaths fall while families stay large, so population explodes. Later, education and better incomes shrink families too.",
      definition:
        "- **Stage 1, high stationary:** birth and death rates both high, so growth is stable. Economy based on agriculture; little education; big families; poor sanitation, disease and malnutrition cause high deaths. **At present no country is in this stage.**\n" +
        "- **Stage 2, early expanding:** science and medical care spread, so the **death rate falls** but the **birth rate stays constant**. Population grows rapidly: the **population explosion** stage, with the highest growth rate. Examples: **Congo, Bangladesh, Uganda, Niger**.\n" +
        "- **Stage 3, late expanding:** the death rate keeps falling and the **birth rate starts falling** too. Growth slows but continues, since births still exceed deaths. Incomes rise above subsistence, poverty falls, **secondary and tertiary activities expand**, education spreads and families shrink. Example: **China**.",
      table: {
        columns: ["Stage", "Main change", "Example from the book"],
        rows: [
          { cells: ["1 High stationary", "Both rates high", "No country at present"] },
          { cells: ["2 Early expanding", "Death rate falls, birth rate constant", "Congo, Bangladesh, Uganda, Niger"], pyqExampleId: "8d12d017-84ed-4f3e-80c8-f822f724d0e6", noteAmber: "Board 2026 chain: Population explosion, Bangladesh, Niger." },
          { cells: ["3 Late expanding", "Birth rate falls too", "China"], pyqExampleId: "510e3608-f0a2-4c1c-b532-effad8052e55" },
        ],
      },
      pyqExampleId: "8c3c2974-cd2e-4b48-97dd-8740bf828070",
      selfCheckExample: {
        prompt: "Why do secondary and tertiary activities grow in stage 3?",
        steps: ["In stage 3 the country's economic progress speeds up and incomes rise above subsistence.", "Industry and services are what that progress is made of, and education spreads to staff them."],
        answer: "Faster economic progress and rising education expand industry and services.",
      },
      practiceSet: [
        { prompt: "Which stage is called the population explosion stage?", answer: "Stage 2, the early expanding stage" },
        { prompt: "Which country does the book give as an example of stage 3?", answer: "China" },
        { prompt: "Which stage of demographic transition is India passing through?", answer: "Stage 3, the late expanding stage" },
      ],
      traps: [
        {
          title: "Use the book's examples",
          body: "For stage 2 name **Congo, Bangladesh, Uganda or Niger**; for stage 3, **China**. These are the examples the book gives and the examiner expects.",
        },
        {
          title: "Stage 1 has no present example",
          body: "The book states that **no country falls in stage 1 at present**. Do not name a country for it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-dtt-late-stages",
      name: "Stages 4 and 5",
      intuition:
        "Rich countries end with few births and few deaths. Growth stops, and in some countries it turns negative, leaving many old people and few children.",
      definition:
        "- **Stage 4, low stationary:** the birth rate falls further and is almost equal to the death rate, so growth is **minimal**. Very high standard of living, best medical care, epidemics like cholera and plague eliminated. Example: **USA**.\n" +
        "- **Stage 5, declining:** the birth rate is very low and falls **below the death rate**, so growth is minimal or **negative**. Very few children, many elderly. Tertiary activities contribute most to the economy. Examples: **Sweden, Finland**.\n\n" +
        "**Stage 1 and stage 5 compared:** growth is almost nil in both, but stage 1 has **high** rates in a poor, farming economy, while stage 5 has **very low** rates in a rich economy with an ageing population.\n\n" +
        "**Problems in stages 4 and 5:** an ageing population, fewer young workers to replace those retiring, and higher spending on care for the aged.",
      table: {
        columns: ["Basis", "Stage 1 High stationary", "Stage 5 Declining"],
        rows: [
          { cells: ["Birth and death rates", "Both high", "Both very low, birth rate below death rate"], pyqExampleId: "2460aa16-8a75-4630-aee6-e39611951657" },
          { cells: ["Population growth", "Stable", "Minimal or negative"] },
          { cells: ["Economy", "Agriculture, undeveloped", "Tertiary-led, very developed"] },
          { cells: ["Age structure", "Many children", "Few children, many elderly"] },
          { cells: ["Example", "No country at present", "Sweden, Finland"], pyqExampleId: "00a1717e-f409-4c7e-a3dd-0b1dc0ad2d52" },
        ],
      },
      pyqExampleId: "4476b453-cd92-4405-a30c-962af75b791f",
      selfCheckExample: {
        prompt: "A country has a crude birth rate of 9 and a crude death rate of 10. Which stage is it in, and what is happening to its population?",
        steps: ["The death rate is above the birth rate.", "Only stage 5 has that."],
        answer: "Stage 5, declining; the population is falling.",
      },
      practiceSet: [
        { prompt: "Which country does the book give as an example of stage 4?", answer: "The USA" },
        { prompt: "Name two countries in stage 5.", answer: "Sweden and Finland" },
      ],
      traps: [
        {
          title: "Stage 4 is almost equal, not below",
          body: "In stage 4 the birth rate is **not less than** the death rate, only almost the same. It falls **below** the death rate only in **stage 5**.",
        },
      ],
    },
  ],
};
