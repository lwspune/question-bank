import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_COS_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "Operating System Functions",
  title: "Operating System Functions",
  oneLineDefinition:
    "What an operating system manages, how the computer boots, the power modes from Sleep to Restart, and the Windows tools that show and control what is running.",
  whyItMatters:
    "16 questions in the RRB NTPC Graduate bank, 14 EASY and 2 MODERATE. Four ask about Task Manager and three about another Windows tool, so knowing which tool does what is the surest set of marks here.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbcosfu-role",
      name: "What the operating system does",
      intuition:
        "The operating system is the manager between the hardware and every program. It decides which program gets the processor, how much memory each one gets, where files go and which device does what.",
      definition:
        "Core facts:\n" +
        "- The operating system manages **memory, processes (programs that are running), files and devices**, so it is called the computer's **resource manager**.\n" +
        "- The **kernel** is the core of the operating system: it handles memory management, process scheduling and the link to the hardware.\n" +
        "- **Booting:** at power-on the BIOS runs a self-test (POST), then its bootstrap loader finds the operating system on the disk and loads it into RAM.\n" +
        "- RAM is where the operating system is loaded; the BIOS is what loads it.\n" +
        "- Windows versions in order: Windows 7, Windows 8, Windows 10, Windows 11 (released in 2021). There is no Windows 18.",
      table: {
        columns: ["Part or step", "What it does"],
        rows: [
          { cells: ["Operating system", "Manages memory, processes, files and devices"] },
          { cells: ["Kernel", "Core of the OS: memory and process scheduling"] },
          { cells: ["BIOS", "Runs the self-test and loads the OS at start-up"] },
          { cells: ["POST (power-on self-test)", "Checks the hardware before the OS loads"] },
          { cells: ["RAM", "Holds the OS and running programs while the computer is on"] },
          { cells: ["Service Control Manager", "Starts and stops Windows services"] },
          { cells: ["Task Scheduler", "Runs a job at a time the user sets"] },
        ],
      },
      pyqExampleId: "345c2dce-0fdd-4542-b952-fb5fc99adfcc",
      selfCheckExample: {
        prompt:
          "During start-up, which program checks the hardware and then copies the operating system into memory? (a) RAM (b) BIOS (c) MS Word (d) Recycle Bin",
        steps: [
          "RAM is the memory the operating system is copied into, so it cannot be the program doing the copying.",
          "The self-test and the loading are both done by the BIOS.",
        ],
        answer: "(b) BIOS",
      },
      practiceSet: [
        { prompt: "What does POST stand for?", answer: "Power-on self-test" },
        { prompt: "Why is the operating system called a resource manager?", answer: "It shares the processor, memory, storage and devices among programs" },
        { prompt: "Which Windows component starts and stops services?", answer: "The Service Control Manager" },
      ],
      traps: [
        {
          title: "Choosing RAM as the loader",
          body: "RAM is the place the operating system is copied into at start-up. The program that does the copying is in the BIOS.",
        },
        {
          title: "Calling the operating system an application",
          body: "Watching videos, browsing and data entry are jobs of applications. The operating system is system software that manages the machine those applications run on.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcosfu-power",
      name: "Power modes: Sleep, Hibernate, Restart",
      intuition:
        "The power modes differ in two things: where your open work is kept and how much power is drawn. Sleep keeps the work in RAM and sips power; Hibernate writes it to the disk and switches off; Restart and Shut down close everything.",
      definition:
        "The modes:\n" +
        "- **Sleep** (called **Standby** in older Windows): open work stays in RAM, almost everything else powers down, and the computer wakes in seconds when the user moves the mouse, presses a key or presses the power button.\n" +
        "- **Hibernate:** open work is saved from RAM to the hard disk and the computer turns off, so it uses the least power of the saving modes; the work comes back at the next start.\n" +
        "- **Restart (reboot):** the computer shuts down and starts again on its own, reloading the operating system.\n" +
        "- **Shut down:** everything closes and the power goes off until the user starts it again.\n" +
        "Reading the stem: a question about the session staying open and live (in memory) wants Sleep; a question about the least power of all wants Hibernate.",
      table: {
        columns: ["Mode", "Open work kept in", "Power drawn"],
        rows: [
          { cells: ["Active (on)", "RAM", "Full"] },
          { cells: ["Sleep (Standby)", "RAM", "Very little"] },
          { cells: ["Hibernate", "Hard disk", "Least of the saving modes"] },
          { cells: ["Shut down", "Not kept", "None"] },
          { cells: ["Restart", "Not kept", "Off for a moment, then full"] },
        ],
      },
      pyqExampleId: "4831ee3a-7248-469f-85c2-57cba81b86fd",
      selfCheckExample: {
        prompt:
          "In which mode does a laptop save the open work to its hard disk and then switch itself off? (a) Sleep (b) Restart (c) Hibernate (d) Active",
        steps: [
          "Sleep keeps work in RAM, not on the disk.",
          "Restart closes the work. Writing it to the disk before switching off is Hibernate.",
        ],
        answer: "(c) Hibernate",
      },
      practiceSet: [
        { prompt: "Which power mode uses the least power while still bringing your open work back later?", answer: "Hibernate" },
        { prompt: "What does restarting a computer do?", answer: "Turns it off and on again automatically, reloading the OS" },
        { prompt: "What was Sleep mode called in older versions of Windows?", answer: "Standby" },
        { prompt: "Where does Sleep mode keep the open work?", answer: "In RAM" },
      ],
      traps: [
        {
          title: "Treating Sleep and Standby as two modes",
          body: "Standby is the older Windows name for Sleep. Both keep the work in RAM on low power.",
        },
        {
          title: "Thinking Hibernate keeps the work in RAM",
          body: "Hibernate copies the work to the hard disk and then cuts the power. That is why it draws less than Sleep but takes longer to resume.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcosfu-tools",
      name: "Task Manager and other Windows tools",
      intuition:
        "Windows gives each job its own tool. Task Manager is the live view of what is running; Control Panel changes settings and removes programs; the Taskbar is the strip that gets you to apps fast.",
      definition:
        "Tool by tool:\n" +
        "- **Task Manager** (Ctrl + Shift + Esc) shows running apps and processes and live use of the processor, memory, disk and network.\n" +
        "- Its **Performance** tab draws the usage graphs, including total processor use across all cores; **Details** lists every process and lets you set a process's priority; **Startup** lists programs that start with Windows; **Users** shows who is signed in.\n" +
        "- **MSConfig** (System Configuration) has Services and Startup tabs for what runs when Windows starts.\n" +
        "- **Control Panel** (Programs and Features) installs, removes or changes software.\n" +
        "- **Taskbar** holds the Start button, pinned and running apps and the quick settings area.",
      table: {
        columns: ["Tool or tab", "What it is for"],
        rows: [
          { cells: ["Task Manager", "Live view of running programs and system use"] },
          { cells: ["Performance tab", "Graphs of processor, memory, disk and network use"] },
          { cells: ["Details tab", "Every process; right-click to set priority"] },
          { cells: ["Startup tab", "Programs that start with Windows"] },
          { cells: ["Users tab", "Accounts signed in now"] },
          { cells: ["MSConfig", "Services and Startup settings for boot"] },
          { cells: ["Control Panel", "Install, remove or change software and settings"] },
          { cells: ["Taskbar", "Quick access to apps and system settings"] },
        ],
      },
      pyqExampleId: "576b3a52-b38c-4bf2-8e81-6fbfe303fa81",
      selfCheckExample: {
        prompt:
          "A program has frozen and you want to end it. Which Windows tool shows every running program and lets you close one? (a) Recycle Bin (b) Task Manager (c) Desktop wallpaper (d) Paint",
        steps: [
          "The tool must show what is running right now.",
          "That live list is in Task Manager, which can end a task.",
        ],
        answer: "(b) Task Manager",
      },
      practiceSet: [
        { prompt: "Which Task Manager tab shows the graphs of processor and memory use?", answer: "Performance" },
        { prompt: "Which Task Manager tab lists the programs that start with Windows?", answer: "Startup" },
        { prompt: "Which Windows tool has Services and Startup tabs for boot settings?", answer: "MSConfig (System Configuration)" },
        { prompt: "Which Windows component is used to remove an installed program?", answer: "Control Panel (Programs and Features)" },
      ],
      traps: [
        {
          title: "Looking for live activity in Settings",
          body: "The Settings app changes options but gives no live list of running processes. Real-time activity is watched in Task Manager.",
        },
        {
          title: "Mixing up the Performance and Details tabs",
          body: "Performance draws graphs for the whole system. Details lists the processes one by one, and that is where priority is set.",
        },
      ],
    },
  ],
};
