import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GA_BOOKS_NOTE: SubtopicNote = {
  subtopicName: "Books and Authors",
  title: "Books and Authors",
  oneLineDefinition:
    "Each famous book has one author, so learn the book and the writer as a pair.",
  whyItMatters:
    "Seven questions are here: three EASY, two MODERATE and two HARD. Four ask about famous Indian books (the Ramayana, Gitanjali, a Malgudi novel and a Booker Prize winner) and three about books and a film met in Class 5 lessons (a science book on the round Earth, a story by a former President, and a documentary).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6gabo-classics",
      name: "Famous books and their writers",
      intuition:
        "Group the books: the two great old epics, the poets, and the modern story writers. A writer belongs to one group, so a wrong option often stands out.",
      definition:
        "- **Valmiki** wrote the **Ramayana**. **Ved Vyas** wrote the **Mahabharata**.\n" +
        "- **Rabindranath Tagore** wrote **Gitanjali** and won the Nobel Prize for Literature in **1913**. He also wrote India's national anthem.\n" +
        "- **R. K. Narayan** set many stories in the made-up town of **Malgudi**: Malgudi Days, The Man-Eater of Malgudi, Swami and Friends.\n" +
        "- **Salman Rushdie** won the Booker Prize in **1981** for **Midnight's Children**.",
      table: {
        columns: ["Book", "Writer"],
        rows: [
          { cells: ["Ramayana", "Valmiki"] },
          { cells: ["Mahabharata", "Ved Vyas"] },
          { cells: ["Abhijnanashakuntalam", "Kalidasa"] },
          { cells: ["Gitanjali", "Rabindranath Tagore"] },
          { cells: ["Malgudi Days", "R. K. Narayan"] },
          { cells: ["Midnight's Children", "Salman Rushdie"] },
          { cells: ["The Discovery of India", "Jawaharlal Nehru"] },
          { cells: ["Wings of Fire", "A. P. J. Abdul Kalam"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who wrote the Mahabharata?",
        steps: ["The Mahabharata was written by Ved Vyas; the Ramayana by Valmiki."],
        answer: "Ved Vyas",
      },
      practiceSet: [
        { prompt: "Who wrote the Ramayana?", answer: "Valmiki" },
        { prompt: "Who wrote Malgudi Days?", answer: "R. K. Narayan" },
        { prompt: "Who wrote The Discovery of India?", answer: "Jawaharlal Nehru" },
        { prompt: "For which novel did Salman Rushdie win the Booker Prize?", answer: "Midnight's Children" },
      ],
      pyqExampleId: "ccc443f0-23d0-4ed7-8b07-ee59f18c4dc5",
      traps: [
        {
          title: "Valmiki and Ved Vyas",
          body: "Valmiki wrote the Ramayana. Ved Vyas wrote the Mahabharata.",
        },
        {
          title: "Malgudi belongs to R. K. Narayan",
          body: "Any book with Malgudi in its name is by R. K. Narayan, not Ruskin Bond or Tagore.",
        },
        {
          title: "Tagore's Nobel Prize",
          body: "Tagore won the Nobel Prize for Literature in 1913 for Gitanjali. Bankim Chandra Chattopadhyay wrote Vande Mataram, not Gitanjali.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6gabo-young",
      name: "Books and films from Class 5 lessons",
      intuition:
        "Some questions come straight from the stories and boxes in Class 5 lessons. Remember who wrote or made each one.",
      definition:
        "- **Isaac Asimov**, a famous writer of science books, wrote the book on **how we found out the Earth is round**.\n" +
        "- **Dr. Zakir Husain**, the third President of India, wrote the story **Blow Hot, Blow Cold**.\n" +
        "- **Stalin K.** made the documentary film **India Untouched**, about untouchability and caste in India.",
      table: {
        columns: ["Book or film", "Writer or maker", "Who they were"],
        rows: [
          { cells: ["How we found out the Earth is round", "Isaac Asimov", "a writer of science books"] },
          { cells: ["Blow Hot, Blow Cold", "Dr. Zakir Husain", "the third President of India"] },
          { cells: ["India Untouched", "Stalin K.", "a documentary film maker"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which President of India wrote stories for children, among them Blow Hot, Blow Cold?",
        steps: ["Dr. Zakir Husain, the third President of India, wrote this story."],
        answer: "Dr. Zakir Husain",
      },
      practiceSet: [
        { prompt: "Who made the documentary film India Untouched?", answer: "Stalin K." },
        { prompt: "Isaac Asimov was famous for writing what kind of books?", answer: "Science books" },
        { prompt: "Which number President of India was Dr. Zakir Husain?", answer: "The third" },
        { prompt: "What is the documentary India Untouched about?", answer: "Untouchability and caste in India" },
      ],
      pyqExampleId: "42f4fcfd-5ee5-4455-8ffc-ff312e7d0660",
      traps: [
        {
          title: "Astronauts did not write the round Earth book",
          body: "Sunita Williams, Kalpana Chawla and Neil Armstrong went to space. The book on how we found the Earth is round was written by Isaac Asimov.",
        },
        {
          title: "Zakir Husain was the third President",
          body: "The first President was Dr. Rajendra Prasad and the second Dr. S. Radhakrishnan. Dr. Zakir Husain was the third.",
        },
      ],
    },
  ],
};
