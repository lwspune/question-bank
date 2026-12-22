import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_CHW_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Processor, Memory and Devices",
  title: "Processor, Memory and Devices",
  oneLineDefinition:
    "What the control unit and the ALU do and how processor speed is measured, how the kinds of memory and storage differ, and which devices put data in or bring it out.",
  whyItMatters:
    "13 questions in the RRB NTPC Graduate bank, 10 EASY and 3 MODERATE. Five are on memory and storage, five on input and output devices and three on the processor, and each one asks you to recall what a single part does.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbchwpa-cpu",
      name: "The processor and how its speed is measured",
      intuition:
        "The CPU is the part that carries out instructions. One section of it decides what happens next, another does the sums and comparisons, and a few tiny stores hold the numbers being worked on. How much it gets done in a second depends on two things: how many clock ticks it has each second and how many instructions it finishes on each tick.",
      definition:
        "The parts of the CPU:\n" +
        "- **Control unit (CU):** fetches each instruction, decodes it and directs the flow of data and signals between the CPU, memory and devices. It does not calculate.\n" +
        "- **Arithmetic logic unit (ALU):** does arithmetic (add, subtract) and logic (compare, AND, OR).\n" +
        "- **Registers:** very small, very fast stores inside the CPU that hold the data of the instruction in progress.\n" +
        "- **Microprocessor:** a CPU built on a single integrated circuit (IC) chip. The chip holds millions of transistors, which are its tiny switches.\n" +
        "How speed is measured:\n" +
        "- **Clock speed:** clock cycles per second, in hertz. 1 GHz is one billion cycles a second.\n" +
        "- **IPC (instructions per cycle):** the average number of instructions finished on each clock cycle.\n" +
        "- **Core count:** how many processing units sit on the chip. Each core runs its own instructions.\n" +
        "- **Bus speed:** how fast data moves along the bus that links the CPU to memory.\n" +
        "Speed move: when a stem says \"per clock cycle\", the answer is IPC; when it says \"cycles per second\", it is clock speed.",
      formula: {
        label: "Instructions finished per second, one core",
        latex: "\\text{Instructions per second} = \\text{IPC} \\times \\text{clock speed}",
        symbols: [
          { symbol: "IPC", meaning: "average instructions finished in each clock cycle" },
          { symbol: "clock speed", meaning: "clock cycles each second (1 GHz = one billion)" },
        ],
      },
      authoredExample: {
        prompt:
          "A processor core runs at 3 GHz and finishes 2 instructions in each clock cycle on average. About how many instructions does it finish in one second?",
        steps: [
          "3 GHz means 3 billion clock cycles each second.",
          "Each cycle finishes 2 instructions, so multiply: \\(3 \\times 2 = 6\\) billion.",
          "Safe use: this is the rate of one core. Multiply by the number of cores only when the work can be shared out among them.",
        ],
        answer: "About 6 billion instructions a second",
      },
      pyqExampleId: "bd625cef-cf3c-4f18-8076-23e4f476e4b6",
      selfCheckExample: {
        prompt:
          "Processor P runs at 4 GHz with an IPC of 1. Processor Q runs at 2.5 GHz with an IPC of 2. On one core, which finishes more instructions each second? (a) P (b) Q (c) Both the same (d) Cannot be found",
        steps: [
          "P: \\(1 \\times 4 = 4\\) billion instructions a second.",
          "Q: \\(2 \\times 2.5 = 5\\) billion instructions a second.",
          "Q wins even though its clock is slower, because it does more on each tick.",
        ],
        answer: "(b) Q",
      },
      practiceSet: [
        { prompt: "Which part of the CPU adds numbers and compares them?", answer: "The arithmetic logic unit (ALU)" },
        { prompt: "Which part of the CPU fetches and decodes instructions and directs the other parts?", answer: "The control unit (CU)" },
        { prompt: "What is a CPU built on a single integrated circuit chip called?", answer: "A microprocessor" },
        { prompt: "A clock speed of 2 GHz means how many clock cycles each second?", answer: "2 billion" },
        { prompt: "A core runs at 1.5 GHz with an IPC of 3. About how many instructions does it finish each second?", answer: "4.5 billion" },
      ],
      traps: [
        {
          title: "Giving the control unit the ALU's work",
          body: "The control unit directs and coordinates; it does no arithmetic. Every calculation and comparison is done in the arithmetic logic unit.",
        },
        {
          title: "Judging speed by GHz alone",
          body: "A higher clock speed is not always a faster processor. Instructions per second is IPC times clock speed, so a slower clock with a higher IPC can finish more work.",
        },
        {
          title: "Naming the transistor as the chip",
          body: "Transistors are the tiny switches inside the chip. The whole CPU on one chip is called a microprocessor.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbchwpa-ram",
      name: "RAM, ROM and cache",
      intuition:
        "Primary memory is the memory the CPU works with directly. RAM is the scratch pad: fast, read and written all the time, and wiped when the power goes. ROM is the printed rule book: it keeps the start-up instructions with the power off. Cache is a small, extra-fast copy of what the CPU is using most.",
      definition:
        "Key facts:\n" +
        "- **RAM (random access memory):** read and written freely; **volatile**, so it loses its data when the power is switched off.\n" +
        "- **Random access** means any location can be reached directly, in about the same time, without passing the ones before it. **Sequential access** (as on magnetic tape) means reading in order up to the part needed.\n" +
        "- **ROM (read-only memory):** **non-volatile**; holds the boot firmware such as the BIOS.\n" +
        "- **SRAM (static RAM):** stores each bit in a flip-flop, needs no refreshing, is faster and costs more per bit. It is used for cache.\n" +
        "- **DRAM (dynamic RAM):** stores each bit as charge on a tiny capacitor that leaks, so it must be refreshed many times a second. It is cheaper and packs more bits on a chip, so it is used for main memory.\n" +
        "- **Order of speed:** registers, then cache, then RAM, then storage drives. Capacity grows the other way.\n" +
        "Speed move: an option saying RAM or SRAM is non-volatile is false at once. Both lose their data without power.",
      table: {
        columns: ["Memory", "Volatile?", "Speed and cost", "Used for"],
        rows: [
          { cells: ["Registers", "Yes", "Fastest of all, very small", "Data of the instruction in progress"] },
          { cells: ["Cache (SRAM)", "Yes", "Faster than main memory, costly per bit", "Copies of data the CPU uses often"] },
          { cells: ["Main memory (DRAM)", "Yes, and must be refreshed", "Slower than cache, cheaper, denser", "Programs and data in use"] },
          { cells: ["ROM", "No", "Read in normal use, not rewritten", "Start-up firmware such as the BIOS"] },
        ],
      },
      pyqExampleId: "3b5ebf03-a358-4a6d-8b62-faf96a6ba6bf",
      selfCheckExample: {
        prompt:
          "Which memory must be refreshed many times a second to hold its data? (a) SRAM (b) DRAM (c) ROM (d) A hard disk",
        steps: [
          "DRAM keeps each bit as charge on a capacitor, and the charge leaks away.",
          "SRAM uses flip-flops and holds its bits while powered; ROM and a hard disk keep data with no power at all.",
        ],
        answer: "(b) DRAM",
      },
      practiceSet: [
        { prompt: "Which memory holds the BIOS and keeps it with the power off?", answer: "ROM" },
        { prompt: "Which kind of RAM is used to build cache memory?", answer: "SRAM (static RAM)" },
        { prompt: "Does RAM keep its contents after the computer is switched off?", answer: "No: RAM is volatile" },
        { prompt: "Which is cheaper per bit and packs more bits on a chip, SRAM or DRAM?", answer: "DRAM" },
        { prompt: "Which storage medium is read in order, from the start up to the part needed?", answer: "Magnetic tape (sequential access)" },
      ],
      traps: [
        {
          title: "Reading random as disorderly",
          body: "Random access does not mean the data is stored without order. It means any location can be reached directly, without reading the ones before it.",
        },
        {
          title: "Putting the refresh on SRAM",
          body: "DRAM is the memory that needs refreshing, because its capacitors leak. SRAM holds its bits in flip-flops for as long as the power is on.",
        },
        {
          title: "Calling ROM volatile",
          body: "ROM keeps the start-up instructions with the power off, so it is non-volatile. RAM, cache and registers are the volatile ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbchwpa-storage",
      name: "Secondary storage and how it stores bits",
      intuition:
        "Secondary storage keeps files for good, with the power off, but the CPU cannot work on them where they sit. A program on the disk is first copied into RAM, and the CPU runs it from there. Each storage device keeps its bits in one of three ways: magnetism, light or flash chips.",
      definition:
        "Key facts:\n" +
        "- **Primary memory** (RAM, ROM, cache) is the memory the CPU works with directly. **Secondary memory** (disks, drives, discs, tape) keeps data for good and is larger, slower and cheaper per byte.\n" +
        "- The CPU cannot read a file straight from secondary memory: the data is first loaded into primary memory.\n" +
        "- **Magnetic:** a hard disk drive (HDD) magnetises tiny regions of spinning platters; magnetic tape does the same on a moving strip.\n" +
        "- **Optical:** CDs, DVDs and Blu-ray discs are read by a laser.\n" +
        "- **Solid-state (flash):** SSDs, pen drives and memory cards keep bits in semiconductor chips and have no moving parts.\n" +
        "Speed move: sort the options by technology first. Platters and tape are magnetic, discs are optical, chips are solid-state.",
      table: {
        columns: ["Storage", "How it stores bits", "Memory type", "Worth knowing"],
        rows: [
          { cells: ["Hard disk drive (HDD)", "Magnetic, on spinning platters", "Secondary", "Large and cheap per gigabyte"] },
          { cells: ["Magnetic tape", "Magnetic, on a moving strip", "Secondary", "Sequential access; used for backups"] },
          { cells: ["CD, DVD, Blu-ray", "Optical, read by a laser", "Secondary", "Discs carried from one machine to another"] },
          { cells: ["Solid-state drive (SSD)", "Flash memory chips", "Secondary", "No moving parts, faster than an HDD"] },
          { cells: ["Pen drive, memory card", "Flash memory chips", "Secondary", "Small and portable"] },
          { cells: ["RAM", "Semiconductor chips", "Primary", "Where the CPU reads loaded programs"] },
        ],
      },
      pyqExampleId: "abe68e88-55a3-48ea-885b-e9af05417cfa",
      selfCheckExample: {
        prompt:
          "A pen drive keeps its data using which technology? (a) Magnetic platters (b) A laser on a disc (c) Flash memory chips (d) Liquid crystal",
        steps: [
          "A pen drive has no spinning parts and no disc, so it is neither magnetic nor optical.",
          "It keeps bits in flash chips, which is solid-state storage. Liquid crystal is a display technology.",
        ],
        answer: "(c) Flash memory chips",
      },
      practiceSet: [
        { prompt: "Is a hard disk primary memory or secondary memory?", answer: "Secondary memory" },
        { prompt: "Which technology does a DVD use to store data?", answer: "Optical (it is read by a laser)" },
        { prompt: "Put these in order from fastest to slowest: RAM, hard disk, cache, registers.", answer: "Registers, cache, RAM, hard disk" },
        { prompt: "Which has no moving parts, an SSD or an HDD?", answer: "An SSD" },
      ],
      traps: [
        {
          title: "Letting the CPU read straight from the disk",
          body: "The CPU works only with primary memory. A file on the hard disk is copied into RAM first, and the CPU reads it there.",
        },
        {
          title: "Calling a hard disk solid-state",
          body: "A hard disk drive is magnetic storage with spinning platters. Solid-state means flash chips, as in an SSD or a pen drive.",
        },
        {
          title: "Filing a CD or DVD as magnetic",
          body: "CDs and DVDs are optical: a laser reads them. Magnetic storage is the hard disk and tape.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbchwpa-devices",
      name: "Input and output devices",
      intuition:
        "Ask which way the data travels. A device that carries data from the user into the computer is an input device; one that carries the computer's results out to the user is an output device. A few devices do both.",
      definition:
        "The sorting rule:\n" +
        "- **Input:** keyboard, mouse, scanner, microphone, webcam.\n" +
        "- **Output:** monitor, printer, plotter, speakers, headphones, projector. A printer's paper copy is called a **hard copy**.\n" +
        "- **Both:** a touchscreen shows output and takes input by touch.\n" +
        "Kinds of touchscreen:\n" +
        "- **Resistive:** two flexible layers pressed together by the touch, so a fingernail, a gloved finger or a plastic stylus works.\n" +
        "- **Capacitive:** senses the small electric charge of a bare finger or a conductive stylus; most phones use it.\n" +
        "- **Infrared grid:** beams of invisible light cross the screen, and a touch breaks them.\n" +
        "- **Surface acoustic wave:** ultrasonic waves run across the glass, and a touch absorbs part of them.\n" +
        "Speed move: if the device makes sound, light or paper for a person, it is output; if a person feeds it, it is input.",
      table: {
        columns: ["Device or technology", "Kind", "What it does"],
        rows: [
          { cells: ["Keyboard, mouse, microphone, webcam", "Input", "Carry the user's typing, clicks, voice or picture in"] },
          { cells: ["Monitor, projector", "Output", "Show the results on a screen"] },
          { cells: ["Printer, plotter", "Output", "Put the results on paper as a hard copy"] },
          { cells: ["Speakers, headphones", "Output", "Turn the audio signal into sound"] },
          { cells: ["Touchscreen", "Input and output", "Shows the screen and takes touches"] },
          { cells: ["Scanner with OCR", "Input", "Turns a scanned page of printed text into editable text"] },
          { cells: ["MICR reader", "Input", "Reads the magnetic-ink numbers on bank cheques"] },
          { cells: ["OMR reader", "Input", "Reads the filled bubbles on answer sheets"] },
          { cells: ["Thermal printer", "Output", "Prints with heat on special paper, as for receipts"] },
        ],
      },
      pyqExampleId: "bd4c0ef9-f8d5-45df-9436-1b432aebaae8",
      selfCheckExample: {
        prompt: "Which of these is an input device? (a) Projector (b) Microphone (c) Speaker (d) Plotter",
        steps: [
          "A projector, a speaker and a plotter all carry results out to the user.",
          "A microphone carries the user's voice into the computer.",
        ],
        answer: "(b) Microphone",
      },
      practiceSet: [
        { prompt: "Is a scanner an input device or an output device?", answer: "An input device" },
        { prompt: "Is a projector an input device or an output device?", answer: "An output device" },
        { prompt: "Which kind of touchscreen needs a bare finger or a conductive stylus?", answer: "Capacitive" },
        { prompt: "Which technology reads the magnetic-ink numbers at the bottom of a bank cheque?", answer: "MICR (magnetic ink character recognition)" },
        { prompt: "Which technology reads the filled bubbles on an exam answer sheet?", answer: "OMR (optical mark recognition)" },
        { prompt: "Which technology turns a scanned page of printed text into editable text?", answer: "OCR (optical character recognition)" },
      ],
      traps: [
        {
          title: "Calling speakers or headphones input",
          body: "Speakers and headphones turn the computer's audio into sound for the user, so they are output devices. The microphone is the input device for sound.",
        },
        {
          title: "Filing a touchscreen as input only",
          body: "A touchscreen takes input by touch and also shows output on the same glass, so it is both an input and an output device.",
        },
        {
          title: "Expecting a capacitive screen to work with any stylus",
          body: "A capacitive screen needs a bare finger or a conductive stylus. The kind that responds to a fingernail or a plastic stylus is the resistive screen, which works by pressure.",
        },
        {
          title: "Using MICR for ordinary documents",
          body: "MICR reads only characters printed in magnetic ink, as on bank cheques. Printed text on ordinary paper is read by OCR.",
        },
      ],
    },
  ],
};
