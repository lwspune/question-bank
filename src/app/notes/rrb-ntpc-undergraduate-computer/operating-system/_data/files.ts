import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_COS_FILES_NOTE: SubtopicNote = {
  subtopicName: "Windows Explorer and File Management",
  title: "Windows Explorer and File Management",
  oneLineDefinition:
    "What a file extension tells Windows, the common extensions, and how to find a file with the search box, wildcards and the dir command.",
  whyItMatters:
    "11 questions in the RRB NTPC Undergraduate bank, 8 EASY and 3 MODERATE. Five ask what an extension means and five ask how to find a file, so both halves pay.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucosfl-extension",
      name: "File extensions",
      intuition:
        "The letters after the last dot in a file name are its label. Windows reads that label to decide which program opens the file, the way a postman reads the pin code before the street.",
      definition:
        "Key facts:\n" +
        "- The **extension** tells the OS the file's type, so it knows **which application should open it**. It does not hide, resize or rename anything.\n" +
        "- **.exe** is an **executable** program file: Windows runs it.\n" +
        "- **.dll** is a **dynamic-link library**: shared code and data that several programs load at the same time.\n" +
        "- **.sys** in the System32 drivers folder is a **system driver file** that lets Windows talk to hardware. Deleting it can stop the device or Windows itself.\n" +
        "- **.pdf** keeps its fonts and layout fixed, so it looks the same in any program, version or device; .docx and .pptx files can shift when opened elsewhere.",
      table: {
        columns: ["Extension", "Kind of file"],
        rows: [
          { cells: [".exe", "Executable program"] },
          { cells: [".dll", "Dynamic-link library (shared code)"] },
          { cells: [".sys", "System driver or system file"] },
          { cells: [".drv", "Device driver"] },
          { cells: [".tmp", "Temporary file"] },
          { cells: [".txt", "Plain text"] },
          { cells: [".docx", "Word document"] },
          { cells: [".xlsx", "Excel workbook"] },
          { cells: [".pptx", "PowerPoint presentation"] },
          { cells: [".pdf", "Portable Document Format, fixed layout"] },
          { cells: [".jpg, .png", "Pictures"] },
        ],
      },
      pyqExampleId: "50054a0e-2872-4cd3-9746-9fd86e16689e",
      selfCheckExample: {
        prompt:
          "Which extension marks a file of shared code that many Windows programs load at once? (a) .txt (b) .dll (c) .jpg (d) .xlsx",
        steps: ["Shared code loaded by several programs is a dynamic-link library, .dll."],
        answer: "(b) .dll",
      },
      practiceSet: [
        { prompt: "Why do files carry extensions in Windows?", answer: "So the OS knows which application should open each file" },
        { prompt: "Which file format keeps the same layout in every program and version?", answer: ".pdf" },
        { prompt: "What is a .sys file in the System32 drivers folder?", answer: "A system driver file that lets Windows talk to hardware" },
        { prompt: "What does the extension .tmp mean?", answer: "A temporary file" },
      ],
      traps: [
        {
          title: "Calling .dll a driver",
          body: ".dll is a dynamic-link library of shared code. Driver files use .sys or .drv.",
        },
        {
          title: "Thinking a .sys file is safe to delete",
          body: "A .sys file in the drivers folder is a system driver. Deleting it can stop hardware or Windows from working; it is not a temporary settings file.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucosfl-find",
      name: "Finding and reaching files",
      intuition:
        "Two wildcards do most of the work: a star for 'anything here' and a question mark for 'one character here'. Put the star where the unknown part of the name is.",
      definition:
        "The tools:\n" +
        "- The **search box** at the top right of File Explorer finds files and folders as you type a name.\n" +
        "- The asterisk (*) matches any number of characters, even none.\n" +
        "- The question mark (?) matches exactly one character.\n" +
        "- A star after the word, as in Name*, finds names that **begin** with Name.\n" +
        "- A star before the word, as in *Name, finds names that **end** with Name.\n" +
        "- A star on each side of the word finds it anywhere in the name.\n" +
        "- Add the extension to narrow the type, with no space: Plan*.xlsx is every Excel file starting with Plan.\n" +
        "- In **Command Prompt**, **dir** lists files; **/s** also searches every subfolder, and **/b** prints bare full paths, one a line.\n" +
        "- To reach a deep folder in one click inside File Explorer, **pin it to Quick Access** (it then sits in the left pane).\n\n" +
        "**Method:** write the fixed part of the name, put * where the unknown part goes, then add the extension.",
      authoredExample: {
        prompt:
          "In a folder you want every PowerPoint file whose name ends in Final, such as WeekFinal.pptx and ChemFinal.pptx. What do you type in the File Explorer search box?",
        steps: [
          "The fixed part is Final, at the END of the name.",
          "The unknown part comes before it, so the star goes in front: *Final.",
          "Add the PowerPoint extension with no space: *Final.pptx.",
        ],
        answer: "*Final.pptx",
      },
      pyqExampleId: "596934de-0cf4-428c-93ba-7c92da78bcb9",
      selfCheckExample: {
        prompt:
          "Which search finds Test1.txt, Test2.txt and Test9.txt, but not Test10.txt? (a) Test*.txt (b) Test?.txt (c) *Test.txt (d) Test.txt",
        steps: [
          "Each wanted name has exactly ONE character after Test, so use ?.",
          "Test10 has two characters there, so ? leaves it out, while * would include it.",
        ],
        answer: "(b) Test?.txt",
      },
      practiceSet: [
        { prompt: "In a File Explorer search, which symbol matches a single character only?", answer: "The question mark (?)" },
        { prompt: "Which files does the search Report* find?", answer: "Files whose names begin with Report" },
        { prompt: "In Command Prompt, which switch makes dir look inside every subfolder?", answer: "/s" },
        { prompt: "Which File Explorer feature puts a deep folder one click away in the left pane?", answer: "Quick Access (pin the folder to it)" },
      ],
      traps: [
        {
          title: "Putting the star on the wrong side",
          body: "A star after the word finds names that begin with it; a star before the word finds names that end with it. Place the star where the unknown part is.",
        },
        {
          title: "Leaving a space before the extension",
          body: "A search such as Plan* .xlsx has a stray space and does not mean the same thing. Write Plan*.xlsx with no space.",
        },
        {
          title: "Using chkdsk or ping to find a file",
          body: "chkdsk checks a disk for errors and ping tests a network link. To find a file by name in Command Prompt, use dir /s.",
        },
      ],
    },
  ],
};
