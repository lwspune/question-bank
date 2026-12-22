import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EC_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Excel, PowerPoint and Computer Basics",
  title: "Excel, PowerPoint and Computer Basics",
  oneLineDefinition:
    "Excel and PowerPoint commands, system and application software, the words of computer security, and the everyday internet and display technology SSC CHSL asks about.",
  whyItMatters:
    "Ten questions in the bank, all from the 2024 shifts. Four ask where an Excel or PowerPoint command lives, two ask what kind of software or security a term names, and four ask about a tool you meet online or a newer technology (virtual reality, mapping land records, Gmail search, the emoji button in a chat). Each one is a single pairing of a name with its job.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslecba-sheets",
      name: "Excel and PowerPoint commands",
      intuition:
        "Excel and PowerPoint share Word's layout: a ribbon of tabs, each tab grouping the commands for one job. Ask which job the command does and the tab or button follows.",
      definition:
        "- **Excel grid:** rows are labelled with **numbers** (1, 2, 3) and columns with **letters** (A, B, C). A cell address gives the column first, then the row: **D7** is column D, row 7.\n" +
        "- **AutoSum** (Home tab, shortcut **Alt + =**) has a drop-down arrow listing **Sum, Average, Count Numbers, Max and Min**. **Insert Function** (fx, Shift + F3) opens a dialog box instead.\n" +
        "- Every Excel formula starts with an **equals sign**, as in =SUM(A1:A5).\n" +
        "- **PowerPoint Slide Show tab:** **From Beginning** (**F5**) starts with slide 1; **From Current Slide** (**Shift + F5**) starts where you are. **Esc** ends the show.\n" +
        "- **Slide numbers** are added from **Insert, Header & Footer**, by ticking Slide number; the number shows in the footer area of each slide.\n" +
        "- **Normal, Slide Sorter and Reading View** are views on the **View** tab, not tabs of their own. **Ctrl + M** adds a new slide.",
      table: {
        columns: ["Command", "Where it lives", "What it does"],
        rows: [
          { cells: ["Row and column labels", "Excel grid", "Rows numbered, columns lettered"], pyqExampleId: "cc04aa0e-51a6-42ea-ab3a-836328f37f11" },
          { cells: ["Average", "AutoSum drop-down", "Mean of the selected cells"], pyqExampleId: "8a2c2796-6291-4d7e-be55-a81c1567f24e" },
          { cells: ["Insert Function (fx)", "Formulas tab or formula bar", "Opens a dialog to pick any function"] },
          { cells: ["From Beginning, From Current Slide", "Slide Show tab", "Start the show (F5, Shift + F5)"], pyqExampleId: "287fbd10-65ea-41d5-8ec6-f2422cb6535c" },
          { cells: ["Slide number", "Insert, Header & Footer", "Prints the number in each slide footer"], pyqExampleId: "343bbcd4-2556-4056-a648-09dec5969d55" },
          { cells: ["Slide Sorter", "View tab", "Shows all slides as small pictures to reorder"] },
          { cells: ["New Slide", "Home tab, Ctrl + M", "Adds a slide after the current one"] },
        ],
      },
      pyqExampleId: "287fbd10-65ea-41d5-8ec6-f2422cb6535c",
      selfCheckExample: {
        prompt: "In an Excel sheet, what does the cell address F12 mean?",
        steps: [
          "The letter names the column, because Excel columns are lettered.",
          "The number names the row, because Excel rows are numbered.",
        ],
        answer: "Column F, row 12",
      },
      practiceSet: [
        { prompt: "Which key starts a PowerPoint slide show from the first slide?", answer: "F5" },
        { prompt: "Which key combination starts a PowerPoint slide show from the current slide?", answer: "Shift + F5" },
        { prompt: "With which sign must every Excel formula begin?", answer: "The equals sign (=)" },
        { prompt: "Which keyboard shortcut inserts AutoSum in Excel?", answer: "Alt + =" },
        { prompt: "On which PowerPoint tab are the Normal and Slide Sorter views found?", answer: "The View tab" },
        { prompt: "Which keyboard shortcut adds a new slide in PowerPoint?", answer: "Ctrl + M" },
      ],
      traps: [
        {
          title: "Rows are numbers, columns are letters",
          body: "Excel rows run 1, 2, 3 down the side and columns run A, B, C across the top. A cell address puts the column letter first.",
        },
        {
          title: "Insert Function is a dialog, not a drop-down",
          body: "Average, Max and Min appear in the drop-down list of the AutoSum button. Insert Function opens a separate dialog box.",
        },
        {
          title: "Slide Sorter is a view, not a tab",
          body: "Slide Sorter is chosen from the View tab. The commands that start a show sit on the Slide Show tab.",
        },
        {
          title: "F5 and Shift + F5 start from different slides",
          body: "F5 always starts the show from slide 1. Shift + F5 starts from the slide you are working on.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslecba-software",
      name: "Software types and security terms",
      intuition:
        "Software splits by whom it serves: system software runs the machine, application software does a job for the user. Security words split by the question they answer: who are you, what may you do, who can read it, can you deny it.",
      definition:
        "- **System software** runs and manages the computer: the **operating system** (Windows, Linux, macOS, Android), device drivers and utility programs.\n" +
        "- **Application software** does a task for the user and runs on top of the operating system: word processors, photo editors, web browsers.\n" +
        "- **Authentication** checks that a user or organisation **is who it claims to be** (password, OTP, fingerprint, digital certificate).\n" +
        "- **Authorisation** comes after it and decides **what that user may do**.\n" +
        "- **Confidentiality** keeps data from unauthorised readers, **integrity** keeps it from being changed, **availability** keeps the system usable when needed. These three are the CIA triad.\n" +
        "- **Non-repudiation** means a sender **cannot deny** having sent a message, usually proved by a digital signature.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["System software", "Runs and manages the computer", "Windows, Linux, a printer driver"], pyqExampleId: "5c229f08-654e-4b18-83a8-0ea2f3aa9d0f" },
          { cells: ["Application software", "Does a task for the user", "Microsoft Word, Adobe Photoshop, Google Chrome"] },
          { cells: ["Authentication", "Proves identity before access", "Password, OTP, fingerprint"], pyqExampleId: "50691bc8-884a-46eb-b717-b274f8839b1d" },
          { cells: ["Authorisation", "Sets what a logged-in user may do", "Read-only access to a file"] },
          { cells: ["Confidentiality", "Only allowed people can read data", "Encrypting a file"] },
          { cells: ["Integrity", "Data is not changed without leave", "A checksum on a download"] },
          { cells: ["Availability", "System works when it is needed", "Backup servers"] },
          { cells: ["Non-repudiation", "Sender cannot deny sending", "Digitally signed email"] },
        ],
      },
      pyqExampleId: "50691bc8-884a-46eb-b717-b274f8839b1d",
      selfCheckExample: {
        prompt: "A bank app lets a logged-in customer view statements but not change the account holder's name. Which security idea sets this limit?",
        steps: [
          "The customer has already proved who they are by logging in: that was authentication.",
          "Deciding what a proved user may and may not do is authorisation.",
        ],
        answer: "Authorisation",
      },
      practiceSet: [
        { prompt: "Is a device driver system software or application software?", answer: "System software" },
        { prompt: "Is a web browser system software or application software?", answer: "Application software" },
        { prompt: "Which security idea makes sure a sender cannot later deny sending a message?", answer: "Non-repudiation" },
        { prompt: "Which part of the CIA triad keeps data from being changed without permission?", answer: "Integrity" },
        { prompt: "What do the letters of the CIA triad stand for in computer security?", answer: "Confidentiality, integrity and availability" },
      ],
      traps: [
        {
          title: "A browser is not system software",
          body: "Google Chrome and other browsers are applications that run on the operating system. System software means the operating system, drivers and utilities.",
        },
        {
          title: "Authentication comes before authorisation",
          body: "Authentication proves who a user is. Authorisation then decides what that user may do. The two are different checks.",
        },
        {
          title: "Non-repudiation is not identity checking",
          body: "Non-repudiation stops a sender denying a message after it is sent. Checking identity before giving access is authentication.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslecba-tech",
      name: "Internet tools and new technology",
      intuition:
        "Each technology here has one main job: a display for the eyes, a map that holds data, a ledger nobody can quietly change. Match the job in the question to the technology built for it, and strike the ones built for something else.",
      definition:
        "- **Virtual reality (VR)** puts the user inside a computer-made world through a headset that shows a separate image to each eye. It works mainly on **vision**; sound and touch are extras.\n" +
        "- **Augmented reality (AR)** lays digital images over the real world seen through a phone or glasses.\n" +
        "- A **Geographic Information System (GIS)** stores data tied to places on a map. Land records are plots on maps, so they are digitised and managed with **GIS**, as under India's **Digital India Land Records Modernisation Programme**.\n" +
        "- **Blockchain** is a shared ledger whose past entries cannot be changed quietly; it is tried for property titles in a few places but is not the main land-record tool.\n" +
        "- **Gmail search options** open from the icon at the right end of the search bar. Dates are set in the **Date within** field (1 day, 3 days, 1 week and so on, counted from a chosen date).\n" +
        "- In a chat window the **emoji button** sits beside the message box at the **bottom**, where you type.",
      table: {
        columns: ["Technology or tool", "Main job", "Remember for"],
        rows: [
          { cells: ["Virtual reality", "A full computer-made world", "Aims at vision, through a headset"], pyqExampleId: "20f54109-a3c0-44c4-98ac-d0e604477763" },
          { cells: ["Augmented reality", "Digital layer over the real view", "Seen through a phone camera or smart glasses"] },
          { cells: ["GIS", "Data tied to map locations", "Digitising land records"], pyqExampleId: "dcbb4a72-592f-4f61-b698-722fd5b1c56c" },
          { cells: ["Blockchain", "Ledger that cannot be quietly changed", "Cryptocurrency records"] },
          { cells: ["Date within (Gmail)", "Sets the date range of a search", "Inside Gmail's search options"] },
          { cells: ["Emoji button", "Adds smileys to a message", "Bottom of the chat window, by the typing box"], pyqExampleId: "e8af629a-ddb4-41b4-a24b-824f8e52455d" },
        ],
      },
      pyqExampleId: "dcbb4a72-592f-4f61-b698-722fd5b1c56c",
      selfCheckExample: {
        prompt: "A phone app shows a virtual sofa standing in your real living room through the camera. Which technology is this?",
        steps: [
          "The real room stays in view; only the sofa is computer-made.",
          "A digital object laid over the real world is augmented reality. Virtual reality would replace the room entirely.",
        ],
        answer: "Augmented reality (AR)",
      },
      practiceSet: [
        { prompt: "Which technology shows a separate image to each eye through a headset to create a computer-made world?", answer: "Virtual reality (VR)" },
        { prompt: "What does GIS stand for?", answer: "Geographic Information System" },
        { prompt: "Which technology keeps a shared ledger whose past entries cannot be changed quietly?", answer: "Blockchain" },
        { prompt: "In Gmail's search options, which field sets the date range of a search?", answer: "Date within" },
        { prompt: "Which technology lays digital images over the real world seen through a phone camera?", answer: "Augmented reality (AR)" },
      ],
      traps: [
        {
          title: "VR and AR are not the same",
          body: "Virtual reality replaces what you see with a computer-made world. Augmented reality keeps the real world and adds digital objects to it.",
        },
        {
          title: "Land records run on GIS, not blockchain",
          body: "Blockchain is tried for property titles in a few places, but land records are maps of plots, and the standard tool for map-linked data is GIS.",
        },
        {
          title: "The search icon only opens the options",
          body: "In Gmail the icon at the end of the search bar opens the search options. The date itself is set in the Date within field inside them.",
        },
      ],
    },
  ],
};
