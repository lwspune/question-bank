import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_COS_POWER_NOTE: SubtopicNote = {
  subtopicName: "Sleep, Hibernate and Power Plans",
  title: "Sleep, Hibernate and Power Plans",
  oneLineDefinition:
    "Where Windows keeps your open work in Sleep, Hibernate and Shut Down, how much power each uses, and the settings and plans that control power.",
  whyItMatters:
    "11 questions in the RRB NTPC Undergraduate bank, 5 EASY and 6 MODERATE. Eight of them ask how Sleep, Hibernate and Shut Down differ, and one fact settles them: Sleep keeps the work in RAM, Hibernate writes it to the disk.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucospw-modes",
      name: "Where the session goes",
      intuition:
        "RAM forgets everything the moment its power stops; the disk remembers. So the question for each mode is simple: is your open work sitting in RAM, on the disk, or nowhere?",
      definition:
        "The modes:\n" +
        "- **Sleep** (standby): open work stays in **RAM**, which is kept powered with a little electricity. Resume takes seconds. It still uses some battery.\n" +
        "- **Hibernate**: the contents of RAM are written to the **hard disk** (the file hiberfil.sys) and the PC switches off fully. It uses almost no power and opens everything as it was left.\n" +
        "- **Hybrid sleep**: keeps the work in RAM and also copies it to the disk, so a power cut does not lose it.\n" +
        "- **Shut down**: closes every app and the OS and powers off. Nothing of the session is kept.\n" +
        "- **Restart**: shuts down and starts again.\n" +
        "- So **Sleep uses more power than Hibernate**, and Hibernate resumes more slowly than Sleep.",
      table: {
        columns: ["Mode", "Open work kept in", "Power used", "Resume"],
        rows: [
          { cells: ["Sleep", "RAM (kept powered)", "A little", "In seconds"] },
          { cells: ["Hibernate", "Hard disk (hiberfil.sys)", "Almost none", "Slower, same session back"] },
          { cells: ["Hybrid sleep", "RAM and the disk", "A little", "Fast, safe from a power cut"] },
          { cells: ["Shut down", "Nowhere, all closed", "None", "Full start, nothing reopened"] },
        ],
      },
      pyqExampleId: "a37f7b7e-0a16-4956-9c43-47f39bce3622",
      selfCheckExample: {
        prompt:
          "In which mode does Windows write the contents of RAM to the hard disk and then switch the computer off? (a) Sleep (b) Restart (c) Hibernate (d) Lock",
        steps: ["Writing RAM to the disk and then powering off is Hibernate."],
        answer: "(c) Hibernate",
      },
      practiceSet: [
        { prompt: "In Sleep mode, where does Windows keep the open programs?", answer: "In RAM, kept powered" },
        { prompt: "Which uses more power: Sleep or Hibernate?", answer: "Sleep" },
        { prompt: "What does Shut Down do to the open apps?", answer: "Closes them all before the PC powers off" },
        { prompt: "Which file holds the saved session in Hibernate?", answer: "hiberfil.sys" },
      ],
      traps: [
        {
          title: "Swapping RAM and disk between Sleep and Hibernate",
          body: "Sleep keeps the work in RAM; Hibernate writes it to the disk. An option that says the reverse is the planted wrong answer.",
        },
        {
          title: "Thinking Shut Down saves the session",
          body: "Shut Down closes everything. Saving the session to the disk before switching off is Hibernate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucospw-choose",
      name: "Choosing a mode from the situation",
      intuition:
        "Questions often tell a short story: a short break, a long trip, a battery that must last. Read two things from the story and the mode picks itself.",
      definition:
        "Ask two questions:\n" +
        "1. **Must the open work come back?** If no, the answer is **Shut Down** (or Restart, if it must start again).\n" +
        "2. If yes, **how long is the break, and must the battery be spared?**\n" +
        "- A few minutes, quick return: **Sleep**.\n" +
        "- Hours or days, or no power use at all: **Hibernate**.\n\n" +
        "**Speed move:** words like 'zero power', 'whole weekend' or 'turn off but keep programs open' point to Hibernate; 'few minutes' and 'resume quickly' point to Sleep.",
      authoredExample: {
        prompt:
          "Ravi closes his laptop lid for a ten-minute tea break and wants his open spreadsheet on screen the moment he is back. A week later he leaves for a five-day trip and wants the same file waiting, with the battery untouched. Which mode fits each time?",
        steps: [
          "Both times the open work must come back, so Shut Down is out.",
          "The tea break is short and needs a fast return: Sleep, which keeps the work in powered RAM.",
          "The trip is long and the battery must not drain: Hibernate, which saves the work to the disk and switches off.",
        ],
        answer: "Tea break: Sleep. Five-day trip: Hibernate.",
      },
      pyqExampleId: "3b7e3fb7-91f0-4881-a8e9-c9b2a3f5681e",
      selfCheckExample: {
        prompt:
          "A user has finished for the day, saved all files and does not need any program open next time. What should she choose? (a) Sleep (b) Hibernate (c) Shut down (d) Hybrid sleep",
        steps: [
          "Nothing needs to come back, so no mode that keeps the session is needed.",
        ],
        answer: "(c) Shut down",
      },
      practiceSet: [
        { prompt: "Which mode suits a five-minute break with a quick return to the same work?", answer: "Sleep" },
        { prompt: "Which mode keeps programs open while the computer is turned off and using no power?", answer: "Hibernate" },
        { prompt: "Does Sleep drain a laptop battery over a long break?", answer: "Yes, a little, because RAM stays powered" },
      ],
      traps: [
        {
          title: "Choosing Shut Down for zero power when the work must come back",
          body: "Shut Down does use no power, but it closes the session. When the open work must return, Hibernate gives zero power and keeps the session.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucospw-settings",
      name: "Power settings and power plans",
      intuition:
        "Windows lets you choose when the screen turns off and when the PC sleeps, and it offers plans that trade speed for battery life.",
      definition:
        "Key facts:\n" +
        "- In Windows 10, **Settings, System, Power & sleep** sets how long the PC waits before the screen goes off and before it sleeps.\n" +
        "- The **Power saver** plan saves energy mainly by **lowering the maximum processor state**: the CPU runs at a lower clock speed, so the PC is slower but cooler and lighter on the battery.\n" +
        "- **Modern Standby** (S0 low-power idle) keeps the machine able to stay connected and wake at once, like a phone. Instant-on, always-connected features need it.\n" +
        "- The older **S3 sleep** turns the network off and takes longer to wake.",
      table: {
        columns: ["Setting or plan", "What it does"],
        rows: [
          { cells: ["Power & sleep (Windows 10 Settings)", "Sets the screen-off and sleep timers"] },
          { cells: ["Power saver plan", "Lowers the maximum processor state to save energy"] },
          { cells: ["Balanced plan", "Speeds up when needed, saves power when idle"] },
          { cells: ["Modern Standby", "Stays connected and wakes instantly"] },
          { cells: ["S3 sleep", "Older sleep with the network off"] },
        ],
      },
      pyqExampleId: "7d955a7c-547d-4663-b839-cc98a19ae568",
      selfCheckExample: {
        prompt:
          "Which power state lets a Windows 11 laptop keep receiving mail while it looks asleep and wake at once? (a) Hibernate (b) Modern Standby (c) Shut down (d) S3 sleep",
        steps: ["Staying connected and waking instantly is what Modern Standby is for."],
        answer: "(b) Modern Standby",
      },
      practiceSet: [
        { prompt: "How does the Power saver plan mainly cut energy use?", answer: "It lowers the maximum processor state (CPU speed)" },
        { prompt: "Which power state is needed for Windows instant-on, always-connected features?", answer: "Modern Standby" },
        { prompt: "Does the Power saver plan make a computer faster or slower?", answer: "Slower" },
      ],
      traps: [
        {
          title: "Thinking Power saver switches off the graphics card",
          body: "The Power saver plan does not turn the GPU off. It saves energy chiefly by capping the processor's speed.",
        },
      ],
    },
  ],
};
