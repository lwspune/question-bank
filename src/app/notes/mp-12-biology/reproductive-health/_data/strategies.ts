import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_RH_STRATEGIES_NOTE: SubtopicNote = {
  subtopicName: "Reproductive Health: Problems and Strategies",
  title: "Reproductive Health Programmes and Amniocentesis",
  oneLineDefinition:
    "India's family planning and RCH programmes spread awareness and care for a reproductively healthy society; amniocentesis tests the foetus for genetic disorders, and its use to find the sex of the foetus is banned.",
  whyItMatters:
    "2 questions, both short written answers on amniocentesis: what it is and its uses (2023, an OR) and what it is and its significance (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbrh-amnio",
      name: "RCH programmes and amniocentesis",
      intuition:
        "Reproductive health is more than the absence of disease: it needs knowledge, safe care and good laws. Amniocentesis shows how one test can protect a baby or, when misused, harm a girl child.",
      definition:
        "- India was among the **first countries** to plan for total reproductive health at a national level. **'Family planning'** programmes began in **1951**; the wider ones now run as **Reproductive and Child Health Care (RCH) programmes**.\n" +
        "- Their main tasks: **create awareness** about reproduction and **provide facilities and support** for a reproductively healthy society. **Sex education in schools** helps the young drop myths and misconceptions.\n" +
        "- Couples are told about **birth control**, care of the **pregnant mother**, **post-natal care**, the value of **breast feeding** and **equal opportunities** for boys and girls.\n" +
        "- **Amniocentesis:** a little **amniotic fluid** around the developing foetus is drawn, and the **foetal cells and dissolved substances** in it are analysed.\n" +
        "- **Use:** it tests for certain **genetic disorders** such as **Down syndrome, haemophilia and sickle-cell anaemia**, and helps judge whether the foetus will **survive**.\n" +
        "- **Misuse and ban:** using it to find the **sex of the foetus** has led to **female foeticide**, so there is a **statutory ban on amniocentesis for sex determination**.\n" +
        "- **Signs of better reproductive health:** more medically assisted deliveries, lower **maternal and infant mortality**, more small families, better detection and cure of STDs.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["Programme start", "Family planning in 1951, now RCH programmes"] },
          {
            cells: ["Amniocentesis: what it is", "Amniotic fluid drawn; foetal cells and dissolved substances analysed"],
            noteAmber: "Board 2023 asked what amniocentesis is and its uses.",
            pyqExampleId: "ec909360-a761-4a6e-a113-99b3e3383671",
          },
          { cells: ["Amniocentesis: proper use", "Detects genetic disorders: Down syndrome, haemophilia, sickle-cell anaemia"] },
          { cells: ["Amniocentesis: misuse", "Sex determination leading to female foeticide, banned by law"] },
          { cells: ["Signs of improvement", "Lower maternal and infant mortality, more small families"] },
        ],
      },
      selfCheckExample: {
        prompt: "A couple whose first child has sickle-cell anaemia are expecting again. The doctor suggests amniocentesis. What will be tested, and what may the doctor legally not tell them?",
        steps: [
          "Amniotic fluid is drawn and the foetal cells in it are studied.",
          "These cells show whether the foetus carries a genetic disorder such as sickle-cell anaemia.",
          "Finding the sex of the foetus by amniocentesis is banned, so the doctor must not reveal it.",
        ],
        answer: "The foetal cells are tested for genetic disorders such as sickle-cell anaemia; the sex of the foetus may not be disclosed",
      },
      practiceSet: [
        { prompt: "In which year did India begin its family planning programmes?", answer: "1951" },
        { prompt: "Expand RCH.", answer: "Reproductive and Child Health Care" },
        { prompt: "Name two signs that show improved reproductive health in a society.", answer: "Any two: lower maternal and infant mortality, more medically assisted deliveries, more small families, better detection and cure of STDs" },
      ],
      pyqExampleId: "490a9bc6-f700-4c66-8da6-e2cc7fdb0a85",
      traps: [
        {
          title: "Give the use and the ban",
          body: "A question on the significance of amniocentesis wants both sides: it finds genetic disorders, and its use for sex determination is banned to stop female foeticide. Writing only one side loses marks.",
        },
        {
          title: "It is not a sex-determination test",
          body: "Do not define amniocentesis as a test to find the sex of the foetus. It is a test of foetal cells for genetic disorders; sex determination is its misuse.",
        },
        {
          title: "Fluid around the foetus, not the mother's blood",
          body: "Amniocentesis uses amniotic fluid. Writing 'a blood test of the mother' is wrong.",
        },
      ],
    },
  ],
};
