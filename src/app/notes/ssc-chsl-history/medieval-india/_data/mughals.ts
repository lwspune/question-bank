import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HME_MUGHALS_NOTE: SubtopicNote = {
  subtopicName: "Mughals and Regional Powers",
  title: "Mughals and Regional Powers",
  oneLineDefinition:
    "The six great Mughals from Babur to Aurangzeb, how Akbar ran his empire, and the powers that ruled beside and after them: Vijayanagara, the Marathas, the Rajputs and the Sikhs.",
  whyItMatters:
    "Twelve questions in the bank, the biggest page of the chapter: eight from the 2025 shifts and four from the 2024 shifts. Seven are on the Mughals, three of them on Akbar alone; five are on the powers beside them. Learn the emperors in order with one event each, then the regional chiefs with their cities.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhmemg-emperors",
      name: "The great Mughals in order",
      intuition:
        "Six emperors ran from Babur's victory in 1526 to Aurangzeb's death in 1707. One event for each emperor answers most questions, and the event usually carries its year.",
      definition:
        "- **Babur** (1526 to 1530): beat **Ibrahim Lodi** at the **first battle of Panipat** (1526) and **Rana Sanga** at **Khanwa** (1527), using **cannons and matchlock guns**.\n" +
        "- **Humayun** (1530 to 1540, and again 1555 to 1556): lost his throne to **Sher Shah Sur** in 1540 and won it back fifteen years later.\n" +
        "- **Akbar** (1556 to 1605): beat **Hemu** at the **second battle of Panipat** (1556) and fought **Rana Pratap** of **Mewar** at **Haldighati** (1576).\n" +
        "- **Jahangir** (1605 to 1627): had the fifth Sikh Guru, **Guru Arjan Dev**, executed in 1606.\n" +
        "- **Shah Jahan** (1628 to 1658): built the **Taj Mahal** at Agra.\n" +
        "- **Aurangzeb** (1658 to 1707): had the ninth Sikh Guru, **Guru Tegh Bahadur**, executed in **1675**, and took **Bijapur** (1686) and **Golconda** (1687). He was the last of the great Mughals; the empire weakened after his death.\n\n" +
        "**Mewar** was the one Rajput state that never accepted Mughal rule under Akbar. **Amber** and **Marwar** made alliances and marriage ties with the Mughals.",
      table: {
        columns: ["Emperor", "Reign", "Event to remember", "Year"],
        rows: [
          { cells: ["Babur", "1526 to 1530", "First Panipat, against Ibrahim Lodi", "1526"] },
          { cells: ["Humayun", "1530 to 1556, with a gap", "Lost the throne to Sher Shah", "1540"] },
          { cells: ["Akbar", "1556 to 1605", "Second Panipat, against Hemu", "1556"], pyqExampleId: "0611ef80-1bff-4ea8-b9af-28d4dcbb94d0" },
          { cells: ["Jahangir", "1605 to 1627", "Guru Arjan Dev executed", "1606"] },
          { cells: ["Shah Jahan", "1628 to 1658", "Taj Mahal begun", "1632"] },
          { cells: ["Aurangzeb", "1658 to 1707", "Guru Tegh Bahadur executed", "1675"], pyqExampleId: "0b150ee2-eaac-4d76-8190-be99c8a15b2e" },
        ],
      },
      pyqExampleId: "13a71916-1385-4f49-8b01-655c1f7e5efa",
      selfCheckExample: {
        prompt: "Put these emperors in order of time: Jahangir, Babur, Aurangzeb, Akbar.",
        steps: [
          "Babur's reign began in 1526 and Akbar's in 1556.",
          "Jahangir's began in 1605 and Aurangzeb's in 1658.",
        ],
        answer: "Babur, Akbar, Jahangir, Aurangzeb",
      },
      practiceSet: [
        { prompt: "Whom did Akbar defeat at the second battle of Panipat?", answer: "Hemu" },
        { prompt: "Which Sikh Guru was executed on Jahangir's orders in 1606?", answer: "Guru Arjan Dev" },
        { prompt: "Who drove Humayun from his throne in 1540?", answer: "Sher Shah Sur" },
        { prompt: "Which Rajput ruler fought Akbar at Haldighati in 1576?", answer: "Rana Pratap of Mewar" },
        { prompt: "Which Deccan kingdom did Aurangzeb take in 1687?", answer: "Golconda" },
      ],
      traps: [
        {
          title: "Panipat one, two and three",
          body: "First Panipat (1526): Babur beat Ibrahim Lodi. Second (1556): Akbar beat Hemu. Third (1761): Ahmad Shah Abdali beat the Marathas. Match the number to the year before you match the names.",
        },
        {
          title: "Two Gurus, two emperors",
          body: "**Guru Arjan Dev** was executed under **Jahangir** in 1606; **Guru Tegh Bahadur** under **Aurangzeb** in 1675.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmemg-akbar",
      name: "How Akbar ran the empire",
      intuition:
        "Akbar built the machinery the later Mughals lived on: a rank for every officer, a fixed land revenue, and a policy of peace among religions.",
      definition:
        "- **Mansabdari**: every officer held a **mansab** (rank) with two numbers, **zat** (his personal rank and pay) and **sawar** (the horsemen he had to keep). Akbar made **local chiefs** mansabdars too, which tied them to the empire.\n" +
        "- **Zabt**: land revenue fixed on the average crop and price of ten years, worked out by his finance minister **Todar Mal**.\n" +
        "- **Sulh-i kul** (universal peace): tolerance for all faiths. Debates among religious scholars were held in the **Ibadat Khana** at **Fatehpur Sikri**, his capital from about **1571 to 1585**.\n" +
        "- **Din-i Ilahi** (1582): a faith of his own, drawn from several religions, with a small circle of followers.\n" +
        "- **Abul Fazl** wrote the history of his reign, the **Akbarnama**, with the **Ain-i Akbari**.\n\n" +
        "Akbar is known to have been **unable to read**, though he had books read to him every day.",
      table: {
        columns: ["Term", "Meaning", "Linked with"],
        rows: [
          { cells: ["Mansab", "Rank of an officer", "Zat and sawar"], pyqExampleId: "a6e64e62-23ff-4f16-a3fa-0fe82a5088f7" },
          { cells: ["Zabt", "Revenue on a ten-year average", "Todar Mal"] },
          { cells: ["Sulh-i kul", "Universal peace among faiths", "Ibadat Khana debates"] },
          { cells: ["Din-i Ilahi", "Akbar's own faith, 1582", "A small circle of followers"], pyqExampleId: "330acd1a-092a-4d2b-9f9d-f67c33f11b2c" },
          { cells: ["Fatehpur Sikri", "Capital, about 1571 to 1585", "Built by Akbar"] },
          { cells: ["Akbarnama", "History of Akbar's reign", "Abul Fazl"] },
        ],
      },
      pyqExampleId: "4149a676-5189-4797-8854-b6b9547e432a",
      selfCheckExample: {
        prompt: "What did the zat and the sawar numbers of a mansab stand for?",
        steps: ["Zat was the officer's personal rank, which fixed his pay.", "Sawar was the number of horsemen he had to keep."],
        answer: "Zat: personal rank and pay. Sawar: horsemen to be kept.",
      },
      practiceSet: [
        { prompt: "Who worked out Akbar's zabt system of land revenue?", answer: "Todar Mal" },
        { prompt: "In which building did Akbar hold debates among scholars of different faiths?", answer: "The Ibadat Khana" },
        { prompt: "Who wrote the Akbarnama?", answer: "Abul Fazl" },
        { prompt: "In which year did Akbar start the Din-i Ilahi?", answer: "1582" },
        { prompt: "What does sulh-i kul mean?", answer: "Universal peace among all faiths" },
      ],
      traps: [
        {
          title: "The mansab system began with Akbar",
          body: "Babur and Humayun had no mansabdari. A question about which Mughal made a chief a mansabdar cannot be answered with Babur.",
        },
        {
          title: "Bijapur was taken by Aurangzeb",
          body: "Akbar never annexed Bijapur. **Aurangzeb** took it in **1686**, eighty years after Akbar's death.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmemg-regional",
      name: "Vijayanagara, the Marathas, the Rajputs and the Sikhs",
      intuition:
        "In the south, Vijayanagara stood beside the Sultanate and the early Mughals. When Mughal power faded after 1707, the Marathas, the Rajput houses and the Sikhs took over the gaps.",
      definition:
        "**Vijayanagara** (from **1336**) had four dynasties in turn: **Sangama** (founded by Harihara and Bukka), **Saluva**, **Tuluva** (the line of **Krishnadevaraya**) and **Aravidu**, the last, which ruled on after the defeat at **Talikota in 1565**.\n\n" +
        "**Marathas**: **Shivaji** was crowned in **1674**. His council of eight ministers was the **Ashtapradhan**, led by the **Peshwa**, the principal minister. From **Balaji Vishwanath** on, the Peshwas became the real rulers, with **Pune** as their base. Maratha chiefs held cities of their own:\n" +
        "- **Sindhia**: Gwalior, and Ujjain grew under them.\n" +
        "- **Holkar**: **Indore**.\n" +
        "- **Gaikwad**: **Baroda**.\n" +
        "- **Bhonsle**: **Nagpur**.\n\n" +
        "**Rajputs**: as the Mughals weakened, the Rathors of **Jodhpur** took **Nagaur**, and **Sawai Jai Singh** of **Amber** founded **Jaipur**.\n\n" +
        "**Sikhs**: **Ranjit Singh** took **Lahore** in **1799** and made it his capital.",
      table: {
        columns: ["Power", "Ruler or chief", "City", "Remember for"],
        rows: [
          { cells: ["Vijayanagara", "Krishnadevaraya (Tuluva)", "Hampi", "Greatest king; the Aravidu line came last"], pyqExampleId: "6a37e0dc-ea59-46cf-a7f6-614b8a413220" },
          { cells: ["Marathas", "Shivaji", "Raigad", "Crowned 1674; the Ashtapradhan"] },
          { cells: ["Marathas", "The Peshwa", "Pune", "Principal minister"], pyqExampleId: "7351ea8a-e954-4b16-86ef-3d536b13deac" },
          { cells: ["Maratha chief", "Sindhia", "Gwalior", "A Maratha house of central India"] },
          { cells: ["Maratha chief", "Holkar", "Indore", "Indore grew under them"] },
          { cells: ["Rajputs", "Rathors", "Jodhpur", "Took Nagaur"], pyqExampleId: "d1e3ea84-b322-4506-bbcd-4c9b6fbfb0a2" },
          { cells: ["Sikhs", "Ranjit Singh", "Lahore", "Capital from 1799"], pyqExampleId: "fc5bf12e-db51-4ead-a880-295ec04d2408" },
        ],
      },
      pyqExampleId: "a4d7bb75-9b7e-44a4-8631-ba141b29b2d5",
      selfCheckExample: {
        prompt: "Match the Holkars, the Gaikwads and the Bhonsles to their cities.",
        steps: ["The Holkars ruled from Indore.", "The Gaikwads ruled from Baroda.", "The Bhonsles ruled from Nagpur."],
        answer: "Holkar: Indore. Gaikwad: Baroda. Bhonsle: Nagpur.",
      },
      practiceSet: [
        { prompt: "Which was the first dynasty of the Vijayanagara empire?", answer: "The Sangama dynasty" },
        { prompt: "In which year was Shivaji crowned?", answer: "1674" },
        { prompt: "What was Shivaji's council of eight ministers called?", answer: "The Ashtapradhan" },
        { prompt: "Which Rajput ruler founded Jaipur?", answer: "Sawai Jai Singh of Amber" },
        { prompt: "In which battle of 1565 was Vijayanagara defeated?", answer: "The battle of Talikota" },
      ],
      traps: [
        {
          title: "Lahore in 1799, Maharaja in 1801",
          body: "Ranjit Singh took **Lahore in 1799** and was proclaimed Maharaja of Punjab in **1801**. A question about his capital wants 1799.",
        },
        {
          title: "Gwalior is Sindhia, Indore is Holkar",
          body: "The two great Maratha houses of central India are easy to swap: **Sindhia** goes with Gwalior, **Holkar** with Indore.",
        },
        {
          title: "Krishnadevaraya was not the founder",
          body: "The order is Sangama, Saluva, Tuluva, Aravidu. **Krishnadevaraya** belonged to the third, the **Tuluva** line; Harihara and Bukka founded the empire.",
        },
      ],
    },
  ],
};
