import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GM_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population, Districts and Transport",
  title: "Population, Districts and Transport",
  oneLineDefinition:
    "Maharashtra's Census 2011 figures, district densities and growth, the Mumbai region, the Mumbai-Pune Expressway and the talukas of Nandurbar.",
  whyItMatters:
    "Thirteen questions in the bank, eight of them on Census 2011. Several print a table of district figures, so learn the few numbers below exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgmpo-census",
      name: "Census 2011 for the state",
      intuition:
        "Maharashtra's towns grew far faster than its villages, and its town sex ratio rose while the villages' fell.",
      definition:
        "- Maharashtra is **second** in population; density **365**; literacy **82.91%**; sex ratio **929**, not 925.\n" +
        "- The state's density equals **Aurangabad** (Chhatrapati Sambhajinagar) district's (365).\n" +
        "- 2001-2011: urban growth (about 45%) was **more than double** rural (about 13%); India's urban growth was also higher than rural.\n" +
        "- In Maharashtra the **urban** sex ratio **rose** and the **rural** fell; in India both rose.\n" +
        "- District growth 2001-2011: **Thane 35.94%**, **Pune 30.4%**, **Aurangabad 27.33%**, **Nandurbar 25.50%**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Rank; density; literacy", "2nd; 365; 82.91%"], pyqExampleId: "310b3f93-55a5-4165-8374-457652293135" },
          { cells: ["Sex ratio", "929"], pyqExampleId: "310b3f93-55a5-4165-8374-457652293135" },
          { cells: ["District with the state's density", "Aurangabad"], pyqExampleId: "9d33c7aa-ca65-457c-9118-7abcc73c4206" },
          { cells: ["Urban growth against rural", "More than double"], pyqExampleId: "2f760a53-9fa7-439d-8c28-99be39276548" },
          { cells: ["Sex ratio change, 2001-2011", "Urban up, rural down"], pyqExampleId: "1d197ee9-e2f1-45b8-921c-3f6ba40692df" },
          { cells: ["Thane; Pune growth", "35.94%; 30.4%"], pyqExampleId: "a3b863b7-0d66-4741-b662-2f886e196e84" },
          { cells: ["Aurangabad; Nandurbar growth", "27.33%; 25.50%"], pyqExampleId: "a3b863b7-0d66-4741-b662-2f886e196e84" },
        ],
      },
      pyqExampleId: "310b3f93-55a5-4165-8374-457652293135",
      selfCheckExample: {
        prompt: "In 2001-2011, did Maharashtra's towns or villages grow faster, and by how much?",
        steps: ["Urban population grew about 45%.", "Rural population grew about 13%."],
        answer: "The towns, by more than double the villages' rate.",
      },
      practiceSet: [
        { prompt: "What is Maharashtra's literacy rate in 2011?", answer: "82.91%" },
        { prompt: "Which district grew fastest of Thane, Pune, Aurangabad and Nandurbar?", answer: "Thane, 35.94%" },
      ],
      traps: [
        {
          title: "929, not 925",
          body: "925 is a near miss; Maharashtra's 2011 sex ratio is **929**.",
        },
        {
          title: "Thane grew faster than Pune",
          body: "An option gives Thane 25.50, which is Nandurbar's figure. Thane's was **35.94%**, the highest of the four.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgmpo-density",
      name: "District densities",
      intuition:
        "The densest districts are the Mumbai belt and Pune; most others sit between 300 and 600 per sq km.",
      definition:
        "- Densest five: **Mumbai Suburban**, Mumbai City, Thane, Pune, **Kolhapur** (fifth).\n" +
        "- Descending: **Pune** (603), **Kolhapur** (504), **Nagpur** (470), **Jalgaon** (359), **Solapur** (349).\n" +
        "- **Nashik**: density 393, sex ratio 934. **Nanded**: 319 and 943.",
      table: {
        columns: ["District", "Density (sex ratio)"],
        rows: [
          { cells: ["Mumbai Suburban", "Highest"], pyqExampleId: "e23384af-9a1a-4e17-8749-119adb0617d4" },
          { cells: ["Kolhapur", "Fifth densest; 504"], pyqExampleId: "e23384af-9a1a-4e17-8749-119adb0617d4" },
          { cells: ["Pune, Kolhapur, Nagpur, Jalgaon, Solapur", "Densest first"], pyqExampleId: "4ee56580-fa65-45d3-9f05-364a58041cce" },
          { cells: ["Nashik", "393 (934)"], pyqExampleId: "4f0909f3-c63a-4671-84eb-61ae084f8e70" },
          { cells: ["Nanded", "319 (943)"], pyqExampleId: "4f0909f3-c63a-4671-84eb-61ae084f8e70" },
        ],
      },
      pyqExampleId: "4ee56580-fa65-45d3-9f05-364a58041cce",
      selfCheckExample: {
        prompt: "Which is denser, Nagpur or Jalgaon?",
        steps: ["Nagpur has about 470 people per sq km.", "Jalgaon has about 359."],
        answer: "Nagpur.",
      },
      practiceSet: [
        { prompt: "Which district is the fifth densest?", answer: "Kolhapur" },
        { prompt: "What is Nashik's density in 2011?", answer: "393 per sq km" },
      ],
      traps: [
        {
          title: "Thane's 886 is its sex ratio",
          body: "The table prints **886** as Thane's density and 986 as its sex ratio. 886 is its sex ratio; its density is over 1,100.",
        },
        {
          title: "Solapur is the least dense of the five",
          body: "Jalgaon and Solapur are close, but **Solapur** comes last.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgmpo-places",
      name: "Mumbai region, Expressway and Nandurbar",
      intuition:
        "Three one-line facts: how many corporations make the Mumbai region, how long the Expressway is, and the order of Nandurbar's talukas.",
      definition:
        "- The **Mumbai Metropolitan Region** (6,328 sq km) has **9** municipal corporations.\n" +
        "- The **Mumbai-Pune Expressway**, India's first six-lane high-speed road, is about **93 km** long.\n" +
        "- Nandurbar talukas (तालुका) from north to south: **Dhadgaon**, **Taloda**, **Nandurbar**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Corporations in the Mumbai region", "9"], pyqExampleId: "76907052-93ac-49db-b0a7-663ae6551c1c" },
          { cells: ["Mumbai-Pune Expressway", "About 93 km"], pyqExampleId: "04ed972d-3ecf-40e3-9586-3c20d0b4ec10" },
          { cells: ["Nandurbar talukas, north to south", "Dhadgaon, Taloda, Nandurbar"], pyqExampleId: "b884e987-7072-429c-bf17-ad222d6dd280" },
        ],
      },
      pyqExampleId: "b884e987-7072-429c-bf17-ad222d6dd280",
      selfCheckExample: {
        prompt: "Which Nandurbar taluka lies farthest north?",
        steps: ["The north of the district is the Satpuda hill country.", "Dhadgaon (Akrani) lies in those hills."],
        answer: "Dhadgaon.",
      },
      practiceSet: [
        { prompt: "How long is the Mumbai-Pune Expressway?", answer: "About 93 km" },
        { prompt: "How many municipal corporations make up the Mumbai region?", answer: "9" },
      ],
      traps: [
        {
          title: "93 km, not 83 or 103",
          body: "The options sit 10 km apart; the Expressway is about **93 km**.",
        },
        {
          title: "Dhadgaon is the northern one",
          body: "Options start with Shahada, Navapur or Akkalkuva. All lie south of **Dhadgaon**.",
        },
      ],
    },
  ],
};
