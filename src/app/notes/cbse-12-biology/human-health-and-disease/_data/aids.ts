import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_HH_AIDS_NOTE: SubtopicNote = {
  subtopicName: "AIDS",
  title: "AIDS",
  oneLineDefinition:
    "AIDS is an immune deficiency acquired during life: HIV, a retrovirus, multiplies in macrophages and destroys helper T cells, until infections the body could once overcome become deadly.",
  whyItMatters:
    "20 questions, 15 of them from board papers: four in 2022, one in 2023, six in 2024, two in 2025 and two in 2026. The board asks you to trace HIV from entry to full-blown AIDS, to list the routes of spread, and to name ELISA and the steps NACO and WHO take.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbhh-hiv",
      name: "HIV, its spread and its attack on the immune system",
      intuition:
        "HIV goes after the very cells that coordinate immunity. As helper T cells fall, the body loses its defence, and ordinary microbes start to win.",
      definition:
        "- **AIDS** stands for **Acquired Immuno Deficiency Syndrome**: a deficiency of the immune system acquired during a person's lifetime, not congenital. It was first reported in **1981** and has killed **more than 25 million** people.\n" +
        "- It is caused by the **Human Immuno deficiency Virus (HIV)**, a member of the **retrovirus** group, with an **envelope** enclosing an **RNA genome**.\n" +
        "- HIV spreads by **sexual contact** with an infected person, by **transfusion of contaminated blood** and blood products, by **sharing infected needles** (as among intravenous drug users) and from an **infected mother to her child through the placenta**. It does **not** spread by mere touch or physical contact; only through body fluids.\n" +
        "- There is a time lag of a **few months to many years (usually 5 to 10 years)** between infection and the appearance of AIDS symptoms.\n" +
        "- HIV first enters **macrophages**. There its RNA genome is copied into viral DNA by **reverse transcriptase**; the viral DNA is incorporated into the host cell's DNA and directs the cell to make virus particles. The macrophage becomes an **HIV factory**.\n" +
        "- HIV also enters **helper T-lymphocytes (TH)**, replicates there, and the progeny viruses released into the blood attack other helper T cells. The number of helper T cells falls steadily.\n" +
        "- The patient suffers bouts of **fever, diarrhoea and weight loss**, then **infections that could otherwise have been overcome**: bacteria especially **Mycobacterium**, viruses, fungi and parasites like **Toxoplasma**.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          {
            cells: ["Entry", "Through body fluids: sex, blood, needles, placenta"],
            pyqExampleId: "a1adbd03-48ed-4373-bd03-444a716a9523",
            noteAmber: "NCERT exercise: the routes of transmission of HIV.",
          },
          {
            cells: ["In macrophages", "Reverse transcriptase copies RNA into DNA; the cell becomes an HIV factory"],
            pyqExampleId: "e93a43f0-4a0f-4ad1-bb48-887981d12d77",
            noteAmber: "Board 2026: the first cells attacked and how the virus replicates.",
          },
          { cells: ["In helper T cells", "The virus multiplies; helper T cells fall in number"] },
          { cells: ["Full-blown AIDS", "Infections such as Mycobacterium and Toxoplasma take hold"] },
        ],
      },
      selfCheckExample: {
        prompt: "A patient with HIV dies of tuberculosis. Explain how the virus made this possible.",
        steps: [
          "HIV destroys helper T cells, so their number falls steadily.",
          "Without enough helper T cells the immune response fails, and an infection such as Mycobacterium, which a healthy body would overcome, becomes fatal.",
        ],
        answer: "HIV lowered the helper T cells, so the body could not fight Mycobacterium, an infection it would otherwise overcome",
      },
      practiceSet: [
        { prompt: "Which enzyme copies the RNA of HIV into DNA?", answer: "Reverse transcriptase" },
        { prompt: "Which cells does HIV enter first?", answer: "Macrophages" },
        { prompt: "Does HIV spread by shaking hands?", answer: "No; it spreads only through body fluids" },
        { prompt: "What is the usual time lag between HIV infection and AIDS symptoms?", answer: "Usually 5 to 10 years" },
      ],
      pyqExampleId: "0263e43b-4c40-4531-a687-cdf4432eee82",
      traps: [
        {
          title: "HIV has an RNA genome",
          body: "HIV is a retrovirus: its genome is RNA, copied into DNA inside the host cell. A statement that HIV has DNA as its genetic material is false.",
        },
        {
          title: "Helper T cells, not B cells",
          body: "The cells whose number falls in AIDS are the helper T-lymphocytes. Macrophages are infected but keep making virus.",
        },
        {
          title: "The patient dies of other infections",
          body: "AIDS itself is a deficiency; death comes from infections such as Mycobacterium or Toxoplasma that the weakened body cannot overcome.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhh-aidscontrol",
      name: "Diagnosis and prevention of AIDS",
      intuition:
        "There is no cure, so the weight falls on finding the infection by a test and on stopping its spread.",
      definition:
        "- A widely used diagnostic test for AIDS is **ELISA** (**Enzyme Linked Immuno-Sorbent Assay**).\n" +
        "- Treatment with **anti-retroviral drugs** is only partially effective: they can prolong the patient's life but cannot prevent death.\n" +
        "- As AIDS has **no cure**, **prevention** is the best option. The slogan is 'don't die of ignorance'.\n" +
        "- In India, **NACO** (**National AIDS Control Organisation**) and other **NGOs** educate people about AIDS. The **WHO** has started programmes too.\n" +
        "- Steps taken: making **blood from blood banks safe** from HIV, using only **disposable needles and syringes** in hospitals and clinics, **free distribution of condoms**, **controlling drug abuse**, advocating **safe sex**, and promoting **regular check-ups** for HIV in susceptible populations.\n" +
        "- Infection with HIV or having AIDS is something that should not be hidden; people should be helped, not shunned.",
      table: {
        columns: ["Step", "Route of spread it blocks"],
        rows: [
          { cells: ["Safe blood from blood banks", "Transfusion of contaminated blood"] },
          {
            cells: ["Disposable needles and syringes", "Shared, infected needles"],
            pyqExampleId: "0b27bf92-0156-48d4-b863-0637bd9bfc47",
            noteAmber: "Board 2024: two steps suggested by WHO.",
          },
          { cells: ["Free condoms, safe sex", "Sexual contact"] },
          { cells: ["Regular check-ups", "Finds infection early in susceptible groups"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do health agencies put so much effort into prevention of AIDS rather than treatment?",
        steps: [
          "AIDS has no cure; anti-retroviral drugs only partially work.",
          "They can prolong life but cannot prevent death, so stopping the spread is the best option.",
        ],
        answer: "There is no cure: anti-retroviral drugs only prolong life, so prevention is the best option",
      },
      practiceSet: [
        { prompt: "Expand NACO.", answer: "National AIDS Control Organisation" },
        { prompt: "Name the drugs used to treat AIDS.", answer: "Anti-retroviral drugs" },
      ],
      pyqExampleId: "47b70fa3-fb89-40ba-afa8-d4338d7f2ac8",
      traps: [
        {
          title: "Anti-retroviral drugs do not cure",
          body: "They only prolong life. Writing that they cure AIDS is wrong.",
        },
        {
          title: "ELISA is a test, not a treatment",
          body: "ELISA detects the infection. It plays no part in treatment.",
        },
      ],
    },
  ],
};
