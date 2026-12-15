import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_IA_CRAFTS_NOTE: SubtopicNote = {
  subtopicName: "Crafts and Textiles",
  title: "Crafts and Textiles",
  oneLineDefinition:
    "India's textile crafts and their states, its metal crafts and how each is made, and the everyday crafted objects and materials UCEED shows in pictures.",
  whyItMatters:
    "This page has 9 questions, from 2015 to 2026, 7 of them EASY. They reward a designer's knowledge of how a thing is made: woven or printed, cast or forged, and which region makes it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uceia-textiles",
      name: "Textile crafts and their states",
      intuition:
        "Indian textiles are made in four ways: woven on a loom, embroidered with a needle, printed or painted on finished cloth, or tied and dyed. Knowing which way a craft works, and where it comes from, answers most questions.",
      definition:
        "- **Woven:** **Paithani** silk saris (Maharashtra); **Sambalpuri** ikat (Odisha); **Patola** double ikat (Gujarat); **Pochampally** ikat (Telangana); **Kanjeevaram** silk (Tamil Nadu); **Banarasi** brocade (Uttar Pradesh); **Khes**, a thick woven cotton (Punjab).\n" +
        "- **Embroidered:** **Phulkari**, bright silk floss in darn stitches making geometric patterns (Punjab); **Chikankari**, white thread on fine white cloth (Lucknow, Uttar Pradesh); **Kantha**, running stitch (Bengal).\n" +
        "- **Printed or painted:** **Ajrakh**, block printing in indigo and red (Kutch, Gujarat); **Kalamkari**, pen painted or block printed cloth (Andhra Pradesh).\n" +
        "- **Resist dyed:** **Bandhani**, tie and dye (Gujarat and Rajasthan).",
      table: {
        columns: ["Craft", "Technique", "State"],
        rows: [
          { cells: ["Phulkari", "Embroidery", "Punjab"] },
          { cells: ["Chikankari", "Embroidery", "Uttar Pradesh"] },
          { cells: ["Sambalpuri", "Ikat weaving", "Odisha"] },
          { cells: ["Paithani", "Silk weaving", "Maharashtra"] },
          { cells: ["Ajrakh", "Block printing", "Gujarat"] },
          { cells: ["Kalamkari", "Pen painting or block printing", "Andhra Pradesh"] },
          { cells: ["Bandhani", "Tie and dye", "Gujarat, Rajasthan"] },
        ],
      },
      selfCheckExample: {
        prompt: "A sari has its pattern dyed into the threads before weaving, so the edges of each motif look slightly blurred. Which group of crafts does this technique belong to?",
        steps: ["Dyeing the yarn before weaving, with blurred motif edges, is ikat."],
        answer: "Ikat weaving, such as Sambalpuri, Patola or Pochampally",
      },
      practiceSet: [
        { prompt: "Which state is Chikankari embroidery from?", answer: "Uttar Pradesh (Lucknow)" },
        { prompt: "Is Bandhani woven, embroidered or tie-dyed?", answer: "Tie-dyed" },
        { prompt: "Which state's Phulkari uses bright silk in darn stitches?", answer: "Punjab's" },
      ],
      pyqExampleId: "c484062f-c729-4f40-b990-aa9f5bfd11be",
      traps: [
        {
          title: "Embroidery is not weaving",
          body: "Phulkari and Chikankari are stitched onto finished cloth; Paithani and Sambalpuri are made on the loom. A question about weaving crafts excludes the embroideries.",
        },
        {
          title: "Ikat is dyed before weaving",
          body: "In ikat the yarn is tie-dyed before it goes on the loom. Bandhani ties and dyes the finished cloth instead.",
        },
        {
          title: "Chikankari is white",
          body: "Classic Chikankari is white thread on white or pale cloth. Bright multicoloured floss points to Phulkari or Kashmiri work instead.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uceia-metal-crafts",
      name: "Metal crafts and how they are made",
      intuition:
        "A metal object is either poured as liquid into a mould (cast) or worked as solid metal (hammered, bent, twisted, inlaid). The look of the object tells you which.",
      definition:
        "- **Lost wax casting:** a model is made in wax, coated in clay, then heated so the wax melts out; molten metal is poured into the hollow and the clay broken away. Each mould is used once. **Dokra** (Dhokra), the tribal brass casting of Chhattisgarh, Odisha, Jharkhand and West Bengal, and the **Chola bronzes** are made this way.\n" +
        "- **Wrought iron:** iron heated and shaped while solid. **Forging** is hammering it into shape, **bending** and **twisting** shape strips, **punching** drives marks or holes with a tool. No metal is poured.\n" +
        "- **Bidriware** (Bidar, Karnataka): silver inlaid into a blackened zinc alloy. **Thewa** (Pratapgarh, Rajasthan): gold sheet fused onto coloured glass. **Filigree** or Tarakasi (Cuttack, Odisha): fine twisted silver wire.",
      table: {
        columns: ["Craft", "How it is made"],
        rows: [
          { cells: ["Dokra", "Lost wax casting in brass"] },
          { cells: ["Bidriware", "Silver inlay on blackened metal"] },
          { cells: ["Thewa", "Gold sheet fused on glass"] },
          { cells: ["Filigree (Tarakasi)", "Fine twisted silver wire"] },
          { cells: ["Wrought iron work", "Hot iron forged, bent, twisted and punched"] },
        ],
      },
      selfCheckExample: {
        prompt: "A craftsperson melts a wax model out of a clay mould and pours molten brass into the space it leaves. What is this process called?",
        steps: ["Losing the wax model to leave a mould for molten metal is the lost wax process."],
        answer: "Lost wax casting",
      },
      practiceSet: [
        { prompt: "Which town gives Bidriware its name?", answer: "Bidar, in Karnataka" },
        { prompt: "Is a lost wax mould used once or many times?", answer: "Once: it is broken to free the casting" },
        { prompt: "What is Thewa work?", answer: "Gold sheet fused onto coloured glass (Rajasthan)" },
      ],
      pyqExampleId: "d031113e-e5dd-4fc1-adab-f8aba0f603be",
      traps: [
        {
          title: "Wax in batik is not lost wax",
          body: "Batik uses wax to keep dye off cloth. The lost wax process is metal casting.",
        },
        {
          title: "Bidri is inlay, not enamel",
          body: "Bidriware sets silver wire and sheet into grooves cut in dark metal. No coloured enamel or glass is involved; that is Thewa or meenakari.",
        },
        {
          title: "Filigree is wire",
          body: "Filigree builds a pattern from fine twisted wire with open gaps between, unlike a cast piece, which is solid metal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uceia-objects-materials",
      name: "Crafted objects and traditional materials",
      intuition:
        "Some questions show a crafted object and ask what it is for or where it comes from. Think about the material, the shape and who would use it.",
      definition:
        "- **Bamboo and cane** (Assam and the north-east): baskets, fish traps, hats and mats. A cone of bamboo strips open at both ends, pushed into shallow water, is a **fish trap**.\n" +
        "- **Ancient writing surfaces:** dried **palm leaves** (the south and east) and **birch bark** (bhurjapatra, the north and Kashmir).\n" +
        "- **Wooden toys of India:** **Channapatna** (Karnataka), lacquered and turned; **Kondapalli** (Andhra Pradesh), light painted wood.\n" +
        "- **Iconic crafts of other countries:** nested **matryoshka** dolls (Russia); the beckoning cat, **maneki-neko** (Japan); the whirling **dervish** figure (Turkey).",
      table: {
        columns: ["Object", "Where it comes from"],
        rows: [
          { cells: ["Matryoshka nesting dolls", "Russia"] },
          { cells: ["Maneki-neko beckoning cat", "Japan"] },
          { cells: ["Whirling dervish figure", "Turkey"] },
          { cells: ["Channapatna lacquered toys", "Karnataka, India"] },
          { cells: ["Bamboo fish trap", "Assam and the north-east"] },
        ],
      },
      selfCheckExample: {
        prompt: "A set of painted wooden dolls fits one inside another, each smaller than the last. Which country's craft is this?",
        steps: ["Dolls that nest inside each other are the matryoshka of Russia."],
        answer: "Russia",
      },
      practiceSet: [
        { prompt: "What was birch bark called when used for writing in ancient India?", answer: "Bhurjapatra" },
        { prompt: "Which Karnataka town is known for lacquered wooden toys?", answer: "Channapatna" },
        { prompt: "Which country does the beckoning cat figure come from?", answer: "Japan" },
      ],
      pyqExampleId: "d36c6cd6-6ad7-4ee8-a823-facc96ddeea0",
      traps: [
        {
          title: "Not every leaf was paper",
          body: "Palm leaves and birch bark were the writing surfaces. Coconut and bamboo leaves were not.",
        },
        {
          title: "Open both ends means a trap",
          body: "A container open at both ends cannot hold grain or sieve tea. Its shape tells you it is a trap.",
        },
      ],
    },
  ],
};
