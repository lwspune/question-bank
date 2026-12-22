import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_FW_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Forest and Wildlife",
  title: "Conserving Forests and Wildlife: Laws, Parks and People",
  oneLineDefinition:
    "India protects its forests and wildlife through the Wildlife (Protection) Act of 1972, Project Tiger and a network of national parks and sanctuaries, and increases forest wealth by planting trees with the help of local people.",
  whyItMatters:
    "4 questions. Three are MCQs asking the state of a national park or sanctuary: Simlipal (2024), Sariska (2025) and Dalma (2026). The fourth, in 2024, was a written answer on the measures to increase forest wealth in India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxfw-protected-areas",
      name: "National parks, sanctuaries and tiger reserves",
      intuition:
        "Think of each park as a protected home with an address. The MCQ gives the name of the home and asks for its state. Learn each one with its state and the animal it is famous for, and the address sticks.",
      definition:
        "- **Why conserve:** conservation keeps our **ecological diversity** and our life-support systems, **water, air and soil**, and the **genetic diversity** of plants and animals for breeding.\n" +
        "- The **Indian Wildlife (Protection) Act, 1972** banned hunting, gave legal protection to habitats and restricted trade in wildlife; an all-India list of protected species was published. Governments then set up **national parks and wildlife sanctuaries**.\n" +
        "- **Project Tiger** was launched in **1973**, when the tiger count had fallen to **1,827** from about **55,000** at the start of the century. Poaching, shrinking habitat and loss of prey were the main threats.\n" +
        "- Tiger reserves named in the book: **Corbett** (Uttarakhand), **Sundarbans** (West Bengal), **Bandhavgarh** (Madhya Pradesh), **Sariska** (Rajasthan), **Manas** (Assam) and **Periyar** (Kerala).\n" +
        "- In **Bihar**, the **Valmiki** tiger reserve lies in West Champaran.",
      table: {
        columns: ["Park or sanctuary", "State", "Known for"],
        rows: [
          { cells: ["Dalma Wildlife Sanctuary", "Jharkhand, near Jamshedpur", "Elephants"], noteAmber: "Board 2026 asked where Dalma Wildlife Sanctuary is.", pyqExampleId: "c7c157b0-6659-4c8c-a14f-c2aea5f8f248" },
          { cells: ["Simlipal National Park", "Odisha, Mayurbhanj district", "Tigers (a tiger reserve)"], noteAmber: "Board 2024 asked the state of Simlipal National Park.", pyqExampleId: "79c41489-b728-42b1-9414-5098964bd64d" },
          { cells: ["Sariska", "Rajasthan, Alwar district", "Tigers; villagers fought mining here"], noteAmber: "Board 2025 asked the state of Sariska Wildlife Sanctuary.", pyqExampleId: "13e3ec0f-7020-4412-8615-51d946793e93" },
          { cells: ["Valmiki", "Bihar, West Champaran", "Tigers (a tiger reserve)"] },
          { cells: ["Kaziranga", "Assam", "One-horned rhinoceros"] },
          { cells: ["Gir", "Gujarat", "Asiatic lion"] },
          { cells: ["Corbett", "Uttarakhand", "Tigers"] },
          { cells: ["Periyar", "Kerala", "Tigers and elephants"] },
        ],
        caption: "Wrong options are real states placed with the wrong park, so learn the park and state as a pair.",
      },
      selfCheckExample: {
        prompt: "In which state is the Kaziranga National Park, and which animal is it famous for?",
        steps: [
          "Kaziranga lies on the Brahmaputra plain in Assam.",
          "It is famous for the one-horned rhinoceros.",
        ],
        answer: "Assam; the one-horned rhinoceros",
      },
      practiceSet: [
        { prompt: "In which year was Project Tiger launched?", answer: "1973" },
        { prompt: "In which year was the Indian Wildlife (Protection) Act passed?", answer: "1972" },
        { prompt: "Name the tiger reserve of Bihar.", answer: "Valmiki Tiger Reserve, West Champaran" },
      ],
      pyqExampleId: "c7c157b0-6659-4c8c-a14f-c2aea5f8f248",
      traps: [
        {
          title: "Dalma placed in Uttarakhand",
          body: "Dalma is in Jharkhand, near Jamshedpur. Uttarakhand's best-known park is Corbett.",
        },
        {
          title: "Simlipal placed in Karnataka or Kerala",
          body: "Simlipal is in Odisha. Kerala's tiger reserve is Periyar.",
        },
        {
          title: "Project Tiger and the Wildlife Act years swapped",
          body: "The Act came first, in 1972. Project Tiger followed in 1973.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxfw-increase-forests",
      name: "Measures to increase forest wealth",
      intuition:
        "A forest grows back the way savings grow: put more in and take less out. Plant trees on bare land, stop cutting and burning, and bring in the people who live beside the forest as its guards.",
      definition:
        "**Plant more:**\n" +
        "- **Afforestation** on wasteland and degraded land.\n" +
        "- **Social forestry and agro-forestry:** trees on roadsides, canal banks, village common land and farms.\n" +
        "- **Van Mahotsav** and similar drives to plant trees and spread awareness.\n" +
        "**Cut less:**\n" +
        "- Stop **illegal felling**, control **grazing** and **forest fires**.\n" +
        "- Use **gas and solar energy** in place of firewood.\n" +
        "**Protect and share:**\n" +
        "- Keep forests as **reserved and protected forests**, national parks and sanctuaries.\n" +
        "- **Joint Forest Management (JFM):** local communities help manage degraded forests and share their benefits. It began in **1988**, when **Odisha** passed the first resolution.\n" +
        "- People's movements: the **Chipko movement** in the Himalayas resisted felling and showed that community planting of local species works.",
      authoredExample: {
        prompt: "Suggest two steps a village can take to increase the forest around it.",
        steps: [
          "Step 1: plant trees on the village common land, roadsides and canal banks (social forestry).",
          "Step 2: join the Forest Department in Joint Forest Management, guarding the forest from felling and fire in return for a share of its produce.",
        ],
        answer: "Social forestry on common land, and Joint Forest Management with the Forest Department",
      },
      selfCheckExample: {
        prompt: "How does using cooking gas in villages help forests?",
        steps: [
          "Families that cook on gas need less firewood.",
          "So fewer trees are cut, and the forest can grow back.",
        ],
        answer: "It reduces the cutting of trees for firewood",
      },
      practiceSet: [
        { prompt: "Which state passed the first resolution for Joint Forest Management?", answer: "Odisha" },
        { prompt: "Which movement in the Himalayas resisted the felling of trees?", answer: "The Chipko movement" },
        { prompt: "What is planting trees on roadsides and canal banks called?", answer: "Social forestry" },
      ],
      pyqExampleId: "bbd03ec2-b723-4978-ae8e-fe8d354a4e47",
      traps: [
        {
          title: "Only \"plant more trees\"",
          body: "A full answer has several different measures: afforestation, stopping felling and fires, protected areas and Joint Forest Management.",
        },
        {
          title: "Joint Forest Management run by the government alone",
          body: "JFM brings local communities in to manage degraded forests with the Forest Department, and they share the benefits.",
        },
      ],
    },
  ],
};
