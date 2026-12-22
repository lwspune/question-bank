import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_COS_SOFTWARE_NOTE: SubtopicNote = {
  subtopicName: "Types of Software",
  title: "Types of Software",
  oneLineDefinition:
    "System software runs the computer and application software does the user's own job; utilities and drivers are kinds of system software.",
  whyItMatters:
    "22 questions in the RRB NTPC Undergraduate bank, 21 EASY and 1 MODERATE. Most ask one thing in new words: which kind of software runs the machine and which kind does a task for you.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucossw-roles",
      name: "System software and application software",
      intuition:
        "Think of a school building and the classes held in it. System software is the building: power, doors, lights. Application software is the class, the reason you came. No class can run without the building, but the building does not teach.",
      definition:
        "The two families:\n" +
        "- **System software** manages the hardware and gives other programs a platform: the operating system, device drivers, utilities, firmware.\n" +
        "- **Application software** does a task the user wants: writing, calculating, browsing, editing photos, playing.\n" +
        "- Applications **depend** on the system software: the operating system loads them into memory and lets them reach the hardware.\n" +
        "- The operating system's core (the **kernel**) runs in a **privileged mode** (kernel mode) with full access to the hardware; applications run in **user mode**.\n" +
        "- A modern OS keeps programs apart, so one application crashing does **not** normally bring the whole system down.\n" +
        "- The user works with applications directly; system software mostly works in the background.",
      table: {
        columns: ["Point", "System software", "Application software"],
        rows: [
          { cells: ["Main job", "Runs the computer and its hardware", "Does a task for the user"] },
          { cells: ["Needed to start the computer", "Yes", "No"] },
          { cells: ["Depends on the other", "No", "Yes, it runs on the OS"] },
          { cells: ["How the user meets it", "Mostly in the background", "Directly, all the time"] },
          { cells: ["Mode it runs in", "Kernel (privileged) mode for the OS core", "User mode"] },
          { cells: ["Examples", "Windows, Linux, drivers, BIOS", "MS Word, Chrome, games"] },
        ],
      },
      pyqExampleId: "1ae5b7a1-2703-4ad9-8c81-c80e0c4f1b5f",
      selfCheckExample: {
        prompt:
          "Which statement is correct? (a) Application software is needed before the computer can start (b) System software can run without any application installed (c) Application software controls the hardware directly (d) System software is always free",
        steps: [
          "The computer starts with its system software alone; applications come later.",
          "Applications reach the hardware through the OS, and price has nothing to do with the kind.",
        ],
        answer: "(b) System software can run without any application installed",
      },
      practiceSet: [
        { prompt: "Which kind of software must be present for a computer to start and work?", answer: "System software" },
        { prompt: "In which mode does the operating system kernel run?", answer: "Kernel mode (privileged mode)" },
        { prompt: "Does one application crashing usually crash a modern operating system?", answer: "No, the OS keeps programs apart" },
        { prompt: "Which kind of software does a user work with directly most of the time?", answer: "Application software" },
      ],
      traps: [
        {
          title: "Reversing the dependency",
          body: "Application software depends on system software, never the other way round. The operating system loads applications; an application does not load the operating system.",
        },
        {
          title: "Thinking system software is free and applications are paid",
          body: "Price and licence have nothing to do with the kind. Linux is free system software, Windows is paid system software, and many applications are free.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucossw-sort",
      name: "Sorting a program into its kind",
      intuition:
        "Most questions here hand you a program and ask which family it belongs to. One question settles nearly all of them: does it keep the computer itself running, or does it do a job the user chose?",
      definition:
        "The sorting rule, in order:\n" +
        "1. Is it an operating system (Windows, Linux, macOS, Android)? Then it is **system software**.\n" +
        "2. Does it look after the computer itself (a driver, disk cleanup, an antivirus, the BIOS)? Then it is **system software** (a utility, a driver or firmware).\n" +
        "3. Does it do the user's own work (a document, a sheet, a website, a photo, a game)? Then it is **application software**.\n" +
        "4. If it is application software, ask who it was made for. Made for anyone (a spreadsheet, a word processor) is **general-purpose software**; made for one organisation's need (one company's payroll, one school's records) is **custom** (tailor-made) software.\n\n" +
        "**Speed move:** a wrong answer costs a third of a mark, so strike out hardware words first (memory, printer, device) and then any option naming the wrong family.",
      authoredExample: {
        prompt:
          "Sort these four into system or application software: VLC media player, Android, a disk defragmenter, Adobe Photoshop.",
        steps: [
          "Android is an operating system, so it is system software (rule 1).",
          "A disk defragmenter tidies the computer's own storage, so it is a utility: system software (rule 2).",
          "VLC plays a video the user picked and Photoshop edits the user's photo, so both are application software (rule 3).",
        ],
        answer: "System: Android, the defragmenter. Application: VLC, Photoshop.",
      },
      pyqExampleId: "503b26ff-453c-4145-bb16-03c22beebf47",
      selfCheckExample: {
        prompt:
          "A railway zone gets a program written only for its own ticket-counter staff rosters. What is this program? (a) General-purpose software (b) Custom software (c) A device driver (d) Firmware",
        steps: [
          "It does a user's task, so it is application software.",
          "It was built for one organisation's own need, so it is custom software.",
        ],
        answer: "(b) Custom software",
      },
      practiceSet: [
        { prompt: "Is Linux system software or application software?", answer: "System software" },
        { prompt: "Is a mobile game system software or application software?", answer: "Application software" },
        { prompt: "Is MS PowerPoint system software or application software?", answer: "Application software" },
        { prompt: "A spreadsheet program sold to anyone who wants it is which kind of application software?", answer: "General-purpose software" },
        { prompt: "Is the BIOS system software or application software?", answer: "System software (firmware)" },
      ],
      traps: [
        {
          title: "Calling the operating system an application",
          body: "An operating system is the main piece of system software. In a list that asks for the one that is not an application, the OS is the odd one out.",
        },
        {
          title: "Calling a ready-made office program custom software",
          body: "LibreOffice Calc or MS Excel is general-purpose: one product for millions of users. Custom software is built for one organisation, like a single company's accounts program.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucossw-utility",
      name: "Utilities, drivers and how programs are built",
      intuition:
        "Inside system software there are helpers. A driver is a translator between Windows and one piece of hardware. A utility is a caretaker that keeps the machine clean and fast.",
      definition:
        "Key facts:\n" +
        "- A **device driver** is the interface between the **operating system and a hardware device**. Without the printer's driver, Windows cannot use the printer.\n" +
        "- **Utility software** maintains and optimises the computer: disk cleanup, the disk defragmenter, antivirus, backup and file compression.\n" +
        "- A utility counts as system software because it looks after the computer itself, not a task like writing a letter.\n" +
        "- **Firmware** is a low-level program stored inside hardware, such as the BIOS.\n" +
        "- **Modular software** puts shared work in a library that many programs use: written once, reused often (**code reusability**).\n" +
        "- **High-level languages** such as FORTRAN (for science) and COBOL (for business) let people write programs in English-like statements; a compiler still translates them into machine code.",
      table: {
        columns: ["Item", "What it does", "Family"],
        rows: [
          { cells: ["Printer driver", "Lets the OS talk to the printer", "System software"] },
          { cells: ["Disk defragmenter", "Puts file pieces together for faster reads", "Utility (system software)"] },
          { cells: ["Disk cleanup", "Removes unneeded files", "Utility (system software)"] },
          { cells: ["Antivirus", "Finds and removes malware", "Utility (system software)"] },
          { cells: ["BIOS", "Starts the hardware at power on", "Firmware"] },
          { cells: ["Shared library", "Code that several programs reuse", "Part of modular software"] },
          { cells: ["FORTRAN, COBOL", "Early high-level languages", "Need a compiler"] },
        ],
      },
      pyqExampleId: "8eed097c-e4eb-47cc-bb9b-6e5453caecfd",
      selfCheckExample: {
        prompt:
          "A new webcam will not work until a small program is installed so that Windows can control it. What is that program? (a) A utility (b) A device driver (c) An application (d) A compiler",
        steps: [
          "A program that lets the operating system control one hardware device is a driver.",
        ],
        answer: "(b) A device driver",
      },
      practiceSet: [
        { prompt: "Between which two does a device driver act as the interface?", answer: "The operating system and a hardware device" },
        { prompt: "Which kind of software is an antivirus program?", answer: "Utility software (system software)" },
        { prompt: "What is the benefit called when two programs use one shared library?", answer: "Code reusability" },
        { prompt: "Which early high-level language was built for business use?", answer: "COBOL" },
      ],
      traps: [
        {
          title: "Picking 'Utility' or 'Driver' when the question wants the family",
          body: "Utilities and drivers are both inside system software. When the question asks for the broad type that helps the OS manage hardware and serve applications, the answer is system software.",
        },
        {
          title: "Thinking high-level languages removed compilers",
          body: "A high-level program still has to be translated into machine code by a compiler or an interpreter. The languages made programs easier to write, not translation unnecessary.",
        },
      ],
    },
  ],
};
