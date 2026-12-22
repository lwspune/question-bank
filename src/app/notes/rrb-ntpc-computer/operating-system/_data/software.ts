import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_COS_SOFTWARE_NOTE: SubtopicNote = {
  subtopicName: "Types of Software",
  title: "Types of Software",
  oneLineDefinition:
    "System software runs the machine and application software does the user's job; utilities, drivers and translators sit on the system side, and packaged or custom-made sits on the application side.",
  whyItMatters:
    "13 questions in the RRB NTPC Graduate bank, all EASY. Seven ask whether something is system or application software, so one sorting rule settles more than half the page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbcosso-system",
      name: "System software and application software",
      intuition:
        "Ask one question of any program: does it keep the computer itself running, or does it help a person finish a task? The first is system software, the second is application software. Applications cannot start until the system software underneath has loaded.",
      definition:
        "The sorting rule:\n" +
        "- **System software** controls the hardware and gives other programs a place to run: the operating system, device drivers, utilities, language translators and the BIOS.\n" +
        "- **Application software** does a job the user chose: writing, calculating, drawing, browsing, playing media.\n" +
        "- **Order of loading:** system software works directly with the hardware; applications run on top of it once it is up.\n" +
        "- **Jobs that belong to the system side:** giving memory to programs, scheduling the processor, talking to devices.\n" +
        "Speed move: when the options mix brand names, strike out every office program, browser and editor first. What is left is usually the operating system or the BIOS.",
      table: {
        columns: ["Program or job", "Kind", "Why"],
        rows: [
          { cells: ["Windows, Linux, Ubuntu", "System", "Operating systems run the whole machine"] },
          { cells: ["Linux kernel", "System", "The core of an operating system"] },
          { cells: ["BIOS", "System", "Firmware that starts the computer"] },
          { cells: ["Device driver", "System", "Lets the OS talk to one device"] },
          { cells: ["MS Word, MS Excel, PowerPoint, Paint", "Application", "Each does a user's task"] },
          { cells: ["Web browser, media player", "Application", "Each serves the user, not the machine"] },
          { cells: ["Giving memory to running programs", "System job", "The operating system does it"] },
          { cells: ["Designing slides, editing a photo", "Application job", "A user program does it"] },
        ],
      },
      pyqExampleId: "e57e43ff-6d18-462f-a57b-4f7f97711179",
      selfCheckExample: {
        prompt:
          "Which of these is system software? (a) Google Chrome (b) Ubuntu (c) MS PowerPoint (d) VLC media player",
        steps: [
          "Chrome is a browser, PowerPoint makes slides and VLC plays media: all three serve the user.",
          "Ubuntu is an operating system, so it runs the machine itself.",
        ],
        answer: "(b) Ubuntu",
      },
      practiceSet: [
        { prompt: "MS Excel helps a user calculate a budget. Which kind of software is it?", answer: "Application software" },
        { prompt: "Is Linux system software or application software?", answer: "System software (an operating system)" },
        { prompt: "Allocating memory to running programs is the job of which kind of software?", answer: "System software (the operating system)" },
        { prompt: "Is the BIOS system software or application software?", answer: "System software" },
      ],
      traps: [
        {
          title: "Reversing the two roles",
          body: "Application software is the user-facing side and system software is the machine-facing side. An option that calls system software user-oriented has the roles the wrong way round.",
        },
        {
          title: "Calling a program an application just because a user opens it",
          body: "A user can launch a compiler or a disk tool by hand and it is still system software. The kind is decided by what the program does, not by who starts it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcosso-helpers",
      name: "Utilities, device drivers and translators",
      intuition:
        "System software is more than the operating system. Three helper groups sit beside it: utilities keep the machine healthy, drivers connect one device, and translators turn a programmer's code into machine code.",
      definition:
        "The three helper groups, all system software:\n" +
        "- **Utility software** maintains or tunes the computer: Disk Cleanup, disk defragmenter, antivirus, backup tools, file compression.\n" +
        "- **Device driver** controls the data passing between the computer and one peripheral, such as a printer, a mouse or a graphics card.\n" +
        "- **Language translators** (compiler, interpreter, assembler) convert a program into machine code the computer can run.\n" +
        "- The operating system and the drivers together are the main examples of system software; utilities are only one part of it.",
      table: {
        columns: ["Helper", "Group", "What it does"],
        rows: [
          { cells: ["Disk Cleanup", "Utility", "Frees disk space by removing unneeded files"] },
          { cells: ["Disk defragmenter", "Utility", "Rearranges file pieces so the disk reads faster"] },
          { cells: ["Antivirus", "Utility", "Finds and removes malware"] },
          { cells: ["Printer driver", "Device driver", "Passes print jobs to one printer model"] },
          { cells: ["Compiler", "Translator", "Converts a whole high-level program into machine code"] },
          { cells: ["Interpreter", "Translator", "Converts and runs a program one line at a time"] },
          { cells: ["Assembler", "Translator", "Converts assembly language into machine code"] },
        ],
      },
      pyqExampleId: "be9ae7ae-069a-4dd0-8c7a-3a26215b7bca",
      selfCheckExample: {
        prompt:
          "Which of these is utility software? (a) MS Excel (b) Disk defragmenter (c) MS PowerPoint (d) Paint",
        steps: [
          "Excel, PowerPoint and Paint each do a user's task, so they are applications.",
          "A defragmenter tidies the disk so it reads faster: that is maintenance, the job of a utility.",
        ],
        answer: "(b) Disk defragmenter",
      },
      practiceSet: [
        { prompt: "Is Disk Cleanup an application or a utility?", answer: "A utility (system software)" },
        { prompt: "What does a compiler convert a high-level program into?", answer: "Machine code" },
        { prompt: "Which translator converts and runs a program one line at a time?", answer: "An interpreter" },
      ],
      traps: [
        {
          title: "Picking the kernel for a device question",
          body: "The kernel runs the system as a whole and hands each device to its driver. A question about one printer or one mouse wants the device driver.",
        },
        {
          title: "Treating a compiler as an application",
          body: "A compiler is a language translator, and translators are system software. It does not edit documents for the user.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcosso-custom",
      name: "Packaged and customised software",
      intuition:
        "Application software comes in two ways. Packaged software is made once and sold or given to everyone. Customised software is built to order for one organisation and its own way of working.",
      definition:
        "How to tell them apart:\n" +
        "- **Packaged (off-the-shelf, general-purpose)** software serves anyone: a spreadsheet, a photo editor, a browser, a media player.\n" +
        "- **Customised (tailor-made, bespoke)** software is written for one organisation's needs: a school's management system, a company's payroll, a hospital's billing system.\n" +
        "- Clue words: a stem that names one particular school, company or hospital points to customised software.\n" +
        "- Application kinds differ by their main job: a word processor formats text, a spreadsheet calculates with formulas in cells, presentation software makes slides.",
      table: {
        columns: ["Example", "Packaged or customised"],
        rows: [
          { cells: ["LibreOffice Calc", "Packaged"] },
          { cells: ["Mozilla Firefox", "Packaged"] },
          { cells: ["Adobe Photoshop", "Packaged"] },
          { cells: ["Image viewer, media player", "Packaged"] },
          { cells: ["School management software", "Customised"] },
          { cells: ["A company's payroll system", "Customised"] },
          { cells: ["A railway zone's own staff roster system", "Customised"] },
        ],
      },
      pyqExampleId: "0b507432-59b4-47f9-a811-e2c8adcc746e",
      selfCheckExample: {
        prompt:
          "Which of these is customised software? (a) A billing system written for one hospital (b) MS Word (c) A web browser (d) A music player",
        steps: [
          "MS Word, a browser and a music player are sold or given to everyone.",
          "Only the billing system was written for one hospital's needs.",
        ],
        answer: "(a) A billing system written for one hospital",
      },
      practiceSet: [
        { prompt: "Is Adobe Photoshop packaged or customised software?", answer: "Packaged" },
        { prompt: "What is another name for customised software?", answer: "Tailor-made (bespoke) software" },
        { prompt: "Which feature sets a spreadsheet apart from a word processor?", answer: "Calculation with formulas in cells" },
      ],
      traps: [
        {
          title: "Thinking a famous program is customised",
          body: "A well-known program used by millions, such as Photoshop or Firefox, is packaged software. Customised software is built for one buyer.",
        },
        {
          title: "Choosing text formatting as the spreadsheet's mark",
          body: "Both word processors and spreadsheets can change fonts and format text. What only the spreadsheet does is calculate with formulas.",
        },
      ],
    },
  ],
};
