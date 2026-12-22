import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_RH_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Reproductive Health: Problems and Strategies",
  title: "Reproductive Health: Problems and Strategies",
  oneLineDefinition:
    "What total reproductive health means, how India works towards it through family planning and the RCH programmes, and what amniocentesis is, why it is useful and why its use for sex determination is banned.",
  whyItMatters:
    "1 question, from the 2024 Karnataka II PUC paper: a two-mark answer asking what amniocentesis is and one significance of it. Give the definition in one line and name a genetic disorder it detects for the second mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabrh-amnio-test",
      name: "Amniocentesis and the national programmes",
      intuition:
        "A developing foetus floats in amniotic fluid, and some of its own cells drift into that fluid. Draw out a little of the fluid, study those cells, and you learn about the foetus before it is born. That helps find genetic disorders early, but it also reveals the sex, which is why the law steps in.",
      definition:
        "- **Reproductive health** means total well-being in all aspects of reproduction: **physical, emotional, behavioural and social**.\n" +
        "- India was amongst the first countries to start national programmes for total reproductive health. Called **family planning**, they began in **1951**; the wider programmes running now are the **Reproductive and Child Health Care (RCH) programmes**.\n" +
        "- Awareness through audio-visual and print media, **sex education in schools**, and medical help for problems such as pregnancy, delivery, STDs, abortions, contraception, menstrual problems and infertility are the strategies.\n" +
        "- **Amniocentesis**: some of the **amniotic fluid** of the developing foetus is taken out to analyse the **foetal cells and dissolved substances** in it.\n" +
        "- **Significance**: it tests for certain **genetic disorders** such as **Down syndrome, haemophilia and sickle-cell anaemia**, and helps determine the **survivability of the foetus**.\n" +
        "- There is a **statutory ban on amniocentesis for sex determination**, to legally check the increasing menace of **female foeticide**.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["What is taken out", "A little amniotic fluid of the developing foetus"] },
          { cells: ["What is analysed", "The foetal cells and dissolved substances in the fluid"] },
          {
            cells: ["Significance", "Detects genetic disorders such as Down syndrome, haemophilia, sickle-cell anaemia; tells the survivability of the foetus"],
            noteAmber: "Board 2024 asked for one significance: name a disorder, not just \"it tests the foetus\".",
          },
          { cells: ["What the law bans", "Its use to find the sex of the foetus, to check female foeticide"] },
        ],
      },
      selfCheckExample: {
        prompt: "A couple's first child has haemophilia, and the mother is pregnant again. Her doctor advises amniocentesis. Is this a lawful use of the test? Give a reason.",
        steps: [
          "Amniocentesis tests the foetal cells for genetic disorders, and haemophilia is one of the disorders NCERT names.",
          "The statutory ban covers only its use to find the sex of the foetus.",
        ],
        answer: "Yes: testing for a genetic disorder such as haemophilia is its proper use; only sex determination is banned",
      },
      practiceSet: [
        { prompt: "In which year did India start its family planning programmes?", answer: "1951" },
        { prompt: "Expand RCH.", answer: "Reproductive and Child Health Care" },
        { prompt: "Name the four aspects of well-being that make up reproductive health.", answer: "Physical, emotional, behavioural and social" },
      ],
      pyqExampleId: "4b39ab8f-4e56-4e91-9ade-0ed4b4050754",
      traps: [
        {
          title: "The ban is on sex determination only",
          body: "Amniocentesis itself is not banned. Its use to find the sex of the foetus is. Writing \"amniocentesis is illegal in India\" loses the mark.",
        },
        {
          title: "Amniotic fluid, not blood",
          body: "The sample is the amniotic fluid around the foetus, with foetal cells in it. It is not the mother's blood or the foetus's blood.",
        },
        {
          title: "Healthy organs are only one part",
          body: "Reproductive health is total well-being: physical, emotional, behavioural and social. An answer that says only \"no disease of the reproductive organs\" is incomplete.",
        },
      ],
    },
  ],
};
