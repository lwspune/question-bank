import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CF_HISTORY_NOTE: SubtopicNote = {
  subtopicName: "History, Generations and Types of Computers",
  title: "History, Generations and Types of Computers",
  oneLineDefinition:
    "Who designed the early calculating machines, what each of the five generations was built from, and which size of computer does which job.",
  whyItMatters:
    "6 questions in the RRB NTPC Undergraduate bank, 5 EASY and 1 MODERATE. Three ask who designed or built a machine, two ask how the generations changed, and one asks what a supercomputer is for. Each is a single name or date pairing, so a clean table is worth a sure mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucfhi-pioneers",
      name: "Pioneers and early machines",
      intuition:
        "The story runs from hand-cranked adding machines, through a steam-age design that was never finished, to room-sized electronic machines. Learn each machine with its maker and one word for how it worked: mechanical, electro-mechanical or electronic.",
      definition:
        "Key facts:\n" +
        "- **Mechanical** machines worked with gears and wheels: Pascal's adding machine and Babbage's engines.\n" +
        "- **Electro-mechanical** machines used electric switches (relays) moving parts: the **Harvard Mark I** of 1944, built by **Howard Aiken** with IBM.\n" +
        "- **Electronic** machines used vacuum tubes and had no moving parts in the logic: the Atanasoff-Berry Computer, **ENIAC**, EDVAC and **UNIVAC I**.\n" +
        "- **Charles Babbage** is called the father of the computer. His **Analytical Engine** (1837) already had a store (memory), a mill (processor) and punched-card input, but it was never completed in his lifetime.\n" +
        "- **John von Neumann** wrote the 1945 report on EDVAC that described the **stored-program** design: instructions and data kept in the same memory. Almost every computer today follows it.",
      table: {
        columns: ["Person or team", "Machine or idea", "Year", "How it worked"],
        rows: [
          { cells: ["Blaise Pascal", "Pascaline, an adding machine", "1642", "Mechanical"] },
          { cells: ["Gottfried Leibniz", "Stepped Reckoner, could also multiply", "1670s", "Mechanical"] },
          { cells: ["Charles Babbage", "Difference Engine, then Analytical Engine", "1822 and 1837", "Mechanical design"] },
          { cells: ["Ada Lovelace", "Notes on the Analytical Engine; called the first programmer", "1843", "A program on paper"] },
          { cells: ["Herman Hollerith", "Punched-card tabulator for the US census", "1890", "Electro-mechanical"] },
          { cells: ["Alan Turing", "Turing machine, a model of computing", "1936", "A theory, not a machine"] },
          { cells: ["Atanasoff and Berry", "Atanasoff-Berry Computer (ABC)", "early 1940s", "Electronic"] },
          { cells: ["Howard Aiken with IBM", "Harvard Mark I", "1944", "Electro-mechanical"] },
          { cells: ["Eckert and Mauchly", "ENIAC, about 18,000 vacuum tubes", "1946", "Electronic"] },
          { cells: ["John von Neumann", "Stored-program design (EDVAC report)", "1945", "Electronic design"] },
          { cells: ["Eckert and Mauchly", "UNIVAC I, the first US computer sold for business", "1951", "Electronic"] },
        ],
      },
      pyqExampleId: "bb284d56-47e5-4572-85e3-94eeeb3299aa",
      selfCheckExample: {
        prompt: "Which pioneer built a mechanical adding machine in 1642, and what is it called?",
        steps: ["Look in the Mechanical rows of the table.", "The 1642 row is Blaise Pascal's machine."],
        answer: "Blaise Pascal, the Pascaline",
      },
      practiceSet: [
        { prompt: "Who is often called the first computer programmer?", answer: "Ada Lovelace" },
        { prompt: "Herman Hollerith's punched-card machine was first used for which job?", answer: "Counting the 1890 United States census" },
        { prompt: "Which computer, completed in 1951, was the first sold for business use in the United States?", answer: "UNIVAC I" },
        { prompt: "Which pioneer described the Turing machine in 1936?", answer: "Alan Turing" },
      ],
      tricks: [
        {
          title: "Sort the options by how the machine worked",
          body: "When a question says mechanical, electro-mechanical or electronic, strike out every option of the other kinds first. Only one or two names usually survive.",
        },
      ],
      traps: [
        {
          title: "Babbage designed, but did not finish",
          body: "Babbage's Analytical Engine was a design that was never completed in his lifetime. He is still called the father of the computer because the design had memory, a processor and card input.",
        },
        {
          title: "ENIAC is electronic, Mark I is not",
          body: "ENIAC, EDVAC and UNIVAC used vacuum tubes, so they are electronic. The Harvard Mark I used relays and turning shafts, so it is electro-mechanical.",
        },
        {
          title: "The stored-program idea is von Neumann's",
          body: "Keeping instructions and data in the same memory is the von Neumann design of 1945. Turing gave a theoretical model of computing, and Babbage's engine read its program from punched cards.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucfhi-generations",
      name: "The five generations of computers",
      intuition:
        "Each generation is named after the part that did the switching. Every new part was smaller, quicker and cooler than the one before, so the trend only ever runs one way.",
      definition:
        "Key facts:\n" +
        "- The switching part changed: **vacuum tube**, then **transistor**, then **integrated circuit (IC)**, then **microprocessor**, then **AI and very large chips**.\n" +
        "- Every step made computers **smaller, faster, cheaper, more reliable**, with **more memory** and **less heat**.\n" +
        "- The way of programming changed too: machine language in the first generation, assembly language and early high-level languages (FORTRAN, COBOL) in the second, operating systems in the third, personal computers with windows and a mouse in the fourth.\n" +
        "- The first microprocessor, the Intel 4004, came in 1971. Book dates for each generation differ by a few years, so learn the part first and the years only roughly.",
      table: {
        columns: ["Generation", "Main part", "Rough period", "Examples or features"],
        rows: [
          { cells: ["First", "Vacuum tubes", "1940s to mid 1950s", "ENIAC, UNIVAC; huge, hot, machine language"] },
          { cells: ["Second", "Transistors", "late 1950s to mid 1960s", "IBM 1401; assembly, FORTRAN, COBOL"] },
          { cells: ["Third", "Integrated circuits", "mid 1960s to early 1970s", "IBM System/360; keyboards, monitors, operating systems"] },
          { cells: ["Fourth", "Microprocessors", "from 1971", "Personal computers and laptops"] },
          { cells: ["Fifth", "AI, parallel processing, ULSI chips", "from the 1980s, still growing", "Speech and language, expert systems"] },
        ],
      },
      pyqExampleId: "4e604689-980d-414b-971e-d0d0e0f43515",
      selfCheckExample: {
        prompt: "Integrated circuits were the main part of which generation of computers?",
        steps: ["Read the order: tube, transistor, IC, microprocessor.", "IC is the third part in that order."],
        answer: "The third generation",
      },
      practiceSet: [
        { prompt: "Which generation of computers is built around the microprocessor?", answer: "The fourth generation" },
        { prompt: "Which part replaced vacuum tubes in computers?", answer: "The transistor" },
        { prompt: "Artificial intelligence is the main aim of which generation of computers?", answer: "The fifth generation" },
        { prompt: "In which generation were programs written in machine language?", answer: "The first generation" },
      ],
      traps: [
        {
          title: "Integrated circuit is not the microprocessor",
          body: "An integrated circuit puts many transistors on one chip and marks the third generation. A microprocessor puts a whole processor on one chip and marks the fourth.",
        },
        {
          title: "No generation got bigger or slower",
          body: "Any option saying later computers grew larger, slower, costlier or lost memory is false. Every generation was smaller, faster and cheaper than the last.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucfhi-types",
      name: "Types of computers by size and by data",
      intuition:
        "Sort computers by how big a job they do. The biggest machines crunch numbers for science, the next serve thousands of users of one organisation, and the smallest sit on one person's desk or lap.",
      definition:
        "Key facts:\n" +
        "- A **supercomputer** is the fastest kind. Its speed is counted in **FLOPS** (floating-point operations per second). It is used for weather and climate models, nuclear and space research and large simulations. India's first was **PARAM 8000**, built by C-DAC in 1991.\n" +
        "- A **mainframe** serves thousands of users of one organisation at once: banks, railways, insurance.\n" +
        "- A **minicomputer** is a smaller multi-user machine for a department or a small firm.\n" +
        "- A **microcomputer** is built on a microprocessor for one user: desktop, laptop, tablet.\n" +
        "- By the data they handle: an **analog** computer measures a quantity that varies smoothly (a speedometer), a **digital** computer counts in 0s and 1s, and a **hybrid** computer does both (a hospital ICU monitor).",
      table: {
        columns: ["Type", "Size and users", "Typical use"],
        rows: [
          { cells: ["Supercomputer", "Largest and fastest, a few users running huge jobs", "Weather forecasting, climate, nuclear and space research"] },
          { cells: ["Mainframe", "Large, thousands of users at once", "Bank accounts, railway reservations, census data"] },
          { cells: ["Minicomputer", "Mid-sized, tens to hundreds of users", "A department or a small business"] },
          { cells: ["Microcomputer", "Small, one user", "Office work, browsing, study, games"] },
        ],
      },
      pyqExampleId: "f21f7cb3-f303-4c18-85ac-77b32d72bba4",
      selfCheckExample: {
        prompt: "A bank keeps every customer's account on one large computer that thousands of branch terminals use at the same time. Which type of computer is it?",
        steps: ["Many users of one organisation at once points to the Mainframe row.", "A supercomputer is for heavy calculation, not for serving many users."],
        answer: "A mainframe computer",
      },
      practiceSet: [
        { prompt: "A laptop belongs to which type of computer?", answer: "Microcomputer" },
        { prompt: "In what unit is the speed of a supercomputer usually stated?", answer: "FLOPS (floating-point operations per second)" },
        { prompt: "Which was India's first supercomputer?", answer: "PARAM 8000 (C-DAC, 1991)" },
        { prompt: "A computer that handles both smoothly varying and digital data is called what?", answer: "A hybrid computer" },
      ],
      traps: [
        {
          title: "Size is about the job, not the box",
          body: "A supercomputer is chosen for calculation speed, a mainframe for many users at once. Mixing the two is the usual wrong answer when a question names a bank or a railway.",
        },
        {
          title: "Hybrid means analog plus digital",
          body: "A hybrid computer joins analog measurement with digital processing. It is not a mix of two sizes, and it is not a laptop that folds into a tablet.",
        },
      ],
    },
  ],
};
