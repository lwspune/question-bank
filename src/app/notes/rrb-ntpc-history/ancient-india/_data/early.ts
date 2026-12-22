import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HAN_EARLY_NOTE: SubtopicNote = {
  subtopicName: "Prehistory and Harappan Civilisation",
  title: "Prehistory and Harappan Civilisation",
  oneLineDefinition:
    "The phases of the Stone Age with their tools and sites, the copper-using cultures of Rajasthan and Malwa, and the Harappan towns: their sites, their plan, their crafts and where their raw materials came from.",
  whyItMatters:
    "This page holds 19 questions, the most of any page in the chapter, and 13 of them are EASY. Fourteen are on the Harappans alone: a site and what it is known for, a part of the town plan, or the region a metal came from. The other five name a Stone Age site or tool and ask for its phase or state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhanea-stone",
      name: "Stone Age phases and copper-using cultures",
      intuition:
        "Each phase of the Stone Age is known by its tool. Big stone tools came first, then flakes, then blades, then tiny microliths, then polished stone with farming. Learn the tool and you can place any site in its phase.",
      definition:
        "The phases, oldest first:\n" +
        "- **Lower Palaeolithic**: large **hand axes and cleavers** made by chipping a stone core.\n" +
        "- **Middle Palaeolithic**: **flake tools**. The flakes were struck from a core shaped in advance, the **Levallois technique**. Nevasa in Maharashtra is a key site.\n" +
        "- **Upper Palaeolithic**: long **blades and burins**.\n" +
        "- **Mesolithic**: **microliths**, tiny stone blades set into wooden or bone handles. People still hunted and gathered. Sites: **Bagor** (Rajasthan), **Langhnaj** and **Akhaj** (both in Mehsana district, Gujarat), Adamgarh (Madhya Pradesh).\n" +
        "- **Neolithic**: **polished stone tools**, farming and herding. Burzahom in Kashmir had pit dwellings; Chirand is in Bihar.\n" +
        "- **Chalcolithic**: copper used beside stone, in farming villages. The **Ahar-Banas culture** of south-east Rajasthan has Ahar, Gilund and Balathal; the **Malwa culture** of Madhya Pradesh has Navdatoli and **Nagda**.\n\n" +
        "The **Bhimbetka rock shelters** in Raisen district, Madhya Pradesh, sit on the Vindhya hills above the **Narmada valley**. People lived there from the Palaeolithic onwards and painted its walls. It is a UNESCO World Heritage Site.",
      table: {
        columns: ["Phase or culture", "Mark", "Sites asked or close to them"],
        rows: [
          { cells: ["Lower Palaeolithic", "Hand axes and cleavers", "Attirampakkam (Tamil Nadu)"] },
          { cells: ["Middle Palaeolithic", "Flakes from prepared cores (Levallois)", "Nevasa (Maharashtra)"], pyqExampleId: "980297c2-270e-4280-b5b3-d02bba217b48" },
          { cells: ["Upper Palaeolithic", "Blades and burins", "Belan valley (Uttar Pradesh)"] },
          { cells: ["Mesolithic", "Microliths; hunting and gathering", "Bagor, Langhnaj, Akhaj, Adamgarh"], pyqExampleId: "7b35c492-8d01-4712-bf50-df4a30aff2c8" },
          { cells: ["Neolithic", "Polished stone tools; farming", "Burzahom (Kashmir), Chirand (Bihar)"] },
          { cells: ["Ahar-Banas (Chalcolithic)", "Copper and stone; farming villages", "Ahar, Gilund, Balathal (Rajasthan)"], pyqExampleId: "fd90557d-1945-4120-9fe9-41ecf87c0af1" },
          { cells: ["Malwa (Chalcolithic)", "Copper and stone; painted pottery", "Navdatoli, Nagda (Madhya Pradesh)"] },
        ],
      },
      pyqExampleId: "220126a4-7393-4114-9b7a-9514a9c63257",
      selfCheckExample: {
        prompt: "A dig finds hundreds of stone blades no longer than a thumbnail, with grooves for fixing them into handles, and bones of hunted deer. Which phase of the Stone Age is this?",
        steps: [
          "Tiny blades set into handles are microliths.",
          "Microliths with signs of hunting and gathering mark the Mesolithic.",
        ],
        answer: "The Mesolithic (Middle Stone Age).",
      },
      practiceSet: [
        { prompt: "In which state is the Mesolithic site of Bagor?", answer: "Rajasthan" },
        { prompt: "Which phase of the Stone Age is marked by blades and burins?", answer: "The Upper Palaeolithic" },
        { prompt: "To which Chalcolithic culture does Navdatoli belong?", answer: "The Malwa culture" },
        { prompt: "Which Neolithic site in Kashmir is known for pit dwellings?", answer: "Burzahom" },
        { prompt: "What new kind of stone tool marks the Neolithic?", answer: "Polished stone tools" },
      ],
      traps: [
        {
          title: "Microliths are Mesolithic",
          body: "Tiny stone blades belong to the **Mesolithic**. The Palaeolithic made large core and flake tools, and the Neolithic is known for polished tools and farming.",
        },
        {
          title: "Levallois is the middle phase",
          body: "Flakes struck from a prepared core mark the **Middle Palaeolithic**. Blade tools come later, in the **Upper Palaeolithic**.",
        },
        {
          title: "Nagda is Malwa, not Banas",
          body: "The Ahar-Banas sites are **Ahar, Gilund and Balathal** in Rajasthan. **Nagda**, on the Chambal in Madhya Pradesh, belongs to the **Malwa culture**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhanea-sites",
      name: "Harappan sites and what each is known for",
      intuition:
        "RRB names a feature and asks for the town, or names the town and asks where it is. Tie each site to one feature and one modern place, and the options sort themselves.",
      definition:
        "The sites to know:\n" +
        "- **Harappa** (Punjab, Pakistan, on the Ravi): the first site dug, by **Daya Ram Sahni** in **1921**, so the whole civilisation is named after it.\n" +
        "- **Mohenjodaro** (Sindh, Pakistan, on the Indus): dug by **R.D. Banerji** in **1922**. The **Great Bath**, a large granary and the straightest grid of streets.\n" +
        "- **Lothal** (Gujarat, near the Gulf of Khambhat): a **brick dockyard** for sea trade and bead workshops.\n" +
        "- **Kalibangan** (Rajasthan, on the Ghaggar): a **ploughed field** and **fire altars**.\n" +
        "- **Dholavira** (Khadir Bet in the Rann of Kutch, **Kutch district**, Gujarat): **water reservoirs** and a large **signboard** in the script. Dug by R.S. Bisht; a UNESCO World Heritage Site since 2021.\n" +
        "- **Rakhigarhi** (Hisar district, Haryana): the largest Harappan site in India. Amarendra Nath dug it in 1997 to 2000; **Vasant Shinde** of Deccan College, Pune led the work begun in **2013**, which read the DNA of a buried Harappan woman.\n" +
        "- **Chanhudaro** (Sindh): a bead-making town with **no citadel**.",
      table: {
        columns: ["Site", "Where it is today", "Known for"],
        rows: [
          { cells: ["Harappa", "Punjab (Pakistan), on the Ravi", "First site dug, 1921"] },
          { cells: ["Mohenjodaro", "Sindh (Pakistan), on the Indus", "Great Bath; grid of streets"], pyqExampleId: "fe45d1ff-5c95-4a63-8254-0fa3a4e61148" },
          { cells: ["Lothal", "Gujarat, near the Gulf of Khambhat", "Dockyard; bead workshops"] },
          { cells: ["Kalibangan", "Rajasthan, on the Ghaggar", "Ploughed field; fire altars"] },
          { cells: ["Dholavira", "Kutch district, Gujarat", "Water reservoirs; signboard; UNESCO 2021"], pyqExampleId: "c9752a16-ce57-4bd7-a104-af3306d01d6c" },
          { cells: ["Rakhigarhi", "Hisar district, Haryana", "Largest in India; DNA study from 2013"], pyqExampleId: "cd96ab41-48f0-48a8-b023-ffbcbc608950" },
          { cells: ["Chanhudaro", "Sindh (Pakistan)", "Bead-making; no citadel"] },
        ],
      },
      pyqExampleId: "1fed93d2-5f32-495c-a4a1-55723e0d7b29",
      selfCheckExample: {
        prompt: "A Harappan town had stone-cut tanks to store rain water and a row of large letters of the script set up near a gate. Name the town and the state it is in.",
        steps: [
          "Water reservoirs and the signboard are the two marks of Dholavira.",
          "Dholavira is on Khadir Bet in the Rann of Kutch, in Gujarat.",
        ],
        answer: "Dholavira, in Gujarat (Kutch district).",
      },
      practiceSet: [
        { prompt: "Which Harappan site on the Ghaggar in Rajasthan shows a ploughed field?", answer: "Kalibangan" },
        { prompt: "Who first excavated Harappa, in 1921?", answer: "Daya Ram Sahni" },
        { prompt: "Which Harappan town in Sindh had no citadel?", answer: "Chanhudaro" },
        { prompt: "In which state of India is Rakhigarhi?", answer: "Haryana" },
        { prompt: "Who excavated Mohenjodaro in 1922?", answer: "R.D. Banerji" },
      ],
      traps: [
        {
          title: "The Great Bath is at Mohenjodaro",
          body: "The Great Bath was found at **Mohenjodaro** in Sindh, not at Harappa, though the civilisation takes Harappa's name.",
        },
        {
          title: "Two Gujarat sites, two features",
          body: "**Lothal** had the dockyard and **Dholavira** the reservoirs. Both are in Gujarat, so the state alone does not settle the option.",
        },
        {
          title: "Two names at Rakhigarhi",
          body: "**Amarendra Nath** dug Rakhigarhi in 1997 to 2000. The study begun in **2013** was led by **Vasant Shinde**. R.S. Bisht belongs to Dholavira.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhanea-plan",
      name: "The Harappan town plan",
      intuition:
        "A Harappan town was planned before it was built. A raised part held the big public buildings, a lower part held the houses, and streets and drains ran in straight lines through both.",
      definition:
        "Most towns had two parts:\n" +
        "- The **Citadel**: smaller and **higher**, usually to the **west**. It owed its height to being built on **mud-brick platforms**. At Mohenjodaro it held the **Great Bath**, a large granary (or warehouse) and a hall.\n" +
        "- The **Lower Town**: larger and lower, usually to the east. This is where people **lived**, in houses built round a courtyard, many with a well and a bathroom.\n\n" +
        "Across both parts:\n" +
        "- **Streets** were straight and **crossed at right angles**: a **grid** plan.\n" +
        "- **Drains** ran along the streets and were **covered** with bricks or **stone slabs**. Each house drain joined a street drain.\n" +
        "- **Bricks** were baked and of one standard shape, in the ratio **1 : 2 : 4** (thickness to width to length).\n" +
        "- The **Great Bath** was a brick tank made watertight with a layer of **bitumen**, with steps at two ends.\n" +
        "- **No palaces and no temples** have been found at any Harappan site.",
      table: {
        columns: ["Part of the town", "What it was like"],
        rows: [
          { cells: ["Citadel", "Higher, smaller, to the west; Great Bath, granary, hall"], pyqExampleId: "4b2e715f-5677-42cf-8125-7cd0305b6f53" },
          { cells: ["Lower Town", "Larger, lower, to the east; courtyard houses"] },
          { cells: ["Streets", "Straight; crossing at right angles (grid)"], pyqExampleId: "4504ed49-5efd-4af8-84a0-37a94238a3f1" },
          { cells: ["Drains", "Covered with bricks or stone slabs; house drains joined them"], pyqExampleId: "2b8a4c72-0b7b-4875-9b7d-be31406b703e" },
          { cells: ["Bricks", "Baked; one standard ratio, 1 : 2 : 4"] },
        ],
      },
      pyqExampleId: "012803d9-194d-4007-b6e9-0fffe3261c78",
      selfCheckExample: {
        prompt: "Name two public buildings that stood on the citadel of Mohenjodaro, and say in which part of the town ordinary families lived.",
        steps: [
          "The citadel held the Great Bath and the large granary (and a hall).",
          "Houses stood in the Lower Town, the larger and lower part.",
        ],
        answer: "The Great Bath and the granary; families lived in the Lower Town.",
      },
      practiceSet: [
        { prompt: "In what ratio were the sides of Harappan bricks made?", answer: "1 : 2 : 4 (thickness, width, length)" },
        { prompt: "Were the street drains of Harappan towns open or covered?", answer: "Covered, with bricks or stone slabs" },
        { prompt: "Which material made the floor of the Great Bath watertight?", answer: "Bitumen" },
        { prompt: "Which part of a Harappan town was usually to the east and held most houses?", answer: "The Lower Town" },
        { prompt: "At what angle did the streets of a Harappan town cross one another?", answer: "At right angles" },
      ],
      traps: [
        {
          title: "No palaces, no temples",
          body: "Options such as **grand palaces** or **huge temples** are wrong for any Harappan town: none has been found.",
        },
        {
          title: "Brick, not stone",
          body: "Harappan towns were built of **baked and mud brick**. Stone was used only here and there, so an option of **stone construction** is the trap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhanea-crafts",
      name: "Harappan crafts, raw materials and economy",
      intuition:
        "The Harappans farmed and herded first and traded on that surplus. For every metal or stone, RRB asks where it came from or what was made of it, so learn each material with its region.",
      definition:
        "Economy: **agro-pastoral**, that is farming (**wheat and barley**, pulses and **cotton**) together with herding cattle, sheep and goats. Trade grew on this surplus; Mesopotamian texts call the region **Meluhha**.\n\n" +
        "Crafts:\n" +
        "- **Seals**: square, mostly of **steatite** (a soft soapstone), with an animal and a short line of script. The script is **undeciphered** and was written **right to left**.\n" +
        "- **Beads**: steatite was the commonest bead stone too; carnelian came from Gujarat.\n" +
        "- The **Dancing Girl** of Mohenjodaro is **bronze**, cast by the **lost-wax** method. The **Priest-King** bust is of steatite.\n\n" +
        "Raw materials and where they came from:",
      table: {
        columns: ["Material", "Source region"],
        rows: [
          { cells: ["Copper", "Khetri, Rajasthan; also Oman"], pyqExampleId: "a89e52b1-651f-42ed-ac8a-ac98f85d2873" },
          { cells: ["Gold", "Karnataka (south India)"] },
          { cells: ["Lapis lazuli", "Afghanistan"] },
          { cells: ["Tin", "Afghanistan and Iran"] },
          { cells: ["Carnelian", "Gujarat"] },
          { cells: ["Steatite", "South Rajasthan and north Gujarat"] },
        ],
      },
      pyqExampleId: "e395f111-734f-4b27-bd48-b4951cbde01e",
      selfCheckExample: {
        prompt: "Name the method used to cast the Dancing Girl figure, and the city where it was found.",
        steps: [
          "The figure is bronze, cast by pouring metal into a mould made round a wax model that melts away.",
          "That is the lost-wax method; the figure comes from Mohenjodaro.",
        ],
        answer: "The lost-wax method; Mohenjodaro.",
      },
      practiceSet: [
        { prompt: "From which country did the Harappans get lapis lazuli?", answer: "Afghanistan" },
        { prompt: "Which part of India supplied gold to the Harappans?", answer: "Karnataka (south India)" },
        { prompt: "What did Mesopotamian texts call the Harappan region?", answer: "Meluhha" },
        { prompt: "In which direction was the Harappan script written?", answer: "Right to left" },
        { prompt: "Name a fibre crop grown by the Harappans.", answer: "Cotton" },
      ],
      traps: [
        {
          title: "Copper is Rajasthan, lapis is Afghanistan",
          body: "**Afghanistan** sent lapis lazuli and tin. The main copper source was **Khetri in Rajasthan**.",
        },
        {
          title: "Dancing Girl is bronze",
          body: "The **Dancing Girl** is bronze. The **Priest-King** is steatite, and neither is marble, granite or silver.",
        },
        {
          title: "Farming came before trade",
          body: "The heartland economy was **agro-pastoral**. Trade mattered, but it rested on the farm surplus, so **trade-based economy** is the wrong option.",
        },
      ],
    },
  ],
};
