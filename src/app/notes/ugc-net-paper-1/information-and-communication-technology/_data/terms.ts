import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_IC_TERMS_NOTE: SubtopicNote = {
  subtopicName: "ICT abbreviations and terminology",
  title: "ICT abbreviations and terminology",
  oneLineDefinition:
    "The working vocabulary of a computer: its parts and memory, devices, data units, number systems, software and spreadsheets, malware, acronyms and the generations of computers.",
  whyItMatters:
    "77 questions, from all 20 shifts. The shifts ask what each part of a computer does (CPU, RAM, ROM, cache, CMOS, BIOS), which devices are input or output, number-base conversions and orderings, storage sums in MB and GB, system against application software, SUMIF and cell references in Excel, matching malware to its behaviour, which acronym is wrongly expanded, and the technology of each computer generation. Most are match-the-list, fill-the-blanks or choose-the-statements items, so one wrong pairing knocks out three options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnicte-memory",
      name: "The CPU and the kinds of memory",
      intuition:
        "The CPU does the work, RAM is its desk, ROM is the instruction card it reads when it wakes up, and the hard disk is the cupboard.",
      definition:
        "- The **CPU** (central processing unit) is the **brain** of the computer. It runs each instruction in a **fetch, decode, execute** (and store) cycle. Its speed (clock speed) is measured in **hertz**, today in GHz, never in bytes. Intel and AMD make most CPUs; the Pentium is an Intel processor. Modern CPUs have **several cores**, and most need a **fan and heat sink** so that they do not overheat.\n" +
        "- Inside the CPU, the **ALU** does arithmetic and logical calculations, and the **control unit** directs the flow of data and instructions.\n" +
        "- **RAM** (random access memory) can be **read and written**. It holds the data and programs **in use now**, it is **volatile** (its contents go when the power goes), it is much **faster** than a hard disk and it costs **more per gigabyte**. Main memory is also called immediate access storage.\n" +
        "- **ROM** (read only memory) is **non-volatile**. It keeps the **start-up (boot) instructions**, the BIOS firmware. It does not fill up as you work.\n" +
        "- **Cache** is a small, very fast memory on the CPU itself. **Flash memory** is a form of ROM that can be rewritten, used in pen drives, camera cards, phones and washing machines. **Virtual memory** lets part of the hard disk be used as if it were main memory.\n" +
        "- The **BIOS** tests the hardware when the computer is switched on and loads the operating system. The battery-kept **CMOS** chip stores the date, time and settings the BIOS uses. The **motherboard** is the main board into which every other part plugs.\n" +
        "- A conventional **hard disk** has spinning platters and a moving arm, and it keeps its data when switched off. A pen drive or hard disk is **secondary** storage.",
      table: {
        columns: ["Part", "What it does", "Remember"],
        rows: [
          { cells: ["CPU", "Processes data into information", "Speed in hertz (GHz); has several cores"] },
          { cells: ["ALU", "Arithmetic and logical calculations", "Part of the CPU"] },
          { cells: ["Control unit", "Directs data and instructions in the CPU", "Part of the CPU"] },
          { cells: ["RAM", "Holds the programs and data in use", "Volatile, read and write, fast"] },
          {
            cells: ["ROM", "Holds the boot-up instructions", "Non-volatile, read only"],
            pyqExampleId: "c40d55c6-ef1b-4abe-8208-1b2e35b54fab",
            noteAmber: "2 September 2024, Shift 1: ROM keeps its contents without power and stores the start-up instructions.",
          },
          {
            cells: ["Cache", "Very fast memory on the CPU itself", "Small"],
            pyqExampleId: "f4947889-afb9-4795-8b28-d60dc66b506d",
            noteAmber: "4 September 2024, Shift 2: cache, flash, ROM, virtual memory and RAM in one fill-the-blanks.",
          },
          { cells: ["Flash memory", "Rewritable ROM in embedded devices and cards", "Pen drives, cameras, phones"] },
          { cells: ["Virtual memory", "Secondary storage used as if it were main memory", "A storage scheme, not a chip"] },
          {
            cells: ["CMOS", "Stores date, time and system settings for the BIOS", "Kept alive by a small battery"],
            pyqExampleId: "928b1c87-902c-4eb6-9a27-c0d40e87d073",
            noteAmber: "3 September 2024, Shift 2: RAM, ROM, CMOS and CPU matched to their jobs.",
          },
          { cells: ["BIOS", "Tests the hardware at start and loads the OS", "Stored in ROM"] },
          { cells: ["Motherboard", "Main board that lets all parts communicate", "Every component plugs into it"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student says: 'When the power fails, my unsaved essay is lost but the computer still knows how to start up next time.' Which two memories explain the two halves of this sentence?",
        steps: [
          "The unsaved essay was in use, so it sat in RAM. RAM is volatile, so it was lost.",
          "The start-up instructions sit in ROM. ROM is non-volatile, so they survive.",
        ],
        answer: "RAM (volatile) lost the essay; ROM (non-volatile) kept the boot instructions",
      },
      practiceSet: [
        { prompt: "In which unit is a CPU's clock speed measured?", answer: "Hertz, usually gigahertz (GHz)." },
        { prompt: "Which is faster to access, RAM or a hard disk?", answer: "RAM." },
        { prompt: "Which small memory sits on the CPU itself?", answer: "Cache memory." },
        { prompt: "Which part of the CPU carries out arithmetic and logical operations?", answer: "The ALU (arithmetic logic unit)." },
      ],
      pyqExampleId: "443b633f-3919-46e7-98bf-5365a45ca551",
      traps: [
        {
          title: "Volatile is RAM, not the hard disk",
          body: "A statement that the hard disk loses its data when switched off is false. RAM is the volatile one; the hard disk and ROM keep their data.",
        },
        {
          title: "Hertz measures speed, bytes measure storage",
          body: "Clock speed in megabytes, or CPUs that cannot have several cores, are planted false statements. Speed is in hertz, and multi-core CPUs are normal.",
        },
        {
          title: "Only a solid-state drive has no moving parts",
          body: "A conventional hard drive spins, so 'a hard drive has no moving parts' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicte-devices",
      name: "Input, output and storage devices",
      intuition:
        "Ask which way the data travels. Into the computer is input, out of it is output, and kept for later is storage.",
      definition:
        "- **Input devices** send data into the computer: keyboard, mouse, **scanner**, **light pen**, **joystick**, **touch pad**, **microphone**.\n" +
        "- **Output devices** take data out of it: monitor, printer, **plotter** (large drawings), **projector**, **speaker**.\n" +
        "- **Storage media** are written to and read from, so they are neither input only nor output only: CD, DVD, Blu-ray disc, hard disk, pen drive, memory card.\n" +
        "- Capacity grows in this order: **CD-ROM** (about 700 MB) < **DVD** (about 4.7 GB) < **Blu-ray** (about 25 GB, used for HD films) < **hard disk** (hundreds of GB to several TB). **Flash memory** cards serve digital cameras; **cloud storage** keeps data on the Internet.\n" +
        "- A **dot matrix printer** is an **impact** printer (pins strike a ribbon): noisy, slow, lower quality. A **laser printer** is **non-impact**. Printer resolution is in **dots per inch** (dpi).\n" +
        "- Camera resolution is in **megapixels**; a monitor's size is measured **diagonally** across the screen.\n" +
        "- To **record** sound (a PowerPoint narration) a computer needs a **microphone** and a **sound card**; speakers are for playing it back.",
      table: {
        columns: ["Device", "Kind", "Remember"],
        rows: [
          { cells: ["Scanner, light pen", "Input", "They read in images or positions"] },
          { cells: ["Joystick, touch pad, microphone", "Input", "Data goes into the computer"] },
          { cells: ["Plotter, projector, speaker", "Output", "Data comes out of the computer"] },
          {
            cells: ["CD-ROM, DVD, Blu-ray, hard disk", "Storage", "Capacity rises in this order"],
            pyqExampleId: "11764eb9-c211-41d3-a928-367cf43d4e2c",
            noteAmber: "28 August 2024, Shift 1: order by increasing capacity.",
          },
          { cells: ["Flash memory card", "Storage", "Solid-state, used in digital cameras"] },
          {
            cells: ["Dot matrix printer", "Output, impact", "Noisy, slow, low quality next to a laser printer"],
            pyqExampleId: "c745193d-79de-4feb-a99c-27350dccf4e3",
            noteAmber: "2 September 2024, Shift 2: printed as 'data matrix printer'.",
          },
          { cells: ["Laser printer", "Output, non-impact", "Resolution in dots per inch"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "From this list, pick the devices that are input devices only: webcam, monitor, barcode reader, plotter, pen drive.",
        steps: [
          "A webcam and a barcode reader send data into the computer: input.",
          "A monitor and a plotter show or print data: output.",
          "A pen drive is written to and read from: storage, so it is not input only.",
        ],
        answer: "Webcam and barcode reader",
      },
      practiceSet: [
        { prompt: "Is a joystick an input or an output device?", answer: "Input." },
        { prompt: "Which holds more: a DVD or a Blu-ray disc?", answer: "A Blu-ray disc (about 25 GB against about 4.7 GB)." },
        { prompt: "In what unit is a digital camera's resolution given?", answer: "Megapixels." },
        { prompt: "Is a laser printer an impact or a non-impact printer?", answer: "Non-impact." },
      ],
      pyqExampleId: "09a3e0b4-85de-4f99-b4a6-20f3a242c180",
      traps: [
        {
          title: "Scanner and light pen are input",
          body: "Lists of output devices often slip in a scanner or a light pen. Both send data in.",
        },
        {
          title: "A disc is storage, not input",
          body: "A DVD-R in a list of input devices is wrong: it stores data both ways.",
        },
        {
          title: "Measure the right thing",
          body: "Camera resolution in megabytes, or printer resolution in Mbps, are false. Megapixels for cameras, dpi for printers, the diagonal for monitors.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnicte-units",
      name: "Data units and storage sums",
      intuition:
        "Every storage sum is a count of items times the size of one item, then a change of unit by 1024.",
      definition:
        "- A **bit** is a single 0 or 1. **8 bits make a byte.**\n" +
        "- Each bigger unit is **1024** times the one below it (when the question says 1 K = 1024): KB, MB, GB, TB.\n" +
        "- In rough terms a kilobyte is about a thousand bytes, a megabyte about a million, a gigabyte about a billion and a terabyte about a trillion. Multiply by 8 for bits: a gigabyte is about 8 billion bits.\n" +
        "- **Method for a storage sum:** count the items (photos, minutes of music), multiply by the size of one, then divide by 1024 to move up a unit.\n" +
        "- **Method for an ordering:** convert every amount to one unit (GB is handy), then compare.\n" +
        "- **'Reduced by 90%' leaves 10%** of the size; do not subtract 90 from anything else.",
      formula: {
        label: "Units of storage",
        latex:
          "1\\ \\text{byte} = 8\\ \\text{bits} \\qquad 1\\ \\text{KB} = 1024\\ \\text{bytes} \\qquad 1\\ \\text{MB} = 1024\\ \\text{KB} \\qquad 1\\ \\text{GB} = 1024\\ \\text{MB} \\qquad 1\\ \\text{TB} = 1024\\ \\text{GB}",
      },
      authoredExample: {
        prompt:
          "A wildlife camera saves one 2 MB photo every 10 seconds for 8 hours. How much storage does it need, in GB (1 GB = 1024 MB)?",
        steps: [
          "Time: \\(8 \\times 60 \\times 60 = 28800\\) seconds.",
          "Photos: \\(28800 \\div 10 = 2880\\).",
          "Storage: \\(2880 \\times 2 = 5760\\) MB.",
          "In GB: \\(5760 \\div 1024 = 5.625\\) GB.",
        ],
        answer: "5.625 GB",
      },
      selfCheckExample: {
        prompt:
          "An album has 10 songs lasting 40 minutes in all, and each minute of music needs 10 MB. How much space does it take, and how much after compression reduces every song by 80%?",
        steps: [
          "\\(40 \\times 10 = 400\\) MB.",
          "Reducing by 80% leaves 20%: \\(0.2 \\times 400 = 80\\) MB.",
        ],
        answer: "400 MB, then 80 MB",
      },
      practiceSet: [
        { prompt: "How many bits are there in 3 bytes?", answer: "24" },
        { prompt: "Convert 2048 MB to GB (1 GB = 1024 MB).", answer: "2 GB" },
        { prompt: "Which is larger, 5000 MB or 5 GB?", answer: "5 GB, since 5 GB = 5120 MB." },
        {
          prompt: "Arrange from largest to smallest: 2 TB, 3000 GB, 1500000 MB (1 K = 1024).",
          answer: "3000 GB, 2 TB (2048 GB), 1500000 MB (about 1465 GB)",
        },
      ],
      pyqExampleId: "9a8c7138-380a-428f-ab9e-a3ffce1aaedc",
      traps: [
        {
          title: "Change the unit last",
          body: "Work the whole sum in MB first, then divide by 1024 once. Dividing at each step invites rounding slips that land on a wrong option.",
        },
        {
          title: "A reduction of 90% keeps 10%",
          body: "If 768 MB is cut by 90%, 76.8 MB is left. An option built from some other figure is the trap.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnicte-bases",
      name: "Number systems: converting and comparing",
      intuition:
        "A number in base b is a sum of place values: each digit times a power of b. Turn everything into decimal and the comparison is easy.",
      definition:
        "- In base \\(b\\), the digits run from 0 to \\(b - 1\\), and the places from the right are worth \\(1, b, b^2, b^3, \\ldots\\).\n" +
        "- **Hexadecimal** (base 16) uses A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. **Octal** is base 8, **binary** base 2.\n" +
        "- **To decimal:** multiply each digit by its place value and add.\n" +
        "- **Decimal to base b (whole part):** divide by \\(b\\) again and again and read the remainders from bottom to top.\n" +
        "- **Decimal to base b (fraction):** multiply the fraction by \\(b\\) again and again and read the whole parts from top to bottom. So 0.125 is 0.001 in binary, 0.02 in base 4, 0.1 in octal and 0.2 in hexadecimal.\n" +
        "- **To add in hexadecimal:** add column by column; each time a column reaches 16, write the excess and carry 1. Or convert to decimal, add and convert back.\n" +
        "- **Ordering questions:** convert all four numbers, write the decimal value beside each, then read off ascending or descending as asked.",
      formula: {
        label: "Place value in base b",
        latex:
          "(d_n d_{n-1} \\ldots d_1 d_0 . d_{-1} d_{-2})_b = d_n b^n + d_{n-1} b^{n-1} + \\cdots + d_1 b + d_0 + \\frac{d_{-1}}{b} + \\frac{d_{-2}}{b^2}",
      },
      authoredExample: {
        prompt:
          "Arrange in ascending order of their decimal values: P \\((10101)_2\\), Q \\((103)_4\\), R \\((27)_8\\), S \\((14)_{16}\\).",
        steps: [
          "P: \\(16 + 4 + 1 = 21\\).",
          "Q: \\(1 \\times 16 + 0 \\times 4 + 3 = 19\\).",
          "R: \\(2 \\times 8 + 7 = 23\\).",
          "S: \\(1 \\times 16 + 4 = 20\\).",
          "Ascending: 19, 20, 21, 23.",
        ],
        answer: "Q, S, P, R",
      },
      selfCheckExample: {
        prompt: "Write 6.375 in binary and in octal.",
        steps: [
          "Whole part: 6 = 4 + 2, which is 110 in binary and 6 in octal.",
          "Fraction in binary: \\(0.375 \\times 2 = 0.75\\) gives 0; \\(0.75 \\times 2 = 1.5\\) gives 1; \\(0.5 \\times 2 = 1\\) gives 1. So 0.011.",
          "Fraction in octal: \\(0.375 \\times 8 = 3\\), so 0.3.",
        ],
        answer: "\\((110.011)_2\\) and \\((6.3)_8\\)",
      },
      practiceSet: [
        { prompt: "Convert \\((212)_3\\) to decimal.", answer: "\\(18 + 3 + 2 = 23\\)" },
        { prompt: "Convert \\((3F)_{16}\\) to decimal.", answer: "\\(3 \\times 16 + 15 = 63\\)" },
        { prompt: "Is \\((44)_5\\) equal to \\((24)_{10}\\)?", answer: "Yes: \\(4 \\times 5 + 4 = 24\\)" },
        {
          prompt: "Find \\((1A)_{16} + (2B)_{16}\\) in hexadecimal.",
          answer: "\\(26 + 43 = 69 = 4 \\times 16 + 5\\), so \\((45)_{16}\\)",
        },
      ],
      pyqExampleId: "7d264612-7459-433b-a2a1-1478df656c13",
      traps: [
        {
          title: "Ascending or descending",
          body: "Both orders always sit among the options. Write the decimal values beside the letters and read the question's word again before choosing.",
        },
        {
          title: "Fractions multiply, they do not divide",
          body: "For the part after the point, multiply by the base and take the whole part each time. 0.125 in base 4 is 0.02, not 0.2.",
        },
        {
          title: "Count the digits of a power",
          body: "\\(512 = 2 \\times 4^4\\) is 20000 in base 4 (five digits). An option showing 2000 has dropped a place.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicte-software",
      name: "System software, application software and office tools",
      intuition:
        "System software runs the computer; application software does a job for you on top of it.",
      definition:
        "- **System software** runs and manages the computer. Operating systems are the main example: **Windows 11, Linux (Ubuntu), Android, iOS, Chrome OS**.\n" +
        "- **Application software** performs a task for the user: **MS Word, Excel, PowerPoint, Office 365, Google Docs, Adobe Photoshop**. **MS Access** is a **database management system**.\n" +
        "- **Open source** software comes with its **source code**, and anyone may change and share it (Linux). Software you may try before paying is **shareware**, not open source.\n" +
        "- A **GUI** (graphical user interface) is built on windows, icons, menus and pointers (WIMP). A **window** is a region of the screen, an **icon** a small picture for a file or program, a **menu** a list of choices. Touch screens add pinching, rotating and swiping.\n" +
        "- **Cloud** word processing (Google Docs) needs no installation or disk space, and files are stored **remotely**, open from any computer with Internet. It **does** suffer on a slow connection.\n" +
        "- A **spreadsheet** recalculates automatically, can lock cells and draws bar graphs and other charts. Its results are only as correct as the data typed in.\n" +
        "- PowerPoint groups transitions as **Subtle, Exciting and Dynamic Content**. Speed (duration) is a setting, not a category.",
      table: {
        columns: ["Software", "Type", "Remember"],
        rows: [
          {
            cells: ["Windows 11, Linux, Ubuntu, Android, iOS, Chrome OS", "System software (operating systems)", "Manage hardware and run other programs"],
            pyqExampleId: "848928fe-66f0-4ccb-9e02-607de4aee8b7",
            noteAmber: "30 August 2024, Shift 1: pick the operating systems from a list.",
          },
          { cells: ["MS Word, Excel, PowerPoint, Photoshop, Google Docs", "Application software", "Do a task for the user"] },
          { cells: ["MS Access", "Database management system", "Tables, queries, forms, reports"] },
          {
            cells: ["Linux", "Open source", "Source code shared; anyone may modify"],
            pyqExampleId: "d071b1b2-1624-4687-8e84-123e60e9b00b",
            noteAmber: "21 August 2024, Shift 2: trial before payment is shareware, not open source.",
          },
          { cells: ["Google Docs", "Cloud application", "Stored remotely; needs a good Internet link"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "From this list, which are application software: macOS, VLC media player, Tally, Linux Mint, Zoom?",
        steps: [
          "macOS and Linux Mint are operating systems: system software.",
          "VLC plays media, Tally keeps accounts and Zoom runs meetings: each does a task for the user.",
        ],
        answer: "VLC media player, Tally and Zoom",
      },
      practiceSet: [
        { prompt: "Is Linux open source software?", answer: "Yes. Its source code is shared and anyone may modify it." },
        { prompt: "What kind of software is Microsoft Access?", answer: "A database management system." },
        { prompt: "What does GUI stand for?", answer: "Graphical user interface." },
        { prompt: "Name the three categories of PowerPoint transitions.", answer: "Subtle, Exciting and Dynamic Content." },
      ],
      pyqExampleId: "2944491a-3ba3-4f42-841d-0c64aa8cd6f9",
      traps: [
        {
          title: "An operating system is never application software",
          body: "Android, iOS and Windows sit in the options for 'application software only' to catch you. They are system software.",
        },
        {
          title: "Open source is not 'try before you buy'",
          body: "A trial before payment describes shareware. Open source means the code is shared.",
        },
        {
          title: "The cloud depends on the Internet",
          body: "Any statement that a slow connection causes no problem with cloud files is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnicte-excel",
      name: "Spreadsheet formulas: SUMIF, SUMIFS, references and error values",
      intuition:
        "SUMIF is a filter followed by a sum: keep only the rows that pass the test, then add the chosen column.",
      definition:
        "- **SUMIF(range, criteria, sum range)** adds the cells of the sum range on rows where the range meets the criteria. The sum range comes **last**.\n" +
        "- **SUMIFS(sum range, range 1, criteria 1, range 2, criteria 2)** adds only on rows that meet **every** condition. The sum range comes **first**.\n" +
        "- **Relative and absolute references.** When a formula is copied, a plain reference moves by the same number of rows and columns as the cell. A **$** locks the part right after it: in B$1 the row stays 1 while the column moves; in $B1 the column stays B; $B$1 never moves.\n" +
        "- **Error values:** **#####** the column is too narrow to show the number; **#VALUE!** text where a number is needed; **#REF!** a reference to a cell that is no longer valid; **#DIV/0!** division by zero or by an empty cell.",
      formula: {
        label: "SUMIF and SUMIFS",
        latex:
          "\\text{SUMIF}(\\text{range},\\ \\text{criteria},\\ \\text{sum range}) \\qquad \\text{SUMIFS}(\\text{sum range},\\ \\text{range 1},\\ \\text{criteria 1},\\ \\text{range 2},\\ \\text{criteria 2})",
      },
      authoredExample: {
        prompt:
          "Cells A1 to A5 hold 40, 120, 75, 200, 110 and cells B1 to B5 hold 5, 8, 12, 3, 9. What does =SUMIF(A1:A5, \"<100\", B1:B5) return?",
        steps: [
          "Test column A against '<100': A1 (40) and A3 (75) pass; A2 (120), A4 (200) and A5 (110) fail.",
          "Take column B on those rows: B1 = 5 and B3 = 12.",
          "Add them: \\(5 + 12 = 17\\).",
        ],
        answer: "17",
      },
      selfCheckExample: {
        prompt: "The formula =A$2 + $B3 in cell C5 is copied to cell E7. What does it become?",
        steps: [
          "The move is 2 columns right (C to E) and 2 rows down (5 to 7).",
          "A$2: the column moves (A to C), the row is locked at 2, giving C$2.",
          "$B3: the column is locked at B, the row moves (3 to 5), giving $B5.",
        ],
        answer: "=C$2 + $B5",
      },
      practiceSet: [
        {
          prompt: "A1 to A4 hold 30, 60, 45, 90 and B1 to B4 hold 2, 4, 6, 8. What does =SUMIF(A1:A4, \">50\", B1:B4) return?",
          answer: "\\(4 + 8 = 12\\)",
        },
        { prompt: "Which error value appears when a number is divided by an empty cell?", answer: "#DIV/0!" },
        { prompt: "The formula =B2*2 in cell C2 is copied to C5. What does it become?", answer: "=B5*2" },
        { prompt: "A cell shows ##### after you type a long number. What is wrong?", answer: "The column is too narrow to display it." },
      ],
      pyqExampleId: "51026cfe-ceeb-4c1a-9437-dbf7b8c8ae48",
      traps: [
        {
          title: "Where the sum range sits",
          body: "SUMIF puts the sum range last; SUMIFS puts it first. Reading SUMIFS like SUMIF adds the wrong column.",
        },
        {
          title: "Every condition at once",
          body: "SUMIFS needs all its tests on the same row. Adding rows that pass only one test gives a total that is too big, and that total is always an option.",
        },
        {
          title: "The $ locks one part only",
          body: "In B$1 only the row is fixed. The column still shifts when the formula is copied sideways.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicte-malware",
      name: "Malware and the stages of a hack",
      intuition:
        "Each malware name tells you one thing: how it gets in, how it spreads, or what it does once inside.",
      definition:
        "- **How it spreads:** a **virus** attaches to a program or file and spreads when that runs; a **worm** copies itself across a network **without any user action**.\n" +
        "- **How it gets in:** a **Trojan horse** looks useful or harmless, the user installs it, and it hides a covert harmful effect. A **trapdoor** (backdoor) is hidden code that allows unauthorised access later.\n" +
        "- **What it does:** **spyware** secretly monitors and records the user (a **keylogger**, which records every keystroke, is spyware); **adware** shows unwanted pop-up advertisements; **ransomware** locks or encrypts files and demands payment.\n" +
        "- **When it acts:** a **logic bomb** goes off when a set condition occurs; a **time bomb** when a set time or date arrives.\n" +
        "- **How it hides or changes:** a **rootkit** hooks standard operating-system calls to hide malware; a **polymorphic virus** makes varying but equivalent copies of itself; a **macro virus** is made of macro instructions that an application interprets rather than executes.\n" +
        "- **The five stages of a hack:** reconnaissance, scanning, gaining access, maintaining access, covering tracks.\n" +
        "- **Forced log-off after a period of inactivity** reduces security breaches; letting users install anything or share one login across many machines increases them.",
      table: {
        columns: ["Malware", "What it does"],
        rows: [
          { cells: ["Virus", "Attaches to a file or program and spreads when it runs"] },
          { cells: ["Worm", "Copies itself to other devices with no user action"] },
          { cells: ["Trojan horse", "Looks harmless, hides a covert harmful effect"] },
          { cells: ["Spyware (including keyloggers)", "Secretly monitors and records the user"] },
          { cells: ["Adware", "Shows unwanted pop-up advertisements"] },
          { cells: ["Ransomware", "Locks files and demands money to unlock them"] },
          { cells: ["Logic bomb", "Acts when a set condition occurs"] },
          {
            cells: ["Time bomb", "Acts when a set time or date arrives"],
            pyqExampleId: "873b7253-3b55-4659-bcb5-0597247ebf60",
            noteAmber: "21 August 2024, Shift 2: trapdoor, time bomb, polymorphic and macro virus in one match.",
          },
          { cells: ["Trapdoor (backdoor)", "Gives unauthorised access at a later time"] },
          { cells: ["Rootkit", "Hooks operating-system calls to hide malware"] },
          { cells: ["Polymorphic virus", "Makes varying but equivalent copies of itself"] },
          { cells: ["Macro virus", "Macro instructions, interpreted rather than executed"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A college's computers start showing a message: 'Your files are encrypted. Pay to get the key.' Before that, an employee had opened an attachment that looked like a salary slip. Name the two kinds of malware involved.",
        steps: [
          "The attachment looked harmless but carried hidden harm: a Trojan horse delivered it.",
          "Locking files and asking for money is ransomware.",
        ],
        answer: "A Trojan horse delivering ransomware",
      },
      practiceSet: [
        { prompt: "Which malware hooks operating-system calls to hide itself?", answer: "A rootkit." },
        { prompt: "A keylogger is a form of which malware?", answer: "Spyware." },
        { prompt: "Which malware waits for a set condition before it acts?", answer: "A logic bomb." },
        { prompt: "Which stage of a hack comes first, scanning or reconnaissance?", answer: "Reconnaissance." },
      ],
      pyqExampleId: "7a163675-1199-4765-a557-602594559676",
      traps: [
        {
          title: "Delivery is not the type",
          body: "A keylogger may arrive inside a Trojan horse, but the keylogger itself is spyware. Answer by what the program does.",
        },
        {
          title: "Worm against virus",
          body: "The worm needs no user action and no host file. If the option says 'replicates itself to other devices without user interaction', it is the worm.",
        },
        {
          title: "Reconnaissance before scanning",
          body: "Information is gathered first, then the target is probed. Options that start with scanning are the trap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicte-acronyms",
      name: "Acronyms and everyday ICT terms",
      intuition:
        "An acronym question plants one word that sounds right but is wrong. Know the exact middle word and the trap jumps out.",
      definition:
        "- Each wrong pair in these papers changed **one word**: Protocol to Plan, Service to Software, Serial to Secure, Compact Disc to Computer Disk, Interface to Interchange, Protocol to policy.\n" +
        "- **MAC** (Media Access Control) address: the hardware address of a network card. **GPT** in ChatGPT: Generative Pre-trained Transformer (launched by OpenAI in November 2022).\n" +
        "- **Web 2.0** is the read-write web: users share content in **blogs, wikis and podcasts**. The 'smart' web of machine learning and decentralised ledgers is the idea called Web 3.0.\n" +
        "- **Augmented reality** adds digital information to a view of a real place (made popular by mobile games); **virtual reality** replaces the real world with a computer-made one.\n" +
        "- **Downtime** is when a network or system is not working; **uptime** is when it is.\n" +
        "- A **web browser** fetches and shows web pages; a **firewall** isolates a network and lets only permitted traffic through; a **PDA** is a small hand-held computer; **software** is the set of programs that lets hardware do different tasks.\n" +
        "- **VoIP** lets you talk over the Internet; **instant messaging** is real-time text; a **VPN** encrypts network traffic; the **WWW** is a system of interlinked hypertext documents.\n" +
        "- A car's **GPS** only **receives** satellite signals and works out its own position. A **GIS** maps and analyses features and events on the earth.\n" +
        "- File types: .doc or .docx Word, .jpg image, .mp3 audio, .mov video.",
      table: {
        columns: ["Acronym", "Stands for"],
        rows: [
          { cells: ["SMTP", "Simple Mail Transfer Protocol"] },
          { cells: ["HTTP", "HyperText Transfer Protocol"] },
          { cells: ["SMS", "Short Message Service"] },
          { cells: ["USB", "Universal Serial Bus"] },
          {
            cells: ["CD-ROM", "Compact Disc Read Only Memory"],
            pyqExampleId: "90d3af6a-6b89-4b25-9729-77caba5d43fc",
            noteAmber: "29 August 2024, Shift 2: printed wrongly as 'Computer Disk'.",
          },
          { cells: ["MIDI", "Musical Instrument Digital Interface"] },
          { cells: ["RAM / ROM", "Random Access Memory / Read Only Memory"] },
          { cells: ["MAC", "Media Access Control"] },
          {
            cells: ["GPT (ChatGPT)", "Generative Pre-trained Transformer"],
            pyqExampleId: "5812b00d-e8d4-4359-904a-92bc311b1c06",
            noteAmber: "22 August 2024, Shift 1.",
          },
          { cells: ["SIM", "Subscriber Identity Module"] },
          { cells: ["SQL", "Structured Query Language"] },
          { cells: ["URL", "Uniform Resource Locator"] },
          { cells: ["XML", "Extensible Markup Language"] },
          { cells: ["VLSI", "Very Large Scale Integration"] },
          { cells: ["OMR", "Optical Mark Reader (or Recognition)"] },
          { cells: ["MICR", "Magnetic Ink Character Recognition"] },
          { cells: ["CRT", "Cathode Ray Tube"] },
          { cells: ["AVI", "Audio Video Interleave"] },
          { cells: ["MPEG", "Moving Picture Experts Group"] },
          { cells: ["PDF", "Portable Document Format"] },
          { cells: ["VoIP", "Voice over Internet Protocol"] },
          { cells: ["VPN", "Virtual Private Network"] },
          { cells: ["PDA", "Personal Digital Assistant"] },
          { cells: ["GIS", "Geographic Information System"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which pair is wrongly expanded: LAN, Local Area Network; DNS, Domain Name System; HTML, HyperText Markup Language; ISP, Internet Service Program?",
        steps: [
          "LAN, DNS and HTML are expanded correctly.",
          "ISP is Internet Service Provider, so 'Program' is the planted word.",
        ],
        answer: "ISP, Internet Service Program",
      },
      practiceSet: [
        { prompt: "Expand SMTP.", answer: "Simple Mail Transfer Protocol." },
        { prompt: "Expand MIDI.", answer: "Musical Instrument Digital Interface." },
        { prompt: "What is the period called when a network is not working?", answer: "Downtime." },
        { prompt: "Does a car's GPS send signals to the satellites?", answer: "No. It only receives them and works out its own position." },
      ],
      pyqExampleId: "7ca71350-d31e-457c-b982-aa2910650704",
      traps: [
        {
          title: "Protocol, Service, Serial, Interface",
          body: "These four words are the ones swapped most often. Plan, Software, Secure and Interchange are the planted fakes.",
        },
        {
          title: "Web 2.0 is about users sharing",
          body: "Blogs, wikis and podcasts mark Web 2.0. An option about machine learning and ledgers describes a later idea.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicte-generations",
      name: "Computer generations and pioneers",
      intuition:
        "Each generation is named after the one switching part that made computers smaller and faster.",
      definition:
        "- **First generation** (about 1940s to mid 1950s): **vacuum tubes**. ENIAC and UNIVAC are examples.\n" +
        "- **Second generation**: **transistors**.\n" +
        "- **Third generation**: **integrated circuits** (ICs).\n" +
        "- **Fourth generation** (from the early 1970s): **microprocessors**, a whole CPU on one chip through very large scale integration. The microprocessor (Intel 4004, 1971) is what made the **personal computer** of the 1970s possible.\n" +
        "- **Douglas Engelbart** invented the computer **mouse** in the 1960s. **Tim Berners-Lee** developed the World Wide Web.\n" +
        "- In a sentence-ordering item about an invention, start with the sentence that introduces the story, follow the events in time, and end with why it matters today.",
      table: {
        columns: ["Generation", "Key technology"],
        rows: [
          { cells: ["First", "Vacuum tubes"] },
          { cells: ["Second", "Transistors"] },
          { cells: ["Third", "Integrated circuits"] },
          {
            cells: ["Fourth", "Microprocessors"],
            pyqExampleId: "e8ef73d0-1a7e-45ee-abba-c9dfca043200",
            noteAmber: "3 September 2024, Shift 2: the microprocessor made the 1970s personal computer.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A museum label reads: 'This machine filled a room, used thousands of glowing glass tubes and often overheated.' To which generation does it belong?",
        steps: [
          "Glowing glass tubes are vacuum tubes.",
          "Vacuum tubes mark the first generation.",
        ],
        answer: "First generation",
      },
      practiceSet: [
        { prompt: "Which technology made the personal computer of the 1970s possible?", answer: "The microprocessor." },
        { prompt: "Name one first-generation computer.", answer: "ENIAC or UNIVAC." },
        { prompt: "Who invented the computer mouse?", answer: "Douglas Engelbart." },
        { prompt: "Who developed the World Wide Web?", answer: "Tim Berners-Lee." },
      ],
      pyqExampleId: "3b7a4366-2ba9-4479-b788-6e97a164cb2a",
      traps: [
        {
          title: "Third is ICs, fourth is microprocessors",
          body: "The two are close, and options swap them. ICs came first; the microprocessor packed a whole CPU onto one chip.",
        },
        {
          title: "Engelbart is the mouse, not the Web",
          body: "An option crediting Engelbart with the WWW or the first operating system is wrong.",
        },
      ],
    },
  ],
};
