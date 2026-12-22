import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CF_TERMS_NOTE: SubtopicNote = {
  subtopicName: "Abbreviations, Bits and Character Codes",
  title: "Abbreviations, Bits and Character Codes",
  oneLineDefinition:
    "The full forms of the memory, storage and hardware abbreviations, the ladder of data units from a bit upward, and how many codes ASCII and its extension can hold.",
  whyItMatters:
    "11 questions in the RRB NTPC Undergraduate bank, 10 EASY and 1 MODERATE. Eight ask a full form (RAM, ROM, CD, PCB, STL) and three ask about bits or ASCII. RAM, CD and PCB were each asked in two different shifts, so the same expansion can come back.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucfte-memory",
      name: "Memory and storage abbreviations",
      intuition:
        "Memory names describe how the chip behaves. Random Access means any cell can be reached directly; Read Only means the contents are kept and normally only read. The disc names describe the medium: optical, magnetic or solid state.",
      definition:
        "Key facts:\n" +
        "- **RAM** is volatile: it loses its contents when the power goes off. It holds the program and data in use right now.\n" +
        "- **ROM** is non-volatile: it keeps its contents without power and holds the start-up instructions.\n" +
        "- The ROM family grows by one word at a time: **P**rogrammable, then **E**rasable (by ultraviolet light), then **E**lectrically **E**rasable.\n" +
        "- **CD** is a **Compact Disc** (also printed Compact Disk), an optical disc read by a laser. A **DVD** holds more on a disc of the same size.",
      table: {
        columns: ["Abbreviation", "Full form", "What it is"],
        rows: [
          { cells: ["RAM", "Random Access Memory", "Volatile working memory"] },
          { cells: ["ROM", "Read Only Memory", "Non-volatile, keeps start-up instructions"] },
          { cells: ["PROM", "Programmable Read Only Memory", "Written once by the user"] },
          { cells: ["EPROM", "Erasable Programmable Read Only Memory", "Erased with ultraviolet light"] },
          { cells: ["EEPROM", "Electrically Erasable Programmable Read Only Memory", "Erased and rewritten electrically"] },
          { cells: ["CD", "Compact Disc", "Optical disc"] },
          { cells: ["DVD", "Digital Versatile Disc", "Optical disc of larger capacity"] },
          { cells: ["HDD", "Hard Disk Drive", "Magnetic storage with spinning platters"] },
          { cells: ["SSD", "Solid State Drive", "Flash storage with no moving parts"] },
        ],
      },
      pyqExampleId: "0d92f718-ea79-4062-8186-afa93e6c3a64",
      selfCheckExample: {
        prompt: "What is the full form of EEPROM?",
        steps: ["Start from ROM: Read Only Memory.", "Add the words in front: Electrically Erasable Programmable."],
        answer: "Electrically Erasable Programmable Read Only Memory",
      },
      practiceSet: [
        { prompt: "What does DVD stand for?", answer: "Digital Versatile Disc" },
        { prompt: "Which of RAM and ROM loses its contents when the power is switched off?", answer: "RAM" },
        { prompt: "What does SSD stand for?", answer: "Solid State Drive" },
        { prompt: "EPROM chips are erased with what?", answer: "Ultraviolet light" },
      ],
      tricks: [
        {
          title: "Strike out the invented expansions",
          body: "In a real full form every word fits its letter and the thing it names. Memory ends in Memory and a disc ends in Disc, so options ending in Module, Mode, Machine or Display fall away first.",
        },
      ],
      traps: [
        {
          title: "Random Access, not Read Access",
          body: "RAM is Random Access Memory. Read Access Memory, Random Active Memory and Random Access Mode are made-up options built from the right letters.",
        },
        {
          title: "Volatile belongs to RAM",
          body: "RAM forgets everything when the power goes off; ROM remembers. A question asking which memory keeps the start-up program wants ROM.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucfte-hardware",
      name: "Hardware and file abbreviations",
      intuition:
        "Hardware names usually say what the part is made of or what it connects. File-format names say what the file holds, so the format tells you the program that opens it.",
      definition:
        "Key facts:\n" +
        "- **PCB** is a **Printed Circuit Board**: the board that holds and wires up the components. The motherboard is the main PCB.\n" +
        "- The **CPU** has two parts: the **ALU**, which does arithmetic and logic, and the **CU**, which directs the other parts.\n" +
        "- **STL** (from **stereolithography**) stores a 3D model's surface as small triangles. It is the standard input for 3D printers.\n" +
        "- **PDF** keeps a document's layout fixed; it is not a 3D or spreadsheet format.",
      table: {
        columns: ["Abbreviation", "Full form", "What it is"],
        rows: [
          { cells: ["PCB", "Printed Circuit Board", "Board that holds and connects components"] },
          { cells: ["CPU", "Central Processing Unit", "The processor"] },
          { cells: ["ALU", "Arithmetic Logic Unit", "Does calculations and comparisons"] },
          { cells: ["CU", "Control Unit", "Directs the other parts"] },
          { cells: ["USB", "Universal Serial Bus", "Standard port and cable"] },
          { cells: ["BIOS", "Basic Input Output System", "Start-up program kept in ROM or flash memory"] },
          { cells: ["UPS", "Uninterruptible Power Supply", "Battery backup during a power cut"] },
          { cells: ["STL", "Stereolithography (file format)", "3D model for 3D printing"] },
          { cells: ["PDF", "Portable Document Format", "Fixed-layout document"] },
        ],
      },
      pyqExampleId: "e982733a-8cdf-40a7-bb55-bd8838cfafe9",
      selfCheckExample: {
        prompt: "What is the full form of USB?",
        steps: ["It is a port and cable standard.", "Its table row reads Universal Serial Bus."],
        answer: "Universal Serial Bus",
      },
      practiceSet: [
        { prompt: "What does ALU stand for?", answer: "Arithmetic Logic Unit" },
        { prompt: "Which file format do most 3D printers take as input?", answer: "STL" },
        { prompt: "What does UPS stand for?", answer: "Uninterruptible Power Supply" },
        { prompt: "What does BIOS stand for?", answer: "Basic Input Output System" },
      ],
      traps: [
        {
          title: "Printed, not Peripheral or Physical",
          body: "PCB is Printed Circuit Board: the wiring is printed onto the board. Peripheral Circuit Board and Physical Circuit Block are distractors built on the same letters.",
        },
        {
          title: "STL is a 3D model, not a document",
          body: "PDF, DOCX and XLSX hold flat documents and sheets. Only STL holds the triangle surface of a solid object for a 3D printer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucfte-units",
      name: "Units of data",
      intuition:
        "Everything a computer stores is a long row of 0s and 1s. The units are just bigger and bigger bundles of those digits, the way paise make rupees.",
      definition:
        "Key facts:\n" +
        "- A **bit** (binary digit) is a single 0 or 1, the smallest unit.\n" +
        "- 4 bits make a **nibble** and 8 bits make a **byte**, the space for one character of plain text.\n" +
        "- From the byte upward each unit is 1024 times the one before: KB, MB, GB, TB, PB. 1024 is \\(2^{10}\\).\n" +
        "- A **word** is the group of bits the processor handles in one go, for example 32 or 64 bits.",
      table: {
        columns: ["Unit", "Equal to"],
        rows: [
          { cells: ["Bit", "One 0 or 1"] },
          { cells: ["Nibble", "4 bits"] },
          { cells: ["Byte", "8 bits"] },
          { cells: ["Kilobyte (KB)", "1024 bytes"] },
          { cells: ["Megabyte (MB)", "1024 KB"] },
          { cells: ["Gigabyte (GB)", "1024 MB"] },
          { cells: ["Terabyte (TB)", "1024 GB"] },
          { cells: ["Petabyte (PB)", "1024 TB"] },
        ],
      },
      pyqExampleId: "ef253128-ae3f-40b3-8e09-ff7ab9cb1549",
      selfCheckExample: {
        prompt: "How many bits are there in 3 bytes?",
        steps: ["1 byte is 8 bits.", "\\(3 \\times 8 = 24\\)."],
        answer: "24 bits",
      },
      practiceSet: [
        { prompt: "How many nibbles make one byte?", answer: "2" },
        { prompt: "One gigabyte is how many megabytes?", answer: "1024" },
        { prompt: "How many bytes are there in 4 KB?", answer: "4096" },
        { prompt: "Which unit is larger, a terabyte or a petabyte?", answer: "A petabyte (1024 terabytes)" },
      ],
      traps: [
        {
          title: "The smallest unit is the bit",
          body: "A byte is 8 bits and a nibble is 4, so neither is the basic unit. When a question asks for the smallest piece of binary data, the answer is the bit.",
        },
        {
          title: "1024, not 1000, in these questions",
          body: "Computer-awareness questions take 1 KB as 1024 bytes and each next unit as 1024 of the one below, because memory grows in powers of 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucfte-codes",
      name: "How many codes n bits give, and ASCII",
      intuition:
        "Each extra bit doubles the number of patterns, because every old pattern can now end in a 0 or a 1. So n bits give 2 multiplied by itself n times.",
      definition:
        "Key facts:\n" +
        "- **ASCII** is the American Standard Code for Information Interchange. The original is a **7-bit** code with codes 0 to 127.\n" +
        "- Its **control characters** are codes 0 to 31 and code 127 (DEL), 33 in all. The other 95 (codes 32 to 126, from the space onward) are printable.\n" +
        "- **Extended ASCII** adds an eighth bit and so doubles the set; the new half carries accented letters and symbols.\n" +
        "- **EBCDIC** (Extended Binary Coded Decimal Interchange Code) is IBM's 8-bit code. **Unicode** covers the world's scripts, Devanagari included.",
      formula: {
        label: "Codes from n bits",
        latex: "\\text{number of codes} = 2^{n}, \\quad \\text{ASCII: } 2^{7} = 128, \\quad \\text{Extended ASCII: } 2^{8} = 256",
      },
      authoredExample: {
        prompt: "How many different patterns can a 5-bit code make?",
        steps: ["Each bit doubles the count: \\(2^{5}\\).", "\\(2 \\times 2 \\times 2 \\times 2 \\times 2 = 32\\)."],
        answer: "32",
      },
      selfCheckExample: {
        prompt: "A code uses 6 bits for each character. How many characters can it represent?",
        steps: ["\\(2^{6}\\).", "\\(64\\)."],
        answer: "64",
      },
      practiceSet: [
        { prompt: "How many codes does a 10-bit code give?", answer: "\\(2^{10} = 1024\\)" },
        { prompt: "What is the fewest number of bits that can give each of 40 symbols its own code?", answer: "6, since \\(2^{5} = 32\\) is too few and \\(2^{6} = 64\\) is enough" },
        { prompt: "What does ASCII stand for?", answer: "American Standard Code for Information Interchange" },
        { prompt: "What does EBCDIC stand for?", answer: "Extended Binary Coded Decimal Interchange Code" },
      ],
      pyqExampleId: "f0fe800b-ec39-4763-86d1-d71023a5ef04",
      traps: [
        {
          title: "Control characters are 33, not 32",
          body: "Codes 0 to 31 give 32 control characters, and DEL at code 127 is one more, so 7-bit ASCII has 33. Counting only 0 to 31 gives the wrong 32.",
        },
        {
          title: "One more bit doubles, it does not add",
          body: "Going from 7 bits to 8 bits takes 128 codes to 256, not to 129 or 512. Each extra bit multiplies the count by 2.",
        },
      ],
    },
  ],
};
