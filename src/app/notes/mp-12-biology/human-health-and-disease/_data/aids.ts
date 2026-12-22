import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HH_AIDS_NOTE: SubtopicNote = {
  subtopicName: "AIDS",
  title: "AIDS",
  oneLineDefinition:
    "AIDS is a deficiency of the immune system picked up during life: HIV, an RNA retrovirus, multiplies in macrophages and destroys helper T cells, until infections a healthy body would beat become deadly.",
  whyItMatters:
    "3 questions, all written answers on MP Board papers, one each in 2023, 2024 and 2026. The board asks the same story by points: the full form of AIDS, its pathogen, the test that detects it (2026), how it spreads (2023, 2026) and how to prevent it (2024, 2026). Learn the four routes and four measures as lists you can write in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhh-hiv",
      name: "HIV: how it spreads, multiplies, is detected and prevented",
      intuition:
        "HIV goes after the commanders of the immune army. Each helper T cell it destroys weakens the whole defence, so ordinary germs start winning. There is no cure, which makes stopping its spread the real treatment.",
      definition:
        "- **AIDS** stands for **Acquired Immuno Deficiency Syndrome**: an immune deficiency **acquired during life**, not congenital; a syndrome is a group of symptoms. It was first reported in **1981**.\n" +
        "- The pathogen is **HIV (Human Immuno deficiency Virus)**, a **retrovirus**: an **envelope** enclosing an **RNA genome**.\n" +
        "**How it spreads (write all four):**\n" +
        "- **Sexual contact** with an infected person.\n" +
        "- **Transfusion of contaminated blood** and blood products.\n" +
        "- **Sharing infected needles**, as by intravenous drug abusers.\n" +
        "- From an infected **mother to her child through the placenta**.\n" +
        "- HIV is **not** spread by touch or physical contact, only through **body fluids**, so patients should not be isolated. Symptoms appear after a **time lag** of a few months to many years, **usually 5 to 10 years**.\n" +
        "**Inside the body:**\n" +
        "- The virus enters **macrophages**; the enzyme **reverse transcriptase** copies its RNA into **viral DNA**, which joins the host DNA and makes the cell produce viruses, so the macrophage becomes an **HIV factory**.\n" +
        "- HIV also enters **helper T-lymphocytes (TH)** and multiplies; new viruses attack more helper T cells, whose number falls steadily. The patient has bouts of **fever, diarrhoea and weight loss**, then infections by bacteria (especially **Mycobacterium**), viruses, fungi and parasites like **Toxoplasma**.\n" +
        "- **Detection**: **ELISA** (enzyme linked immuno-sorbent assay). **Anti-retroviral drugs** only prolong life.\n" +
        "- **Prevention**: blood banks supply HIV-safe blood; use **disposable needles and syringes**; free condoms; control drug abuse; **safe sex**; regular check-ups for people at high risk. In India **NACO** (National AIDS Control Organisation) and NGOs spread awareness.",
      table: {
        columns: ["Point asked", "Answer"],
        rows: [
          {
            cells: ["Full form and pathogen", "Acquired Immuno Deficiency Syndrome; HIV, a retrovirus"],
            pyqExampleId: "b96c6a31-b145-4709-9bd2-04caf6dad4c8",
            noteAmber: "Board 2024 (the OR choice) asked the full form, the pathogen and four measures of prevention.",
          },
          {
            cells: ["Modes of spread", "Sexual contact, contaminated blood, shared needles, mother to child through the placenta"],
            pyqExampleId: "76f44635-4570-46be-b4b4-450557f26b8b",
            noteAmber: "Board 2023 asked any two causes of AIDS.",
          },
          { cells: ["Diagnostic test", "ELISA"] },
          { cells: ["Cells attacked", "Macrophages (HIV factory) and helper T-lymphocytes (number falls)"] },
          { cells: ["Prevention", "Safe blood, disposable needles, condoms, safe sex, check-ups, awareness"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Explain why a person with HIV can stay well for years and then begin to suffer from repeated infections by the bacterium Mycobacterium and the parasite Toxoplasma.",
        steps: [
          "After infection there is a time lag, usually 5 to 10 years, while HIV quietly multiplies in macrophages and helper T-lymphocytes.",
          "Each round of new viruses attacks more helper T cells, so their number keeps falling.",
          "Helper T cells are needed for the immune response, so as they fall the body can no longer overcome microbes such as Mycobacterium and Toxoplasma that it would otherwise beat.",
        ],
        answer: "HIV slowly destroys helper T-lymphocytes over years; once they are few, the body cannot fight infections it would normally overcome",
      },
      practiceSet: [
        { prompt: "Which enzyme of HIV copies its RNA into DNA?", answer: "Reverse transcriptase" },
        { prompt: "Which cells of the body act as an HIV factory?", answer: "Macrophages" },
        { prompt: "What is the usual time lag between HIV infection and AIDS symptoms?", answer: "Usually 5 to 10 years (from a few months to many years)" },
        { prompt: "Expand NACO.", answer: "National AIDS Control Organisation" },
        { prompt: "Does hugging or shaking hands with an HIV-positive person spread the virus?", answer: "No; HIV spreads only through body fluids, not by touch" },
      ],
      pyqExampleId: "bdf8f0aa-4bea-424c-900f-0cf8d029751d",
      traps: [
        {
          title: "HIV is an RNA virus",
          body: "HIV is a retrovirus with an RNA genome; reverse transcriptase turns it into DNA inside the host. Calling it a DNA virus or a bacterium loses the mark.",
        },
        {
          title: "Causes means modes of spread",
          body: "When the board asks the causes of AIDS, name HIV and then list the ways it spreads. Writing only \"a virus\" answers half the question.",
        },
        {
          title: "Four points for four marks",
          body: "If a part asks for four measures, write four separate lines. Disposable needles and screened blood are two different measures; do not merge them into one.",
        },
        {
          title: "No drug cures AIDS",
          body: "Anti-retroviral drugs only prolong life, and ELISA only detects the infection. An answer saying either one cures AIDS is wrong.",
        },
      ],
    },
  ],
};
