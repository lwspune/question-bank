import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_GIE_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Resources, Industries and Transport",
  title: "Resources, Industries and Transport",
  oneLineDefinition:
    "India's crop seasons and farming names, how minerals are grouped and where they lie, the oil companies and steel plants, and the roads, railways and ports.",
  whyItMatters:
    "Ten questions in the bank, six from the 2024 shifts and four from the 2025 shifts. Three ask about crops and farming, two about minerals, two about oil and steel, and three about roads, railways and ports. Almost every one pairs a thing with a place, a year or a group, so learn the pairs and strike out options from the wrong region first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslgiere-crops",
      name: "Crop seasons and the names of shifting cultivation",
      intuition:
        "India grows crops in three seasons set by the monsoon. Ask whether a crop needs the rains, the cool winter or the short hot summer, and the season follows.",
      definition:
        "- **Kharif**: sown with the arrival of the **monsoon** (June and July), harvested in September and October. Rice, maize, jowar, bajra, cotton, groundnut, soyabean.\n" +
        "- **Rabi**: sown **after the monsoon** in October to December, harvested in April to June. Wheat, gram, barley, peas, mustard.\n" +
        "- **Zaid**: the short **summer** season between rabi and kharif. Watermelon, muskmelon, cucumber, vegetables and fodder.\n\n" +
        "**Shifting cultivation** (slash and burn: clear a patch of forest, burn it, farm it for a few years, move on) has a local name in each region:\n" +
        "- **Jhumming**: Assam, Meghalaya, Mizoram and Nagaland.\n" +
        "- **Bewar** or Dahiya: Madhya Pradesh. **Podu** or **Penda**: Andhra Pradesh.\n" +
        "- **Pama Dabi**, Koman or **Bringa**: Odisha. **Kuruwa**: Jharkhand.\n" +
        "- **Kumari**: the Western Ghats. **Valre** or Waltre: south-east Rajasthan. **Khil**: the Himalayan belt.\n\n" +
        "**The Green Revolution** (from the mid-1960s) brought high-yielding seeds, fertiliser and irrigation, first to Punjab, Haryana and western Uttar Pradesh.",
      table: {
        columns: ["Season", "Sown", "Harvested", "Crops"],
        rows: [
          { cells: ["Kharif", "June and July, with the monsoon", "September and October", "Rice, maize, cotton, groundnut"] },
          { cells: ["Rabi", "October to December, after the monsoon", "April to June", "Wheat, gram, barley, mustard"], pyqExampleId: "285e4847-4111-43d9-b049-926ebaf6f7de" },
          { cells: ["Zaid", "Between rabi and kharif", "Early summer", "Watermelon, cucumber, fodder"] },
        ],
      },
      pyqExampleId: "3ec07e48-a147-48e2-9506-dfce7821ea82",
      selfCheckExample: {
        prompt: "Name the crop season of each: rice, gram and muskmelon.",
        steps: [
          "Rice needs the monsoon rains, so it is kharif.",
          "Gram is sown in the cool months after the monsoon, so it is rabi.",
          "Muskmelon is grown in the short summer between the two, so it is zaid.",
        ],
        answer: "Rice: kharif. Gram: rabi. Muskmelon: zaid.",
      },
      practiceSet: [
        { prompt: "In which crop season is wheat grown in India?", answer: "Rabi" },
        { prompt: "What is shifting cultivation called in Mizoram and Nagaland?", answer: "Jhumming" },
        { prompt: "Kumari is the local name for shifting cultivation in which region?", answer: "The Western Ghats" },
        { prompt: "Which crop season falls between rabi and kharif?", answer: "Zaid" },
        { prompt: "In which month does kharif sowing begin in most of India?", answer: "June, with the monsoon" },
      ],
      traps: [
        {
          title: "Rabi is the season after the monsoon",
          body: "Kharif crops go in **with** the monsoon. Rabi crops go in **after** it and grow through the winter. Wheat and mustard are rabi, rice and cotton are kharif.",
        },
        {
          title: "Each shifting name belongs to one State",
          body: "**Bewar** is Madhya Pradesh, **Penda** and Podu are Andhra Pradesh, **Bringa** is Odisha and **Kuruwa** is Jharkhand. In a match question, fix the one you are surest of and strike out every option that breaks it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgiere-minerals",
      name: "Groups of minerals and the mineral belts",
      intuition:
        "Two questions settle most mineral questions: does the mineral contain iron, and which plateau does it come from? Ferrous means iron-bearing, and India's minerals sit mostly on its old plateau rocks.",
      definition:
        "**Groups of minerals:**\n" +
        "- **Ferrous metallic**: contain iron or go into iron and steel. Iron ore, **manganese**, **chromite**, nickel, cobalt.\n" +
        "- **Non-ferrous metallic**: metals without iron. **Bauxite** (the ore of **aluminium**), copper, lead, zinc, gold.\n" +
        "- **Non-metallic**: mica, limestone, gypsum.\n" +
        "- **Energy minerals**: coal, petroleum, natural gas.\n\n" +
        "**Mineral belts:**\n" +
        "- **North-Eastern Plateau**: Chotanagpur (Jharkhand), the Odisha plateau, West Bengal and parts of Chhattisgarh. Iron ore, **coal**, manganese, bauxite, mica.\n" +
        "- **South-Western Plateau**: Karnataka, Goa, the nearby Tamil Nadu uplands and Kerala. **Ferrous metals and bauxite**, high-grade iron ore, manganese, limestone. Kerala's beach sands hold monazite and thorium. **No coal** apart from the **Neyveli lignite**.\n" +
        "- **North-Western**: the Aravallis of Rajasthan and part of Gujarat. Copper, zinc, marble, gypsum; Gujarat also has petroleum.",
      table: {
        columns: ["Group", "Examples", "Used for"],
        rows: [
          { cells: ["Ferrous metallic", "Iron ore, manganese, chromite", "Iron and steel"] },
          { cells: ["Non-ferrous metallic", "Bauxite, copper, lead, zinc", "Aluminium, wires, alloys"], pyqExampleId: "fccc4629-a744-4a1c-9b07-c407d6068fc4" },
          { cells: ["Non-metallic", "Mica, limestone, gypsum", "Electrical goods, cement"] },
          { cells: ["Energy", "Coal, petroleum, natural gas", "Fuel and power"] },
        ],
      },
      pyqExampleId: "8f6cb1e5-fff2-4ce9-808b-4f1e8f4a83c4",
      selfCheckExample: {
        prompt: "Sort these four into ferrous and non-ferrous minerals: copper, chromite, zinc, manganese.",
        steps: [
          "Chromite and manganese are used to make iron and steel, so they are ferrous.",
          "Copper and zinc are metals with no iron, so they are non-ferrous.",
        ],
        answer: "Ferrous: chromite, manganese. Non-ferrous: copper, zinc.",
      },
      practiceSet: [
        { prompt: "Bauxite is the ore of which metal?", answer: "Aluminium" },
        { prompt: "Which mineral belt of India includes the Chotanagpur plateau?", answer: "The North-Eastern Plateau belt" },
        { prompt: "Which minerals are found in the beach sands of Kerala?", answer: "Monazite and thorium" },
        { prompt: "Is mica a metallic or a non-metallic mineral?", answer: "Non-metallic" },
        { prompt: "Copper and zinc come mainly from which mineral belt of India?", answer: "The North-Western belt (the Aravallis of Rajasthan)" },
      ],
      traps: [
        {
          title: "Bauxite is a metal ore but not ferrous",
          body: "Bauxite gives aluminium, a metal, so it is metallic. It has no iron, so it is **non-ferrous**. Manganese and chromite, which do go into steel, are **ferrous**.",
        },
        {
          title: "The coal is in the north-east of the plateau",
          body: "India's big coal fields lie in the **North-Eastern Plateau** belt (Jharkhand, Odisha, Chhattisgarh, West Bengal). The **South-Western** belt has almost none: only the Neyveli lignite.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgiere-steel",
      name: "Oil companies and steel plants",
      intuition:
        "India's oil firms report to one ministry, and its first public steel plants were built in the Second Five Year Plan, each with a different foreign partner. Learn the partner with the plant and the State.",
      definition:
        "- **Oil India Limited (OIL)** and **ONGC** both work under the **Ministry of Petroleum and Natural Gas**. OIL's headquarters is at **Duliajan, Assam**.\n" +
        "- **Digboi** in Assam has India's oldest working oil refinery (1901).\n" +
        "- **Tata Iron and Steel Company (TISCO)** was set up at **Jamshedpur** (now Jharkhand) in **1907**, in the private sector.\n" +
        "- Three public steel plants came in the **Second Five Year Plan**: **Bhilai** (Chhattisgarh) with the **Soviet Union**, **Rourkela** (Odisha) with **West Germany** and **Durgapur** (West Bengal) with the **United Kingdom**. Bhilai and Rourkela started their first blast furnaces in **1959**.\n" +
        "- **Bokaro** (Jharkhand), also built with Soviet help, started its first blast furnace in **1972**.",
      table: {
        columns: ["Steel plant", "State", "Built with", "Remember"],
        rows: [
          { cells: ["Jamshedpur (TISCO)", "Jharkhand", "Tata, private", "1907, the oldest"] },
          { cells: ["Bhilai", "Chhattisgarh", "Soviet Union", "1959, Second Plan"] },
          { cells: ["Rourkela", "Odisha", "West Germany", "1959, Second Plan"], pyqExampleId: "c8bcfb22-8f93-4a88-ae4c-fd9ae3d3ffdf" },
          { cells: ["Durgapur", "West Bengal", "United Kingdom", "Second Plan"] },
          { cells: ["Bokaro", "Jharkhand", "Soviet Union", "1972"] },
        ],
      },
      pyqExampleId: "c8bcfb22-8f93-4a88-ae4c-fd9ae3d3ffdf",
      selfCheckExample: {
        prompt: "Which country helped build the Bhilai steel plant, and in which State does it stand?",
        steps: [
          "Bhilai was one of the three Second Plan plants, built with the Soviet Union.",
          "It stands in Chhattisgarh.",
        ],
        answer: "The Soviet Union; Chhattisgarh",
      },
      practiceSet: [
        { prompt: "Where is the headquarters of Oil India Limited?", answer: "Duliajan, Assam" },
        { prompt: "Under which ministry does ONGC work?", answer: "The Ministry of Petroleum and Natural Gas" },
        { prompt: "Which country helped build the Durgapur steel plant?", answer: "The United Kingdom" },
        { prompt: "Where is India's oldest working oil refinery?", answer: "Digboi, Assam" },
        { prompt: "In which year was TISCO set up at Jamshedpur?", answer: "1907" },
      ],
      traps: [
        {
          title: "Oil India is not under the Ministry of Power",
          body: "Oil and gas companies such as OIL and ONGC sit under the **Ministry of Petroleum and Natural Gas**. The Ministry of Power looks after electricity.",
        },
        {
          title: "Each plant has its own partner",
          body: "**Rourkela** was built with **West Germany**, **Bhilai** and **Bokaro** with the **Soviet Union**, **Durgapur** with the **United Kingdom**. Fix the plant first, then the partner.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgiere-transport",
      name: "Roads, railways and ports",
      intuition:
        "Most of India's road length is small village roads, while a thin web of highways carries the heavy traffic. For ports, place each one on its coast and in its State, and the match questions answer themselves.",
      definition:
        "**Roads:**\n" +
        "- **Rural roads** make up about **80%** of India's road length; the **Pradhan Mantri Gram Sadak Yojana** (2000) builds them.\n" +
        "- **National highways** are only about **2%** of the road length but carry about 40% of the traffic.\n" +
        "- The **Golden Quadrilateral** links **Delhi, Mumbai, Chennai and Kolkata**. The **North-South corridor** runs from **Srinagar to Kanyakumari** and the **East-West corridor** from **Silchar to Porbandar**.\n\n" +
        "**Railways:**\n" +
        "- India's first passenger train ran from **Bombay to Thane** in **1853**.\n" +
        "- The **Konkan Railway** runs along the west coast from **Roha** (Maharashtra) through Goa to **Thokur** near Mangaluru (Karnataka). Work began in 1990 and the line opened in **1998**.\n\n" +
        "**Ports:** read the table by coast, west then east.",
      table: {
        columns: ["Port", "State", "Coast"],
        rows: [
          { cells: ["Deendayal (Kandla)", "Gujarat", "West"], pyqExampleId: "fcc99082-be54-46b1-a459-df5ca6c35b90" },
          { cells: ["Mumbai and Jawaharlal Nehru (Nhava Sheva)", "Maharashtra", "West"] },
          { cells: ["Mormugao", "Goa", "West"] },
          { cells: ["New Mangalore", "Karnataka", "West"] },
          { cells: ["Kochi", "Kerala", "West"] },
          { cells: ["V O Chidambaranar (Tuticorin)", "Tamil Nadu", "East"] },
          { cells: ["Chennai and Kamarajar (Ennore)", "Tamil Nadu", "East"] },
          { cells: ["Visakhapatnam", "Andhra Pradesh", "East"] },
          { cells: ["Paradip", "Odisha", "East"] },
          { cells: ["Kolkata and Haldia", "West Bengal", "East"] },
        ],
      },
      pyqExampleId: "96d9603a-e8e0-4464-bd20-a7caf98c2ea8",
      selfCheckExample: {
        prompt: "Which four cities does the Golden Quadrilateral link?",
        steps: [
          "It joins India's four biggest metros in a loop.",
          "They are Delhi in the north, Mumbai in the west, Chennai in the south and Kolkata in the east.",
        ],
        answer: "Delhi, Mumbai, Chennai and Kolkata",
      },
      practiceSet: [
        { prompt: "Between which two places did India's first passenger train run in 1853?", answer: "Bombay and Thane" },
        { prompt: "In which year was the Konkan Railway opened to traffic?", answer: "1998" },
        { prompt: "Which two places does the East-West corridor join?", answer: "Silchar and Porbandar" },
        { prompt: "In which State is Paradip port?", answer: "Odisha" },
        { prompt: "About what share of India's road length is national highways?", answer: "About 2%" },
      ],
      traps: [
        {
          title: "Haldia is in West Bengal",
          body: "Haldia sits on the Hooghly as part of the Kolkata port system, in **West Bengal**. The big Odisha port is **Paradip**.",
        },
        {
          title: "Kandla and Tuticorin have new names",
          body: "**Kandla** is now **Deendayal Port** (Gujarat) and **Tuticorin** is **V O Chidambaranar Port** (Tamil Nadu). An option may use either name.",
        },
        {
          title: "The Konkan line stops in Karnataka",
          body: "The Konkan Railway runs through **Maharashtra, Goa and Karnataka**, ending at Thokur near Mangaluru. It does not run through Kerala or Gujarat.",
        },
      ],
    },
  ],
};
