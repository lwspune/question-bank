import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_GOVERNMENT_NOTE: SubtopicNote = {
  subtopicName: "Government",
  title: "Government",
  oneLineDefinition:
    "Government works at three levels (Union, state and local), each with its own subjects, and one of its main duties is public health: controlling diseases and keeping medicines affordable.",
  whyItMatters:
    "3 questions, from three Paper II papers: January 2024, July 2024 and 15 December 2024. The papers ask which work belongs to the Union Government, what communicable diseases are, and what kind of medicines doctors are asked to prescribe.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspgo-levels",
      name: "Levels of government and their subjects",
      intuition:
        "Matters that touch the whole country go to the national government, matters of one state go to that state, and matters of one street go to the local body.",
      definition:
        "- Government in India works at **three levels**: the **Union** (national or central) government, the **state** governments and **local** governments (panchayats and municipal bodies).\n" +
        "- The **Union List** has subjects of national concern: **defence, foreign affairs** (such as relations with China), **railways**, **currency**, the **census**.\n" +
        "- The **State List** has subjects of regional concern: **police, prisons, public health, agriculture**.\n" +
        "- The **Concurrent List** has subjects on which both can make laws, such as **education**.\n" +
        "- A government makes **laws**, and everyone must follow them; a democratic government gets its authority from the **people's vote**.",
      table: {
        columns: ["Work", "Level of government"],
        rows: [
          { cells: ["Foreign affairs, railways, currency, the census", "Union"] },
          { cells: ["Running the police and prisons", "State"] },
          { cells: ["Street lights and garbage collection in a town", "Local (municipal body)"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A new rupee coin is to be issued, and a state wants to recruit more police constables. Which level of government handles each?",
        steps: [
          "Currency concerns the whole country, so it is a Union subject.",
          "Police is a State List subject, so the state government recruits constables.",
        ],
        answer: "The coin: Union Government. The constables: State Government",
      },
      practiceSet: [
        { prompt: "Which level of government handles defence?", answer: "The Union Government." },
        { prompt: "Name the three levels of government in India.", answer: "Union, state and local." },
        { prompt: "Is agriculture a Union List or a State List subject?", answer: "State List." },
        { prompt: "On which list can both the Union and the states make laws?", answer: "The Concurrent List." },
      ],
      pyqExampleId: "b0b0706e-6d1e-4635-92c8-448494d915b3",
      traps: [
        {
          title: "Prisons belong to the State",
          body: "Jails and police are State List subjects. Foreign affairs, railways and the census belong to the Union.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspgo-health",
      name: "The government and public health",
      intuition:
        "Health is not only a private matter: one dirty water pipe can make a whole neighbourhood ill, so the government has to act for everyone.",
      definition:
        "- **Communicable diseases** spread from one person to another through **water, food, air** or contact: for example cholera, diarrhoea, tuberculosis, the common cold. **Clean water and sanitation** prevent many of them.\n" +
        "- **Public health services** (primary health centres, government hospitals) are run by the government, are **free or cheap**, and aim to serve **everyone**, rich or poor. **Private** health services charge fees and are mostly in towns.\n" +
        "- Good health is linked to the **Right to Life**; the government must give everyone access to health care.\n" +
        "- **Generic medicines** contain the same active ingredient as a branded medicine but **cost much less**. The **National Medical Commission's Code of Medical Ethics** says every physician should, as far as possible, prescribe medicines by their **generic names**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Communicable disease", "Spreads from person to person through water, food, air or contact"],
            pyqExampleId: "b5b4e47a-ebf4-4dff-9f58-40c23625efb4",
            noteAmber: "Paper II, January 2024.",
          },
          { cells: ["Congenital disease", "Present from birth; it does not spread"] },
          { cells: ["Generic medicine", "Same active ingredient as a brand, at a lower price"] },
          { cells: ["Public health service", "Run by the government, free or low-cost, meant for all"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "After heavy rains, many people in one colony fall ill with diarrhoea, and the cause is found in a broken water pipe. What kind of disease is this, and what should the government do first?",
        steps: [
          "Diarrhoea spread through contaminated water passes from source to many people: a communicable disease.",
          "The first step is to repair the pipe and supply clean water, then treat the sick at public health centres.",
        ],
        answer: "A communicable (water-borne) disease; repair the pipe and give clean water",
      },
      practiceSet: [
        { prompt: "Name two ways a communicable disease can spread.", answer: "Any two: water, food, air, contact." },
        { prompt: "Is a disease present from birth communicable?", answer: "No. It is congenital." },
        { prompt: "Why are generic medicines good for poor patients?", answer: "They work the same as branded ones but cost much less." },
        { prompt: "Who runs a primary health centre: the government or a private company?", answer: "The government." },
      ],
      pyqExampleId: "dddc5e67-0b32-4420-b796-7cec8a12c094",
      traps: [
        {
          title: "Generic, not genetic",
          body: "The prescribing rule is about GENERIC medicines (cheap equivalents). 'Genetic' is a look-alike word set as a trap.",
        },
        {
          title: "Communicable means it spreads",
          body: "Genetic and congenital diseases are present from birth and do not pass from person to person.",
        },
      ],
    },
  ],
};
