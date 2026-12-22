import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_COS_SHORTCUTS_NOTE: SubtopicNote = {
  subtopicName: "Keyboard Shortcuts",
  title: "Keyboard Shortcuts",
  oneLineDefinition:
    "The Ctrl shortcuts for copying, pasting, saving and finding, and the Alt, Windows key and function key shortcuts that move between and close windows.",
  whyItMatters:
    "14 questions in the RRB NTPC Undergraduate bank, 12 EASY, 1 MODERATE and 1 HARD. These are the fastest marks in the chapter: a shortcut you know takes a few seconds to answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucossc-ctrl",
      name: "Ctrl shortcuts for editing and saving",
      intuition:
        "Most Ctrl shortcuts use the first letter of the action: S for Save, F for Find, P for Print. The odd ones are the clipboard trio, C, X and V, which sit side by side on the bottom row of the keyboard.",
      definition:
        "Key facts:\n" +
        "- **Ctrl + C** copies, **Ctrl + X** cuts, **Ctrl + V** pastes.\n" +
        "- **Ctrl + S** saves the current file. Press it often so a crash or power cut loses little work.\n" +
        "- **Ctrl + F** finds a word in a document or on a web page.\n" +
        "- **Ctrl + Z** undoes the last action and **Ctrl + Y** redoes it.\n" +
        "- **Ctrl + Tab** moves to the next tab.\n" +
        "- Google Docs saves to Google Drive on its own as you type. Pressing Ctrl + S there opens no Save As box and keeps no copy on your own disk.\n\n" +
        "**Speed move:** read the action, take its first letter, and look for Ctrl with that letter; only the clipboard trio breaks the rule.",
      table: {
        columns: ["Action", "Shortcut"],
        rows: [
          { cells: ["Copy", "Ctrl + C"] },
          { cells: ["Cut", "Ctrl + X"] },
          { cells: ["Paste", "Ctrl + V"] },
          { cells: ["Save", "Ctrl + S"] },
          { cells: ["Find", "Ctrl + F"] },
          { cells: ["Undo", "Ctrl + Z"] },
          { cells: ["Redo", "Ctrl + Y"] },
          { cells: ["Select all", "Ctrl + A"] },
          { cells: ["Print", "Ctrl + P"] },
          { cells: ["Next tab", "Ctrl + Tab"] },
        ],
      },
      pyqExampleId: "354e4d85-edf0-4d6b-bc66-b16f50a9d1a1",
      selfCheckExample: {
        prompt:
          "You deleted a paragraph by mistake a moment ago. Which shortcut brings it back? (a) Ctrl + Y (b) Ctrl + Z (c) Ctrl + X (d) Ctrl + A",
        steps: ["Bringing back what was just removed is Undo, which is Ctrl + Z."],
        answer: "(b) Ctrl + Z",
      },
      practiceSet: [
        { prompt: "Which shortcut cuts the selected text?", answer: "Ctrl + X" },
        { prompt: "Which shortcut selects everything in a document?", answer: "Ctrl + A" },
        { prompt: "Which shortcut opens the Find bar on a web page?", answer: "Ctrl + F" },
        { prompt: "Which shortcut prints the current document?", answer: "Ctrl + P" },
        { prompt: "Which shortcut redoes an action you just undid?", answer: "Ctrl + Y" },
      ],
      traps: [
        {
          title: "Mixing up Ctrl + C and Ctrl + V",
          body: "Ctrl + C copies the selection and Ctrl + V pastes it. C sits to the left of V, just as copying comes before pasting.",
        },
        {
          title: "Thinking Ctrl + S in Google Docs saves to your computer",
          body: "Google Docs keeps the file in Google Drive and saves as you type. Ctrl + S there does not save a copy on your own disk.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucossc-alt",
      name: "Alt, Windows key and function key shortcuts",
      intuition:
        "Alt shortcuts work on windows and menus, the Windows key shortcuts open parts of Windows itself, and the function keys along the top row each do one fixed job.",
      definition:
        "Key facts:\n" +
        "- **Alt + Tab** switches between open programs.\n" +
        "- **Alt + F4** closes the active window or program. With no window open, it brings up the **Shut Down Windows** box.\n" +
        "- **Alt + F** opens the File menu in most programs.\n" +
        "- The **Windows key** alone opens the Start menu; **Windows key + E** opens File Explorer; **Windows key + D** shows the desktop; **Windows key + L** locks the PC.\n" +
        "- **F1** opens Help, **F2** renames the selected file, **F5** refreshes the window or web page.\n" +
        "- **Ctrl + Shift + Esc** opens Task Manager.",
      table: {
        columns: ["Shortcut", "What it does"],
        rows: [
          { cells: ["Alt + Tab", "Switch between open programs"] },
          { cells: ["Alt + F4", "Close the active window; on an empty desktop, the shut down box"] },
          { cells: ["Alt + F", "Open the File menu"] },
          { cells: ["Windows key", "Open the Start menu"] },
          { cells: ["Windows key + E", "Open File Explorer"] },
          { cells: ["Windows key + D", "Show the desktop"] },
          { cells: ["Windows key + L", "Lock the computer"] },
          { cells: ["F1", "Help"] },
          { cells: ["F2", "Rename the selected item"] },
          { cells: ["F5", "Refresh the window or page"] },
        ],
      },
      pyqExampleId: "932fd807-3d24-4f68-812f-807dd8c5e310",
      selfCheckExample: {
        prompt:
          "Which shortcut locks a Windows computer at once when you step away? (a) Windows key + D (b) Windows key + L (c) Alt + F (d) F2",
        steps: ["L for Lock: Windows key + L."],
        answer: "(b) Windows key + L",
      },
      practiceSet: [
        { prompt: "Which shortcut closes the program you are working in?", answer: "Alt + F4" },
        { prompt: "What does Alt + F4 do when no window is open on the desktop?", answer: "Opens the Shut Down Windows box" },
        { prompt: "Which shortcut opens File Explorer directly?", answer: "Windows key + E" },
        { prompt: "Which function key refreshes a web page?", answer: "F5" },
        { prompt: "Which key on its own opens the Start menu in Windows 11?", answer: "The Windows key" },
      ],
      traps: [
        {
          title: "Using Ctrl + E for File Explorer",
          body: "Ctrl + E jumps to a search or address box inside some programs. File Explorer opens with the Windows key + E.",
        },
        {
          title: "Thinking Alt + F4 does nothing on an empty desktop",
          body: "With no window open, Alt + F4 brings up the Shut Down Windows box, offering shut down, restart, sleep and sign out.",
        },
        {
          title: "Reading F1 as refresh",
          body: "F1 opens Help. Refresh is F5.",
        },
      ],
    },
  ],
};
