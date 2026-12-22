import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CMS_OFFICE_NOTE: SubtopicNote = {
  subtopicName: "MS Word and MS Excel",
  title: "MS Word and MS Excel",
  oneLineDefinition:
    "Which Office program makes which kind of file, the Ctrl shortcuts of MS Word, and how Tab and Shift + Tab move you through a Word table or form.",
  whyItMatters:
    "5 questions in the RRB NTPC Undergraduate bank, all EASY. Two ask which program a file extension belongs to, two ask what a Ctrl shortcut does, and one asks where Tab sends the cursor in a Word form.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucmsof-files",
      name: "File extensions of the Office programs",
      intuition:
        "Every Office program writes its own kind of file and stamps it with its own ending. Learn the ending and you know the program, and you know what is inside: pages of text, a grid of cells or a set of slides.",
      definition:
        "Key facts:\n" +
        "- **MS Word** makes documents: pages of formatted text. Its files end in **.docx** (the older Word format, used before Word 2007, was .doc).\n" +
        "- **MS Excel** makes **workbooks**: sheets of rows, columns and cells that hold numbers, text and formulas. Its files end in **.xlsx** (older: .xls).\n" +
        "- **MS PowerPoint** makes presentations of slides, saved as **.pptx** (older: .ppt).\n" +
        "- **MS Access** makes databases, saved as **.accdb**.\n" +
        "- The **x** at the end of .docx, .xlsx and .pptx marks the newer XML-based format.\n" +
        "- Programs outside Office: **Notepad** saves plain text as **.txt**, and **Paint** saves pictures such as **.png** or **.bmp**.\n\n" +
        "**Speed move:** match the middle letters to the program (doc for Word, xls for Excel, ppt for PowerPoint), then strike out every option that names a different kind of content.",
      table: {
        columns: ["Extension", "Program", "What the file holds"],
        rows: [
          { cells: [".docx", "MS Word", "A document of formatted text"] },
          { cells: [".doc", "MS Word (before 2007)", "A document in the older format"] },
          { cells: [".xlsx", "MS Excel", "A workbook of spreadsheet data"] },
          { cells: [".xls", "MS Excel (before 2007)", "A workbook in the older format"] },
          { cells: [".pptx", "MS PowerPoint", "A presentation of slides"] },
          { cells: [".accdb", "MS Access", "A database"] },
          { cells: [".txt", "Notepad", "Plain text with no formatting"] },
          { cells: [".png, .bmp", "Paint", "A picture"] },
        ],
      },
      pyqExampleId: "2cb0151d-4e59-44f7-ba56-384563c6d0d3",
      selfCheckExample: {
        prompt:
          "A file named Seminar.pptx was most likely made in which program? (a) MS Word (b) MS PowerPoint (c) MS Excel (d) Notepad",
        steps: ["The letters ppt stand for PowerPoint, and .pptx is a presentation of slides."],
        answer: "(b) MS PowerPoint",
      },
      practiceSet: [
        { prompt: "Which Office program saves its databases with the extension .accdb?", answer: "MS Access" },
        { prompt: "Which program saves plain text with the extension .txt?", answer: "Notepad" },
        { prompt: "What was the usual extension of an MS Word document before Word 2007?", answer: ".doc" },
        { prompt: "In MS Excel, what is a file of sheets made of rows, columns and cells called?", answer: "A workbook" },
      ],
      traps: [
        {
          title: "Taking .xlsx for a text document",
          body: ".xlsx is an Excel workbook of spreadsheet data. A document of paragraphs is a Word file, .docx.",
        },
        {
          title: "Thinking .doc and .docx belong to different programs",
          body: "Both are MS Word files. .doc is the older format and .docx the newer one, the default since Word 2007.",
        },
        {
          title: "Giving a .docx file to Paint or Notepad",
          body: "Paint saves pictures (.png, .bmp) and Notepad saves plain text (.txt). A .docx file comes from MS Word.",
        },
        {
          title: "Reading the x as a separate program",
          body: "The x in .docx, .xlsx and .pptx only marks the newer XML-based format of the same program; it is not a different application.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucmsof-shortcuts",
      name: "Ctrl shortcuts in MS Word",
      intuition:
        "Most Word shortcuts are the first letter of the action: Ctrl + B for Bold, Ctrl + P for Print, Ctrl + S for Save. The few that break the pattern are exactly the ones the exam asks, so learn those by heart.",
      definition:
        "Key facts:\n" +
        "- **Ctrl + C** copies the selection to the **clipboard**. The text stays where it is.\n" +
        "- **Ctrl + X** cuts: it removes the selection and puts it on the clipboard.\n" +
        "- **Ctrl + V** pastes the clipboard at the cursor.\n" +
        "- **Ctrl + F** finds a word (in newer Word it opens the search box of the Navigation pane).\n" +
        "- **Ctrl + H** opens **Find and Replace** on its Replace tab. **Ctrl + G** opens the same box on its Go To tab.\n" +
        "- **Ctrl + Z** undoes the last action and **Ctrl + Y** redoes it.\n" +
        "- **F1** opens Help, **F7** runs Spelling and Grammar, **F12** opens Save As.\n\n" +
        "**Speed move:** Copy, Find and Replace never change, print or save the document by themselves, so strike out any option that says the key erases, saves, prints or closes something.",
      table: {
        columns: ["Keys", "What it does"],
        rows: [
          { cells: ["Ctrl + C", "Copy to the clipboard"] },
          { cells: ["Ctrl + X", "Cut (remove and keep on the clipboard)"] },
          { cells: ["Ctrl + V", "Paste"] },
          { cells: ["Ctrl + Z", "Undo"] },
          { cells: ["Ctrl + Y", "Redo"] },
          { cells: ["Ctrl + A", "Select the whole document"] },
          { cells: ["Ctrl + F", "Find"] },
          { cells: ["Ctrl + H", "Find and Replace (Replace tab)"] },
          { cells: ["Ctrl + G", "Go To a page or line"] },
          { cells: ["Ctrl + B, Ctrl + I, Ctrl + U", "Bold, Italic, Underline"] },
          { cells: ["Ctrl + E", "Centre the paragraph"] },
          { cells: ["Ctrl + S, Ctrl + P", "Save, Print"] },
          { cells: ["F1, F7, F12", "Help, Spelling and Grammar, Save As"] },
        ],
      },
      pyqExampleId: "bcbd0fe4-0cab-43a0-8be0-df67bda097a6",
      selfCheckExample: {
        prompt:
          "Which keys take back the last change you made in an MS Word document? (a) Ctrl + Y (b) Ctrl + U (c) Ctrl + Z (d) Ctrl + X",
        steps: [
          "Taking back a change is Undo, which is Ctrl + Z.",
          "Ctrl + Y redoes, Ctrl + U underlines and Ctrl + X cuts.",
        ],
        answer: "(c) Ctrl + Z",
      },
      practiceSet: [
        { prompt: "In MS Word, which shortcut removes the selected text and keeps it on the clipboard?", answer: "Ctrl + X" },
        { prompt: "In MS Word, which shortcut jumps to a chosen page number through the Go To tab?", answer: "Ctrl + G" },
        { prompt: "Which function key runs the Spelling and Grammar check in MS Word?", answer: "F7" },
        { prompt: "In MS Word, which shortcut puts the clipboard's contents at the cursor?", answer: "Ctrl + V" },
        { prompt: "In MS Word, which shortcut centres the current paragraph?", answer: "Ctrl + E" },
      ],
      traps: [
        {
          title: "Thinking Ctrl + C removes the text",
          body: "Ctrl + C only copies: the selection stays in the document and a copy goes to the clipboard. Removing it as well is Ctrl + X.",
        },
        {
          title: "Swapping Ctrl + F and Ctrl + H",
          body: "Ctrl + F only finds. Ctrl + H opens Find and Replace, where you type a word and the word to put in its place.",
        },
        {
          title: "Reading Ctrl + U as Undo",
          body: "Ctrl + U underlines. Undo is Ctrl + Z, and Ctrl + Y redoes what Undo took back.",
        },
        {
          title: "Using Ctrl + C to centre",
          body: "C is taken by Copy, so Centre uses Ctrl + E.",
        },
        {
          title: "Thinking Ctrl + H means Help",
          body: "Help in MS Word is F1. Ctrl + H opens Find and Replace.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucmsof-tab",
      name: "Moving through Word tables and forms",
      intuition:
        "In a table or a form, Tab is the 'next box' key and Shift + Tab is the 'back one box' key. It only moves the cursor: nothing you typed is lost, saved or printed.",
      definition:
        "The keys:\n" +
        "- In a **form**, **Tab** moves the cursor to the next field and **Shift + Tab** to the one before.\n" +
        "- In a **table**, Tab moves to the next cell (left to right, then down a row) and Shift + Tab to the cell before.\n" +
        "- Tab in the **last cell** of a table adds a **new row** and moves into its first cell.\n" +
        "- **Enter** inside a cell starts a new line in the SAME cell; it does not move to the next cell.\n" +
        "- **Ctrl + Tab** inside a cell types a tab character there instead of moving on.\n" +
        "- In ordinary text (outside a table or form), Tab pushes the text to the next tab stop, half an inch apart by default.\n\n" +
        "**Method:** first ask where the cursor is (body text, a table cell or a form field), then read off what the key does there.",
      authoredExample: {
        prompt:
          "A Word table has 4 columns and 3 rows. The cursor is in its last cell (row 3, column 4). You press Tab once and type Total. Where does the word Total appear?",
        steps: [
          "The cursor is in a table, in its very last cell.",
          "Tab in the last cell adds a new row 4 and moves the cursor into its first cell.",
          "So Total is typed in row 4, column 1.",
        ],
        answer: "In the first cell of a new fourth row",
      },
      pyqExampleId: "94b55fc8-234a-41c3-b645-16842bddc26a",
      selfCheckExample: {
        prompt:
          "In a Word table the cursor is in row 2, column 3. Which keys move it back to row 2, column 2? (a) Tab (b) Shift + Tab (c) Enter (d) Ctrl + V",
        steps: ["Shift + Tab moves back one cell. Tab would go forward and Enter would start a new line in the same cell."],
        answer: "(b) Shift + Tab",
      },
      practiceSet: [
        { prompt: "In a Word table, what happens when you press Tab in the very last cell?", answer: "A new row is added and the cursor moves to its first cell" },
        { prompt: "In a Word table, which keys type a tab character inside the cell instead of moving on?", answer: "Ctrl + Tab" },
        { prompt: "In a Word table cell, what does pressing Enter do?", answer: "It starts a new line in the same cell" },
        { prompt: "In ordinary Word text outside a table, what does pressing Tab do?", answer: "It moves the text to the next tab stop" },
      ],
      traps: [
        {
          title: "Thinking Tab saves or submits a form",
          body: "In a Word form Tab only moves the cursor to the next field. Saving is Ctrl + S and printing is Ctrl + P.",
        },
        {
          title: "Pressing Enter to reach the next cell",
          body: "Enter makes a new line inside the same table cell. The key for the next cell is Tab.",
        },
        {
          title: "Using Tab to go back",
          body: "Tab always moves forward. To return to the field or cell before, press Shift + Tab.",
        },
      ],
    },
  ],
};
