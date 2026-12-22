import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HH_AIDS_NOTE: SubtopicNote = {
  subtopicName: "AIDS",
  title: "AIDS",
  oneLineDefinition:
    "AIDS is a deficiency of the immune system acquired during life: HIV, an RNA retrovirus, copies its genome into DNA with reverse transcriptase, multiplies in macrophages and destroys helper T cells.",
  whyItMatters:
    "2 questions on this page, one from 2024 and one from 2026, both MCQs. Bihar Board asked which cells HIV attacks and which virus carries the enzyme reverse transcriptase; the full course of the disease, ELISA and the routes of spread are the 2-mark answers to have ready.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhh-rtenzyme",
      name: "HIV, a retrovirus, and how it spreads",
      intuition:
        "HIV carries its genes as RNA. To take over a cell it must first write that RNA back into DNA, which needs reverse transcriptase, an enzyme ordinary viruses like TMV do not have.",
      definition:
        "- **AIDS** is **Acquired Immuno Deficiency Syndrome**: an immune deficiency **acquired during life**, not present from birth.\n" +
        "- It is caused by **HIV (Human Immuno deficiency Virus)**, a **retrovirus**: an **envelope** encloses an **RNA genome**.\n" +
        "- Inside a host cell the enzyme **reverse transcriptase** copies the viral RNA into **viral DNA**. This DNA joins the host cell's DNA and directs the cell to make new virus particles.\n" +
        "- HIV spreads by **sexual contact** with an infected person, **transfusion of contaminated blood** and blood products, **sharing infected needles** (intravenous drug users) and from an **infected mother to her child through the placenta**.\n" +
        "- It does **not** spread by touch or physical contact; only through **body fluids**. So people with HIV should not be isolated from family and society.\n" +
        "- So the risk is highest for people with many sexual partners, addicts who inject drugs, patients who need blood again and again, and babies born to a mother with HIV.",
      table: {
        columns: ["Virus", "Genome", "Reverse transcriptase"],
        rows: [
          {
            cells: ["HIV", "RNA, in an envelope", "Present: copies RNA into DNA"],
            pyqExampleId: "2d62333b-0b82-4dce-a05b-7a24d8640074",
            noteAmber: "Board 2026 asked which virus has reverse transcriptase.",
          },
          { cells: ["Tobacco mosaic virus", "RNA", "Absent"] },
          { cells: ["Common bacteriophage", "DNA", "Absent"] },
        ],
      },
      selfCheckExample: {
        prompt: "A nurse asks whether she can catch HIV by dressing the wound of an AIDS patient with gloves on, or by sharing a meal with him. Answer her using how HIV spreads.",
        steps: [
          "HIV passes only through body fluids: sexual contact, blood, shared needles, mother to child.",
          "Gloves keep the patient's blood off her skin, and eating together or touching does not pass the virus.",
        ],
        answer: "No: HIV spreads only through body fluids such as blood, not by touch or sharing food",
      },
      practiceSet: [
        { prompt: "What is the full form of AIDS?", answer: "Acquired Immuno Deficiency Syndrome" },
        { prompt: "What kind of genome does HIV have?", answer: "RNA, enclosed in an envelope" },
        { prompt: "Name the four routes by which HIV spreads.", answer: "Sexual contact, contaminated blood and blood products, shared infected needles, and mother to child through the placenta" },
      ],
      pyqExampleId: "2d62333b-0b82-4dce-a05b-7a24d8640074",
      traps: [
        {
          title: "Retro means RNA to DNA",
          body: "A retrovirus has RNA and makes DNA from it. Writing that HIV has DNA as its genetic material is wrong.",
        },
        {
          title: "'All of these' is the trap",
          body: "TMV is also an RNA virus, but it has no reverse transcriptase. Only HIV among the usual options carries the enzyme.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-helpert",
      name: "Helper T cells, the course of AIDS and the ELISA test",
      intuition:
        "HIV turns macrophages into virus factories and keeps killing helper T cells. As the helper T cells fall, the body can no longer beat infections it used to shrug off.",
      definition:
        "- After entry, HIV goes into **macrophages**, where reverse transcriptase makes viral DNA. The macrophages keep releasing virus and act as an **HIV factory**.\n" +
        "- At the same time HIV enters **helper T-lymphocytes (TH)**, multiplies and releases new viruses, which attack more helper T cells. Their number **falls steadily**.\n" +
        "- Meanwhile the patient has bouts of **fever, diarrhoea and weight loss**.\n" +
        "- With few helper T cells left, infections that could have been overcome take hold: bacteria, especially **Mycobacterium**, viruses, fungi and parasites like **Toxoplasma**.\n" +
        "- There is a time lag between infection and symptoms, from a few months to many years (**usually 5 to 10 years**).\n" +
        "- **ELISA** (enzyme linked immuno-sorbent assay) is a widely used test for AIDS.\n" +
        "- **Anti-retroviral drugs** are only partly effective: they lengthen life but cannot prevent death. Hiding the infection lets it spread further; patients need help and sympathy, not rejection.",
      table: {
        columns: ["Stage", "What happens"],
        rows: [
          { cells: ["Entry", "HIV reaches the blood through a body fluid"] },
          { cells: ["In macrophages", "Viral DNA made; the cell becomes an HIV factory"] },
          {
            cells: ["In helper T cells", "Virus multiplies; helper T cells keep falling"],
            pyqExampleId: "d9c450dc-71bf-4595-9d57-2bbe3f978b44",
            noteAmber: "Board 2024 asked which cells HIV attacks.",
          },
          { cells: ["Full AIDS", "Infections such as Mycobacterium and Toxoplasma are no longer overcome"] },
          { cells: ["Diagnosis", "The ELISA test"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a person with AIDS likely to die of tuberculosis or a fungal infection rather than of the virus itself?",
        steps: [
          "HIV destroys helper T cells, so the immune system grows very weak.",
          "Infections such as Mycobacterium (tuberculosis) or fungi, which a healthy body would overcome, then become fatal.",
        ],
        answer: "HIV lowers the helper T cells; the weakened body cannot overcome infections such as Mycobacterium and fungi",
      },
      practiceSet: [
        { prompt: "Which cells of the body act as an HIV factory?", answer: "Macrophages" },
        { prompt: "Name a widely used test for AIDS.", answer: "ELISA, the enzyme linked immuno-sorbent assay" },
        { prompt: "What is the usual time lag between HIV infection and the symptoms of AIDS?", answer: "Usually 5 to 10 years" },
      ],
      pyqExampleId: "d9c450dc-71bf-4595-9d57-2bbe3f978b44",
      traps: [
        {
          title: "Helper T, not 'T-cells' in general",
          body: "When options give both T-cells and helper T cells, pick helper T cells: that is the exact cell whose number falls. B cells are not its main target.",
        },
        {
          title: "Drugs do not cure AIDS",
          body: "Anti-retroviral drugs only prolong life. Writing that they cure the disease is wrong.",
        },
      ],
    },
  ],
};
