import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_COS_SHORTCUTS_NOTE: SubtopicNote = {
  subtopicName: "Keyboard Shortcuts",
  title: "Keyboard Shortcuts",
  oneLineDefinition:
    "The Ctrl shortcuts for editing, the Alt shortcuts for windows, the tab shortcuts for browsers and the Insert key, as RRB NTPC asks them.",
  whyItMatters:
    "17 questions in the RRB NTPC Graduate bank, 16 EASY and 1 MODERATE, the largest page of this chapter. Eight of them are the everyday Ctrl editing keys, so that one table is worth the most marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbcossh-edit",
      name: "Ctrl shortcuts for editing",
      intuition:
        "Most editing shortcuts are Ctrl plus a letter, and the letter is often the first letter of the action: C for Copy, S for Save, F for Find, P for Print, A for All. Three break the pattern: Z, X and V sit beside C on the bottom row of the keyboard, so undo, cut, copy and paste are all under one hand. Y (redo) is the partner of Z.",
      definition:
        "Learn them in two groups:\n" +
        "- **First-letter keys:** Ctrl + C copy, Ctrl + S save, Ctrl + F find, Ctrl + P print, Ctrl + A select all.\n" +
        "- **Keys that break the pattern:** Ctrl + X cut, Ctrl + V paste, Ctrl + Z undo, Ctrl + Y redo (repeats what Undo took back).\n" +
        "- **Copy keeps the original; cut removes it.** Copy then paste leaves the item in both places; cut then paste moves it.\n" +
        "- **Text formatting in Word:** Ctrl + B bold, Ctrl + I italic, Ctrl + U underline, Ctrl + E centre, Ctrl + L left align, Ctrl + R right align.\n" +
        "Speed move: read the task, say the action's first letter, and check whether that Ctrl key is in the options before thinking about the rest.",
      table: {
        columns: ["Action", "Shortcut", "Memory hook"],
        rows: [
          { cells: ["Copy", "Ctrl + C", "C for Copy"] },
          { cells: ["Cut (move)", "Ctrl + X", "X looks like scissors"] },
          { cells: ["Paste", "Ctrl + V", "Next to C on the bottom row"] },
          { cells: ["Undo", "Ctrl + Z", "Bottom-left key: one step back"] },
          { cells: ["Redo", "Ctrl + Y", "Brings back what Undo removed"] },
          { cells: ["Select all", "Ctrl + A", "A for All"] },
          { cells: ["Save", "Ctrl + S", "S for Save"] },
          { cells: ["Find a word", "Ctrl + F", "F for Find"] },
          { cells: ["Print", "Ctrl + P", "P for Print"] },
        ],
      },
      pyqExampleId: "33d01b1d-09d3-4aa1-9906-52da67b36fde",
      selfCheckExample: {
        prompt:
          "You want to move a paragraph to the end of a document, so it no longer stays in its old place. Which pair of shortcuts does it? (a) Ctrl + C, then Ctrl + V (b) Ctrl + X, then Ctrl + V (c) Ctrl + Z, then Ctrl + Y (d) Ctrl + A, then Ctrl + S",
        steps: [
          "Moving means the paragraph must leave its old place, so it is cut, not copied.",
          "Cut is Ctrl + X, and the paste at the new place is Ctrl + V.",
        ],
        answer: "(b) Ctrl + X, then Ctrl + V",
      },
      practiceSet: [
        { prompt: "Which shortcut undoes the last action?", answer: "Ctrl + Z" },
        { prompt: "Which shortcut redoes an action that was just undone?", answer: "Ctrl + Y" },
        { prompt: "Which shortcut opens the Find box to search for a word?", answer: "Ctrl + F" },
        { prompt: "Which shortcut selects everything in a document?", answer: "Ctrl + A" },
        { prompt: "Which shortcut prints the current document?", answer: "Ctrl + P" },
      ],
      traps: [
        {
          title: "Cutting when the task says copy",
          body: "Ctrl + X removes the item from its old place. To keep the original and place a second copy, use Ctrl + C and then Ctrl + V.",
        },
        {
          title: "Swapping Undo and Redo",
          body: "Ctrl + Z goes back one step. Ctrl + Y goes forward again, redoing the step that Ctrl + Z took back.",
        },
        {
          title: "Taking Ctrl + R or Ctrl + L for save or print",
          body: "In Word, Ctrl + R and Ctrl + L align text right and left. Saving is Ctrl + S and printing is Ctrl + P.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcossh-window",
      name: "Alt shortcuts and window control",
      intuition:
        "Where Ctrl acts inside a document, Alt acts on the window itself: close it, switch it, open its menu or its Properties. One three-key combination sits beside them because it opens a whole tool: Ctrl + Shift + Esc for Task Manager.",
      definition:
        "The Alt family and its neighbours:\n" +
        "- **Alt + F4** closes the active window or program; on the empty desktop it opens the Shut Down box.\n" +
        "- **Alt + Tab** switches between open windows.\n" +
        "- **Alt + Enter** opens the Properties of the selected file or folder.\n" +
        "- **Alt + Space** opens the window's system menu: Restore, Move, Size, Minimise, Maximise, Close.\n" +
        "- **Ctrl + Shift + Esc** opens Task Manager directly.\n" +
        "- **Windows key shortcuts:** Windows + E File Explorer, Windows + I Settings, Windows + D show the desktop.",
      table: {
        columns: ["Shortcut", "What it does"],
        rows: [
          { cells: ["Alt + F4", "Closes the active window or program"] },
          { cells: ["Alt + Tab", "Switches between open windows"] },
          { cells: ["Alt + Enter", "Shows the Properties box for a highlighted file or folder"] },
          { cells: ["Alt + Space", "Opens the window's system menu"] },
          { cells: ["Ctrl + Shift + Esc", "Opens Task Manager"] },
          { cells: ["Windows + E", "Opens File Explorer"] },
          { cells: ["Windows + I", "Opens Settings"] },
          { cells: ["Windows + D", "Shows the desktop"] },
        ],
      },
      pyqExampleId: "7a5a2663-0da6-422f-875c-700ad1c0d710",
      selfCheckExample: {
        prompt:
          "Three programs are open and you want to jump from one window to the next without the mouse. Which shortcut does it? (a) Alt + F4 (b) Alt + Enter (c) Alt + Tab (d) Alt + Space",
        steps: [
          "Alt + F4 would close a window and Alt + Enter opens Properties.",
          "Moving between open windows is Alt + Tab.",
        ],
        answer: "(c) Alt + Tab",
      },
      practiceSet: [
        { prompt: "Which shortcut closes the active window in Windows?", answer: "Alt + F4" },
        { prompt: "Which shortcut opens Task Manager in one step?", answer: "Ctrl + Shift + Esc" },
        { prompt: "A folder is highlighted and you want to see its size and location. Which shortcut shows that box?", answer: "Alt + Enter (Properties)" },
        { prompt: "Pressing the Windows key with E opens which tool?", answer: "File Explorer" },
      ],
      traps: [
        {
          title: "Using Alt + F4 to switch windows",
          body: "Alt + F4 closes the window you are on. Switching to another open window is Alt + Tab.",
        },
        {
          title: "Mixing up Alt + Enter and Alt + Space",
          body: "Alt + Enter opens the Properties of a selected item. Alt + Space opens the menu of the window itself (Move, Size, Close).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcossh-tabs",
      name: "Browser tabs and the Insert key",
      intuition:
        "Tabs inside one browser window have their own Ctrl shortcuts, separate from the Alt keys that move between whole windows. The Insert key is the odd one out: it changes how typing behaves.",
      definition:
        "Tab and typing keys:\n" +
        "- **Ctrl + Tab** moves to the next tab on the right; **Ctrl + Shift + Tab** moves to the previous tab on the left.\n" +
        "- **Ctrl + T** opens a new tab; **Ctrl + W** closes the current tab.\n" +
        "- **Insert (Ins)** toggles between insert mode (new letters push the old ones along) and overwrite mode (each new letter replaces the one after the cursor).\n" +
        "- **Delete (Del)** removes the character after the cursor; **Backspace** removes the one before it.",
      table: {
        columns: ["Key or shortcut", "What it does"],
        rows: [
          { cells: ["Ctrl + Tab", "Next tab, on the right"] },
          { cells: ["Ctrl + Shift + Tab", "Previous tab, on the left"] },
          { cells: ["Ctrl + T", "Opens a new tab"] },
          { cells: ["Ctrl + W", "Closes the current tab"] },
          { cells: ["Insert (Ins)", "Switches insert and overwrite mode"] },
          { cells: ["Delete (Del)", "Removes the character after the cursor"] },
          { cells: ["Backspace", "Removes the character before the cursor"] },
        ],
      },
      pyqExampleId: "79d7aaef-86df-4616-a5f7-ddc3fcd0ad1a",
      selfCheckExample: {
        prompt:
          "Six tabs are open in a browser and you want to close only the one you are reading. Which shortcut does it? (a) Ctrl + T (b) Ctrl + W (c) Ctrl + Tab (d) Alt + Tab",
        steps: [
          "Ctrl + T opens a tab and Ctrl + Tab moves to the next one.",
          "Alt + Tab switches whole windows. Closing the current tab is Ctrl + W.",
        ],
        answer: "(b) Ctrl + W",
      },
      practiceSet: [
        { prompt: "Which shortcut moves to the previous browser tab, on the left?", answer: "Ctrl + Shift + Tab" },
        { prompt: "Which shortcut opens a new browser tab?", answer: "Ctrl + T" },
        { prompt: "Which key switches between insert mode and overwrite mode?", answer: "Insert (Ins)" },
        { prompt: "Which key removes the character just before the cursor?", answer: "Backspace" },
      ],
      traps: [
        {
          title: "Thinking Ctrl + Tab goes backwards",
          body: "Ctrl + Tab moves right, to the next tab. Adding Shift (Ctrl + Shift + Tab) moves left, to the previous tab.",
        },
        {
          title: "Blaming the Delete key for overwrite mode",
          body: "Overwrite mode is switched on and off by the Insert key. Delete only removes the character after the cursor.",
        },
      ],
    },
  ],
};
