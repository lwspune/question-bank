import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_COS_FILES_NOTE: SubtopicNote = {
  subtopicName: "Windows Explorer and File Management",
  title: "Windows Explorer and File Management",
  oneLineDefinition:
    "What a file extension tells you, how a full Windows path is written, how the asterisk wildcard finds files, and where deleted and recent files go.",
  whyItMatters:
    "10 questions in the RRB NTPC Graduate bank, 9 EASY and 1 MODERATE. Three hinge on a file extension and three on a path or a wildcard, so the two short lists on this page cover more than half of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbcosfi-ext",
      name: "File extensions",
      intuition:
        "The letters after the last dot in a file name say what the file holds and which program opens it. A program file runs by itself when double-clicked; a document, picture or song opens inside another program.",
      definition:
        "Group the extensions by what they hold:\n" +
        "- **Runs or installs software:** .exe (a program that runs at once), .msi (a Windows Installer package that installs, updates or removes software).\n" +
        "- **System files:** .dll (Dynamic Link Library, shared code that Windows and many programs use), .sys (driver and system files).\n" +
        "- **User files:** .docx (Word document), .txt (plain text), .pdf (portable document), .jpg and .png (pictures), .mp3 (audio), .mp4 (video), .zip (compressed folder).\n" +
        "Speed move: if the stem says the file launches software or belongs to Windows itself, strike out every document, picture and media extension first.",
      table: {
        columns: ["Extension", "Holds", "Group"],
        rows: [
          { cells: [".exe", "A program that runs when opened", "Runs software"] },
          { cells: [".msi", "A Windows Installer package", "Installs software"] },
          { cells: [".dll", "Shared code used by Windows and programs", "System file"] },
          { cells: [".sys", "Driver or system settings", "System file"] },
          { cells: [".docx", "A Word document", "User file"] },
          { cells: [".txt", "Plain text", "User file"] },
          { cells: [".jpg, .png", "A picture", "User file"] },
          { cells: [".mp3", "Audio", "User file"] },
          { cells: [".zip", "Compressed files", "User file"] },
        ],
      },
      pyqExampleId: "9ac114b0-6249-4c46-84b7-69c59b5f2dfd",
      selfCheckExample: {
        prompt:
          "Which file would most likely be a Windows system file? (a) photo.png (b) song.mp3 (c) kernel32.dll (d) notes.txt",
        steps: [
          "A picture, a song and a text note are all user files.",
          "A .dll is a Dynamic Link Library of shared code that Windows itself relies on.",
        ],
        answer: "(c) kernel32.dll",
      },
      practiceSet: [
        { prompt: "What does a file ending in .mp3 hold?", answer: "Audio" },
        { prompt: "Which extension marks a program that runs directly when double-clicked?", answer: ".exe" },
        { prompt: "What does DLL stand for?", answer: "Dynamic Link Library" },
      ],
      traps: [
        {
          title: "Taking .zip for a system file",
          body: "A .zip file is a compressed bundle that any user can make. Windows' own shared code sits in .dll files.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcosfi-paths",
      name: "Writing a path and searching with a wildcard",
      intuition:
        "A path is the address of a file: start at the drive, walk down through each folder, end at the file name. A wildcard is a stand-in character that lets one search match many names at once.",
      definition:
        "Building an absolute (complete) path:\n" +
        "1. Write the drive letter and a colon, for example C: for the main drive.\n" +
        "2. Add a backslash \\(\\backslash\\) for the root of that drive.\n" +
        "3. Add each folder name in order, each followed by a backslash.\n" +
        "4. End with the file name and its extension.\n" +
        "A name with no drive is not absolute: a bare file name is a relative name, and a path that starts with a backslash has lost its drive.\n\n" +
        "Wildcards in Windows search:\n" +
        "- **Asterisk \\(*\\)** stands for any number of characters: \\(*\\).pdf finds every PDF, and plan\\(*\\) finds every name starting with plan.\n" +
        "- **Question mark ?** stands for exactly one character.\n" +
        "- Symbols such as @, &, + and / are not wildcards.",
      authoredExample: {
        prompt:
          "A file named marks.xlsx sits inside a folder called Exams, which is directly in the root of drive D. Write its complete absolute path.",
        steps: [
          "Start with the drive and a colon: D:",
          "Add a backslash for the root: D:\\(\\backslash\\)",
          "Add the folder and a backslash: D:\\(\\backslash\\)Exams\\(\\backslash\\)",
          "End with the file name: D:\\(\\backslash\\)Exams\\(\\backslash\\)marks.xlsx",
        ],
        answer: "D:\\(\\backslash\\)Exams\\(\\backslash\\)marks.xlsx",
      },
      pyqExampleId: "19e5cb24-78db-409d-9adb-30bff6199310",
      selfCheckExample: {
        prompt:
          "You want to find every file whose name begins with salary, whatever comes after. Which search pattern works in Windows? (a) salary@ (b) salary& (c) salary* (d) salary+",
        steps: [
          "The search needs a stand-in for any number of characters after the word.",
          "That stand-in is the asterisk.",
        ],
        answer: "(c) salary*",
      },
      practiceSet: [
        { prompt: "Which wildcard stands for any number of characters in a Windows search?", answer: "The asterisk (*)" },
        { prompt: "Which wildcard stands for exactly one character?", answer: "The question mark (?)" },
        { prompt: "Is a path that begins with a backslash and has no drive letter a complete absolute path?", answer: "No. An absolute path starts with the drive letter and a colon" },
        { prompt: "Is a bare file name such as notes.docx an absolute path?", answer: "No, it is a relative name (it has no drive or folders)" },
      ],
      traps: [
        {
          title: "Dropping the drive letter",
          body: "A path that starts with a backslash has no drive, so it is not complete. An absolute path always begins with the drive letter and a colon.",
        },
        {
          title: "Using the wrong symbol as a wildcard",
          body: "Only the asterisk and the question mark are Windows search wildcards. The at sign, ampersand, plus and slash match nothing special.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcosfi-bin",
      name: "Deleting, the Recycle Bin and Quick Access",
      intuition:
        "Windows gives you a second chance. Deleting a file only moves it to the Recycle Bin, where it waits on the disk until the bin is emptied. Quick Access goes the other way: it keeps the files you used lately close at hand.",
      definition:
        "Key facts:\n" +
        "- Pressing **Delete** on a selected file moves it to the **Recycle Bin**; the file is still on the disk and can be restored.\n" +
        "- **Shift + Delete** skips the bin and removes the file for good.\n" +
        "- The Recycle Bin icon sits on the **Desktop** by default.\n" +
        "- **Quick Access** in File Explorer lists frequently used folders and recently opened files.\n" +
        "- Windows stores files in a **tree** of drives and folders, so each file has one path from the drive root.",
      table: {
        columns: ["Place or action", "What happens"],
        rows: [
          { cells: ["Delete key", "File moves to the Recycle Bin"] },
          { cells: ["Shift + Delete", "File is removed without the bin"] },
          { cells: ["Restore (in the bin)", "File goes back to its old folder"] },
          { cells: ["Empty Recycle Bin", "Files in the bin are removed for good"] },
          { cells: ["Recycle Bin icon", "On the Desktop by default"] },
          { cells: ["Quick Access", "Recent files and frequent folders"] },
          { cells: ["F2", "Renames the selected file"] },
        ],
      },
      pyqExampleId: "ea57a790-b89f-4625-94ac-516675975db7",
      selfCheckExample: {
        prompt:
          "A student deletes a file by mistake with the Delete key. Where can it usually be got back from? (a) Control Panel (b) Recycle Bin (c) Taskbar (d) Task Manager",
        steps: [
          "The Delete key does not erase the file; it moves it.",
          "It moves to the Recycle Bin, where Restore brings it back.",
        ],
        answer: "(b) Recycle Bin",
      },
      practiceSet: [
        { prompt: "Which key combination deletes a file without sending it to the Recycle Bin?", answer: "Shift + Delete" },
        { prompt: "Where is the Recycle Bin icon found by default in Windows?", answer: "On the Desktop" },
        { prompt: "Which part of File Explorer lists recently opened files?", answer: "Quick Access" },
        { prompt: "Which key renames a selected file?", answer: "F2" },
      ],
      traps: [
        {
          title: "Thinking Delete erases the file at once",
          body: "A file sent to the Recycle Bin is still stored on the disk. It is gone for good only when the bin is emptied or Shift + Delete is used.",
        },
        {
          title: "Looking for recent files in the Recycle Bin",
          body: "The Recycle Bin holds deleted items. Files opened recently are listed in Quick Access.",
        },
      ],
    },
  ],
};
