import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HH_AIDS_NOTE: SubtopicNote = {
  subtopicName: "AIDS",
  title: "AIDS",
  oneLineDefinition:
    "AIDS is an immune deficiency acquired during life: HIV, a retrovirus with an RNA genome, turns macrophages into virus factories and wipes out helper T cells, so ordinary infections become deadly.",
  whyItMatters:
    "1 question, an MCQ of the 2025 Rajasthan Board paper asking what type of virus HIV is. Learn the whole story anyway: the full form of AIDS, the four routes of spread, how HIV multiplies, the ELISA test and the steps that prevent it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhh-hiv",
      name: "HIV, its spread, the ELISA test and prevention",
      intuition:
        "HIV attacks the cells that run the immune system. As the helper T cells fall, microbes the body once beat easily start to win, and there is no cure, so stopping the spread matters most.",
      definition:
        "- **AIDS** is **Acquired Immuno Deficiency Syndrome**: a deficiency of the immune system **acquired during life**, not present at birth.\n" +
        "- It is caused by **HIV (Human Immuno deficiency Virus)**, a **retrovirus**: an **envelope** around an **RNA genome**.\n" +
        "- HIV passes on in four ways: **sexual contact** with an infected person, a **transfusion of contaminated blood** or blood products, **shared infected needles** (as among intravenous drug abusers), and across the **placenta** from an infected mother to her baby.\n" +
        "- Touching, hugging or sitting beside an infected person does **not** pass it on: HIV travels only in **body fluids**.\n" +
        "- Symptoms appear after a **time lag** of a few months to many years, **usually 5 to 10 years**.\n" +
        "- Inside the body HIV enters **macrophages**. The enzyme **reverse transcriptase** copies its RNA into **viral DNA**, which joins the host cell's DNA and directs it to make new viruses; the macrophage becomes an **HIV factory**.\n" +
        "- HIV also enters **helper T-lymphocytes (TH)** and multiplies; the new viruses attack more helper T cells, whose number keeps falling.\n" +
        "- The patient has bouts of **fever, diarrhoea and weight loss**, then infections the body could have overcome: bacteria (especially **Mycobacterium**), viruses, fungi and parasites like **Toxoplasma**.\n" +
        "- **Diagnosis**: **ELISA** (Enzyme Linked Immuno-Sorbent Assay). **Anti-retroviral drugs** only prolong life; they cannot prevent death.\n" +
        "- **Prevention**: safe blood from blood banks, only **disposable needles and syringes**, free distribution of condoms, control of drug abuse, safe sex and regular check-ups for people at risk. In India **NACO** (National AIDS Control Organisation) and NGOs educate people; the WHO runs programmes too.",
      table: {
        columns: ["Stage", "What happens"],
        rows: [
          { cells: ["Entry", "Through body fluids: sexual contact, blood, shared needles, placenta"] },
          { cells: ["In macrophages", "Reverse transcriptase copies the RNA into DNA; the cell becomes an HIV factory"] },
          { cells: ["In helper T cells", "The virus multiplies; the number of helper T cells keeps falling"] },
          { cells: ["AIDS", "Infections such as Mycobacterium and Toxoplasma take hold"] },
          { cells: ["Test and treatment", "ELISA detects it; anti-retroviral drugs only prolong life"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Pooja's classmate is HIV positive. Her parents fear she will catch it by sitting beside him and sharing his lunch table. Is the fear right? Give the reason, and name one real route of spread.",
        steps: [
          "HIV is not spread by mere touch or physical contact; it spreads only through body fluids.",
          "Sitting together or sharing a table passes no body fluid, so Pooja is not at risk this way.",
          "A real route is a transfusion of contaminated blood (or a shared infected needle, sexual contact, or mother to child through the placenta).",
        ],
        answer: "No; HIV spreads only through body fluids, for example a transfusion of contaminated blood, never by touch",
      },
      practiceSet: [
        { prompt: "Write the full form of AIDS.", answer: "Acquired Immuno Deficiency Syndrome" },
        { prompt: "Which enzyme makes DNA from the RNA of HIV?", answer: "Reverse transcriptase" },
        { prompt: "Which cells does HIV turn into a virus factory?", answer: "Macrophages" },
        { prompt: "Name the test widely used to diagnose AIDS.", answer: "ELISA (Enzyme Linked Immuno-Sorbent Assay)" },
        { prompt: "Expand NACO.", answer: "National AIDS Control Organisation" },
      ],
      pyqExampleId: "e492eb1f-6aff-4ab7-9911-18dbdc00b9c1",
      traps: [
        {
          title: "A retrovirus carries RNA",
          body: "HIV is a retrovirus, not an adenovirus, a bacteriophage or a rotavirus. Its genome is RNA, copied into DNA in the host cell.",
        },
        {
          title: "The helper T cells fall",
          body: "The cells whose number drops in AIDS are the helper T-lymphocytes. The macrophages are infected but go on making virus.",
        },
        {
          title: "No cure exists",
          body: "Anti-retroviral drugs prolong life but cannot prevent death, and ELISA only detects the infection. Writing that either cures AIDS is wrong.",
        },
      ],
    },
  ],
};
