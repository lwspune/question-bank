import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_STUDY_NOTE: SubtopicNote = {
  subtopicName: "Geography as a Social Study and a Science",
  title: "Geography as a Social Study and a Science",
  oneLineDefinition:
    "Geography studies where things are on the Earth and how they spread over it, so its main tool is the map, drawn with an agreed set of colours and symbols.",
  whyItMatters:
    "2 questions, both from Paper II: one from July 2024 and one from 15 December 2024. One asks which colour a physical map uses for a plateau; the other asks which ideas a geography teacher can show on a map, which tests whether you know that a map shows things with a place and a spread.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgest-maps",
      name: "Maps: what they show and how",
      intuition:
        "If a thing has a place on the Earth, or spreads over an area, you can put it on a map. If it has no place, you cannot.",
      definition:
        "- A **map** is a drawing of the Earth's surface, or a part of it, on a flat surface, drawn to a **scale**.\n" +
        "- Its three parts are **distance** (shown by the scale), **direction** (north is usually at the top) and **symbols** (agreed signs for roads, rivers, railway lines and so on).\n" +
        "- **Physical (relief) maps** show natural features such as mountains, plateaus, plains, rivers and oceans. **Political maps** show countries, states, cities and towns. **Thematic maps** show one theme, such as rainfall, forests or crops.\n" +
        "- A map can show a **physical feature** with a fixed place (an ocean basin, a strait, a mountain) and a **distribution** over an area (rainfall in July, the spread of a crop). A general idea with no place, such as 'the atmosphere of a city', cannot be plotted.\n" +
        "- A **sketch** is drawn without scale, from memory; a **plan** is a drawing of a small area on a large scale, such as a house or a school.",
      table: {
        columns: ["Colour on a physical map", "What it shows"],
        rows: [
          { cells: ["Blue", "Water bodies: oceans, seas, rivers and lakes"] },
          { cells: ["Brown", "Mountains"] },
          {
            cells: ["Yellow", "Plateaus, such as the Deccan Plateau"],
            pyqExampleId: "930a1a1d-f03c-4c29-bde7-def2eca99bad",
            noteAmber: "Paper II, July 2024: the Deccan Plateau is shown in yellow.",
          },
          { cells: ["Green", "Plains"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 6 teacher wants a map that shows only where rice is grown in India. Which kind of map is it, and why?",
        steps: [
          "The map shows one theme (the spread of one crop), not landforms or borders.",
          "A map that shows one theme over an area is a thematic map.",
        ],
        answer: "A thematic map, because it shows the distribution of one theme",
      },
      practiceSet: [
        { prompt: "Name the three parts of a map.", answer: "Distance (scale), direction and symbols." },
        { prompt: "Which colour shows plains on a physical map?", answer: "Green" },
        { prompt: "A drawing of a school building on a large scale is a map, a sketch or a plan?", answer: "A plan" },
        { prompt: "Can the location of the Himalayas be shown on a map?", answer: "Yes. It is a physical feature with a fixed place." },
      ],
      pyqExampleId: "4a6117ce-6413-4cab-bbd2-8b04eee6bc96",
      traps: [
        {
          title: "Brown is for mountains, yellow for plateaus",
          body: "Students mix the two. On a physical map mountains are brown and plateaus are yellow; plains are green and water is blue.",
        },
        {
          title: "Only things with a place go on a map",
          body: "Rainfall in a month can be mapped because it is spread over places. A vague idea with no location, like a city's 'atmosphere', is the odd one out.",
        },
      ],
    },
  ],
};
