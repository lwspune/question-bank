import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CHW_MEMORY_NOTE: SubtopicNote = {
  subtopicName: "Memory and Storage Devices",
  title: "Memory and Storage Devices",
  oneLineDefinition:
    "How RAM and ROM differ, why registers and cache are the fastest memory, and what secondary storage such as disks, pen drives and CDs is like.",
  whyItMatters:
    "9 questions in the RRB NTPC Undergraduate bank, all EASY. Four test RAM against ROM (volatile or not, read-write or permanent, primary memory), three ask which memory is fastest or closest to the CPU, and two ask about secondary storage.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruchwme-ramrom",
      name: "RAM and ROM",
      intuition:
        "RAM is the desk you work on: fast, and cleared the moment you leave. ROM is the printed rule book in the drawer: it never changes and is there every morning when the computer starts.",
      definition:
        "Both are **primary memory**, which the CPU reads directly.\n" +
        "- **RAM** (Random Access Memory) can be read and written. It is **volatile**: its contents are lost when the power goes off. It holds the programs and data in use now, and it is faster than ROM.\n" +
        "- **ROM** (Read Only Memory) is written at the factory and mostly only read. It is **non-volatile**: it keeps its contents without power. It holds the boot program, the BIOS and other firmware.\n" +
        "- Kinds of RAM: **SRAM** is faster and needs no refreshing, so it is used for cache; **DRAM** must be refreshed again and again and is used for main memory.\n" +
        "- Kinds of ROM: **PROM** can be written once by the user, **EPROM** is erased with ultraviolet light, **EEPROM** is erased electrically (flash memory is a kind of EEPROM).",
      table: {
        columns: ["Point", "RAM", "ROM"],
        rows: [
          { cells: ["Full name", "Random Access Memory", "Read Only Memory"] },
          { cells: ["Reading and writing", "Read and write", "Mostly read only, written at the factory"] },
          { cells: ["Without power", "Loses its data (volatile)", "Keeps its data (non-volatile)"] },
          { cells: ["Holds", "Programs and data in use", "Boot program, BIOS, firmware"] },
          { cells: ["Speed", "Faster", "Slower"] },
          { cells: ["Kinds", "SRAM (cache), DRAM (main memory)", "PROM, EPROM, EEPROM"] },
          { cells: ["Category", "Primary memory", "Primary memory"] },
        ],
      },
      pyqExampleId: "2c9387c5-978a-4e1c-b89b-76ed5583f935",
      selfCheckExample: {
        prompt:
          "Which memory loses everything stored in it as soon as the computer is switched off? (a) ROM (b) EPROM (c) RAM (d) Hard disk",
        steps: [
          "ROM and EPROM are non-volatile, and a hard disk keeps data without power.",
          "RAM is volatile.",
        ],
        answer: "(c) RAM",
      },
      practiceSet: [
        { prompt: "Which kind of ROM is erased with ultraviolet light and then written again?", answer: "EPROM" },
        { prompt: "Which kind of RAM is used to build cache memory?", answer: "SRAM" },
        { prompt: "In which memory is the computer's start-up (boot) program kept?", answer: "ROM" },
        { prompt: "Is ROM primary or secondary memory?", answer: "Primary memory" },
      ],
      traps: [
        {
          title: "Calling ROM faster because it is permanent",
          body: "Being permanent is not the same as being fast. RAM is the faster working memory; ROM is generally slower.",
        },
        {
          title: "Swapping volatile and non-volatile",
          body: "RAM is volatile (it forgets without power) and ROM is non-volatile (it remembers). An option that pairs them the other way is wrong.",
        },
        {
          title: "Filing RAM and ROM under secondary memory",
          body: "RAM and ROM are both primary memory, read directly by the CPU. Disks, pen drives and CDs are secondary storage.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruchwme-ladder",
      name: "The memory speed ladder",
      intuition:
        "The nearer a memory sits to the processor, the faster it is, the smaller it is and the more it costs for each byte. Climb down the ladder and all three reverse.",
      definition:
        "The ladder, fastest at the top:\n" +
        "- **Registers**, inside the CPU: the fastest and the smallest.\n" +
        "- **Cache**, between the CPU and RAM, in levels: **L1** is the smallest and fastest, then **L2**, then **L3**, the largest and slowest cache, often shared by all cores. Cache keeps copies of the data and instructions used most often, so the CPU does not wait for RAM.\n" +
        "- **RAM**, the main memory.\n" +
        "- **Secondary storage**: SSD, then the hard disk, then optical discs.\n" +
        "- Going down: speed falls, size grows, cost per byte falls.\n\n" +
        "**Speed move:** 'inside the CPU' and 'fastest' together point to registers. 'Close to the CPU', 'between the CPU and RAM' or 'frequently used data' point to cache. When both appear in the options and the question just says fastest, registers win.",
      formula: {
        label: "Speed order, fastest first",
        latex:
          "\\text{Registers} > \\text{L1} > \\text{L2} > \\text{L3 cache} > \\text{RAM} > \\text{SSD} > \\text{Hard disk} > \\text{Optical disc}",
      },
      authoredExample: {
        prompt:
          "Arrange RAM, a hard disk, L2 cache and a CPU register from slowest to fastest, and say which of the four holds the most data.",
        steps: [
          "A register is inside the CPU, so it is the fastest.",
          "L2 cache comes next, then RAM, and the hard disk is the slowest.",
          "Slowest to fastest: hard disk, RAM, L2 cache, register.",
          "Size runs the other way, so the hard disk holds the most.",
        ],
        answer: "Hard disk, RAM, L2 cache, register; the hard disk holds the most",
      },
      pyqExampleId: "ea3de675-692d-40e4-904d-dbf01c77b4c0",
      selfCheckExample: {
        prompt: "Which level of cache is the smallest and the fastest? (a) L1 (b) L2 (c) L3 (d) All three are the same",
        steps: ["Cache levels slow down and grow as the number rises, so L1 is the smallest and fastest."],
        answer: "(a) L1",
      },
      practiceSet: [
        { prompt: "Which memory keeps copies of frequently used data between the CPU and RAM?", answer: "Cache memory" },
        { prompt: "Which is slower: L3 cache or a CPU register?", answer: "L3 cache" },
        { prompt: "As memory gets farther from the CPU, does its cost per byte rise or fall?", answer: "It falls" },
        { prompt: "Which is faster: an SSD or a hard disk?", answer: "An SSD" },
      ],
      traps: [
        {
          title: "Picking cache when registers are on offer",
          body: "Registers are faster than every level of cache. Cache is the answer for 'fastest' only when registers are not among the options, or when the question says the memory sits between the CPU and RAM.",
        },
        {
          title: "Thinking bigger memory is faster",
          body: "Size and speed run opposite ways. The hard disk is the largest store and the slowest; registers are the smallest and the fastest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruchwme-storage",
      name: "Secondary storage and discs",
      intuition:
        "Secondary storage is the cupboard of the computer: big, cheap and slow, and it keeps everything when the power is off. Work is taken out of it into RAM before the CPU uses it.",
      definition:
        "Secondary memory is **non-volatile**, much **larger** and **cheaper per byte** than primary memory, but **slower**, and the CPU does not read it directly: programs are first loaded into RAM.\n" +
        "- **Magnetic:** hard disk, magnetic tape.\n" +
        "- **Optical** (read by a laser): CD, DVD, Blu-ray.\n" +
        "- **Flash** (solid state, no moving parts): SSD, pen drive, memory card.\n" +
        "- The letters after a disc name tell what you can do: **ROM** read only, **R** recordable once, **RW** rewritable many times. So CD-RW is Compact Disc ReWritable.",
      table: {
        columns: ["Medium", "Kind", "Typical capacity", "Note"],
        rows: [
          { cells: ["Hard disk", "Magnetic", "Hundreds of GB to several TB", "Spinning platters read by a head"] },
          { cells: ["SSD", "Flash", "Hundreds of GB to several TB", "No moving parts, faster than a hard disk"] },
          { cells: ["Pen drive", "Flash", "A few GB to hundreds of GB", "Plugs into a USB port"] },
          { cells: ["CD", "Optical", "About 700 MB", "CD-ROM read only, CD-R once, CD-RW many times"] },
          { cells: ["DVD", "Optical", "4.7 GB on one layer", "DVD-RW can be rewritten"] },
          { cells: ["Blu-ray", "Optical", "25 GB on one layer", "Read with a blue-violet laser"] },
          { cells: ["Magnetic tape", "Magnetic", "Very large", "Read in order, used for backups"] },
        ],
      },
      pyqExampleId: "4071b298-c980-4656-99b9-58b7a2ca1122",
      selfCheckExample: {
        prompt:
          "A disc can be written only once and then read any number of times. Which format is it? (a) CD-ROM (b) CD-R (c) CD-RW (d) DVD-RW",
        steps: [
          "CD-ROM cannot be written by the user, and the RW formats can be rewritten.",
          "R means recordable once.",
        ],
        answer: "(b) CD-R",
      },
      practiceSet: [
        { prompt: "What does RW mean in DVD-RW?", answer: "ReWritable" },
        { prompt: "Is a pen drive magnetic, optical or flash storage?", answer: "Flash storage" },
        { prompt: "About how much data does a standard CD hold?", answer: "About 700 MB" },
        { prompt: "Does the CPU run a program straight from the hard disk?", answer: "No. The program is loaded into RAM first" },
      ],
      traps: [
        {
          title: "Thinking secondary memory is faster because it is bigger",
          body: "Secondary storage holds far more but is slower than RAM. Large and slow go together.",
        },
        {
          title: "Reading CD-R as rewritable",
          body: "R means recordable once. Only the RW formats can be erased and written again.",
        },
        {
          title: "Calling an SSD magnetic",
          body: "An SSD stores data in flash chips with no moving parts. The hard disk and magnetic tape are the magnetic ones.",
        },
      ],
    },
  ],
};
