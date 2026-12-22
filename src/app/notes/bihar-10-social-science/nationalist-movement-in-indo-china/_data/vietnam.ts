import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NM_VIETNAM_NOTE: SubtopicNote = {
  subtopicName: "Vietnam's Struggle for Independence",
  title: "Vietnam's Struggle for Independence",
  oneLineDefinition:
    "Vietnam's nationalists, led in the end by Ho Chi Minh, fought French rule, declared independence in 1945, defeated France in 1954, and after a long war with the USA united the country in 1975.",
  whyItMatters:
    "6 questions. A 2024 written answer asked the reasons for the rise of nationalism in Vietnam. Five MCQs asked the first government of South Vietnam (2024), the year of the first Geneva Convention (2024), the country Ho Chi Minh ruled and whom Bao Dai's government supported (both 2025), and the year Vietnam became independent of France (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxnm-rise",
      name: "Why nationalism rose in Vietnam",
      intuition:
        "Take land from farmers, tax them heavily, make them tap rubber for a foreign company, and tell their children that the ruler's culture is better. Sooner or later the people unite against the ruler. Each of those wrongs is one point in the answer.",
      definition:
        "A written answer gives the causes one a line:\n" +
        "- **Economic exploitation:** heavy taxes, loss of land, forced labour on rubber plantations.\n" +
        "- **Cultural rule:** French education and culture were pushed on the people, and educated Vietnamese were kept out of good jobs.\n" +
        "- **New ideas:** educated Vietnamese learnt modern ideas of nationalism and freedom.\n" +
        "- **Leaders:** **Phan Boi Chau** and **Phan Chu Trinh**, and later **Ho Chi Minh**, organised the people.\n" +
        "- **Examples abroad:** Japan's rise as a modern Asian power and revolutions in other lands inspired them.",
      formula: {
        label: "A causes answer",
        latex: "\\text{Exploitation} + \\text{Cultural rule} + \\text{New ideas} + \\text{Leaders} + \\text{Examples abroad}",
      },
      authoredExample: {
        prompt: "What part did Ho Chi Minh play in Vietnam's freedom struggle? Write three points.",
        steps: [
          "He brought the communist groups together and led the Vietnamese communist movement from 1930.",
          "He led the Viet Minh, the League for the Independence of Vietnam, against the Japanese and the French.",
          "He declared Vietnam's independence in 1945 and became the head of the Democratic Republic of Vietnam in the north.",
        ],
        answer: "He united the communists, led the Viet Minh, and declared independence to lead North Vietnam.",
      },
      selfCheckExample: {
        prompt: "Name two early Vietnamese nationalists before Ho Chi Minh.",
        steps: ["Both worked in the early twentieth century, one wanting armed resistance, the other reform."],
        answer: "Phan Boi Chau and Phan Chu Trinh.",
      },
      practiceSet: [
        {
          prompt: "Which Asian country's rise as a modern power inspired Vietnamese nationalists?",
          answer: "Japan",
        },
        {
          prompt: "Name one way the French exploited Vietnamese workers.",
          answer: "Forced labour on rubber plantations (or heavy taxes, or loss of land).",
        },
      ],
      pyqExampleId: "85a557db-084d-4bb5-a3ee-60ffb49c8600",
      traps: [
        {
          title: "Only economic causes",
          body: "Taxes and forced labour are one group of causes. Add the cultural side (French education), the new ideas and the leaders, or the answer stays one-sided.",
        },
        {
          title: "Ho Chi Minh as the first nationalist",
          body: "Phan Boi Chau and Phan Chu Trinh came before him. Ho Chi Minh led the later, decisive stage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxnm-1945",
      name: "From 1945 to 1975: independence, Geneva and one Vietnam",
      intuition:
        "Vietnam won its freedom twice: once on paper in 1945, when Ho Chi Minh declared it, and once on the battlefield in 1954, when France was beaten. Then the country was split, and it took twenty more years to join it again.",
      definition:
        "- **1930:** Ho Chi Minh formed the Vietnamese Communist Party.\n" +
        "- **1940s:** Japan occupied Vietnam during the Second World War. The **Viet Minh** fought the Japanese and the French.\n" +
        "- **2 September 1945:** Ho Chi Minh declared independence and formed the **Democratic Republic of Vietnam**.\n" +
        "- France tried to return. The French were defeated at **Dien Bien Phu in 1954**.\n" +
        "- **Geneva Conference, 1954:** Vietnam was divided into **North** and **South**.\n" +
        "- The USA backed the South, and a long war followed. In **1975** the South fell and Vietnam was united.",
      table: {
        columns: ["Year", "Event"],
        rows: [
          {
            cells: ["1864", "First Geneva Convention, on care of the wounded in war (not about Vietnam)"],
            noteAmber: "Board 2024 asked the year of the first Geneva Convention.",
          },
          {
            cells: ["1945", "Ho Chi Minh declares Vietnam independent"],
            noteAmber: "Board 2026 asked when Vietnam became independent from French rule.",
          },
          { cells: ["1954", "French defeat at Dien Bien Phu; Geneva Conference divides Vietnam"] },
          { cells: ["1975", "War ends and Vietnam is united"] },
        ],
      },
      pyqExampleId: "6612e534-bfda-4162-b7a9-95db3a6a8e14",
      practiceSet: [
        { prompt: "At which battle were the French defeated in Vietnam in 1954?", answer: "Dien Bien Phu" },
        { prompt: "What was the full name of the Viet Minh?", answer: "The League for the Independence of Vietnam" },
        { prompt: "In which year was Vietnam united again?", answer: "1975" },
      ],
      traps: [
        {
          title: "Geneva Convention and Geneva Conference",
          body: "The Geneva Convention of 1864 was about care for soldiers wounded in war. The Geneva Conference of 1954 divided Vietnam. Same city, different meetings.",
        },
        {
          title: "Independence when France was beaten",
          body: "Ho Chi Minh declared independence just after the Second World War ended. The French defeat at Dien Bien Phu and the division at Geneva came nine years later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxnm-division",
      name: "North and South Vietnam: Ho Chi Minh and Bao Dai",
      intuition:
        "After 1954 there were two Vietnams, each with its own leader and its own foreign friend. Learn the pairs: the North with Ho Chi Minh, the South first with Bao Dai and France, then with Ngo Dinh Diem and the USA.",
      definition:
        "- **North Vietnam:** the Democratic Republic of Vietnam, led by **Ho Chi Minh**, with its capital at **Hanoi**.\n" +
        "- **South Vietnam:** first under the government of **Bao Dai**, the former emperor, set up and backed by **France**.\n" +
        "- **Ngo Dinh Diem** removed Bao Dai and set up the Republic of Vietnam, backed by the **USA**.\n" +
        "- The North's fight to join the South led to the long war in which the USA took part.",
      table: {
        columns: ["Part", "Leader", "Backed by"],
        rows: [
          {
            cells: ["North Vietnam", "Ho Chi Minh", "Communist countries"],
            noteAmber: "Board 2025 asked which country Ho Chi Minh ruled.",
          },
          {
            cells: ["South Vietnam, first government", "Bao Dai", "France"],
            noteAmber: "Board 2024 asked who led South Vietnam's first government; 2025 asked whom it supported.",
          },
          { cells: ["South Vietnam, after Bao Dai", "Ngo Dinh Diem", "The USA"] },
        ],
      },
      pyqExampleId: "96a517a1-33e4-467e-b0df-4a4968ceafa6",
      practiceSet: [
        { prompt: "Who removed Bao Dai and set up the Republic of Vietnam in the south?", answer: "Ngo Dinh Diem" },
        { prompt: "What was the capital of North Vietnam?", answer: "Hanoi" },
      ],
      traps: [
        {
          title: "Ho Chi Minh in the South",
          body: "Ho Chi Minh led the North. The South was ruled first by Bao Dai, then by Ngo Dinh Diem.",
        },
        {
          title: "Diem as the first ruler of the South",
          body: "Ngo Dinh Diem came after Bao Dai, whom he removed. The first government of the South was Bao Dai's, backed by France.",
        },
      ],
    },
  ],
};
