import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_UU_ADMINISTRATION_NOTE: SubtopicNote = {
  subtopicName: "Urban Administration and Planned Towns",
  title: "Urban Administration and Planned Towns",
  oneLineDefinition:
    "A city is run by an elected local body such as a municipal corporation, and some towns, from Paris to Jamshedpur, were planned before they were built.",
  whyItMatters:
    "4 questions, the most of any page. The 2025 paper had a written answer on the main organs of a municipal corporation and an MCQ on who planned the streets of Paris; 2026 asked by which Act elected municipal members were reduced and which was the planned town of undivided Bihar.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxuu-municipal-organs",
      name: "The organs of a municipal corporation",
      intuition:
        "A city is like a big school. The councillors are the class monitors chosen by the students, the Mayor is the head boy or girl, a small committee does the daily work, and the Commissioner is the principal who makes sure the decisions are carried out.",
      definition:
        "- Cities and towns are run by **urban local bodies**: a **municipal corporation** for a big city, a **municipal council** for a smaller town, and a **nagar panchayat** for a place changing from village to town.\n" +
        "- **Main organs of a municipal corporation:**\n" +
        "- **General Council (Corporation Board):** councillors elected from the **wards** of the city. It makes policies, passes the budget and approves taxes.\n" +
        "- **Mayor:** the elected head. The Mayor presides over meetings and represents the city; a **Deputy Mayor** assists.\n" +
        "- **Standing Committee** (in Bihar the **Empowered Standing Committee**): a small committee headed by the Mayor that does the main work and watches over the departments.\n" +
        "- **Municipal Commissioner:** a senior officer appointed by the state government. As chief executive, the Commissioner carries out the decisions and runs the office.",
      table: {
        columns: ["Organ", "Who", "Main work"],
        rows: [
          { cells: ["General Council", "Elected ward councillors", "Policies, budget and taxes"] },
          { cells: ["Mayor", "Elected head, helped by a Deputy Mayor", "Presides over meetings, represents the city"] },
          { cells: ["Standing Committee", "A small committee under the Mayor", "Does the main work, guides departments"] },
          {
            cells: ["Municipal Commissioner", "Officer appointed by the state government", "Carries out decisions, runs the administration"],
            noteAmber: "Board 2025 asked the main organs of a municipal corporation.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the three kinds of urban local bodies and where each works.",
        steps: [
          "Municipal corporation: a big city.",
          "Municipal council: a smaller town.",
          "Nagar panchayat: a place changing from a village into a town.",
        ],
        answer: "Municipal corporation (big city), municipal council (smaller town), nagar panchayat (area moving from rural to urban).",
      },
      practiceSet: [
        { prompt: "Who is the elected head of a municipal corporation?", answer: "The Mayor" },
        { prompt: "Who appoints the Municipal Commissioner?", answer: "The state government" },
        { prompt: "From what units are the councillors of a city elected?", answer: "Wards" },
      ],
      pyqExampleId: "ca47bc0e-e5cb-4bab-b05d-1d8a5367ae00",
      traps: [
        {
          title: "The Commissioner as the elected head",
          body: "The Mayor is elected. The Commissioner is an officer appointed by the state government who carries out the decisions.",
        },
        {
          title: "Listing names without work",
          body: "In a written answer give each organ one line on what it does, not just its name.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxuu-colonial-local-bodies",
      name: "Local self-government under the British",
      intuition:
        "The British first let Indians sit in town councils, then grew afraid of their voice and cut their seats. That push and pull is the story of the early municipalities.",
      definition:
        "- **Lord Ripon's resolution of 1882** encouraged **local self-government** with elected Indian members in towns. Ripon is called the father of local self-government in India.\n" +
        "- The **Calcutta Corporation Act of 1899**, passed under the Viceroy **Lord Curzon**, **reduced the number of elected members** in the Calcutta corporation and gave more power to officials.\n" +
        "- Indian leaders saw this as an attack on self-government and protested.\n" +
        "- Other names in the options belong to other stories: the **Vernacular Press Act** (1878) gagged Indian-language newspapers, and the **Ilbert Bill** (1883) was about Indian judges trying Europeans.",
      table: {
        columns: ["Measure", "Viceroy", "What it did"],
        rows: [
          { cells: ["Resolution on local self-government (1882)", "Lord Ripon", "More elected Indian members in towns"] },
          {
            cells: ["Calcutta Corporation Act (1899)", "Lord Curzon", "Cut the number of elected members"],
            noteAmber: "Board 2026 asked by which Act elected municipal members were reduced.",
          },
          { cells: ["Vernacular Press Act (1878)", "Lord Lytton", "Controlled Indian-language newspapers"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is Lord Ripon remembered in the history of Indian towns?",
        steps: [
          "His resolution of 1882 encouraged local self-government.",
          "It gave elected Indian members a place in the running of towns.",
        ],
        answer: "He is called the father of local self-government in India.",
      },
      practiceSet: [
        { prompt: "Under which Viceroy was the Calcutta Corporation Act passed?", answer: "Lord Curzon" },
        { prompt: "Who is called the father of local self-government in India?", answer: "Lord Ripon" },
      ],
      pyqExampleId: "2c20e646-ed70-4ad2-a817-2e1f355225a9",
      traps: [
        {
          title: "Picking the Ilbert Bill",
          body: "The Ilbert Bill was about courts and judges, not towns. The Act that cut elected members was the Calcutta Corporation Act.",
        },
        {
          title: "Ripon and Curzon swapped",
          body: "Ripon widened local self-government; Curzon cut it back. Keep the two Viceroys on opposite sides.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxuu-planned-towns",
      name: "Planned towns",
      intuition:
        "Most towns grow like a tangled creeper. A planned town is laid out first on paper, like a garden with paths drawn before a single plant goes in.",
      definition:
        "- A **planned town** is designed in advance: roads, houses, factories, markets and open spaces each get a fixed place.\n" +
        "- **Paris:** **Baron Haussmann**, under the French ruler **Napoleon III**, rebuilt Paris with **broad, straight boulevards**, open spaces and new buildings.\n" +
        "- **Garden city:** **Ebenezer Howard**, an English planner, gave the idea of the garden city, a pleasant town full of open spaces and greenery.\n" +
        "- **Jamshedpur:** planned and built around the **Tata iron and steel works**, in what was then **Bihar** and is now **Jharkhand**. It was the planned town of undivided Bihar.\n" +
        "- **New Delhi** was planned by **Edwin Lutyens and Herbert Baker**, and **Chandigarh** by **Le Corbusier**.",
      table: {
        columns: ["Planned town or idea", "Planner or base"],
        rows: [
          {
            cells: ["Paris boulevards", "Baron Haussmann"],
            noteAmber: "Board 2025 asked who planned the main streets of Paris: Baron Haussmann.",
          },
          { cells: ["Garden city", "Ebenezer Howard"] },
          {
            cells: ["Jamshedpur", "Built around the Tata iron and steel works"],
            noteAmber: "Board 2026 asked which was the planned town of undivided Bihar: Jamshedpur.",
          },
          { cells: ["New Delhi", "Edwin Lutyens and Herbert Baker"] },
          { cells: ["Chandigarh", "Le Corbusier"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which state does Jamshedpur lie today, and why was it called a town of Bihar?",
        steps: [
          "Jamshedpur lies in Jharkhand today.",
          "Jharkhand was part of Bihar until it became a separate state, so Jamshedpur was a town of undivided Bihar.",
        ],
        answer: "Jharkhand today; it was in Bihar before Jharkhand was formed.",
      },
      practiceSet: [
        { prompt: "Who gave the idea of the garden city?", answer: "Ebenezer Howard" },
        { prompt: "Who planned the city of Chandigarh?", answer: "Le Corbusier" },
        { prompt: "Around which industry was Jamshedpur built?", answer: "The Tata iron and steel works" },
      ],
      pyqExampleId: "6fddfc4a-85d8-4e86-bcc1-38620936bc03",
      traps: [
        {
          title: "Patna as the planned town",
          body: "Patna is an old city that grew over centuries. The planned industrial town of undivided Bihar was Jamshedpur.",
        },
        {
          title: "Samuel Crompton as a planner",
          body: "Samuel Crompton invented the spinning mule for the cotton industry. He planned no city.",
        },
      ],
    },
  ],
};
