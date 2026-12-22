import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SFI_INDIA_NOTE: SubtopicNote = {
  subtopicName: "Indian Personalities, Symbols and Institutes",
  title: "Indian Personalities, Symbols and Institutes",
  oneLineDefinition:
    "Who wrote India's national songs, the official languages of the north-eastern states, Indian scientists and their firsts, and where India's mountaineering and arts institutes stand.",
  whyItMatters:
    "Six questions in the bank: all four from the 2024 shifts and two from the 2025 shifts, two EASY and four MODERATE. Each one pairs a name with one fact (a writer, a state, a first, an age, a town), so learn every name together with that fact.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsfiin-songs",
      name: "National song, anthem and patriotic songs",
      intuition:
        "SSC lists three or four famous compositions and asks who wrote each. Fix one writer to each song and the matching question settles itself, because one right pair already removes most options.",
      definition:
        "The compositions:\n" +
        "- **Vande Mataram**, the **national song**: written by **Bankim Chandra Chattopadhyay**, part of his novel **Anandamath** (1882).\n" +
        "- **Jana Gana Mana**, the **national anthem**: written in Bengali by **Rabindranath Tagore**, first sung at the **Calcutta session of the Congress in 1911**. The full anthem takes about **52 seconds**.\n" +
        "- Both were adopted on **24 January 1950**.\n" +
        "- **Ae Mere Watan Ke Logon**: lyrics by **Kavi Pradeep**, music by **C. Ramchandra**, sung by **Lata Mangeshkar** in **1963** in memory of the soldiers of the 1962 war.\n" +
        "- **Saare Jahan Se Achha**: written by **Muhammad Iqbal** in **1904**.\n" +
        "- **Satyameva Jayate**, India's motto: taken from the **Mundaka Upanishad**.",
      table: {
        columns: ["Composition", "Written by or source", "Remember"],
        rows: [
          { cells: ["Vande Mataram", "Bankim Chandra Chattopadhyay", "National song; from Anandamath (1882)"] },
          { cells: ["Jana Gana Mana", "Rabindranath Tagore", "National anthem; first sung in 1911"] },
          { cells: ["Ae Mere Watan Ke Logon", "Kavi Pradeep", "Sung by Lata Mangeshkar, 1963"] },
          { cells: ["Saare Jahan Se Achha", "Muhammad Iqbal", "Written in 1904"] },
          { cells: ["Satyameva Jayate", "Mundaka Upanishad", "India's national motto"] },
        ],
      },
      pyqExampleId: "5d027ed6-121a-453b-a640-a48899a88047",
      selfCheckExample: {
        prompt: "In which novel by Bankim Chandra Chattopadhyay does Vande Mataram appear?",
        steps: ["Vande Mataram is the national song, written by Bankim Chandra Chattopadhyay.", "He placed it in his novel of 1882."],
        answer: "Anandamath.",
      },
      practiceSet: [
        { prompt: "Who sang Ae Mere Watan Ke Logon in 1963?", answer: "Lata Mangeshkar" },
        { prompt: "Who wrote Saare Jahan Se Achha?", answer: "Muhammad Iqbal" },
        { prompt: "From which text does India's motto Satyameva Jayate come?", answer: "The Mundaka Upanishad" },
        { prompt: "Who composed the music of Ae Mere Watan Ke Logon?", answer: "C. Ramchandra" },
      ],
      traps: [
        {
          title: "Anthem and song are different works",
          body: "**Jana Gana Mana** is the **national anthem** (Tagore). **Vande Mataram** is the **national song** (Bankim Chandra Chattopadhyay). Do not give Tagore the national song.",
        },
        {
          title: "Lata Mangeshkar sang it, Pradeep wrote it",
          body: "The words of **Ae Mere Watan Ke Logon** are by the poet **Kavi Pradeep**. **Lata Mangeshkar** is the singer, so she is the wrong answer to \"who wrote it\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfiin-languages",
      name: "Official languages of the north-eastern states",
      intuition:
        "Many languages of the North-East carry the name of a people, and the people point to a state. Kokborak belongs to the Tripuri people of Tripura, Mizo to Mizoram, and Khasi and Garo to the two hill regions of Meghalaya.",
      definition:
        "The official languages:\n" +
        "- **Tripura**: **Bengali** and **Kokborak**, the language of the Tripuri people.\n" +
        "- **Mizoram**: **Mizo** and **English**.\n" +
        "- **Meghalaya**: **English**, with **Khasi** and **Garo** as associate official languages (2005).\n" +
        "- **Manipur**: **Manipuri** (Meitei).\n" +
        "- **Nagaland**: **English**.\n" +
        "- **Assam**: **Assamese**, with **Bengali** in the Barak Valley.",
      table: {
        columns: ["State", "Official language", "Link to remember"],
        rows: [
          { cells: ["Tripura", "Bengali and Kokborak", "Kokborak: the Tripuri people"] },
          { cells: ["Mizoram", "Mizo and English", "Mizo: the Mizo people"] },
          { cells: ["Meghalaya", "English; Khasi and Garo as associate languages", "The Khasi Hills and the Garo Hills"] },
          { cells: ["Manipur", "Manipuri", "Also called Meitei"] },
          { cells: ["Nagaland", "English", "No single Naga language for the whole state"] },
          { cells: ["Assam", "Assamese", "Bengali in the Barak Valley"] },
        ],
      },
      pyqExampleId: "39a742db-fe46-4773-a413-2dd553f46bd1",
      selfCheckExample: {
        prompt: "Khasi and Garo are associate official languages of which state?",
        steps: ["Khasi and Garo are each the name of a people and of a range of hills.", "Both ranges are in Meghalaya."],
        answer: "Meghalaya.",
      },
      practiceSet: [
        { prompt: "What is the official language of Nagaland?", answer: "English" },
        { prompt: "Mizo is an official language of which state?", answer: "Mizoram" },
        { prompt: "What is the official language of Manipur?", answer: "Manipuri (Meitei)" },
        { prompt: "What is the main official language of Assam?", answer: "Assamese" },
      ],
      tricks: [
        {
          title: "The people name the state",
          body: "When the options are languages of the North-East, match each to its people first: Tripuri to Tripura, Mizo to Mizoram, Khasi and Garo to Meghalaya. Three of the four options usually fall away at once.",
        },
      ],
      traps: [
        {
          title: "Khasi and Garo are Meghalaya's",
          body: "**Khasi** and **Garo** are languages of **Meghalaya**, not of Tripura or Assam. Tripura's official languages are **Bengali** and **Kokborak**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfiin-scientists",
      name: "Indian scientists and their firsts",
      intuition:
        "A first is a claim with three parts: the person, the degree or prize, and where it came from. SSC builds wrong options from people with nearly the same first, so remember the place and the year as well as the name.",
      definition:
        "The people:\n" +
        "- **Asima Chatterjee**, organic chemist: in **1944** the first woman to get a **D.Sc.** from an **Indian university** (Calcutta). Known for her work on the **vinca alkaloids** and on anti-epileptic and anti-malarial drugs.\n" +
        "- **Kamala Sohonie**, biochemist: the first woman admitted to the **Indian Institute of Science**, Bangalore; her **Ph.D.** (1939) came from **Cambridge**.\n" +
        "- **Anandibai Joshi**: in **1886** the first Indian woman to earn a degree in Western medicine, from the Woman's Medical College of **Pennsylvania**.\n" +
        "- **Srinivasa Ramanujan**, mathematician: born **22 December 1887** at Erode, worked at Cambridge with **G. H. Hardy** from 1914, elected a **Fellow of the Royal Society** in **1918**, died on **26 April 1920** at Kumbakonam. His birthday is **National Mathematics Day**.\n" +
        "- **C. V. Raman**, physicist: the **Nobel Prize in Physics** in **1930** for the Raman effect; **National Science Day** (28 February) marks its discovery in 1928.",
      table: {
        columns: ["Person", "Field", "Remember"],
        rows: [
          { cells: ["Asima Chatterjee", "Organic chemistry", "First woman D.Sc. of an Indian university, Calcutta, 1944"] },
          { cells: ["Kamala Sohonie", "Biochemistry", "Ph.D. from Cambridge, 1939"] },
          { cells: ["Anandibai Joshi", "Medicine", "Western medical degree, Pennsylvania, 1886"] },
          { cells: ["Srinivasa Ramanujan", "Mathematics", "1887 to 1920; Fellow of the Royal Society, 1918"] },
          { cells: ["C. V. Raman", "Physics", "Nobel Prize, 1930"] },
        ],
      },
      pyqExampleId: "8f7f7c5c-dda6-4653-9f5a-acf3266825b7",
      selfCheckExample: {
        prompt: "Who was the first Indian woman to earn a degree in Western medicine?",
        steps: ["The first is in medicine, not chemistry or mathematics.", "Anandibai Joshi took her degree in Pennsylvania in 1886."],
        answer: "Anandibai Joshi.",
      },
      practiceSet: [
        { prompt: "Whose birthday, 22 December, is celebrated as National Mathematics Day?", answer: "Srinivasa Ramanujan" },
        { prompt: "In which year did C. V. Raman win the Nobel Prize in Physics?", answer: "1930" },
        { prompt: "From which university did Kamala Sohonie earn her Ph.D. in 1939?", answer: "Cambridge" },
        { prompt: "For research on which plant compounds is Asima Chatterjee known?", answer: "The vinca alkaloids" },
      ],
      traps: [
        {
          title: "A doctorate from abroad is not the Indian-university first",
          body: "**Kamala Sohonie**'s Ph.D. was from **Cambridge**. The first woman to get a doctorate of science from an **Indian** university was **Asima Chatterjee** (Calcutta, 1944).",
        },
        {
          title: "Ramanujan died young",
          body: "**Ramanujan** lived from **1887 to 1920**, so he died in his early thirties. Subtract the years rather than guess from his fame: an answer in the forties or fifties is wrong.",
        },
        {
          title: "Raman is not Ramanujan",
          body: "**C. V. Raman** was the **physicist** who won the Nobel Prize in 1930. **Srinivasa Ramanujan** was the **mathematician** who worked with Hardy at Cambridge.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfiin-institutes",
      name: "Mountaineering and arts institutes",
      intuition:
        "An institute question gives the name and asks the state or city. The mountaineering institutes sit in the Himalaya, one in each hill state, and the arts institutes sit in the city of the art they teach.",
      definition:
        "Mountaineering:\n" +
        "- **National Institute of Mountaineering and Adventure Sports (NIMAS)**: **Dirang**, West Kameng, **Arunachal Pradesh**; run by the **Ministry of Defence**.\n" +
        "- **Himalayan Mountaineering Institute**: **Darjeeling**, West Bengal (1954).\n" +
        "- **Nehru Institute of Mountaineering**: **Uttarkashi**, Uttarakhand (1965).\n" +
        "- **Atal Bihari Vajpayee Institute of Mountaineering and Allied Sports**: **Manali**, Himachal Pradesh (1961).\n" +
        "- **Jawahar Institute of Mountaineering and Winter Sports**: **Pahalgam**, Jammu and Kashmir.\n\n" +
        "The arts:\n" +
        "- **ITC Sangeet Research Academy**: **Kolkata**, set up by ITC Limited in **1977** for **Hindustani** classical music.\n" +
        "- **Kalakshetra**: **Chennai**, founded by **Rukmini Devi Arundale** in 1936.\n" +
        "- **Kerala Kalamandalam**: Cheruthuruthy near **Thrissur**, founded by the poet **Vallathol Narayana Menon** in 1930; best known for **Kathakali**.",
      table: {
        columns: ["Institute", "Place", "Remember"],
        rows: [
          { cells: ["NIMAS", "Dirang, Arunachal Pradesh", "Ministry of Defence"] },
          { cells: ["Himalayan Mountaineering Institute", "Darjeeling, West Bengal", "1954"] },
          { cells: ["Nehru Institute of Mountaineering", "Uttarkashi, Uttarakhand", "1965"] },
          { cells: ["Atal Bihari Vajpayee Institute of Mountaineering", "Manali, Himachal Pradesh", "1961"] },
          { cells: ["Jawahar Institute of Mountaineering", "Pahalgam, Jammu and Kashmir", "Also winter sports"] },
          { cells: ["ITC Sangeet Research Academy", "Kolkata", "Hindustani music, 1977"] },
          { cells: ["Kalakshetra", "Chennai", "Rukmini Devi Arundale, 1936"] },
          { cells: ["Kerala Kalamandalam", "Thrissur district, Kerala", "Kathakali; Vallathol, 1930"] },
        ],
      },
      pyqExampleId: "9c6305ad-b960-4af2-9e09-46eda1a2f73c",
      selfCheckExample: {
        prompt: "In which town is the Himalayan Mountaineering Institute?",
        steps: ["It was set up in 1954, the year after the first ascent of Everest.", "It stands in the hill town of West Bengal."],
        answer: "Darjeeling.",
      },
      practiceSet: [
        { prompt: "Who founded Kalakshetra in Chennai?", answer: "Rukmini Devi Arundale" },
        { prompt: "In which state is the Nehru Institute of Mountaineering?", answer: "Uttarakhand (at Uttarkashi)" },
        { prompt: "Which classical music tradition does the ITC Sangeet Research Academy teach?", answer: "Hindustani" },
        { prompt: "For which dance-drama is Kerala Kalamandalam best known?", answer: "Kathakali" },
        { prompt: "In which town of Himachal Pradesh is the Atal Bihari Vajpayee Institute of Mountaineering?", answer: "Manali" },
      ],
      traps: [
        {
          title: "NIMAS is in Arunachal Pradesh",
          body: "**NIMAS** is at **Dirang** in **Arunachal Pradesh**. Himachal Pradesh has its own institute, at **Manali**, so Himachal is the wrong answer for NIMAS.",
        },
        {
          title: "The ITC academy is in Kolkata",
          body: "The **ITC Sangeet Research Academy** is in **Kolkata**, the city where ITC Limited has its head office, not in Delhi or Bengaluru.",
        },
      ],
    },
  ],
};
