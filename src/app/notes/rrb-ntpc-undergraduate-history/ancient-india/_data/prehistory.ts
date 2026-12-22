import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HAN_PREHISTORY_NOTE: SubtopicNote = {
  subtopicName: "Prehistory, Stone Age and Rock Art",
  title: "Prehistory, Stone Age and Rock Art",
  oneLineDefinition:
    "The Stone Ages in their order, the tool and the human that mark each one, and the Indian sites where the oldest tools and the rock paintings were found.",
  whyItMatters:
    "Seven questions in the bank, four of them MODERATE and one HARD, so only two are EASY. Three of the seven are about the Mesolithic alone, and two more are about Bhimbetka, so two facts carry most of the marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhanpr-ages",
      name: "The Stone Ages in order",
      intuition:
        "Each age is named by how its stone tools were made, and the tools get smaller and finer as time goes on: big hand axes first, then flakes, then blades, then tiny microliths, then polished axes with farming.",
      definition:
        "The prehistoric ages, oldest first:\n" +
        "- **Palaeolithic** (Old Stone Age), split into Lower, Middle and Upper. People hunted and gathered and moved with the seasons.\n" +
        "- **Mesolithic** (Middle Stone Age), from about 10,000 years ago. It is the **bridge** between the Palaeolithic and the Neolithic.\n" +
        "- **Neolithic** (New Stone Age): **polished stone axes**, farming, pottery and settled villages.\n" +
        "- **Chalcolithic** (copper and stone) came next, and then the Bronze and Iron Ages.\n\n" +
        "The mark of the Mesolithic is the **microlith**: a tiny blade or point of stone, fixed in a row on a wooden or bone handle to make an arrow, a spear or a sickle. The **bow and arrow** and the first tools for grinding wild plants belong here too.\n\n" +
        "**Speed move:** match the tool to the age before you read the options. Hand axe means Lower Palaeolithic, microlith means Mesolithic, polished axe means Neolithic, iron means much later.",
      table: {
        columns: ["Age", "Tools", "Human or way of life"],
        rows: [
          { cells: ["Lower Palaeolithic", "Hand axes and cleavers (the Acheulian tradition)", "Homo erectus"] },
          { cells: ["Middle Palaeolithic", "Tools made on flakes: scrapers and points", "Neanderthals in Europe and West Asia"] },
          {
            cells: ["Upper Palaeolithic", "Long blades, burins and bone tools; the first cave art", "Anatomically modern Homo sapiens"],
            pyqExampleId: "80890fd5-62de-45ee-aea1-56b6b11e7496",
          },
          {
            cells: ["Mesolithic", "Microliths in composite tools; bow and arrow", "Hunters who began to keep animals"],
            pyqExampleId: "2bbeabdf-330e-4316-9a8c-f58d63c0c20c",
          },
          { cells: ["Neolithic", "Polished stone axes; pottery", "Farmers in settled villages"] },
        ],
      },
      pyqExampleId: "e5ce77c4-8ef7-4ecb-a2d8-14e3faa2921b",
      selfCheckExample: {
        prompt: "A site has polished stone axes, pots and the remains of wheat. To which age does it belong, and which age came just before it?",
        steps: [
          "Polished axes with farming and pottery are the marks of the Neolithic.",
          "The age just before the Neolithic is the Mesolithic, the age of microliths.",
        ],
        answer: "Neolithic; the Mesolithic came just before it.",
      },
      practiceSet: [
        { prompt: "Which prehistoric age is known for microliths?", answer: "The Mesolithic" },
        { prompt: "Which human is linked with the Upper Palaeolithic?", answer: "Anatomically modern Homo sapiens" },
        { prompt: "Which tool marks the Lower Palaeolithic?", answer: "The hand axe (with the cleaver)" },
        { prompt: "In which age did people first make polished stone axes and farm?", answer: "The Neolithic" },
        { prompt: "Which weapon first appears with the microliths of the Mesolithic?", answer: "The bow and arrow" },
      ],
      traps: [
        {
          title: "Polished axes are not Mesolithic",
          body: "An option that pairs the Mesolithic with polished axes and farming villages describes the Neolithic. The Mesolithic is microliths and the bow and arrow.",
        },
        {
          title: "Microliths are small, not heavy",
          body: "Heavy flake tools and hand axes are Palaeolithic. A microlith is only a few centimetres long and was used fixed in a handle.",
        },
        {
          title: "The Mesolithic sits in the middle",
          body: "It comes after the Palaeolithic and before the Neolithic. It is not the step between the Neolithic and the Chalcolithic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhanpr-sites",
      name: "Prehistoric sites of India",
      intuition:
        "A handful of sites answer almost every site question. Learn each one with the single thing it is famous for, and the state it is in.",
      definition:
        "- **Attirampakkam** (near Chennai, Tamil Nadu): Acheulian stone tools about **1.5 million years** old, the **earliest stone tools** found in India.\n" +
        "- **Hunsgi valley** (Karnataka): a Lower Palaeolithic site, younger than Attirampakkam.\n" +
        "- **Bhimbetka** (Raisen district, Madhya Pradesh): rock shelters with **paintings from the Mesolithic to the historic period**. Its digs show layer after layer of living: Acheulian, Middle and Upper Palaeolithic, then Mesolithic. A UNESCO World Heritage Site, found by V. S. Wakankar.\n" +
        "- **Bagor** (Rajasthan) and **Adamgarh** (Madhya Pradesh): Mesolithic sites with early signs of keeping animals.\n" +
        "- **Mehrgarh** (Baluchistan): the earliest farming village of the subcontinent, Neolithic.\n" +
        "- **Burzahom** (Kashmir): Neolithic pit houses, and dogs buried with their owners.",
      table: {
        columns: ["Site", "State or region", "Known for"],
        rows: [
          {
            cells: ["Attirampakkam", "Tamil Nadu", "Earliest stone tools in India (about 1.5 million years)"],
            pyqExampleId: "ff0a3743-21ef-4035-ab94-c24b78005657",
          },
          {
            cells: ["Bhimbetka", "Madhya Pradesh", "Rock paintings, Mesolithic to historic; Palaeolithic to Mesolithic layers"],
            pyqExampleId: "f2209823-b325-4541-bd88-7525c7a42fe3",
          },
          { cells: ["Bagor and Adamgarh", "Rajasthan; Madhya Pradesh", "Mesolithic, early keeping of animals"] },
          { cells: ["Mehrgarh", "Baluchistan", "Earliest farming village, Neolithic"] },
          { cells: ["Burzahom", "Kashmir", "Neolithic pit houses; dogs buried with owners"] },
        ],
      },
      pyqExampleId: "c654463f-867c-46ae-a7be-34b2d5d489ad",
      selfCheckExample: {
        prompt: "A question asks for the site of the earliest farming village of the subcontinent. Which site is it, and where is it?",
        steps: [
          "Farming with settled houses is Neolithic.",
          "The earliest Neolithic farming village of the subcontinent is Mehrgarh.",
          "Mehrgarh is in Baluchistan, now in Pakistan.",
        ],
        answer: "Mehrgarh, in Baluchistan.",
      },
      practiceSet: [
        { prompt: "Where have the earliest stone tools in India been found?", answer: "Attirampakkam, near Chennai" },
        { prompt: "In which state are the Bhimbetka rock shelters?", answer: "Madhya Pradesh" },
        { prompt: "Which Neolithic site in Kashmir is known for pit houses?", answer: "Burzahom" },
        { prompt: "Who found the Bhimbetka rock shelters?", answer: "V. S. Wakankar" },
      ],
      traps: [
        {
          title: "Old monument is not prehistoric",
          body: "Hampi, Nalanda and Pattadakal are famous sites, but from the historic period. For prehistoric paintings the answer is Bhimbetka.",
        },
        {
          title: "Mehrgarh is the first farm, not the first tool",
          body: "Mehrgarh is the earliest farming village. The earliest stone tools in India are from Attirampakkam in Tamil Nadu.",
        },
      ],
    },
  ],
};
