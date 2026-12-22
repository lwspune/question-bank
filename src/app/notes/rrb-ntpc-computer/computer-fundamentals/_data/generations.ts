import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_CF_GENERATIONS_NOTE: SubtopicNote = {
  subtopicName: "Generations, Data Units and Abbreviations",
  title: "Generations, Data Units and Abbreviations",
  oneLineDefinition:
    "Computers grew from vacuum tubes to transistors, integrated circuits and microprocessors; data is counted in bytes that step up by 1024; and a few codes and file names stand for fixed words.",
  whyItMatters:
    "9 questions in the RRB NTPC Graduate bank, all EASY. Three ask about the fourth generation and its microprocessor, three about ASCII or data units, and two expand an abbreviation, so a short list learnt well covers the page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbcfge-generations",
      name: "The five generations of computers",
      intuition:
        "Each generation is named after the part that did the switching inside the machine. Every new part was smaller, cheaper, cooler and faster than the one before, so computers shrank from room-sized machines to the chip in a phone.",
      definition:
        "The order to remember is tube, transistor, IC, microprocessor, AI:\n" +
        "- **First generation:** vacuum tubes. Huge, hot and power-hungry; programmed in machine language.\n" +
        "- **Second generation:** transistors (invented in 1947 at Bell Labs). Smaller and more reliable; assembly language and early high-level languages such as FORTRAN and COBOL.\n" +
        "- **Third generation:** integrated circuits, many transistors on one chip (the IC was invented in 1958 by Jack Kilby). Keyboards, monitors and operating systems came in.\n" +
        "- **Fourth generation:** the microprocessor, a whole CPU on one VLSI chip. It began with the Intel 4004 in 1971 and led to personal computers.\n" +
        "- **Fifth generation:** artificial intelligence, ULSI chips and parallel processing.\n" +
        "Speed move: match the part named in the options to its generation; the other three options are usually the other generations' parts.",
      table: {
        columns: ["Generation", "Years (about)", "Main technology", "Examples"],
        rows: [
          { cells: ["First", "1940 to 1956", "Vacuum tubes", "ENIAC, UNIVAC"] },
          { cells: ["Second", "1956 to 1963", "Transistors", "IBM 1401"] },
          { cells: ["Third", "1964 to 1971", "Integrated circuits (ICs)", "IBM System/360"] },
          { cells: ["Fourth", "1971 onwards", "Microprocessors on VLSI chips", "Personal computers"] },
          { cells: ["Fifth", "Present and beyond", "Artificial intelligence, ULSI, parallel processing", "AI-based systems"] },
        ],
      },
      pyqExampleId: "25c8bfe2-65d6-412b-9d72-2f7a7aed9a17",
      selfCheckExample: {
        prompt:
          "Which generation of computers was built with transistors? (a) First (b) Second (c) Third (d) Fourth",
        steps: [
          "The order of parts is vacuum tube, transistor, integrated circuit, microprocessor.",
          "The transistor is second in that order.",
        ],
        answer: "(b) Second",
      },
      practiceSet: [
        { prompt: "Which part did first-generation computers use for switching?", answer: "Vacuum tubes" },
        { prompt: "Integrated circuits are the mark of which generation of computers?", answer: "The third generation" },
        { prompt: "Which generation of computers is linked with artificial intelligence?", answer: "The fifth generation" },
        { prompt: "Who invented the integrated circuit in 1958?", answer: "Jack Kilby" },
      ],
      traps: [
        {
          title: "Calling the fourth generation the IC generation",
          body: "Integrated circuits mark the third generation. The fourth is the microprocessor generation, when a whole CPU fitted on one VLSI chip.",
        },
        {
          title: "Putting ENIAC with the transistor machines",
          body: "ENIAC ran on vacuum tubes, so it is a first-generation computer. Transistors came with the second generation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcfge-pioneers",
      name: "The pioneers of computing",
      intuition:
        "Most pioneer questions are a name to a machine or a title. Learn each person with the one thing they are known for, and the titles stop getting mixed up.",
      definition:
        "Who did what:\n" +
        "- **Charles Babbage** designed the Difference Engine and the Analytical Engine, the first design for a general-purpose mechanical computer. He is called the **Father of Computers**.\n" +
        "- **Ada Lovelace** wrote a program for the Analytical Engine and is called the first computer programmer.\n" +
        "- **Blaise Pascal** built the Pascaline (1642), an early mechanical adding machine.\n" +
        "- **Herman Hollerith** built a punched-card tabulating machine for the 1890 US census; his company later grew into IBM.\n" +
        "- **Alan Turing** described the Turing machine and is called the father of theoretical computer science.\n" +
        "- **John von Neumann** gave the stored-program design, in which the program and the data sit in the same memory.",
      table: {
        columns: ["Person", "Known for", "Remember as"],
        rows: [
          { cells: ["Charles Babbage", "Difference Engine, Analytical Engine", "Father of Computers"] },
          { cells: ["Ada Lovelace", "Program for the Analytical Engine", "First computer programmer"] },
          { cells: ["Blaise Pascal", "Pascaline adding machine", "An early adding machine"] },
          { cells: ["Herman Hollerith", "Punched-card tabulating machine", "Punched cards and the census"] },
          { cells: ["Alan Turing", "Turing machine", "Father of theoretical computer science"] },
          { cells: ["John von Neumann", "Stored-program design", "Program and data in one memory"] },
          { cells: ["J. Presper Eckert and John Mauchly", "Built ENIAC (1946)", "First general-purpose electronic computer"] },
        ],
      },
      pyqExampleId: "ac77e90e-f3e8-4100-bbe8-b456ba111d1c",
      selfCheckExample: {
        prompt:
          "Who is called the first computer programmer? (a) Herman Hollerith (b) Ada Lovelace (c) Blaise Pascal (d) John von Neumann",
        steps: [
          "Hollerith built a tabulating machine, Pascal an adding machine and von Neumann gave the stored-program design.",
          "Ada Lovelace wrote a program for Babbage's Analytical Engine.",
        ],
        answer: "(b) Ada Lovelace",
      },
      practiceSet: [
        { prompt: "Who built the mechanical adding machine called the Pascaline?", answer: "Blaise Pascal" },
        { prompt: "Whose punched-card tabulating machine was used for the 1890 US census?", answer: "Herman Hollerith" },
        { prompt: "Who gave the stored-program design, with program and data in the same memory?", answer: "John von Neumann" },
      ],
      traps: [
        {
          title: "Giving Pascal the title Father of Computers",
          body: "Pascal's machine came earlier but could only add and subtract. Babbage's Analytical Engine was designed as a general-purpose computer, which is why Babbage holds the title.",
        },
        {
          title: "Calling Alan Turing the Father of Computers",
          body: "Turing is the father of theoretical computer science, known for the Turing machine. The Father of Computers is Charles Babbage.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcfge-units",
      name: "Bits, bytes and the units above them",
      intuition:
        "A bit is a single 0 or 1. Eight bits make a byte, enough to store one character. From there every unit is 1024 times the one before it, because 1024 is \\(2^{10}\\), a round number for a machine that counts in twos.",
      definition:
        "The ladder, smallest to largest:\n" +
        "- **Bit** (binary digit): 0 or 1. **Nibble** = 4 bits. **Byte** = 8 bits.\n" +
        "- **Kilobyte, megabyte, gigabyte, terabyte, petabyte, exabyte, zettabyte, yottabyte**: each is 1024 of the one before.\n" +
        "- To go one step up, divide by 1024; to go one step down, multiply by 1024.\n" +
        "- Memory hook for the order: K, M, G, T, P, E, Z, Y.",
      formula: {
        label: "Binary data units",
        latex:
          "\\begin{aligned} 1\\text{ byte} &= 8\\text{ bits} \\\\ 1\\text{ KB} &= 1024\\text{ bytes} = 2^{10}\\text{ bytes} \\\\ 1\\text{ MB} &= 1024\\text{ KB} = 2^{20}\\text{ bytes} \\\\ 1\\text{ GB} &= 1024\\text{ MB} = 2^{30}\\text{ bytes} \\\\ 1\\text{ TB} &= 1024\\text{ GB} = 2^{40}\\text{ bytes} \\\\ 1\\text{ PB} &= 1024\\text{ TB} = 2^{50}\\text{ bytes} \\\\ 1\\text{ EB} &= 1024\\text{ PB} = 2^{60}\\text{ bytes} \\\\ 1\\text{ ZB} &= 1024\\text{ EB} = 2^{70}\\text{ bytes} \\\\ 1\\text{ YB} &= 1024\\text{ ZB} = 2^{80}\\text{ bytes} \\end{aligned}",
      },
      authoredExample: {
        prompt: "How many megabytes are there in 3 GB?",
        steps: [
          "Going from GB down to MB is one step down the ladder, so multiply by 1024.",
          "\\(3 \\times 1024 = 3072\\).",
        ],
        answer: "3072 MB",
      },
      pyqExampleId: "a15fb23b-a349-4bf5-9c13-8a719d5acc30",
      selfCheckExample: {
        prompt: "How many kilobytes make 1 GB?",
        steps: [
          "GB to MB is one step: \\(1\\text{ GB} = 1024\\text{ MB}\\).",
          "MB to KB is another step: \\(1024 \\times 1024 = 1{,}048{,}576\\).",
        ],
        answer: "1,048,576 KB",
      },
      practiceSet: [
        { prompt: "How many bits make one byte?", answer: "8 bits" },
        { prompt: "How many bits make one nibble?", answer: "4 bits" },
        { prompt: "How many bytes are there in 2 KB?", answer: "2048 bytes" },
        { prompt: "Arrange from smallest to largest: exabyte, gigabyte, zettabyte, terabyte.", answer: "Gigabyte, terabyte, exabyte, zettabyte" },
      ],
      traps: [
        {
          title: "Using 1000 where the options use 1024",
          body: "Disk makers sometimes count in thousands, but computer memory counts in powers of two. When the options show 1024, the question wants the binary ladder, where each unit is 1024 of the one before.",
        },
        {
          title: "Skipping a step on the ladder",
          body: "1024 GB is one terabyte, not one petabyte. Count the steps one at a time in the order K, M, G, T, P, E, Z, Y before you multiply.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcfge-codes",
      name: "Character codes and common abbreviations",
      intuition:
        "A computer stores only numbers, so every letter needs an agreed number: that agreement is a character code such as ASCII. File types and start-up programs also go by short names, and RRB asks you to expand them.",
      definition:
        "What to know:\n" +
        "- **ASCII** (American Standard Code for Information Interchange) is a character encoding scheme, not hardware. Standard ASCII uses 7 bits for 128 characters; capital A is 65, small a is 97 and the digit 0 is 48.\n" +
        "- **Extended ASCII** uses 8 bits for 256 characters. **Unicode** gives a code to the characters of nearly every script in the world, Devanagari included. **EBCDIC** is IBM's 8-bit code for its mainframes.\n" +
        "- **BIOS** (Basic Input/Output System) is the firmware that checks the hardware with the **POST** (Power-On Self-Test) and then starts the operating system.\n" +
        "- File formats: the letters name the maker or the purpose, so expand them word by word.",
      table: {
        columns: ["Abbreviation", "Stands for", "What it is"],
        rows: [
          { cells: ["ASCII", "American Standard Code for Information Interchange", "7-bit character code, 128 characters"] },
          { cells: ["EBCDIC", "Extended Binary Coded Decimal Interchange Code", "IBM's 8-bit character code"] },
          { cells: ["BIOS", "Basic Input/Output System", "Start-up firmware"] },
          { cells: ["POST", "Power-On Self-Test", "Hardware check at start-up"] },
          { cells: ["WMA", "Windows Media Audio", "Microsoft's audio file format"] },
          { cells: ["MP3", "MPEG Audio Layer III", "Compressed audio file format"] },
          { cells: ["WAV", "Waveform Audio File Format", "Uncompressed audio file format"] },
          { cells: ["JPEG", "Joint Photographic Experts Group", "Compressed photo format"] },
          { cells: ["GIF", "Graphics Interchange Format", "Image format that can hold simple animation"] },
          { cells: ["PDF", "Portable Document Format", "Document that keeps its layout on any device"] },
        ],
      },
      pyqExampleId: "872e4417-c1b5-4cce-a237-7acf19756e19",
      selfCheckExample: {
        prompt: "In ASCII the capital letter A has the code 65. What is the code of the capital letter D?",
        steps: [
          "Capital letters have codes in alphabet order, one apart.",
          "D is three letters after A, so its code is \\(65 + 3 = 68\\).",
        ],
        answer: "68",
      },
      practiceSet: [
        { prompt: "What does the abbreviation JPEG stand for?", answer: "Joint Photographic Experts Group" },
        { prompt: "How many characters can standard 7-bit ASCII represent?", answer: "128" },
        { prompt: "Which character code gives a number to the characters of nearly every script, Devanagari included?", answer: "Unicode" },
        { prompt: "What does the abbreviation POST stand for?", answer: "Power-On Self-Test" },
      ],
      traps: [
        {
          title: "Calling ASCII a piece of hardware or a disk format",
          body: "ASCII is a character encoding scheme: a table of numbers for letters, digits and symbols. It is not a chip, a memory, a network or a storage format.",
        },
        {
          title: "Expanding the W of WMA as WiFi or Wireless",
          body: "WMA is Windows Media Audio, Microsoft's own audio format. The W names the maker, not a way of connecting.",
        },
        {
          title: "Reading the S of BIOS as Storage or Software",
          body: "BIOS is the Basic Input/Output System. Check each letter of a lookalike option against the full form: one wrong word makes the option wrong.",
        },
      ],
    },
  ],
};
