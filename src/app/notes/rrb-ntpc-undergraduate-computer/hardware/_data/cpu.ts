import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CHW_CPU_NOTE: SubtopicNote = {
  subtopicName: "CPU, Input and Output Devices",
  title: "CPU, Input and Output Devices",
  oneLineDefinition:
    "What each part of the processor does, how clock speed is counted, and which devices bring data in, send it out, or do both.",
  whyItMatters:
    "10 questions in the RRB NTPC Undergraduate bank, 9 EASY and 1 MODERATE. Six ask about the processor itself (two of them name the ALU as the part that calculates), and four ask which device reads what or which way the data flows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruchwcp-units",
      name: "Parts of the CPU and the chips around it",
      intuition:
        "Think of the CPU as a small office. One clerk does the sums (the ALU), a manager decides what happens next (the Control Unit), and a few sticky notes on the desk hold what is being worked on this second (the registers).",
      definition:
        "The CPU has two jobs: **processing** data and **controlling** the rest of the computer.\n" +
        "- The **ALU** (Arithmetic Logic Unit) does the arithmetic (add, subtract, multiply, divide) and the logical comparisons (greater than, equal to, AND, OR).\n" +
        "- The **Control Unit** reads each instruction, decodes it and tells the ALU, memory and devices what to do. It runs the fetch, decode, execute cycle.\n" +
        "- **Registers** are tiny stores inside the CPU. The **Program Counter** holds the address of the next instruction, the **Instruction Register** holds the instruction being decoded, and the **Accumulator** holds the ALU's latest result.\n" +
        "- RAM is not part of the CPU: it is main memory on the motherboard.\n" +
        "- A **microprocessor** is the CPU on one chip. A **microcontroller** puts a processor, memory and input/output ports on one chip, for machines like washing machines and remote controls.\n" +
        "- The **motherboard** is the main circuit board that connects everything, and the **system bus** is the set of lines that carries data, addresses and control signals between parts.",
      table: {
        columns: ["Part", "Where it is", "Its job"],
        rows: [
          { cells: ["ALU", "Inside the CPU", "Arithmetic and logical comparisons"] },
          { cells: ["Control Unit", "Inside the CPU", "Directs fetch, decode and execute; signals the other parts"] },
          { cells: ["Program Counter", "A register in the CPU", "Address of the next instruction"] },
          { cells: ["Instruction Register", "A register in the CPU", "The instruction being decoded now"] },
          { cells: ["Accumulator", "A register in the CPU", "The ALU's latest result"] },
          { cells: ["Microprocessor", "One chip", "The whole CPU on a single chip"] },
          { cells: ["Microcontroller", "One chip", "Processor, memory and input/output together"] },
          { cells: ["Motherboard", "Main circuit board", "Connects CPU, memory and cards; does no processing"] },
          { cells: ["System bus", "Lines on the board", "Carries data, addresses and control signals"] },
        ],
      },
      pyqExampleId: "518e8c25-7079-4604-be3f-28eae94ea52d",
      selfCheckExample: {
        prompt:
          "Which register tells the CPU where in memory its next instruction is stored? (a) Accumulator (b) Instruction Register (c) Program Counter (d) Control Unit",
        steps: [
          "The Program Counter holds the address of the next instruction.",
          "The Instruction Register holds the current instruction, the Accumulator holds results, and the Control Unit is not a register.",
        ],
        answer: "(c) Program Counter",
      },
      practiceSet: [
        { prompt: "Which part of the CPU directs the fetch, decode and execute of each instruction?", answer: "The Control Unit" },
        { prompt: "Which CPU register holds the result of the latest ALU operation?", answer: "The Accumulator" },
        { prompt: "What is a single chip called that holds a processor, memory and input/output ports for a washing machine?", answer: "A microcontroller" },
        { prompt: "Does the motherboard process data?", answer: "No. It is the main board that connects the parts" },
        { prompt: "What are the two main jobs of the CPU?", answer: "Processing data and controlling the other parts" },
      ],
      traps: [
        {
          title: "Giving the sums to the Control Unit",
          body: "The Control Unit only directs. The arithmetic and the logical comparisons are done by the ALU.",
        },
        {
          title: "Counting RAM as a part of the CPU",
          body: "RAM is main memory that sits on the motherboard, outside the CPU. The CPU's own parts are the ALU, the Control Unit and the registers.",
        },
        {
          title: "Thinking the Program Counter holds the instruction",
          body: "The Program Counter holds only the address of the next instruction. The instruction itself is fetched from memory into the Instruction Register.",
        },
        {
          title: "Mixing up microprocessor and microcontroller",
          body: "A microprocessor is the CPU alone on a chip. A microcontroller adds memory and input/output ports on the same chip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruchwcp-clock",
      name: "Clock rate in hertz",
      intuition:
        "Inside the CPU a clock ticks at a steady beat, and the processor does its work in step with each tick. The clock rate is simply how many ticks happen in one second.",
      definition:
        "Rules:\n" +
        "- One **hertz** (Hz) is one cycle per second.\n" +
        "- **kilo** (kHz) is a thousand, **mega** (MHz) a million, **giga** (GHz) a billion.\n" +
        "- To count cycles, keep the number and replace the prefix: 1.8 GHz is 1.8 billion cycles per second.\n" +
        "- The time for one cycle is 1 divided by the clock rate. A **nanosecond** (ns) is one billionth of a second.\n" +
        "- A higher clock rate means more cycles each second, but real speed also depends on the number of cores, the cache and the work done in each cycle.\n\n" +
        "**Speed move:** read only the prefix. Giga means billion, mega means million; the number in front stays as it is.",
      formula: {
        label: "Clock rate units and cycle time",
        latex:
          "1\\text{ GHz} = 10^{9}\\text{ cycles per second},\\quad 1\\text{ MHz} = 10^{6},\\quad 1\\text{ kHz} = 10^{3},\\qquad T = \\dfrac{1}{f}",
        symbols: [
          { symbol: "\\(f\\)", meaning: "clock rate in hertz (cycles per second)" },
          { symbol: "\\(T\\)", meaning: "time taken by one cycle, in seconds" },
        ],
      },
      authoredExample: {
        prompt:
          "A laptop processor runs at 2.4 GHz. How many clock cycles does it complete in one second, and about how long does one cycle take?",
        steps: [
          "Giga means \\(10^{9}\\), so 2.4 GHz is \\(2.4 \\times 10^{9}\\) cycles per second, that is 2.4 billion.",
          "One cycle takes \\(T = \\dfrac{1}{2.4 \\times 10^{9}}\\) seconds.",
          "\\(\\dfrac{1}{2.4} \\approx 0.42\\), so \\(T \\approx 0.42 \\times 10^{-9}\\) s, about 0.42 nanoseconds.",
        ],
        answer: "2.4 billion cycles a second; about 0.42 ns a cycle",
      },
      pyqExampleId: "9f31ed44-8d42-47ca-bd67-8e6472298eb2",
      selfCheckExample: {
        prompt:
          "A processor is rated at 4.2 GHz. About how many clock cycles does it run in one second? (a) 4.2 million (b) 42 million (c) 4.2 billion (d) 420 billion",
        steps: ["Giga is a billion, and the number 4.2 stays as it is."],
        answer: "(c) 4.2 billion",
      },
      practiceSet: [
        { prompt: "How many cycles per second is one hertz?", answer: "One" },
        { prompt: "Write 800 MHz in GHz.", answer: "0.8 GHz" },
        { prompt: "A chip ticks 2 billion times a second. What is its clock rate in GHz?", answer: "2 GHz" },
        { prompt: "How long is one clock cycle of a 2 GHz processor?", answer: "0.5 nanoseconds" },
      ],
      traps: [
        {
          title: "Reading giga as million",
          body: "Mega is a million and giga is a billion. A 3 GHz chip runs 3 billion cycles a second, not 3 million.",
        },
        {
          title: "Ranking processors by GHz alone",
          body: "Clock rate counts cycles only. The cores, the cache and the work done in each cycle also decide speed, so a lower GHz chip can still be faster.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruchwcp-readers",
      name: "Readers: OCR, OMR, MICR and barcode",
      intuition:
        "Each reader is named after how it reads and what it reads. Optical means it uses light, magnetic means it senses magnetic ink; character means letters, mark means a filled box.",
      definition:
        "Read the name in two halves:\n" +
        "- **OCR** (Optical Character Recognition): reads letters by their shapes and turns a printed page into editable text.\n" +
        "- **OMR** (Optical Mark Recognition): only checks whether a box or bubble is shaded. Used for answer sheets and forms.\n" +
        "- **MICR** (Magnetic Ink Character Recognition): reads characters printed in magnetic ink, the numbers along the bottom of a bank cheque.\n" +
        "- **Barcode reader**: reads the pattern of bars and gaps on a product or library book.\n" +
        "- All four are **input** devices.\n\n" +
        "**Speed move:** cheque points to MICR, bubble sheet to OMR, editable text to OCR, shop counter to barcode.",
      table: {
        columns: ["Device", "What it reads", "Typical use"],
        rows: [
          { cells: ["OCR", "Printed (and some handwritten) letters", "Scanned page to editable text"] },
          { cells: ["OMR", "Shaded marks in fixed places", "Bubble answer sheets, survey forms"] },
          { cells: ["MICR", "Characters in magnetic ink", "Cheque and account numbers in banks"] },
          { cells: ["Barcode reader", "Bars and gaps of a barcode", "Product codes at a billing counter"] },
          { cells: ["Flatbed scanner", "A whole page as a picture", "Copying a photo or document"] },
        ],
      },
      pyqExampleId: "5bafe03e-a620-4bf4-a786-e3c6ed88a8f5",
      selfCheckExample: {
        prompt:
          "A bank's machine reads the numbers printed in special ink along the bottom of a cheque. Which device is it? (a) OMR (b) MICR (c) OCR (d) Barcode reader",
        steps: ["Numbers in magnetic ink on a cheque are read by MICR."],
        answer: "(b) MICR",
      },
      practiceSet: [
        { prompt: "Which device grades a bubble answer sheet by finding the shaded circles?", answer: "OMR" },
        { prompt: "What does MICR stand for?", answer: "Magnetic Ink Character Recognition" },
        { prompt: "Which device turns a scanned printed page into text you can edit?", answer: "OCR" },
        { prompt: "Which device reads the striped code on a packet at a shop counter?", answer: "A barcode reader" },
      ],
      traps: [
        {
          title: "Swapping OCR and OMR",
          body: "OCR recognises the shape of each letter. OMR only senses whether a mark is present in a fixed box; it reads no letters.",
        },
        {
          title: "Thinking MICR uses light",
          body: "MICR senses magnetic ink. The readers with optical in their names, OCR and OMR, are the ones that use light.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruchwcp-inout",
      name: "Sorting a device: input, output or both",
      intuition:
        "Follow the data. If it travels from the device into the computer, the device is input; if it travels from the computer out to you, it is output; if it goes both ways, it is both.",
      definition:
        "Ask two questions about the device:\n" +
        "1. **Does it send data into the computer?** If yes, it has an input role.\n" +
        "2. **Does it show, print or play data from the computer?** If yes, it has an output role.\n" +
        "3. Yes to both means it is an input and output device.\n\n" +
        "- **Input:** keyboard, mouse, scanner, microphone, webcam, digital camera, joystick, light pen, barcode reader.\n" +
        "- **Output:** monitor, printer, plotter, speaker, headphones, projector.\n" +
        "- **Both:** touchscreen, modem, a multifunction printer (it scans and prints).\n" +
        "- Devices like printers work far more slowly than the CPU. So the computer keeps data in a **buffer**, and **spooling** (Simultaneous Peripheral Operations On-Line) lines print jobs up in a queue so the CPU can carry on.",
      authoredExample: {
        prompt: "Sort these four devices into input, output or both: a webcam, a projector, a phone's touchscreen and a light pen.",
        steps: [
          "A webcam sends pictures into the computer: input.",
          "A projector only shows what the computer sends: output.",
          "A touchscreen shows the picture and also takes your touch: both.",
          "A light pen points at the screen to send a position in: input.",
        ],
        answer: "Webcam and light pen: input. Projector: output. Touchscreen: both.",
      },
      pyqExampleId: "db0919bc-f5a5-4ea2-acd2-8a2202eea0a1",
      selfCheckExample: {
        prompt: "Which of these is an output device only? (a) Joystick (b) Speaker (c) Scanner (d) Touchscreen",
        steps: [
          "A joystick and a scanner send data in, and a touchscreen works both ways.",
          "A speaker only plays sound that the computer sends out.",
        ],
        answer: "(b) Speaker",
      },
      practiceSet: [
        { prompt: "Is a plotter an input or an output device?", answer: "Output" },
        { prompt: "Is a modem an input device, an output device or both?", answer: "Both" },
        { prompt: "Is a microphone an input or an output device?", answer: "Input" },
        { prompt: "Why are print jobs spooled into a queue instead of the CPU waiting for the printer?", answer: "The printer is far slower than the CPU, so the CPU hands the jobs over and carries on" },
      ],
      traps: [
        {
          title: "Treating a touchscreen as input only",
          body: "A touchscreen also displays the picture, so it is both an input and an output device.",
        },
        {
          title: "Calling a digital camera an output device",
          body: "A digital camera sends its pictures into the computer, so it is counted as an input device, even though it has a small screen of its own.",
        },
        {
          title: "Thinking a printer keeps pace with the CPU",
          body: "A printer is far slower than the processor. That gap is the reason buffers and spooling exist.",
        },
      ],
    },
  ],
};
