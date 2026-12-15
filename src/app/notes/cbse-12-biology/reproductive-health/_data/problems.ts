import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_RH_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Reproductive Health: Problems and Strategies",
  title: "Reproductive Health: Problems and Strategies",
  oneLineDefinition:
    "What reproductive health means, India's family planning and RCH programmes, sex education and awareness, and amniocentesis with the statutory ban on its use for sex determination.",
  whyItMatters:
    "13 questions, and seven of them come from board papers in 2023, 2024, 2025 and 2026. Nearly every board question here is about amniocentesis: what it is, what it tests for, and why the government banned it for sex determination. The textbook questions ask why reproductive health matters, why sex education is needed in schools, and how reproductive health in India has improved.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbrh-strategies",
      name: "Reproductive health and the national programmes",
      intuition:
        "Reproductive health is more than having healthy reproductive organs. It means being well in body, mind, behaviour and society in everything about reproduction. India set out to reach this through national programmes that spread correct information and give medical care.",
      definition:
        "- **Reproductive health** means a total well-being in all aspects of reproduction, that is, **physical, emotional, behavioural and social**.\n" +
        "- India was amongst the first countries in the world to start national action plans for total reproductive health. These programmes, called **family planning**, were initiated in **1951**.\n" +
        "- Improved programmes covering wider areas now run as **Reproductive and Child Health Care (RCH) programmes**. Their major tasks are creating awareness about reproduction-related aspects and providing facilities to build a reproductively healthy society.\n" +
        "- **Sex education** in schools gives the young the right information and discourages myths and misconceptions about sex-related aspects.\n" +
        "- Signs of improved reproductive health: better awareness, more medically assisted deliveries and better post-natal care, so **lower maternal and infant mortality rates**, more couples with small families, and better detection and cure of STDs.",
      table: {
        columns: ["Item", "What NCERT says"],
        rows: [
          {
            cells: ["Family planning", "National programmes initiated in 1951"],
            pyqExampleId: "fe1166f7-7b2b-497d-9808-ccdfe1c7e534",
            noteAmber: "An NCERT exercise asks which aspects of reproductive health need special attention today.",
          },
          { cells: ["RCH programmes", "Reproductive and Child Health Care: the wider programmes running now"] },
          {
            cells: ["Sex education", "Right information for the young; ends myths and misconceptions"],
            pyqExampleId: "fdb0aadf-5668-4069-9524-09bb4d0e99a6",
            noteAmber: "An NCERT exercise asks whether sex education is necessary in schools, and why.",
          },
          { cells: ["Saheli", "A new oral contraceptive developed at CDRI, Lucknow"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student says reproductive health just means having no disease of the reproductive organs. What is missing from this idea?",
        steps: [
          "NCERT defines reproductive health as total well-being in all aspects of reproduction.",
          "That covers the emotional, behavioural and social aspects as well as the physical one.",
        ],
        answer: "It leaves out the emotional, behavioural and social aspects; reproductive health is total well-being in all four",
      },
      practiceSet: [
        { prompt: "Expand RCH.", answer: "Reproductive and Child Health Care" },
        { prompt: "Name two signs that reproductive health in India has improved.", answer: "Any two: lower maternal and infant mortality rates, more medically assisted deliveries, more couples with small families, better detection and cure of STDs" },
        { prompt: "Who, besides teachers, has a major role in spreading information about reproduction?", answer: "Parents, other close relatives and friends" },
      ],
      pyqExampleId: "28a028af-aa52-4bb1-920f-b9b09a2f75e4",
      traps: [
        {
          title: "Reproductive health is not only physical",
          body: "Write all four aspects: physical, emotional, behavioural and social. Answers that stop at \"healthy organs\" lose the mark.",
        },
        {
          title: "1951 is family planning, 1971 is MTP",
          body: "The family planning programmes began in 1951. MTP was legalised in 1971. Match questions pair these two dates on purpose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbrh-amniocentesis",
      name: "Amniocentesis and the statutory ban",
      intuition:
        "Amniocentesis takes a little of the fluid around the foetus and studies the foetal cells in it. That shows genetic disorders early, which is useful. But the same cells also show the sex of the foetus, and that knowledge was being used to abort female foetuses. So the test is banned for finding the sex.",
      definition:
        "- In **amniocentesis**, some of the **amniotic fluid** of the developing foetus is taken out to analyse the **foetal cells and dissolved substances** in it.\n" +
        "- It tests for certain **genetic disorders** such as **Down syndrome, haemophilia and sickle-cell anaemia**, and helps determine the survivability of the foetus.\n" +
        "- It is misused to find the **sex of the unborn child**; if the foetus is female, an MTP may follow. This is **female foeticide**.\n" +
        "- There is a **statutory ban on amniocentesis for sex determination**, to legally check the increasing menace of female foeticides.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          {
            cells: ["What is sampled?", "Amniotic fluid, with foetal cells and dissolved substances"],
            pyqExampleId: "d5fb9458-daad-4ee6-8fdf-5de834359ec9",
            noteAmber: "Board 2024 asked the procedure of amniocentesis and two of its advantages.",
          },
          { cells: ["Use (advantage)", "Detects genetic disorders such as Down syndrome, haemophilia, sickle-cell anaemia"] },
          {
            cells: ["Misuse (disadvantage)", "Sex determination followed by abortion of female foetuses"],
            pyqExampleId: "5fd40581-74e9-4587-a597-bf131badf7e0",
            noteAmber: "Board 2024 asked one advantage and one disadvantage.",
          },
          { cells: ["Legal position", "Statutory ban on its use for sex determination"] },
        ],
      },
      selfCheckExample: {
        prompt: "A test of the amniotic fluid can find sickle-cell anaemia in a foetus. Why then is the same test restricted by law?",
        steps: [
          "The foetal cells in the fluid also reveal the sex of the foetus.",
          "That was misused to abort female foetuses, so the law bans the test for sex determination.",
        ],
        answer: "Because it was misused for sex determination and female foeticide; the ban is on that use",
      },
      practiceSet: [
        { prompt: "Name two genetic disorders amniocentesis can detect.", answer: "Any two: Down syndrome, haemophilia, sickle-cell anaemia" },
        { prompt: "What is analysed in amniocentesis?", answer: "Foetal cells and dissolved substances in the amniotic fluid" },
        { prompt: "What social evil is the ban meant to check?", answer: "Female foeticide" },
      ],
      pyqExampleId: "1567d4ac-07b4-492b-829f-26da0d04aa7c",
      traps: [
        {
          title: "The ban is not on amniocentesis itself",
          body: "The statutory ban is on using amniocentesis for sex determination. Its use to test for genetic disorders is the advantage the board wants you to name.",
        },
        {
          title: "The fluid is not blood",
          body: "Amniocentesis samples the amniotic fluid around the foetus. Writing \"blood of the foetus\" loses the mark.",
        },
        {
          title: "Both halves of a justify question",
          body: "When asked to justify the ban, give the use (genetic disorders) and the misuse (sex determination and female foeticide). One half alone is half the marks.",
        },
      ],
    },
  ],
};
