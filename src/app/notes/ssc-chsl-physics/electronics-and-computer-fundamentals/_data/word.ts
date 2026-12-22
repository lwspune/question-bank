import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EC_WORD_NOTE: SubtopicNote = {
  subtopicName: "Microsoft Word",
  title: "Microsoft Word",
  oneLineDefinition:
    "The Word facts SSC CHSL asks: file extensions, where Save sits, how font size is measured, and the commands for tables, headers and proofing.",
  whyItMatters:
    "Eight questions in the bank, all from the 2024 shifts. Four ask about files and the basic window (which format is smaller, where the Save button is, which icon saves, what unit font size uses) and four about tables, headers and footers and the spelling check. Learn each command by the job it does, and the look-alike options fall away.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslecwo-files",
      name: "Word files, saving and font size",
      intuition:
        "A file question turns on what the extension tells you: how new the format is and whether it can carry macros. A window question turns on one picture of the screen: the title bar on top, the ribbon below it, the status bar at the bottom.",
      definition:
        "- **.docx** is the normal Word format from **Word 2007** on. It stores the document as XML files packed into a **ZIP** archive, so the same text takes **less space** than in the old format.\n" +
        "- **.doc** is the older binary format of Word 97 to 2003. **.docm** is a .docx package that can also hold **macros**, so it is never the smaller one. **.dotx** is a Word **template**.\n" +
        "- The **Save** button is the **floppy disk** icon on the **Quick Access Toolbar**, at the **top left** of the window. Its shortcut is **Ctrl + S**; **F12** opens Save As.\n" +
        "- The **top right** holds the minimise, maximise and close buttons. The **status bar** with the page count and zoom slider runs along the **bottom**.\n" +
        "- Font size in Word, Excel and PowerPoint is measured in **points**. One point is one 72nd of an inch, so **72 points make one inch**.",
      table: {
        columns: ["Item", "What it is", "Remember for"],
        rows: [
          { cells: [".docx", "Word document, Word 2007 onwards", "Zipped XML, so the smallest of the Word formats"], pyqExampleId: "038a5382-df73-42c4-b781-2ef2870d01ce" },
          { cells: [".doc", "Word 97 to 2003 document", "Older binary format, larger for the same text"] },
          { cells: [".docm", "Word document with macros", "Macro-enabled, so bigger than .docx"] },
          { cells: [".dotx", "Word template", "Starting design for new documents"] },
          { cells: ["Save", "Floppy disk icon, Ctrl + S", "Quick Access Toolbar, top left"], pyqExampleId: "ef52c619-fd36-4787-bc14-983a5653eed4" },
          { cells: ["Undo", "Curved arrow icon, Ctrl + Z", "Reverses the last action"] },
          { cells: ["Print", "Printer icon, Ctrl + P", "Opens the print screen"] },
          { cells: ["Font size", "Measured in points", "72 points = 1 inch"], pyqExampleId: "59da1410-5bfd-4a64-a17d-f81e72e6696c" },
        ],
      },
      pyqExampleId: "038a5382-df73-42c4-b781-2ef2870d01ce",
      selfCheckExample: {
        prompt: "A Word file is named report.docm. What does the letter m in its extension tell you?",
        steps: [
          "A plain Word document from Word 2007 onwards ends in .docx.",
          "The m version is the same package with room for macros.",
        ],
        answer: "The document is macro-enabled: it can store macros",
      },
      practiceSet: [
        { prompt: "Which keyboard shortcut saves the current Word document?", answer: "Ctrl + S" },
        { prompt: "How many points make one inch of font height?", answer: "72" },
        { prompt: "Which Word file extension is used for a template?", answer: ".dotx" },
        { prompt: "Which Word versions used the .doc format as their normal format?", answer: "Word 97 to 2003" },
        { prompt: "On which toolbar does the Save button sit in Microsoft Word?", answer: "The Quick Access Toolbar, at the top left" },
        { prompt: "Which key opens the Save As dialog in Microsoft Word?", answer: "F12" },
      ],
      traps: [
        {
          title: "The newer .docx is smaller, not larger",
          body: "A .docx file is compressed, so it usually takes less space than the same text saved as an old .doc file. Newer does not mean heavier here.",
        },
        {
          title: "A macro-enabled file is never the light option",
          body: "A .docm file carries everything a .docx does plus macros, so it cannot be the format that takes the least space.",
        },
        {
          title: "Save is at the top left, not the top right",
          body: "The top right corner of the Word window holds minimise, maximise and close. The Save button sits on the Quick Access Toolbar at the top left.",
        },
        {
          title: "Font size is in points, not pixels",
          body: "Pixels measure a screen image. Office font sizes such as 11 or 12 are points, where 72 points make one inch.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslecwo-layout",
      name: "Tables, headers and footers, and proofing",
      intuition:
        "These questions name a job (move to the next cell, give odd pages their own header, keep text out of the spelling check) and offer four command names. Say the job in plain words first, then pick the command whose name says exactly that job.",
      definition:
        "- **Moving in a table:** **Tab** goes to the next cell and **Shift + Tab** to the previous one. Tab in the last cell adds a new row. **Enter** only starts a new line inside the same cell.\n" +
        "- **Adding to a table:** the Table Layout tab has Insert Above, Insert Below, **Insert Left** and **Insert Right**. Insert Right puts the new column after the selected one; Insert Left puts it before.\n" +
        "- **Headers and footers:** **Different First Page** gives page 1 its own header and footer. **Different Odd & Even Pages** gives odd and even pages different ones, as in a printed book. A **section break** lets each part of a document carry its own header.\n" +
        "- **Proofing (Review tab):** **F7** runs Spelling and Grammar, **Shift + F7** opens the **Thesaurus** (synonyms), and **AutoCorrect** fixes typing slips as you type. To keep selected text out of the check, use Language and tick **Do not check spelling or grammar**.\n" +
        "- An **exclusion dictionary** is a list of words the checker must flag even though its main dictionary accepts them.",
      table: {
        columns: ["Job", "Command or key", "Look-alike that does something else"],
        rows: [
          { cells: ["Go to the next table cell", "Tab (Shift + Tab goes back)", "Enter adds a line in the same cell"] },
          { cells: ["Add a column after the selected one", "Insert Right", "Insert Left adds it before"] },
          { cells: ["Odd and even pages get different headers", "Different Odd & Even Pages", "Different First Page changes only page 1"], pyqExampleId: "8a372355-80cd-426b-99c5-8a3cbf890b1f" },
          { cells: ["Check spelling and grammar", "F7, Review tab", "Thesaurus (Shift + F7) gives synonyms"] },
          { cells: ["Fix typing slips while typing", "AutoCorrect", "Spelling check runs only when asked"] },
          { cells: ["Keep text out of the spelling check", "Do not check spelling or grammar", "Exclusion dictionary forces words to be flagged"] },
        ],
      },
      pyqExampleId: "8a372355-80cd-426b-99c5-8a3cbf890b1f",
      selfCheckExample: {
        prompt: "In a Word table, the cursor is in the last cell of the last row and you press Tab. What happens?",
        steps: [
          "Tab normally moves the cursor to the next cell.",
          "There is no next cell after the last one, so Word adds a new row and moves into it.",
        ],
        answer: "A new row is added at the bottom of the table",
      },
      practiceSet: [
        { prompt: "Which key combination moves the cursor to the previous cell of a Word table?", answer: "Shift + Tab" },
        { prompt: "Which Word header and footer option gives only the first page its own header?", answer: "Different First Page" },
        { prompt: "Which key opens the Thesaurus in Microsoft Word?", answer: "Shift + F7" },
        { prompt: "Which function key runs the Spelling and Grammar check in Microsoft Word?", answer: "F7" },
        { prompt: "Which Word feature corrects common typing mistakes automatically as you type?", answer: "AutoCorrect" },
        { prompt: "Which kind of break lets one part of a Word document carry a different header from the rest?", answer: "A section break" },
      ],
      traps: [
        {
          title: "Enter does not move to the next cell",
          body: "Inside a Word table, Enter starts a new line in the same cell and makes it taller. Tab is the key that moves to the next cell.",
        },
        {
          title: "Different First Page is not the odd and even option",
          body: "Different First Page changes the header of page 1 only. Separate headers for odd and even pages need Different Odd & Even Pages.",
        },
        {
          title: "The Thesaurus does not check spelling",
          body: "The Thesaurus offers words of similar meaning. Spelling and Grammar (F7) checks spelling, and AutoCorrect fixes slips as you type.",
        },
        {
          title: "An exclusion dictionary does not switch the check off",
          body: "An exclusion dictionary makes the checker flag chosen words. Text is kept out of the check with the Do not check spelling or grammar setting.",
        },
      ],
    },
  ],
};
