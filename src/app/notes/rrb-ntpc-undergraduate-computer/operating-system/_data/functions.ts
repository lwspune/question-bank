import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_COS_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "Operating System Functions",
  title: "Operating System Functions",
  oneLineDefinition:
    "What the operating system does (processes, memory, files, devices), the kernel at its core, Task Manager, and the ways a user talks to Windows.",
  whyItMatters:
    "16 questions in the RRB NTPC Undergraduate bank, 9 EASY and 7 MODERATE. Task Manager alone gives seven of them, so learn its tabs and buttons by name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucosfn-jobs",
      name: "Jobs of the operating system",
      intuition:
        "The operating system is the manager of a busy office. It decides who gets the processor next, who sits in which part of memory, where each file is kept and which device is free.",
      definition:
        "The four big jobs and the core:\n" +
        "- **Process management** schedules running programs and shares **CPU time** among them. Only the OS does this.\n" +
        "- **Memory management** gives RAM to programs. The OS loads a program **from the disk into RAM**, because the CPU runs instructions from main memory, not from the disk.\n" +
        "- **File management** keeps files and folders; in Windows the user sees it through File Explorer.\n" +
        "- **Device management** controls input and output devices through their drivers.\n" +
        "- **Time-sharing** (multitasking): the OS gives each process a small slice of CPU time and switches very fast, so many programs seem to run at once.\n" +
        "- The **kernel** is the core of the OS. It runs in protected (kernel) mode and handles scheduling, memory and interrupts: the bridge between programs and hardware.\n" +
        "- At Windows start-up the kernel launches the **Session Manager** (smss.exe), the first user-mode process, which sets up the sessions and starts the essential services.",
      table: {
        columns: ["Job or part", "What it handles"],
        rows: [
          { cells: ["Process management", "Which program gets the CPU, and for how long"] },
          { cells: ["Memory management", "Which program gets which part of RAM"] },
          { cells: ["File management", "Creating, storing and finding files and folders"] },
          { cells: ["Device management", "Keyboards, printers, disks and other devices"] },
          { cells: ["Kernel", "Scheduling, memory and interrupts, in kernel mode"] },
          { cells: ["Hardware Abstraction Layer (HAL)", "Hides hardware differences from the kernel"] },
          { cells: ["Session Manager (smss.exe)", "First user-mode process at Windows start-up"] },
        ],
      },
      pyqExampleId: "375e812f-3083-4118-80fb-3194b2bc406f",
      selfCheckExample: {
        prompt:
          "Which part of the operating system decides how RAM is divided among the programs that are open? (a) File management (b) Device management (c) Memory management (d) The taskbar",
        steps: ["Dividing RAM among programs is the job of memory management."],
        answer: "(c) Memory management",
      },
      practiceSet: [
        { prompt: "Where does the operating system load a program before the CPU runs it?", answer: "Into main memory (RAM)" },
        { prompt: "What is the technique called in which the OS gives each process a small slice of CPU time in turn?", answer: "Time-sharing" },
        { prompt: "What is the core of the operating system that runs in kernel mode called?", answer: "The kernel" },
        { prompt: "Which OS job controls printers and keyboards?", answer: "Device management" },
      ],
      traps: [
        {
          title: "Thinking the CPU runs programs straight from the hard disk",
          body: "The CPU runs instructions from main memory. The operating system first copies the program from the disk into RAM.",
        },
        {
          title: "Taking the HAL for the kernel",
          body: "The kernel does scheduling, memory and interrupt handling. The Hardware Abstraction Layer only hides the differences between hardware platforms from the kernel.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucosfn-taskmanager",
      name: "Task Manager",
      intuition:
        "Task Manager is the control room of Windows. It shows every program that is running, how hard each one is working the machine, and lets you stop one that has frozen.",
      definition:
        "Key facts:\n" +
        "- Open it with **Ctrl + Shift + Esc**.\n" +
        "- Its purpose: monitor and manage running applications, processes and system performance, and find apps that are **degrading** (slowing down) the system.\n" +
        "- **End task** asks the OS to force a process to stop and release its memory and other resources. This is how a 'Not Responding' program is closed.\n" +
        "- **Run new task** starts a program, so Task Manager can start programs as well as end them.\n" +
        "- The **Processes** tab shows each app's CPU, memory, disk, network and GPU use, live.\n" +
        "- The **Performance** tab shows graphs for the whole machine (CPU, memory, disk, network, GPU).\n" +
        "- The **Startup** tab (**Startup apps** in Windows 11) chooses which programs open by themselves when the user signs in.\n" +
        "- **Analyze wait chain** (in the Details tab) shows what other processes a stuck program is waiting on.",
      table: {
        columns: ["Tab or button", "What it is for"],
        rows: [
          { cells: ["Processes", "Live CPU, memory, disk, network and GPU use per app"] },
          { cells: ["Performance", "Graphs for the whole machine"] },
          { cells: ["App history", "Resources each app used in the past"] },
          { cells: ["Startup apps", "Programs that start by themselves at sign-in"] },
          { cells: ["Details", "Every process, with Analyze wait chain"] },
          { cells: ["End task", "Forces a program to close and frees its resources"] },
          { cells: ["Run new task", "Starts a program from Task Manager"] },
        ],
      },
      pyqExampleId: "f1b12906-5d9e-4fe3-a6c7-c01ff139946b",
      selfCheckExample: {
        prompt:
          "A student wants a music app to stop opening by itself every time she signs in to Windows 11. Which Task Manager tab does she use? (a) Performance (b) Users (c) Startup apps (d) Services",
        steps: ["Programs that open by themselves at sign-in are switched on or off in the Startup apps tab."],
        answer: "(c) Startup apps",
      },
      practiceSet: [
        { prompt: "Which keyboard shortcut opens Task Manager directly?", answer: "Ctrl + Shift + Esc" },
        { prompt: "Which Task Manager button closes a program that is Not Responding?", answer: "End task" },
        { prompt: "Which Task Manager tab shows how much network each running app is using?", answer: "Processes" },
        { prompt: "Can Task Manager start a new program?", answer: "Yes, with Run new task" },
      ],
      traps: [
        {
          title: "Reading the Performance tab for one app's use",
          body: "The Performance tab draws graphs for the whole computer. Use by each single app, including its GPU use, is in the Processes tab.",
        },
        {
          title: "Thinking Task Manager can only end programs",
          body: "Task Manager also starts programs through Run new task, and it manages startup programs too.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucosfn-interface",
      name: "User interfaces and the Windows screen",
      intuition:
        "There are a few ways to give a computer orders: type them, click pictures, touch the screen or speak. Windows mostly uses pictures and windows, and its screen has named parts.",
      definition:
        "Key facts:\n" +
        "- A **command-based** (command line) interface needs typed commands from the keyboard: MS-DOS and Command Prompt.\n" +
        "- A **graphical user interface** (GUI) uses windows, icons, menus and a pointer.\n" +
        "- **Touch-based** and **voice-based** interfaces take touch and speech.\n" +
        "- The **taskbar** runs along the bottom of the Windows screen: the Start button, open and pinned apps, and the notification area.\n" +
        "- The **title bar** is the top strip of one window; the **scroll bar** moves the view inside a window.\n" +
        "- A window that fills the whole screen, hiding the desktop, is **full-screen** (maximised); a **minimised** window shrinks to the taskbar; a **restored** window takes part of the screen.",
      table: {
        columns: ["Term", "What it is"],
        rows: [
          { cells: ["Command-based interface", "Typed commands, as in Command Prompt"] },
          { cells: ["GUI", "Windows, icons, menus and a pointer"] },
          { cells: ["Taskbar", "Bar at the bottom showing open apps"] },
          { cells: ["Title bar", "Top strip of a window with its name"] },
          { cells: ["Maximised or full-screen", "Window covers the whole screen"] },
          { cells: ["Minimised", "Window reduced to a taskbar button"] },
        ],
      },
      pyqExampleId: "cab5adc8-16c3-4c44-aaad-bdebf013a310",
      selfCheckExample: {
        prompt:
          "Which kind of interface lets a user open programs by clicking icons with a mouse? (a) Command-based (b) Voice-based (c) Graphical user interface (d) Batch",
        steps: ["Icons, windows and a pointer make a graphical user interface."],
        answer: "(c) Graphical user interface",
      },
      practiceSet: [
        { prompt: "Which bar at the bottom of the Windows screen shows the open applications?", answer: "The taskbar" },
        { prompt: "What is a window called when it is reduced to a button on the taskbar?", answer: "Minimised" },
        { prompt: "What do the letters GUI stand for?", answer: "Graphical User Interface" },
      ],
      traps: [
        {
          title: "Putting the title bar at the bottom",
          body: "The title bar is the top strip of a single window. The bar at the bottom of the whole screen is the taskbar.",
        },
      ],
    },
  ],
};
