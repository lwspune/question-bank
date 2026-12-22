import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HH_AIDS_NOTE: SubtopicNote = {
  subtopicName: "AIDS",
  title: "AIDS",
  oneLineDefinition:
    "AIDS is an immune deficiency acquired during life, caused by HIV, a retrovirus that turns its RNA into DNA inside macrophages and then destroys helper T-lymphocytes one wave after another.",
  whyItMatters:
    "2 questions: in 2024 a 5-mark schematic of how an infected animal cell survives while a retrovirus is replicated and released, and in 2026 a fill in the blank on the cells in which HIV replicates. The replication flow is the high-value answer here, so learn it as a labelled chain of steps.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhh-retro",
      name: "How a retrovirus is replicated in a host cell",
      intuition:
        "HIV carries its genes as RNA. To use the host cell's machinery it first copies that RNA into DNA, hides the DNA inside the host's own DNA, and then makes the cell build new viruses without killing it.",
      definition:
        "- **AIDS** stands for **Acquired Immuno Deficiency Syndrome**: a deficiency of the immune system **acquired during life** (not congenital); 'syndrome' means a group of symptoms. It was first reported in **1981**.\n" +
        "- It is caused by the **Human Immuno deficiency Virus (HIV)**, a **retrovirus**: an **envelope** encloses its **RNA genome**.\n" +
        "- Replication of a retrovirus in an animal cell (NCERT Figure 7.6), one step a line:\n" +
        "- **Step 1**: the virus enters the host cell and its **viral RNA** genome is released into the cell.\n" +
        "- **Step 2**: the enzyme **reverse transcriptase** makes **viral DNA** from the viral RNA.\n" +
        "- **Step 3**: the viral DNA is **incorporated into the host cell's DNA**.\n" +
        "- **Step 4**: the infected cell is directed to make **new viral RNA and viral proteins**.\n" +
        "- **Step 5**: these assemble into **new viruses**, which leave the cell. The **infected cell survives** while viruses are being replicated and released.\n" +
        "- A board schematic is drawn as a chain of boxes joined by arrows: virus, viral RNA in the cell, reverse transcriptase, viral DNA, viral DNA in host DNA, new viral RNA and proteins, new viruses released.",
      table: {
        columns: ["Step", "What happens", "Key word to write"],
        rows: [
          { cells: ["1", "Viral RNA genome enters the host cell", "Viral RNA"] },
          { cells: ["2", "RNA copied into DNA", "Reverse transcriptase"] },
          { cells: ["3", "Viral DNA joins the host's DNA", "Incorporated into host DNA"] },
          { cells: ["4", "Cell makes viral RNA and proteins", "New viral RNA and proteins"] },
          {
            cells: ["5", "New viruses formed and released; the cell lives on", "Infected cell survives"],
            pyqExampleId: "b4766ff2-a4a8-422f-bf1e-93a996f90a76",
            noteAmber: "Board 2024 asked this whole chain as a 5-mark schematic.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A drug blocks reverse transcriptase. At which step does it stop a retrovirus, and why can the virus then not take over the host cell?",
        steps: [
          "Reverse transcriptase makes viral DNA from the viral RNA.",
          "Without viral DNA nothing can be incorporated into the host's DNA, so the cell is never directed to make new viral RNA and proteins.",
        ],
        answer: "At the RNA to DNA step; with no viral DNA, none joins the host DNA and no new viruses are made",
      },
      practiceSet: [
        { prompt: "What does AIDS stand for?", answer: "Acquired Immuno Deficiency Syndrome" },
        { prompt: "What is the genetic material of HIV, and what encloses it?", answer: "RNA, enclosed in an envelope" },
        { prompt: "Name the enzyme a retrovirus uses to make DNA from its RNA.", answer: "Reverse transcriptase" },
        { prompt: "Why is AIDS called 'acquired'?", answer: "The immune deficiency is acquired during a person's lifetime; it is not congenital" },
      ],
      pyqExampleId: "b4766ff2-a4a8-422f-bf1e-93a996f90a76",
      traps: [
        {
          title: "RNA to DNA, not DNA to RNA",
          body: "Reverse transcriptase runs the usual flow backwards: it makes DNA from RNA. Writing it the other way round loses the key step of the schematic.",
        },
        {
          title: "The infected cell is not killed",
          body: "The question says the cell survives. Say so: the host cell keeps living and keeps releasing new viruses.",
        },
        {
          title: "Draw the arrows",
          body: "A 'schematic representation' wants the steps as a labelled flow with arrows. A paragraph with no flow loses the marks for the diagram.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhh-hivbody",
      name: "HIV in the body: macrophages, helper T cells, ELISA and prevention",
      intuition:
        "HIV first turns macrophages into factories that keep making virus, then picks off the helper T cells. With fewer helper T cells the body can no longer fight even ordinary infections.",
      definition:
        "- **Spread**: HIV passes through **body fluids** only: (a) sexual contact with an infected person, (b) transfusion of contaminated blood and blood products, (c) sharing infected needles, as by intravenous drug abusers, (d) from an infected mother to her child **through the placenta**. It is **not** spread by mere touch or physical contact.\n" +
        "- High-risk groups: people with multiple sexual partners, drug addicts who inject drugs, people who need repeated blood transfusions and children born to an HIV-infected mother.\n" +
        "- There is a **time-lag** between infection and the symptoms of AIDS: a few months to many years, **usually 5 to 10 years**.\n" +
        "- In the body the virus enters **macrophages**, where its RNA is copied into DNA by **reverse transcriptase**. The macrophages keep producing virus and act as an **HIV factory**.\n" +
        "- At the same time HIV enters **helper T-lymphocytes (TH)**, replicates, and the progeny viruses released in the blood attack other helper T cells. Their number falls steadily. The person has bouts of **fever, diarrhoea and weight loss**, then infections the body would otherwise overcome: bacteria (especially **Mycobacterium**), viruses, fungi and parasites such as **Toxoplasma**.\n" +
        "- **Diagnosis**: **ELISA** (enzyme linked immuno-sorbent assay). **Treatment** with **anti-retroviral drugs** is only partly effective: it prolongs life but cannot prevent death.\n" +
        "- **Prevention** (there is no cure): **NACO** (National AIDS Control Organisation) and NGOs educate people; blood from blood banks made safe from HIV, only **disposable needles and syringes**, free distribution of condoms, control of drug abuse, safe sex and regular check-ups for HIV in groups at risk.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["First cells HIV replicates in", "Macrophages, which act as an HIV factory"],
            pyqExampleId: "c686003c-deb6-4ea5-9b36-bb64bbfac06e",
            noteAmber: "Board 2026 asked this as a fill in the blank.",
          },
          { cells: ["Cells it destroys", "Helper T-lymphocytes (TH)"] },
          { cells: ["Time from infection to AIDS", "Usually 5 to 10 years"] },
          { cells: ["Diagnostic test", "ELISA"] },
          { cells: ["Treatment", "Anti-retroviral drugs; only partly effective"] },
          { cells: ["Body in India that educates people", "NACO, with NGOs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A man who was infected with HIV years ago now keeps getting tuberculosis-like infections and fungal infections his friends shake off easily. Explain why, naming the cells involved.",
        steps: [
          "HIV enters helper T-lymphocytes, replicates, and its progeny viruses attack more helper T cells, so their number falls steadily.",
          "With few helper T cells the immune system is too weak to overcome infections such as those of Mycobacterium and fungi.",
        ],
        answer: "HIV has steadily destroyed his helper T-lymphocytes, so he cannot fight infections a healthy body overcomes",
      },
      practiceSet: [
        { prompt: "Name the test widely used to diagnose AIDS.", answer: "ELISA (enzyme linked immuno-sorbent assay)" },
        { prompt: "Give two ways in which HIV is transmitted.", answer: "Any two: sexual contact with an infected person, transfusion of contaminated blood, sharing infected needles, from an infected mother to her child through the placenta" },
        { prompt: "Why should an HIV-infected person not be isolated from family and society?", answer: "HIV spreads only through body fluids, not by touch or physical contact, and the person needs help and sympathy" },
        { prompt: "What do anti-retroviral drugs do for an AIDS patient?", answer: "They prolong the patient's life but cannot prevent death" },
      ],
      pyqExampleId: "c686003c-deb6-4ea5-9b36-bb64bbfac06e",
      traps: [
        {
          title: "Macrophages first, helper T cells destroyed",
          body: "The blank wants the cells where HIV replicates and keeps making virus: macrophages. The cells whose number falls are the helper T-lymphocytes.",
        },
        {
          title: "Touch does not spread HIV",
          body: "HIV spreads only through body fluids. Shaking hands, hugging or sharing a room does not pass it on.",
        },
        {
          title: "No cure, only longer life",
          body: "Anti-retroviral drugs prolong life; they do not cure AIDS. Prevention is the best option.",
        },
      ],
    },
  ],
};
