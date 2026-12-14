import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_RELIEF_NOTE: SubtopicNote = {
  subtopicName: "Relief: Ranges, Peaks and the Plateau",
  title: "Relief: Ranges, Peaks and the Plateau",
  oneLineDefinition:
    "The Sahyadri and its peaks, the Satpuda and the hills of the north-east, the three ranges that branch east across the plateau, and the basalt plateau itself.",
  whyItMatters:
    "Twenty-four questions in the bank. Five ask for peaks in order of height. Learn the peak heights in order, and each eastern range with the two rivers it divides.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmre-peaks",
      name: "The Sahyadri and its peaks",
      intuition:
        "The Sahyadri runs north to south along western Maharashtra and is the state's main water divide (जलविभाजक).",
      definition:
        "- The **Sahyadri** separates the short west-flowing rivers of the Konkan from the long east-flowing rivers of the plateau.\n" +
        "- Peaks in order of height: **Kalsubai** (about 1,646 m, the highest), **Salher** (about 1,567 m, second), **Mahabaleshwar** (about 1,438 m), **Saptashrungi** (about 1,416 m), **Trimbakeshwar** (about 1,304 m), **Mangi-Tungi** (about 1,100 m).\n" +
        "- **Astambha** is the highest peak of the **Satpuda** in Maharashtra.",
      table: {
        columns: ["Peak", "Height"],
        rows: [
          { cells: ["Kalsubai", "About 1,646 m, highest"], pyqExampleId: "4398dd77-d346-4444-be22-b7d79d2e65f0" },
          { cells: ["Salher", "About 1,567 m, second"], pyqExampleId: "ff558e25-e416-4a1a-ad95-0105c8a3e19d" },
          { cells: ["Mahabaleshwar", "About 1,438 m"], pyqExampleId: "d7cc6305-a3bd-4cf6-a688-16a864838f70" },
          { cells: ["Saptashrungi", "About 1,416 m"], pyqExampleId: "d7cc6305-a3bd-4cf6-a688-16a864838f70" },
          { cells: ["Trimbakeshwar, Mangi-Tungi", "About 1,304 m, about 1,100 m"], pyqExampleId: "ce487bc4-d405-408b-915d-f1adccbcb73e" },
          { cells: ["Astambha", "Highest of the Satpuda in Maharashtra"], pyqExampleId: "92b4aa2b-99f5-42de-b36c-7956b2ab7b96" },
        ],
      },
      pyqExampleId: "d7cc6305-a3bd-4cf6-a688-16a864838f70",
      selfCheckExample: {
        prompt: "Put Salher, Saptashrungi, Mahabaleshwar and Kalsubai in descending order of height.",
        steps: [
          "Kalsubai is the highest peak of the state, and Salher comes second.",
          "Mahabaleshwar is a little higher than Saptashrungi.",
        ],
        answer: "Kalsubai, Salher, Mahabaleshwar, Saptashrungi.",
      },
      practiceSet: [
        { prompt: "Which is the second highest peak of Maharashtra?", answer: "Salher" },
        { prompt: "Which range is the main water divide of Maharashtra?", answer: "The Sahyadri" },
        { prompt: "In which range is Astambha peak?", answer: "The Satpuda" },
      ],
      traps: [
        {
          title: "Salher, not Torna, is second",
          body: "**Torna** and **Ghodav** are famous forts and hills, but the **second** highest peak is **Salher**, after Kalsubai.",
        },
        {
          title: "Astambha is Satpuda, not Sahyadri",
          body: "Most peaks in the paper are Sahyadri peaks. **Astambha** stands in the **Satpuda**, in the north.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmre-ranges",
      name: "The Satpuda and the eastern ranges",
      intuition:
        "From the Sahyadri three ranges branch east across the plateau, and each one divides two river basins.",
      definition:
        "- The **Satpuda** lies along the **northern** border. The **Gavilgad** hills of **Melghat** (Amravati), with the hill station **Chikhaldara**, lie in the **north-east**, not the south. The **Darekasa** hills are in **Gondia**.\n" +
        "- From **north to south**, the ranges branching east are: **Satmala-Ajanta**, then **Harishchandragad-Balaghat**, then **Shambhu Mahadev**. Listed peak by peak, north to south: Ajanta, Satmala, Harishchandragad, Shambhu Mahadev.\n" +
        "- **Satmala-Ajanta** divides the **Tapi** basin from the **Godavari**.\n" +
        "- **Harishchandra-Balaghat** divides the **Godavari** from the **Bhima**.\n" +
        "- **Shambhu Mahadev** divides the **Bhima** from the **Krishna**.",
      table: {
        columns: ["Range or hills", "Where, or what it divides"],
        rows: [
          { cells: ["Satpuda; Gavilgad", "North; north-east (Melghat)"], pyqExampleId: "4200ba13-8a44-4cca-871c-974903821bc1" },
          { cells: ["Darekasa hills", "Gondia, north-east"], pyqExampleId: "c3ec1f7a-eb97-4650-bb53-fbb96e6f43d7" },
          { cells: ["Satmala-Ajanta", "Tapi and Godavari"], pyqExampleId: "8027baec-fd36-4e31-9fda-f146d5bc41a1" },
          { cells: ["Shambhu Mahadev", "Bhima and Krishna"], pyqExampleId: "78fd65af-4580-4f44-96bc-247ec11e2aef" },
          { cells: ["North to south", "Ajanta, Satmala, Harishchandragad, Shambhu Mahadev"], pyqExampleId: "ca11566f-6eb7-4bc0-8ea3-8cbb17477198" },
        ],
      },
      pyqExampleId: "8027baec-fd36-4e31-9fda-f146d5bc41a1",
      selfCheckExample: {
        prompt: "Between which two rivers does the Shambhu Mahadev range lie?",
        steps: [
          "It is the southernmost of the three ranges that branch east from the Sahyadri.",
          "It divides the Bhima basin from the Krishna basin.",
        ],
        answer: "The Bhima and the Krishna.",
      },
      practiceSet: [
        { prompt: "Which range divides the Tapi basin from the Godavari basin?", answer: "Satmala-Ajanta" },
        { prompt: "In which district are the Darekasa hills?", answer: "Gondia" },
        { prompt: "In which hills is Chikhaldara?", answer: "The Gavilgad hills of the Satpuda (Melghat)" },
      ],
      traps: [
        {
          title: "Shambhu Mahadev is Bhima-Krishna",
          body: "A statement puts **Shambhu Mahadev** between the **Godavari** and the **Bhima**. That is **Harishchandra-Balaghat**; Shambhu Mahadev is **Bhima-Krishna**.",
        },
        {
          title: "Gavilgad is north-east, not south",
          body: "**Gavilgad** and **Melghat** are in **Amravati**, in the north-east. A statement placing them in the south is the incorrect one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmre-plateau",
      name: "The basalt plateau",
      intuition:
        "Most of Maharashtra is a plateau (पठार) built of layer upon layer of lava (लाव्हा), the Deccan Trap.",
      definition:
        "- The plateau east of the Sahyadri is the **Maharashtra** or **Deccan Plateau**.\n" +
        "- Most of it is **basalt** (बेसॉल्ट), formed as **lava** flows cooled one on another. Village houses on the plateau are built of this local **basalt**.\n" +
        "- On the Konkan coast stand **laterite** plateaus. Laterite forms by **chemical** weathering of basalt in heavy rain and heat, not by mechanical weathering.\n" +
        "- Most of the plateau slopes **east**, with its rivers; the **Tapi** basin in the north slopes **west**.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Plateau east of the Sahyadri", "Maharashtra or Deccan Plateau"], pyqExampleId: "88b6e119-9e56-46d9-9fb4-9ca6a221bf2c" },
          { cells: ["Rock of the plateau", "Basalt, from lava flows"], pyqExampleId: "fc708323-8fcf-4804-9f0a-1bc6047cffde" },
          { cells: ["Rural building stone", "Basalt"], pyqExampleId: "21a77cc5-1cd3-4f95-ae17-533192793bb8" },
          { cells: ["Laterite", "Chemical weathering of basalt"], pyqExampleId: "e0109f6b-1c8b-4ca8-936a-fd0cfdfc206c" },
          { cells: ["Tapi basin", "Slopes west"], pyqExampleId: "32eba57a-f966-4d2a-8b35-1f2a900d5ca2" },
        ],
      },
      pyqExampleId: "fc708323-8fcf-4804-9f0a-1bc6047cffde",
      selfCheckExample: {
        prompt: "How is laterite formed?",
        steps: [
          "Heavy rain and high heat on the Konkan coast attack the basalt.",
          "This chemical weathering leaches it and leaves laterite.",
        ],
        answer: "By chemical weathering of basalt.",
      },
      practiceSet: [
        { prompt: "Which rock covers most of the Maharashtra plateau?", answer: "Basalt" },
        { prompt: "Which way does the Tapi basin slope?", answer: "West" },
        { prompt: "What is the plateau east of the Sahyadri called?", answer: "The Maharashtra or Deccan Plateau" },
      ],
      traps: [
        {
          title: "Chemical, not mechanical",
          body: "The statement that laterite comes from **mechanical** weathering is the wrong one. It is **chemical** weathering.",
        },
        {
          title: "The Tapi is the exception",
          body: "Most of the plateau slopes east, so a statement that the **Tapi** basin slopes **east** sounds right. The Tapi flows **west**.",
        },
      ],
    },
  ],
};
