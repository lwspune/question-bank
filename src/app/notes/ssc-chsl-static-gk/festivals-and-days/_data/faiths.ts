import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SFD_FAITHS_NOTE: SubtopicNote = {
  subtopicName: "Festivals of Faiths and National Days",
  title: "Festivals of Faiths and National Days",
  oneLineDefinition:
    "The Parsi festivals, the big festivals of each faith in India, and the national days that are fixed to a person's birthday or an event.",
  whyItMatters:
    "Eight questions in the bank, seven EASY and one MODERATE, six of them from the 2024 shifts. Three are about Parsi festivals alone, three pair a well-known festival with its faith, its state or its meaning, and two ask whose birthday a national day marks. Every one is a single pairing, so a clean table settles them all.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsfdfa-parsi",
      name: "Parsi festivals",
      intuition:
        "The Parsis of India follow Zoroastrianism, the faith of the prophet Zoroaster (Zarathustra), which came with them from Persia. SSC asks about their festivals more often than their small numbers suggest, so learn the five names and what each one marks.",
      definition:
        "The Parsi calendar of festivals:\n" +
        "- **Navroz** (also **Jamshedi Navroz** or **Jamshed-e-Navroz**): the **Persian new year**, at the **spring equinox** (about **21 March**). It is named after the legendary Persian king **Jamshed**.\n" +
        "- **Parsi New Year**: most Indian Parsis follow the **Shahenshahi** calendar, whose new year falls in **August**. So Parsis greet a new year twice.\n" +
        "- **Pateti**: the **last day of the year**, a day of repentance for the year's wrongs, just before the new year.\n" +
        "- **Khordad Sal**: the **birthday of Zoroaster**, a few days after the new year.\n" +
        "- **Gahambars**: **six seasonal feasts** spread across the year, each lasting five days.\n" +
        "- **Speed move:** if the stem says Zoroastrian or Zoroaster, the community is Parsi; if it says the birthday of Zoroaster, the answer is Khordad Sal.",
      table: {
        columns: ["Festival", "Community", "What it marks"],
        rows: [
          { cells: ["Navroz (Jamshedi Navroz)", "Parsi", "Persian new year at the spring equinox, after King Jamshed"] },
          { cells: ["Parsi New Year (Shahenshahi)", "Parsi", "New year of the calendar most Indian Parsis follow, in August"] },
          { cells: ["Pateti", "Parsi", "Last day of the year, a day of repentance"] },
          { cells: ["Khordad Sal", "Parsi", "Birthday of Zoroaster (Zarathustra)"] },
          { cells: ["Gahambars", "Parsi", "Six seasonal feasts of five days each"] },
        ],
      },
      pyqExampleId: "74553d76-3aef-4926-8a0a-822887c7b0c7",
      selfCheckExample: {
        prompt: "Which Parsi day is kept for repentance on the last day of the year?",
        steps: ["The year ends with a day of looking back at one's wrongs.", "That day is Pateti; the new year follows it."],
        answer: "Pateti",
      },
      practiceSet: [
        { prompt: "Which Parsi festival is the birthday of Zoroaster?", answer: "Khordad Sal" },
        { prompt: "After which legendary king is Jamshedi Navroz named?", answer: "King Jamshed" },
        { prompt: "How many Gahambars, the seasonal feasts of the Parsis, are there in a year?", answer: "Six" },
        { prompt: "At which turn of the seasons does Jamshedi Navroz fall?", answer: "The spring equinox, about 21 March" },
      ],
      traps: [
        {
          title: "Khordad Sal is a birthday, Pateti is a farewell",
          body: "**Khordad Sal** marks the **birth of Zoroaster**. **Pateti** is the **last day of the year**, kept for repentance. A stem about the prophet's birth wants Khordad Sal.",
        },
        {
          title: "Navroz goes to the Parsis",
          body: "Navroz is celebrated in Iran and by some other groups too, but in an SSC question on India the community is the **Parsi** (Zoroastrian) one. Pick Parsi whenever it is an option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfdfa-faiths",
      name: "Festivals of each faith",
      intuition:
        "A faith question names a festival and offers four religions, or names an idea (lights, colours) and offers four festivals. One line per festival, the faith and what it marks, is all the question needs.",
      definition:
        "Festivals and their faiths:\n" +
        "- **Diwali** (Deepavali, 'row of lamps'): the **festival of lights**, Hindu, for Rama's return to Ayodhya. **Jains** mark **Mahavira's nirvana** on the same day.\n" +
        "- **Holi**: the **festival of colours**, Hindu, with the bonfire of **Holika Dahan** the night before.\n" +
        "- **Durga Puja**: Hindu, for **Goddess Durga's** victory over **Mahishasura**; the biggest festival of **West Bengal**. It ends on **Vijaya Dashami** (Dussehra), when the idols are immersed.\n" +
        "- **Hemis**: **Buddhist**, at **Hemis Monastery, Ladakh**, for the birth anniversary of **Guru Padmasambhava**, with masked **Cham** dances by monks.\n" +
        "- **Losar**: the **Tibetan Buddhist new year**, in Ladakh, Sikkim and Arunachal Pradesh.\n" +
        "- **Buddha Purnima**: Buddhist, for the Buddha's birth, enlightenment and death.\n" +
        "- **Mahavir Jayanti** and **Paryushan**: **Jain**; the first is Mahavira's birthday, the second a season of fasting and forgiveness.\n" +
        "- **Gurpurab** (Guru Nanak Jayanti): **Sikh**, for Guru Nanak's birthday. **Baisakhi** marks the founding of the **Khalsa** by **Guru Gobind Singh** in **1699**.\n" +
        "- **Onam** (Kerala) and **Bihu** (Assam) are **harvest festivals** of a state, not of a faith.\n" +
        "- **Speed move:** a monastery, a lama or a Cham dance means Buddhist; a Guru of the ten means Sikh; a Tirthankara means Jain.",
      table: {
        columns: ["Festival", "Faith", "What it marks"],
        rows: [
          { cells: ["Diwali", "Hindu (and Jain)", "Festival of lights; Rama's return; Mahavira's nirvana for Jains"] },
          { cells: ["Holi", "Hindu", "Festival of colours; Holika Dahan the night before"] },
          { cells: ["Durga Puja to Vijaya Dashami", "Hindu", "Durga's victory over Mahishasura; biggest in West Bengal"] },
          { cells: ["Hemis", "Buddhist", "Birth of Guru Padmasambhava; Hemis Monastery, Ladakh"] },
          { cells: ["Losar", "Buddhist", "Tibetan new year"] },
          { cells: ["Buddha Purnima", "Buddhist", "Birth, enlightenment and death of the Buddha"] },
          { cells: ["Mahavir Jayanti", "Jain", "Birthday of Mahavira"] },
          { cells: ["Paryushan", "Jain", "Fasting and forgiveness"] },
          { cells: ["Gurpurab", "Sikh", "Birthday of Guru Nanak"] },
          { cells: ["Baisakhi", "Sikh", "Founding of the Khalsa, 1699"] },
          { cells: ["Onam", "Kerala harvest", "Return of King Mahabali"] },
          { cells: ["Bihu", "Assam harvest", "The seasons of the farming year"] },
        ],
      },
      pyqExampleId: "f9b5976e-9277-4361-b3fa-4ccc3e45dbb9",
      selfCheckExample: {
        prompt: "Which faith celebrates Paryushan?",
        steps: ["Paryushan is a season of fasting and asking forgiveness.", "It is kept by the followers of the Tirthankaras, the Jains."],
        answer: "Jainism",
      },
      practiceSet: [
        { prompt: "Which festival is known as the festival of colours?", answer: "Holi" },
        { prompt: "Which Sikh Guru founded the Khalsa, the event Baisakhi recalls?", answer: "Guru Gobind Singh" },
        { prompt: "On Diwali, the Jains mark the nirvana of which Tirthankara?", answer: "Mahavira" },
        { prompt: "Which demon did Goddess Durga defeat, the victory Durga Puja celebrates?", answer: "Mahishasura" },
      ],
      traps: [
        {
          title: "Bihu and Onam are harvests, not lights",
          body: "**Diwali** is the festival of lights. **Bihu** is the harvest festival of **Assam** and **Onam** the harvest festival of **Kerala**; **Holi** is the festival of colours.",
        },
        {
          title: "Vijaya Dashami ends Durga Puja in Bengal",
          body: "The day of immersion that closes **Durga Puja** is **Vijaya Dashami**, and the state that celebrates it most is **West Bengal**, not Rajasthan or Chhattisgarh.",
        },
        {
          title: "Hemis honours Padmasambhava, not the Buddha's birth",
          body: "**Hemis** is a **Buddhist** festival, but it marks the birth of **Guru Padmasambhava**, who carried Buddhism to Tibet. The Buddha's own birth is **Buddha Purnima**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfdfa-days",
      name: "National days and whose day they are",
      intuition:
        "Most national days in India sit on a famous person's birthday, so a day question is really a person question. Learn the date, the day's name and the person together, as one line.",
      definition:
        "National days fixed to a person or an event:\n" +
        "- **12 January**, **National Youth Day**: birthday of **Swami Vivekananda**.\n" +
        "- **23 January**, **Parakram Diwas**: birthday of **Subhas Chandra Bose** (observed since **2021**).\n" +
        "- **30 January**, **Martyrs' Day**: the day **Mahatma Gandhi** was killed, in **1948**.\n" +
        "- **28 February**, **National Science Day**: **C. V. Raman** announced the **Raman effect** on this day in **1928**.\n" +
        "- **1 July**, **National Doctors' Day**: birthday of **Dr B. C. Roy**.\n" +
        "- **29 August**, **National Sports Day**: birthday of hockey player **Major Dhyan Chand** (born **1905**).\n" +
        "- **5 September**, **Teachers' Day**: birthday of **Dr S. Radhakrishnan**.\n" +
        "- **15 September**, **Engineers' Day**: birthday of **M. Visvesvaraya**.\n" +
        "- **31 October**, **National Unity Day** (Rashtriya Ekta Diwas): birthday of **Sardar Vallabhbhai Patel** (observed since **2014**).\n" +
        "- **14 November**, **Children's Day**: birthday of **Jawaharlal Nehru**.\n" +
        "- **26 November**, **Constitution Day**: the Constitution was adopted on this day in **1949** (observed since **2015**).\n" +
        "- **22 December**, **National Mathematics Day**: birthday of **Srinivasa Ramanujan**.\n" +
        "- **Speed move:** the person's field names the day (a hockey player: Sports Day; a scientist's discovery: Science Day; the man who joined the princely states: Unity Day).",
      table: {
        columns: ["Date", "Day", "Person or event"],
        rows: [
          { cells: ["12 January", "National Youth Day", "Swami Vivekananda's birthday"] },
          { cells: ["23 January", "Parakram Diwas", "Subhas Chandra Bose's birthday"] },
          { cells: ["30 January", "Martyrs' Day", "Mahatma Gandhi killed, 1948"] },
          { cells: ["28 February", "National Science Day", "Raman effect announced, 1928"] },
          { cells: ["1 July", "National Doctors' Day", "Dr B. C. Roy's birthday"] },
          { cells: ["29 August", "National Sports Day", "Major Dhyan Chand's birthday"] },
          { cells: ["5 September", "Teachers' Day", "Dr S. Radhakrishnan's birthday"] },
          { cells: ["15 September", "Engineers' Day", "M. Visvesvaraya's birthday"] },
          { cells: ["31 October", "National Unity Day", "Sardar Vallabhbhai Patel's birthday"] },
          { cells: ["14 November", "Children's Day", "Jawaharlal Nehru's birthday"] },
          { cells: ["26 November", "Constitution Day", "Constitution adopted, 1949"] },
          { cells: ["22 December", "National Mathematics Day", "Srinivasa Ramanujan's birthday"] },
        ],
      },
      pyqExampleId: "e7fd3874-c676-4ffe-a5ad-41e7759fe37d",
      selfCheckExample: {
        prompt: "Engineers' Day in India, 15 September, is the birthday of which engineer?",
        steps: ["The day honours the engineer who built dams and planned Mysore's industries.", "He is M. Visvesvaraya, born on 15 September."],
        answer: "M. Visvesvaraya",
      },
      practiceSet: [
        { prompt: "On which date is National Science Day observed in India?", answer: "28 February" },
        { prompt: "Whose birthday is observed as National Youth Day on 12 January?", answer: "Swami Vivekananda's" },
        { prompt: "Which day does India observe on 26 November?", answer: "Constitution Day" },
        { prompt: "National Doctors' Day on 1 July is the birthday of which doctor?", answer: "Dr B. C. Roy" },
      ],
      traps: [
        {
          title: "Dhyan Chand, not his brother Roop Singh",
          body: "**National Sports Day** (29 August) is the birthday of **Major Dhyan Chand**. **Roop Singh**, his younger brother, also won Olympic hockey gold, so his name appears as a near miss.",
        },
        {
          title: "Science Day marks a discovery, not a birthday",
          body: "**28 February** is the day **C. V. Raman** announced the Raman effect in 1928. Raman was born on **7 November**, so Science Day is not his birthday.",
        },
        {
          title: "Martyrs' Day is Gandhi's death, Gandhi Jayanti his birth",
          body: "**30 January** marks the day **Gandhi** was killed in 1948. His birthday is **2 October**, Gandhi Jayanti. Unity Day (31 October) belongs to **Sardar Patel**.",
        },
      ],
    },
  ],
};
