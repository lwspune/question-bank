import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GA_AWARDS_NOTE: SubtopicNote = {
  subtopicName: "Awards, Books and Famous People",
  title: "Awards, Books and Famous People",
  oneLineDefinition:
    "Every award belongs to one field, every famous book has one author, and many great Indians are known by a title; learn them as pairs.",
  whyItMatters:
    "Seventeen questions are here, the most of any page: seven EASY, eight MODERATE and two HARD. Nine are about awards (their fields, the first or highest, Oscar nominations, a double Nobel winner) and eight about books and people (six authors and two famous titles).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6gaaw-awards",
      name: "Awards and their fields",
      intuition:
        "An award question gives the award and asks the field, or gives the field and asks for its highest award. One table of award and field answers both.",
      definition:
        "- Civilian awards, highest first: **Bharat Ratna**, Padma Vibhushan, Padma Bhushan, Padma Shri.\n" +
        "- The **Jnanpith** (first given in 1965, to the Malayalam poet G. Sankara Kurup) is India's highest literary award.\n" +
        "- Gallantry: the **Param Vir Chakra** is the highest in war, the **Ashoka Chakra** the highest in peace.\n" +
        "- Indian films nominated for the Oscar for foreign films: **Mother India** (1957), **Salaam Bombay** (1988) and **Lagaan** (2001).\n" +
        "- Two Nobel Prizes: **Marie Curie** (Physics and Chemistry) and **Linus Pauling** (Chemistry and Peace).",
      table: {
        columns: ["Award", "Field"],
        rows: [
          { cells: ["Jnanpith, Sahitya Akademi", "literature (India)"] },
          { cells: ["Dadasaheb Phalke Award", "cinema, for a lifetime's work"] },
          { cells: ["Oscar (Academy Award)", "films"] },
          { cells: ["Grammy", "music"] },
          { cells: ["Pulitzer Prize", "journalism and writing"] },
          { cells: ["Booker Prize", "a novel in English"] },
          { cells: ["Norman Borlaug Award", "agriculture"] },
          { cells: ["Khel Ratna, Arjuna", "sports"] },
        ],
      },
      selfCheckExample: {
        prompt: "The Oscars are given for which field?",
        steps: ["Read the table."],
        answer: "Films",
      },
      practiceSet: [
        { prompt: "The Pulitzer Prize is given for which field?", answer: "Journalism and writing" },
        { prompt: "Which is India's highest gallantry award in war?", answer: "The Param Vir Chakra" },
        { prompt: "The Booker Prize is given for what?", answer: "A novel written in English" },
        { prompt: "Who won Nobel Prizes in two different sciences?", answer: "Marie Curie" },
      ],
      pyqExampleId: "c0754f7a-e072-4743-91a2-f0fa7b679185",
      traps: [
        {
          title: "War and peace gallantry",
          body: "The Param Vir Chakra is for bravery in war; the Ashoka Chakra is for bravery in peacetime. Read which the question means.",
        },
        {
          title: "Nominated is not won",
          body: "A film nominated for an Oscar was on the final list; it did not have to win. Read whether the question asks about nominations or wins.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6gaaw-books",
      name: "Books, authors and titles",
      intuition:
        "Books are asked as book and author; great people are asked by their title. Learn each as a pair, and read the title to see what the person was known for.",
      definition:
        "- Titles: **Gurudev** (Rabindranath Tagore), **Bapu** (Mahatma Gandhi), **Netaji** (Subhas Chandra Bose), **Iron Man of India** (Sardar Patel), **Missile Man** (A P J Abdul Kalam), **Mahamana** (Madan Mohan Malaviya).\n" +
        "- Fathers of programmes: **Vikram Sarabhai** (India's space programme), **Homi J Bhabha** (India's nuclear programme).\n" +
        "- An **autobiography** is a person's own life story, written by that person.",
      table: {
        columns: ["Book", "Author"],
        rows: [
          { cells: ["Ramayana", "Valmiki"] },
          { cells: ["Mahabharata", "Vyasa"] },
          { cells: ["Ramcharitmanas", "Tulsidas"] },
          { cells: ["Gitanjali", "Rabindranath Tagore"] },
          { cells: ["Wings of Fire", "A P J Abdul Kalam"] },
          { cells: ["Jhansi Ki Rani (poem)", "Subhadra Kumari Chauhan"] },
          { cells: ["Gulliver's Travels", "Jonathan Swift"] },
          { cells: ["Robinson Crusoe", "Daniel Defoe"] },
          { cells: ["Alice in Wonderland", "Lewis Carroll"] },
          { cells: ["Harry Potter", "J K Rowling"] },
          { cells: ["Winnie the Pooh", "A A Milne"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who wrote Gitanjali?",
        steps: ["Read the table."],
        answer: "Rabindranath Tagore",
      },
      practiceSet: [
        { prompt: "Who wrote Wings of Fire?", answer: "A P J Abdul Kalam" },
        { prompt: "Who wrote Robinson Crusoe?", answer: "Daniel Defoe" },
        { prompt: "Who is called the Iron Man of India?", answer: "Sardar Vallabhbhai Patel" },
        { prompt: "Who is called the father of India's nuclear programme?", answer: "Homi J Bhabha" },
      ],
      pyqExampleId: "a0c5212a-27b9-4cdd-8f3c-ad34e8ee1116",
      traps: [
        {
          title: "Missile Man and Iron Man",
          body: "The titles sound alike. Kalam is the Missile Man; Patel, who joined the princely states into India, is the Iron Man.",
        },
        {
          title: "Pen names",
          body: "Some authors write under another name: Lewis Carroll's real name was Charles Dodgson. The book is listed under the pen name.",
        },
      ],
    },
  ],
};
