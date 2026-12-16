import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_AH_WHAT_NOTE: SubtopicNote = {
  subtopicName: "What is Applied History",
  title: "What is Applied History: Public History and Its Uses",
  oneLineDefinition:
    "Applied history, also called Public History, is the use of history for the benefit of people today and in the future.",
  whyItMatters:
    "Three questions, two of them from the board papers of 2025 and 2026, both asking for a short note on Applied History. Learn the book's definition, its other name and the ways ordinary people take part.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshah-public-history",
      name: "Applied history and its other name",
      intuition:
        "Many people think history is only for historians and for students who study it further. Applied history answers them: it takes what we know about the past and puts it to work for people living now and for those who will come later.",
      definition:
        "**Applied History** is also known as **Public History**. It is a field of study concerned with the **application of history for the benefit of people** in the contemporary and future times.\n\n" +
        "**Why knowledge of history is useful:**\n" +
        "- It gives guidance in finding solutions to **contemporary social issues**.\n" +
        "- It helps to include those solutions in **social planning**.\n\n" +
        "**The misgivings it removes:** people often think history is of interest only to historians and to students wishing to pursue higher studies, that it has nothing to do with practical life, and that it has no use in economically productive fields. Public History makes history meaningful in everyday life by connecting people to history.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Other name", "Public History"] },
          { cells: ["Meaning", "Application of history for the benefit of people in contemporary and future times"] },
          { cells: ["Use today", "Guidance in solving contemporary social issues and in social planning"] },
          { cells: ["Misgiving it removes", "That history is only for historians and has no practical use"] },
        ],
      },
      pyqExampleId: "39cbcbcd-cb18-443c-b247-a809cef6e36d",
      selfCheckExample: {
        prompt: "A student says history is useless outside the classroom. Using the idea of Public History, give two points to answer him.",
        steps: [
          "Public History is the application of history for the benefit of people now and in the future.",
          "Knowledge of history guides us in solving contemporary social issues and in social planning.",
          "Public History makes history meaningful in everyday life by connecting people to it.",
        ],
        answer: "History guides us in solving present social issues and in social planning, and Public History connects people to history in everyday life.",
      },
      practiceSet: [
        { prompt: "By what other name is Applied History known?", answer: "Public History" },
        { prompt: "For whose benefit is history applied in Applied History?", answer: "For the benefit of people in contemporary and future times" },
        { prompt: "In which two tasks can knowledge of history give guidance, according to Applied History?", answer: "Finding solutions to contemporary social issues, and including them in social planning" },
      ],
      traps: [
        {
          title: "Start the short note with the other name",
          body: "A short note on Applied History should open with its other name, **Public History**, and its meaning: the application of history for the benefit of people now and in the future. A list of jobs alone does not define it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-people-take-part",
      name: "How people take part in applied history",
      intuition:
        "Applied history is not only the work of experts. A tourist at a museum, a volunteer cleaning the old temple in a village, a student on a fort visit: each of them is part of it.",
      definition:
        "The projects and programmes of applied history create opportunities for people to **participate along with the technical experts**.\n" +
        "- People take part as **tourists** visiting museums and ancient sites. **Tourism creates interest in history** among people.\n" +
        "- People can **volunteer** in the conservation and preservation projects of their own city, town or village.\n\n" +
        "**Public History as a subject:** many universities abroad offer courses in Public History. The **Srushti Institute of Art Design and Technology** at **Bengaluru, Karnataka** has an independent department named the **Centre for Public History**, which has taken up projects and research in this field.",
      table: {
        columns: ["Who takes part", "How"],
        rows: [
          { cells: ["Technical experts", "Run the projects and programmes of applied history"] },
          { cells: ["Tourists", "Visit museums and ancient sites; tourism creates interest in history"] },
          { cells: ["Volunteers", "Join conservation and preservation projects of their own city, town or village"] },
          { cells: ["Centre for Public History, Bengaluru", "Projects and research in public history (Srushti Institute)"] },
        ],
      },
      pyqExampleId: "b13b2b1c-ac6e-4f91-9cec-1e94c3038ad5",
      selfCheckExample: {
        prompt: "Name two ways in which an ordinary person who is not a historian can take part in applied history.",
        steps: [
          "Applied history projects let people participate along with technical experts.",
          "A person can visit museums and ancient sites as a tourist.",
          "A person can volunteer in the conservation project of his own town or village.",
        ],
        answer: "As a tourist visiting museums and ancient sites, and as a volunteer in conservation and preservation projects of his own city, town or village.",
      },
      practiceSet: [
        { prompt: "What does tourism create among people, according to the book?", answer: "Interest in history" },
        { prompt: "Which institute at Bengaluru has a Centre for Public History?", answer: "The Srushti Institute of Art Design and Technology" },
        { prompt: "In which projects can people volunteer in their own city, town or village?", answer: "Conservation and preservation projects" },
      ],
      traps: [
        {
          title: "Applied history is not only for experts",
          body: "Do not write that applied history is the work of historians alone. The book stresses that ordinary people **participate along with the technical experts**, as tourists and as volunteers.",
        },
      ],
    },
  ],
};
