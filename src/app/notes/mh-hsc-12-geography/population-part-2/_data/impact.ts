import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_IMPACT_NOTE: SubtopicNote = {
  subtopicName: "Impact of Migration on Population Structure",
  title: "Impact of Migration: Donor and Recipient Regions",
  oneLineDefinition:
    "How migration changes the distribution, density, sex ratio and age structure of the region people leave and the region they reach.",
  whyItMatters:
    "Six questions, three from board papers: distinguish the donor region from the recipient region (2024 and 2026) and a true or false on migration and density (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp2-donor-recipient",
      name: "Donor and recipient regions",
      intuition:
        "When young men leave a village for the city, the village is left with children, women and the old, and the city fills up with working men.",
      definition:
        "Migration affects the **distribution and density** of population in two regions: the **donor region** (people leave) and the **recipient region** (people arrive).\n\n" +
        "**Donor region:** population falls; facilities built for people (housing, water, transport, schools) are **under-used**. Sex ratio and age structure change: in **Kerala**, many working men go abroad, so its sex ratio is high (**1084**, Census 2011) and children and the old outnumber the young.\n\n" +
        "**Recipient region:** **pressure on facilities** (housing, water, transport); farmland on the fringe turns into housing; **land prices** rise; **slums** grow; inequality and **crime** may rise. The sex ratio is often low (**Mumbai 832, Pune 948**) and the working age group large. But new ideas mix, research and **economic development** grow.",
      table: {
        columns: ["Basis", "Donor region", "Recipient region"],
        rows: [
          { cells: ["Direction", "People leave", "People arrive"], pyqExampleId: "04f3a4ac-5b93-4bfd-a0ec-b4ee018e4207" },
          { cells: ["Population", "Decreases", "Increases"], pyqExampleId: "8599006c-134e-4aea-9a92-be5c9666e438" },
          { cells: ["Facilities", "Under-used", "Under pressure, slums grow"] },
          { cells: ["Sex ratio", "Rises when men leave (Kerala 1084)", "Falls (Mumbai 832, Pune 948)"] },
          { cells: ["Age structure", "More children and old", "More working age people"] },
        ],
      },
      pyqExampleId: "04f3a4ac-5b93-4bfd-a0ec-b4ee018e4207",
      selfCheckExample: {
        prompt: "Why does Kerala have a higher sex ratio than other Indian states?",
        steps: ["Many working-age men from Kerala go abroad for jobs.", "So women outnumber men among those who stay."],
        answer: "Out-migration of working men raises its sex ratio.",
      },
      practiceSet: [
        { prompt: "True or false: migration affects the distribution and density of population.", answer: "True" },
        { prompt: "Name one positive effect of migration on the recipient region.", answer: "Exchange of new ideas and faster economic development" },
      ],
      traps: [
        {
          title: "Both sides of the distinction",
          body: "In a donor against recipient answer, put the **same basis** on both sides (population, facilities, sex ratio, age structure). One-sided points lose marks.",
        },
      ],
    },
  ],
};
