import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AN_PREHISTORY_NOTE: SubtopicNote = {
  subtopicName: "Prehistory and the Indus Civilisation",
  title: "Prehistory and the Indus Civilisation",
  oneLineDefinition:
    "Mesolithic and Copper Age sites in Maharashtra, Rajasthan and Madhya Pradesh, the Iron Age in the south, and the Indus civilisation's seals, animals and excavators.",
  whyItMatters:
    "Seven questions in the bank. Two are about the Stone Age and Copper Age sites of Maharashtra, and one matches Indus cities with the men who dug them. Learn each site with its state and each city with its excavator.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsanpr-stone",
      name: "Stone Age and Copper Age sites",
      intuition:
        "MPSC asks prehistory through sites: which state a Mesolithic (मध्याश्म युग) or Copper Age (ताम्रपाषाण युग) site is in, and which region skipped the Copper Age altogether.",
      definition:
        "- Copper Age sites in **Maharashtra**: **Jorwe**, **Nevasa**, **Daimabad**, **Chandoli**, **Songaon**, **Inamgaon**, **Prakashe**, **Nashik**.\n" +
        "- In **Rajasthan**: **Ahar** and **Gilund**. In **Madhya Pradesh**: **Malwa**, **Kayatha**, **Eran**.\n" +
        "- **Bagor** (Bhilwara, Rajasthan) is a large **Mesolithic** site. **Adamgarh** is in Madhya Pradesh and **Chopani-Mando** in Uttar Pradesh.\n" +
        "- **Patne** (Jalgaon), **Hatkhamba** (Ratnagiri) and **Inamgaon** (Pune) were all studied for Stone Age and Copper Age settlement in Maharashtra.\n" +
        "- In **South India** the **Iron Age** (लोह युग) followed the **Stone Age** directly: there was **no Copper Age** in between.",
      table: {
        columns: ["Site or region", "Fact"],
        rows: [
          { cells: ["Jorwe, Nevasa, Daimabad, Inamgaon", "Copper Age, Maharashtra"], pyqExampleId: "0792563a-0d02-425b-9602-43dcbbc73fb1" },
          { cells: ["Ahar, Gilund", "Copper Age, Rajasthan"], pyqExampleId: "0792563a-0d02-425b-9602-43dcbbc73fb1" },
          { cells: ["Bagor", "Large Mesolithic site, Rajasthan"], pyqExampleId: "4410fb21-45ac-4671-9293-06daa95164b2" },
          { cells: ["South India", "Iron Age straight after the Stone Age"], pyqExampleId: "587fa066-3d50-4c4b-8c24-30d7537664e6" },
        ],
      },
      pyqExampleId: "0792563a-0d02-425b-9602-43dcbbc73fb1",
      selfCheckExample: {
        prompt: "Of Adamgarh, Bagor and Chopani-Mando, which is in Rajasthan?",
        steps: [
          "Adamgarh is a rock-shelter site in Madhya Pradesh.",
          "Chopani-Mando is in the Belan valley of Uttar Pradesh, which leaves Bagor in Bhilwara district.",
        ],
        answer: "Bagor.",
      },
      practiceSet: [
        { prompt: "Name two Copper Age sites in Rajasthan.", answer: "Ahar and Gilund" },
        { prompt: "In which part of India did the Iron Age follow the Stone Age with no Copper Age between?", answer: "South India" },
        { prompt: "In which district of Maharashtra is Inamgaon?", answer: "Pune" },
      ],
      traps: [
        {
          title: "Adamgarh is Madhya Pradesh",
          body: "**Adamgarh** and **Chopani-Mando** are Mesolithic sites too, but in **Madhya Pradesh** and **Uttar Pradesh**. The large Rajasthan site is **Bagor**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsanpr-indus",
      name: "The Indus civilisation",
      intuition:
        "For the Indus (Sindhu) civilisation (सिंधू संस्कृती), MPSC asks what its seals were made of, which animal is in doubt, and who dug each city.",
      definition:
        "- Indus **seals** were cut mostly from **steatite**, a soft stone. Haematite, magnetite and limonite are iron ores.\n" +
        "- The **dog** was clearly domesticated; whether the **horse** was is **doubtful**.\n" +
        "- Excavators: **Harappa**, **Daya Ram Sahni**; **Mohenjodaro**, **R. D. Banerji**; **Chanhudaro**, **N. G. Majumdar**; **Lothal**, **S. R. Rao**.",
      table: {
        columns: ["City", "Excavated by"],
        rows: [
          { cells: ["Harappa", "Daya Ram Sahni"], pyqExampleId: "dc418775-fd8d-4c32-ba8b-3c3a4dc24455" },
          { cells: ["Mohenjodaro", "Rakhaldas Banerji"], pyqExampleId: "dc418775-fd8d-4c32-ba8b-3c3a4dc24455" },
          { cells: ["Chanhudaro", "N. G. (Gopal) Majumdar"] },
          { cells: ["Lothal", "S. R. (Ranganath) Rao"] },
        ],
      },
      pyqExampleId: "dc418775-fd8d-4c32-ba8b-3c3a4dc24455",
      selfCheckExample: {
        prompt: "Why are Indus seals said to be made of a soft stone, and which stone was it?",
        steps: [
          "The seals carry fine animal figures and script cut into the surface, which needs a stone easy to carve.",
          "Most were carved from steatite and then hardened by heating.",
        ],
        answer: "Steatite.",
      },
      practiceSet: [
        { prompt: "Which animal's domestication by the Indus people is still in doubt?", answer: "The horse" },
        { prompt: "Who excavated Mohenjodaro?", answer: "Rakhaldas (R. D.) Banerji" },
        { prompt: "Who excavated Lothal?", answer: "S. R. Rao" },
      ],
      traps: [
        {
          title: "Sahni is Harappa, Banerji is Mohenjodaro",
          body: "The two pioneers are swapped in the options. **Daya Ram Sahni** dug **Harappa**; **R. D. Banerji** dug **Mohenjodaro**.",
        },
      ],
    },
  ],
};
