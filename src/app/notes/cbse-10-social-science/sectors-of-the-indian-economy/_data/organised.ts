import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_SI_ORGANISED_NOTE: SubtopicNote = {
  subtopicName: "Division of Sectors as Organised and Unorganised",
  title: "Organised and Unorganised Work",
  oneLineDefinition:
    "Work is organised when the job is regular and registered units follow government rules; unorganised when small scattered units do not.",
  whyItMatters:
    "42 questions, 27 of them from board papers between 2023 and 2026, including a source based set of three parts in 2025. Expect 1 mark items on spotting which work is organised, 3 mark answers on either sector and 5 mark comparisons.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxsi-organised",
      name: "Features of the organised sector",
      intuition:
        "An office clerk has a letter of appointment, fixed hours and leave. Her job cannot vanish on a whim.",
      definition:
        "- Terms of employment are **regular** and work is **assured**.\n" +
        "- Units are **registered** with the government and must follow laws: the Factories Act, Minimum Wages Act, Payment of Gratuity Act, Shops and Establishments Act.\n" +
        "- People who work on their own can be organised too, if they register and follow the rules.\n" +
        "- Many organised jobs have recently moved to casual or contract work.",
      table: {
        columns: ["Benefit", "What it means"],
        rows: [
          {
            cells: ["Job security", "Cannot be removed without reason"],
            noteAmber: "Board 2026 asked for its main characteristics (3 marks).",
          },
          { cells: ["Fixed hours and overtime", "Extra work is paid for"] },
          { cells: ["Paid leave and holidays", "Wages continue during leave"] },
          { cells: ["Provident fund, gratuity, pension", "Money saved and paid at or after retirement"] },
          { cells: ["Medical and safe workplace", "Drinking water, safe surroundings"] },
        ],
      },
      selfCheckExample: {
        prompt: "A nurse in a government hospital gets leave and provident fund. Which sector is she in and how do you know?",
        steps: ["Her hospital is registered and follows rules.", "Leave and provident fund are organised sector benefits."],
        answer: "The organised sector",
      },
      practiceSet: [
        { prompt: "Name one law that organised units must follow.", answer: "The Factories Act (or the Minimum Wages Act)" },
        { prompt: "What is extra pay for work beyond fixed hours called?", answer: "Overtime" },
        { prompt: "Name a benefit paid at retirement.", answer: "Gratuity (or pension)" },
      ],
      pyqExampleId: "88e42c4a-0148-41ab-9bab-2c6d2eb32879",
      traps: [
        {
          title: "Listing benefits without the basis",
          body: "Start with regular terms and registration under government rules, then the benefits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-unorganised",
      name: "Unorganised workers and why they need protection",
      intuition:
        "A man who carries loads all day is paid only when he works and can be told tomorrow that there is no work.",
      definition:
        "- **Small, scattered units** largely outside government control; rules exist but are **not followed**.\n" +
        "- Low and often irregular wages, no overtime, paid leave or sick leave, insecure jobs that depend on the employer.\n" +
        "- **Rural:** landless labourers, small and marginal farmers, sharecroppers, artisans. **Urban:** small scale industry, casual construction and transport workers, street vendors, head load workers, rag pickers.\n" +
        "- Many workers from Scheduled Castes, Scheduled Tribes and backward communities are here and also face discrimination.\n" +
        "- **Protection:** timely seeds, credit, storage and marketing for farmers; raw material and marketing help for small industry; fair wages, safety and social security for casual workers.",
      authoredExample: {
        prompt: "A construction worker is paid by the day, has no safety gear and no sick pay. Name the protection that answers each problem. (3 marks)",
        steps: [
          "Daily pay that may stop: a fair minimum wage, paid on time.",
          "No safety gear: rules on a safe workplace, checked by inspection.",
          "No sick pay: social security such as health cover.",
        ],
        answer: "Wage, safety and social security protection",
      },
      selfCheckExample: {
        prompt: "Suggest one support each for a marginal farmer and a street vendor.",
        steps: ["The farmer needs timely credit and seeds.", "The vendor needs small loans and a safe place to sell."],
        answer: "Credit and seeds for the farmer; loans and a safe place for the vendor",
      },
      practiceSet: [
        { prompt: "Name one urban group that works in the unorganised sector.", answer: "Head load workers (or street vendors)" },
        { prompt: "What happens to many seasonal workers in the off season?", answer: "They are asked to leave or find no work" },
        { prompt: "Why do firms sometimes put work outside the organised sector?", answer: "To evade taxes and avoid labour laws" },
      ],
      pyqExampleId: "17b078e6-10e3-416a-b3fd-5650a03aa9b0",
      traps: [
        {
          title: "Unorganised means no laws",
          body: "Rules and regulations do exist. The trouble is that these units do not follow them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxsi-compare-org",
      name: "Organised against unorganised",
      intuition:
        "Put the two side by side, one point a row, and every difference is easy to write.",
      definition:
        "- For a difference question, compare the **same point** on both sides.\n" +
        "- Write at least three pairs for 3 marks and five for 5 marks.\n" +
        "- Finish with an example of each, such as a teacher in a government school and a daily wage labourer.",
      table: {
        columns: ["Point", "Organised", "Unorganised"],
        rows: [
          {
            cells: ["Rules", "Registered and follows government laws", "Outside control; rules not followed"],
            noteAmber: "Board 2024 asked for the differences (5 marks).",
          },
          { cells: ["Job", "Regular and secure", "Irregular; can be ended any day"] },
          { cells: ["Hours", "Fixed, with paid overtime", "Long, without overtime"] },
          { cells: ["Benefits", "Paid leave, provident fund, gratuity, medical", "Usually none"] },
          { cells: ["Pay", "Usually a monthly salary", "Low, often daily or irregular"] },
        ],
      },
      selfCheckExample: {
        prompt: "Kamal works from morning to night at a shop, gets daily wages and no holiday. Which features put him in the unorganised sector?",
        steps: ["No paid leave or holidays.", "No overtime for long hours and pay only on days worked."],
        answer: "No benefits, long hours without overtime and irregular pay",
      },
      practiceSet: [
        { prompt: "Which sector has a written appointment letter?", answer: "Organised" },
        { prompt: "In which sector is a farmer working on his own land?", answer: "Unorganised" },
        { prompt: "In which sector is a handloom weaver working in her own house?", answer: "Unorganised" },
      ],
      pyqExampleId: "fb1cc7ae-92c7-408f-82f4-2b60576b8626",
      traps: [
        {
          title: "Big factory means organised, always",
          body: "Workers hired casually by a big unit may still lack security and benefits. Judge the conditions of the job.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-workers-data",
      name: "Counting workers in each sector",
      intuition:
        "Sort each kind of worker into organised or unorganised first, then add.",
      definition:
        "- **Organised:** work in registered workplaces, such as schools, hospitals and large factories.\n" +
        "- **Unorganised:** own farm, home weaving, street and construction work, unregistered workshops.\n" +
        "- The book's figures, in millions: primary 1 organised of 232; secondary 41 of 115; tertiary 40 of 128; total 82 of 475.\n" +
        "- So about **17 per cent** of workers are organised and **83 per cent** unorganised; in the primary sector almost all are unorganised.",
      formula: {
        latex: "\\text{Share} = \\dfrac{\\text{workers in the group}}{\\text{all workers}} \\times 100",
        symbols: [{ symbol: "\\(\\text{Share}\\)", meaning: "percentage of all workers" }],
        label: "Share of a group of workers",
      },
      authoredExample: {
        prompt: "A city has 5,00,000 workers, of whom 3,00,000 are unorganised. Of a total income of Rs 40,000 million, Rs 24,000 million comes from the organised sector. Compare the shares of workers and income of the unorganised sector. (3 marks)",
        steps: [
          "Workers: \\(\\dfrac{3}{5} \\times 100 = 60\\%\\).",
          "Income: \\(40000 - 24000 = 16000\\) million, which is \\(\\dfrac{16000}{40000} \\times 100 = 40\\%\\).",
          "A larger share of workers gets a smaller share of income.",
        ],
        answer: "60 per cent of workers earn only 40 per cent of income",
      },
      selfCheckExample: {
        prompt: "In a sector 37 million of 100 million workers are organised. What percentage is unorganised?",
        steps: ["Unorganised \\(= 100 - 37 = 63\\) million.", "\\(\\dfrac{63}{100} \\times 100 = 63\\%\\)."],
        answer: "63 per cent",
      },
      practiceSet: [
        { prompt: "Which of the three sectors has the fewest organised workers?", answer: "Primary" },
        { prompt: "Of 475 million workers, about what share is organised?", answer: "About 17 per cent" },
        { prompt: "Is a teacher in a government school organised or unorganised?", answer: "Organised" },
      ],
      pyqExampleId: "1e747da6-096e-49dc-96a3-a74d250526cb",
      traps: [
        {
          title: "Percentage of the wrong total",
          body: "Divide by all the workers asked about, not by the other group.",
        },
      ],
    },
  ],
};
