import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIE_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industries, Transport and Ports",
  title: "Industries, Transport and Ports",
  oneLineDefinition:
    "How industries are sorted by size and raw material, which way of moving goods suits which load, the bodies that run each mode, and the ports on the coasts and up the rivers.",
  whyItMatters:
    "Ten questions in the bank, from eight different shifts: four on industries and six on transport and ports. Six are EASY. The transport items are mostly reasoning (which mode suits heavy goods, why transport matters), so they reward a minute of thinking more than a list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugiein-industries",
      name: "Industries by size and raw material",
      intuition:
        "Sort an industry two ways. By size: does it need huge capital, heavy machines and thousands of workers, or can a family run it at home? By raw material: does it start from a crop, or from something dug out of the ground?",
      definition:
        "- **By size**: **large scale** industries need big capital, heavy machinery and many workers (**iron and steel plants**, cement, cotton mills). **Small scale** and **cottage** industries run with little capital, often at home (**pottery**, **handloom**, many food-processing units).\n" +
        "- **By raw material**: **agro-based** industries start from a crop (cotton textiles from **cotton**, jute mills from jute, sugar from sugarcane). **Mineral-based** industries start from ore or rock (iron and steel from iron ore, coal and limestone; cement from **limestone**; aluminium from bauxite).\n" +
        "- **Industrial regions**: the **Hooghly belt** grew up along the river around the **port of Kolkata**, so it is the classic port-based region (jute, engineering, chemicals). **Chotanagpur** is mineral-based (coal and iron ore, steel at Jamshedpur and Bokaro). Mumbai-Pune and Ahmedabad-Vadodara grew on cotton.\n" +
        "- **Cement**: by 2022-23 India's installed cement capacity was about 600 million tonnes, and it produced about 391 million tonnes that year.",
      table: {
        columns: ["Industry", "Main raw material", "Kind"],
        rows: [
          { cells: ["Cotton textiles", "Cotton", "Agro-based, large scale"], pyqExampleId: "3d2aec1a-44cc-4ce9-b6ff-3d8c3e002222" },
          { cells: ["Jute textiles", "Jute", "Agro-based, Hooghly belt"] },
          { cells: ["Sugar", "Sugarcane", "Agro-based"] },
          { cells: ["Iron and steel", "Iron ore, coking coal, limestone", "Mineral-based, large scale"], pyqExampleId: "bf906e1d-934e-493c-8102-3631d9f5d672" },
          { cells: ["Cement", "Limestone", "Mineral-based"] },
          { cells: ["Aluminium", "Bauxite", "Mineral-based"] },
          { cells: ["Pottery and handloom", "Clay, yarn", "Cottage industry"] },
        ],
      },
      pyqExampleId: "bf906e1d-934e-493c-8102-3631d9f5d672",
      selfCheckExample: {
        prompt: "Aluminium smelting, sugar milling, cement making, jute weaving: which one starts from an agricultural raw material and which ones from minerals?",
        steps: [
          "Sugar comes from sugarcane and jute cloth from the jute plant: both are crops.",
          "Aluminium comes from bauxite and cement from limestone: both are minerals.",
        ],
        answer: "Sugar and jute are agro-based; aluminium and cement are mineral-based.",
      },
      practiceSet: [
        { prompt: "What is the main raw material of the cement industry?", answer: "Limestone" },
        { prompt: "Is handloom weaving a large scale or a cottage industry?", answer: "A cottage industry" },
        { prompt: "Which industrial region grew up around the port of Kolkata?", answer: "The Hooghly industrial belt" },
        { prompt: "Which ore is the raw material of the aluminium industry?", answer: "Bauxite" },
        { prompt: "Is the iron and steel industry agro-based or mineral-based?", answer: "Mineral-based" },
      ],
      traps: [
        {
          title: "Chotanagpur is mineral-based, not port-based",
          body: "**Chotanagpur** grew on coal and iron ore far from the sea. The port-based region is the **Hooghly belt** around Kolkata.",
        },
        {
          title: "Food processing is mostly small scale",
          body: "Among steel plants, food processing, pottery and handloom, only **steel plants** are large scale. Most food-processing units are small.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiein-modes",
      name: "Modes of transport and who runs them",
      intuition:
        "Each mode wins one job. Rail carries heavy, bulky loads over long distances; roads give door-to-door service over short ones; air is fastest but costly; water is cheapest where a river or canal runs. Together they are the lifelines of the economy, linking farms and mines to factories and factories to markets.",
      definition:
        "- **Railways**: the main carrier of **heavy, bulky goods** (coal, ore, cement, grain) over **long distances**.\n" +
        "- **Roadways**: best for **short distances** and door-to-door delivery. National highways are built by the **National Highways Authority of India (NHAI)**.\n" +
        "- **Inland waterways**: the **cheapest** way to move bulky goods, but only on a few routes. The **Inland Waterways Authority of India (IWAI)**, set up in **1986** with its office at **Noida**, develops and regulates them. National Waterway 1 is the **Ganga** from Prayagraj to Haldia; National Waterway 2 is the **Brahmaputra** from Sadiya to Dhubri.\n" +
        "- **Airways**: the **fastest**, for light, valuable goods and remote areas, but the costliest.\n" +
        "- **Why transport matters**: it carries raw materials to factories and goods from **production centres to markets**, so trade and economic activity grow.",
      table: {
        columns: ["Body", "What it handles"],
        rows: [
          { cells: ["Inland Waterways Authority of India (IWAI)", "Navigation on rivers and canals"], pyqExampleId: "e6c4e0b0-8328-4b5b-b24e-22767fc571a4" },
          { cells: ["National Highways Authority of India (NHAI)", "National highways"] },
          { cells: ["Shipping Corporation of India", "Runs ocean-going ships"] },
          { cells: ["Central Water Commission", "Water resources, dams and floods"] },
          { cells: ["Airports Authority of India", "Airports and air traffic"] },
        ],
      },
      pyqExampleId: "6545cbdf-bfa7-4f8f-af00-4aef6938b26d",
      selfCheckExample: {
        prompt: "A company must send 500 tonnes of limestone from Madhya Pradesh to a factory in Tamil Nadu, and a jeweller must send a small parcel of diamonds from Surat to Delhi by tomorrow. Which mode suits each?",
        steps: [
          "Limestone is heavy and bulky and the distance is long: that is rail's job.",
          "A small, valuable parcel that must arrive fast goes by air.",
        ],
        answer: "Rail for the limestone; air for the diamonds.",
      },
      practiceSet: [
        { prompt: "Which body develops and regulates inland waterways in India?", answer: "The Inland Waterways Authority of India (IWAI)" },
        { prompt: "Which river is National Waterway 2?", answer: "The Brahmaputra" },
        { prompt: "Which mode of transport is the fastest but the costliest?", answer: "Airways" },
        { prompt: "Where is the head office of the Inland Waterways Authority of India?", answer: "Noida" },
        { prompt: "Which mode of transport is best for door-to-door delivery over short distances?", answer: "Roadways" },
      ],
      traps: [
        {
          title: "Cheapest is not most suitable",
          body: "Water transport is the **cheapest**, but India has few navigable routes. For **heavy, bulky goods over long distances** across the country, the answer is **railways**.",
        },
        {
          title: "IWAI, not the Central Water Commission",
          body: "Navigation on rivers and canals is the **Inland Waterways Authority of India**. The **Central Water Commission** deals with water resources, not shipping routes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiein-ports",
      name: "Ports on the coasts and up the rivers",
      intuition:
        "Most ports sit on the open coast, but two famous ones do not. Kolkata is up the Hooghly river and Pandu is far inland on the Brahmaputra. On the west coast, each big port is tied to one cargo or one story.",
      definition:
        "- **Riverine and inland ports**: **Kolkata** (Syama Prasad Mookerjee Port) lies on the **Hooghly**, about 128 km from the sea, India's only major port on a river; **Haldia**, nearer the sea, was built to ease its load. **Pandu** at **Guwahati** (Assam) is an inland river port on the **Brahmaputra**, far from any coast.\n" +
        "- **West coast**: **Kandla** (Deendayal Port, Gujarat) on the Gulf of Kachchh, built after Partition to make up for the loss of Karachi. **Mumbai**, a natural harbour, and **Jawaharlal Nehru Port** across the bay. **Marmagao** (Goa) at the entrance of the **Zuari** estuary, remodelled in **1961** to ship **iron ore to Japan**. **New Mangalore** (Karnataka). **Kochi** (Kerala), a natural harbour.\n" +
        "- **East coast**: **Tuticorin** and **Chennai** (Tamil Nadu), **Visakhapatnam** (Andhra Pradesh), **Paradip** (Odisha), and Kolkata-Haldia.",
      table: {
        columns: ["Port", "State", "What to remember"],
        rows: [
          { cells: ["Kolkata", "West Bengal", "Riverine port on the Hooghly, far up from the sea"], pyqExampleId: "f3da762b-dd9f-4348-96f6-68101cd76e12" },
          { cells: ["Pandu", "Assam", "Inland river port at Guwahati on the Brahmaputra"], pyqExampleId: "e7222d09-35b5-4867-a301-aa83b204beba" },
          { cells: ["Marmagao", "Goa", "Zuari estuary; remodelled in 1961 for iron ore to Japan"], pyqExampleId: "ea55eba9-2ffe-4d1a-9223-44b6962ff254" },
          { cells: ["Kandla (Deendayal)", "Gujarat", "Gulf of Kachchh; built after Partition"] },
          { cells: ["Kochi", "Kerala", "Natural harbour on the west coast"] },
          { cells: ["Paradip", "Odisha", "East coast port"] },
          { cells: ["Visakhapatnam", "Andhra Pradesh", "East coast sea port with a well-protected harbour"] },
        ],
      },
      pyqExampleId: "ea55eba9-2ffe-4d1a-9223-44b6962ff254",
      selfCheckExample: {
        prompt: "From Paradip, Kandla, Haldia and Pandu, which port is nowhere near the sea?",
        steps: [
          "Paradip and Kandla are on the coast, and Haldia lies near the mouth of the Hooghly.",
          "Pandu is at Guwahati on the Brahmaputra, deep inland.",
        ],
        answer: "Pandu",
      },
      practiceSet: [
        { prompt: "On which river does Kolkata port stand?", answer: "The Hooghly" },
        { prompt: "In which state is Paradip port?", answer: "Odisha" },
        { prompt: "On which river is Pandu port, at Guwahati?", answer: "The Brahmaputra" },
        { prompt: "On which gulf is Kandla port?", answer: "The Gulf of Kachchh" },
        { prompt: "Which port was built to ease the load on Kolkata port?", answer: "Haldia" },
      ],
      traps: [
        {
          title: "Visakhapatnam is a sea port",
          body: "Books describe **Visakhapatnam** as a well-protected, land-locked **harbour**, but it is a **sea port** on the east coast. An inland **river** port is **Pandu** (or Kolkata on the Hooghly).",
        },
        {
          title: "Marmagao, not New Mangalore, for the Zuari",
          body: "The port at the entrance of the **Zuari estuary** is **Marmagao** in Goa. New Mangalore is in Karnataka.",
        },
      ],
    },
  ],
};
