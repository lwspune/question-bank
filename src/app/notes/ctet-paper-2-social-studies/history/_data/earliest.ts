import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_EARLIEST_NOTE: SubtopicNote = {
  subtopicName: "Earliest Societies, First Farmers and First Cities",
  title: "Earliest Societies, First Farmers and First Cities",
  oneLineDefinition:
    "People in the subcontinent first lived by hunting and gathering with stone tools, then settled as farmers and herders at sites such as Mehrgarh and Burzahom, and about 4700 years ago built the Harappan cities.",
  whyItMatters:
    "6 questions: one each from the August 2023, January 2024 and 1 March 2026 papers, one from 14 December 2024 and two from 15 December 2024. The papers ask which Palaeolithic site had limestone tools, how Neolithic sites differ from Palaeolithic ones, what was found at Mehrgarh, where wheat and barley were first grown, which crop or animal bone belongs to which site, and the metal the Harappans worked.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhiea-stone-age",
      name: "Stone Age sites and the change to farming",
      intuition:
        "For most of human history people moved with the seasons, following animals and plants. Farming made them stay in one place, and that changed what they left behind.",
      definition:
        "- **Hunter-gatherers** lived in the **Palaeolithic** (Old Stone Age) period, from about two million years ago to about 12,000 years ago. They used tools of **stone, wood and bone**. Sites: **Bhimbetka** (caves and rock shelters with paintings) and **Hunsgi** (tools of local **limestone**; a **factory site** where tools were made). Traces of **ash** in the **Kurnool caves** show that people used **fire**.\n" +
        "- The **Mesolithic** (Middle Stone Age) followed, with tiny stone tools called **microliths**.\n" +
        "- The **Neolithic** (New Stone Age) began about 10,000 years ago, with **farming and herding**. Neolithic sites show: **polished stone tools**, **mortars and pestles** for grinding grain, **pots** for cooking and storing food, and **cloth woven** from materials such as cotton. People built houses and lived in one place.\n" +
        "- **Stone tools are not new in the Neolithic**: they were used from the Palaeolithic. What is new is polishing them, and farming.\n" +
        "- At **Burzahom** (Kashmir) people built **pit houses**, dug into the ground, and **dogs** were sometimes buried with their masters.",
      table: {
        columns: ["Site", "Where", "What was found"],
        rows: [
          { cells: ["Bhimbetka", "Madhya Pradesh", "Caves and rock shelters with paintings"] },
          { cells: ["Hunsgi", "Karnataka", "Palaeolithic tools of local limestone; a factory site"] },
          { cells: ["Kurnool caves", "Andhra Pradesh", "Traces of ash: people used fire"] },
          { cells: ["Burzahom", "Kashmir", "Pit houses; wheat and lentil; bones of dogs, cattle, sheep and goats"] },
          { cells: ["Koldihwa", "Uttar Pradesh", "Rice; fragmentary animal bones"] },
          { cells: ["Chirand", "Bihar", "Wheat, green gram and barley; buffalo and ox"] },
          { cells: ["Paiyampalli", "South India", "Black gram and millet; cattle, sheep and pig"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two sites are dug. Site X has only chipped stone tools and animal bones. Site Y has polished stone tools, a grinding stone, broken cooking pots and charred grain. Which site is Neolithic, and which clue alone does NOT prove it?",
        steps: [
          "Grinding stones, pots and grain point to farming and settled life, so Site Y is Neolithic.",
          "Stone tools are found at both sites: they were used from the Palaeolithic, so stone tools alone prove nothing.",
        ],
        answer: "Site Y is Neolithic; the mere presence of stone tools does not prove it",
      },
      practiceSet: [
        { prompt: "What are tiny stone tools of the Middle Stone Age called?", answer: "Microliths" },
        { prompt: "Which site in Kashmir had pit houses?", answer: "Burzahom" },
        { prompt: "What do traces of ash in the Kurnool caves show?", answer: "That people there used fire" },
        { prompt: "Name two objects found at Neolithic sites but not at Palaeolithic ones.", answer: "Any two of: polished stone tools, mortars and pestles, pots, woven cloth." },
      ],
      pyqExampleId: "65f4a078-5a98-4ee3-9f87-e6cd070369ba",
      traps: [
        {
          title: "Stone tools do not mark the Neolithic",
          body: "When asked how Neolithic sites differ from Palaeolithic ones, leave out 'use of stone tools began'. Stone tools are older. Grinding, pots and weaving are the differences.",
        },
        {
          title: "Match the crop to the site, one at a time",
          body: "In a site-matching item, fix the surest pair first (dog bones: Burzahom), then the crops: green gram at Chirand, black gram at Paiyampalli, rice and broken animal bones at Koldihwa.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhiea-farmers-cities",
      name: "Mehrgarh and the Harappan cities",
      intuition:
        "First a village where people learnt to grow wheat and keep goats; a few thousand years later, planned cities with drains, a great bath and workshops for metal and beads.",
      definition:
        "- The earliest evidence of growing **wheat and barley** in the subcontinent comes from the **Sulaiman and Kirthar hills** in the north-west, about 8000 years ago.\n" +
        "- **Mehrgarh** (near the Bolan Pass, in present-day Pakistan) is one of the places where people learnt to grow **barley and wheat** and to rear **sheep and goats** for the first time. Bones of **wild animals** such as deer and pig were found there, and later bones of sheep and goat. Houses were **square or rectangular**, some with several rooms.\n" +
        "- The **Harappan cities** are about **4700 years old**: Harappa, Mohenjodaro, Kalibangan, Lothal and Dholavira, among others. Many were divided into a smaller, higher **citadel** and a larger, lower town. Houses had covered **drains**, and Mohenjodaro had the **Great Bath**.\n" +
        "- The Harappans used **copper and bronze** for tools, weapons, ornaments and vessels, and gold and silver for ornaments. Bronze is copper mixed with tin. They did **not** know iron.\n" +
        "- Copper probably came from present-day **Rajasthan** and Oman; tin from present-day Afghanistan and Iran.",
      table: {
        columns: ["Place", "Remember it for"],
        rows: [
          { cells: ["Sulaiman and Kirthar hills", "Earliest wheat and barley, about 8000 years ago"] },
          {
            cells: ["Mehrgarh", "First wheat and barley, sheep and goats; square or rectangular houses"],
            pyqExampleId: "23c4988f-acd9-48a3-9d9f-35977de2c419",
            noteAmber: "Paper II, 15 December 2024: Mehrgarh grew wheat and barley, not rice and maize.",
          },
          { cells: ["Mohenjodaro", "The Great Bath"] },
          { cells: ["Kalibangan and Lothal", "Fire altars"] },
          { cells: ["Lothal", "Making objects of stone, shell and metal"] },
          { cells: ["Dholavira", "A city in three parts, with large stone walls"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A chart says: 'Harappan craftspeople made tools of iron and bronze.' Which word is wrong, and what should it be?",
        steps: [
          "The Harappans worked copper and bronze, and also gold and silver.",
          "Iron was not known to them.",
        ],
        answer: "Iron is wrong; it should be copper",
      },
      practiceSet: [
        { prompt: "Near which pass does Mehrgarh lie?", answer: "The Bolan Pass" },
        { prompt: "Which Harappan city had the Great Bath?", answer: "Mohenjodaro" },
        { prompt: "Bronze is copper mixed with which metal?", answer: "Tin" },
        { prompt: "About how old are the Harappan cities?", answer: "About 4700 years old" },
      ],
      pyqExampleId: "724d8e67-723d-4bf0-95c6-cd53957602fa",
      traps: [
        {
          title: "Wheat and barley, not rice and maize",
          body: "Mehrgarh and the Sulaiman and Kirthar hills are known for wheat and barley. Maize came to India only much later, from the Americas.",
        },
        {
          title: "No iron at Harappa",
          body: "An option naming iron for the Harappans is wrong. Their metal craft rested on copper, with bronze made from it.",
        },
      ],
    },
  ],
};
