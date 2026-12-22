import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIE_MINERALS_NOTE: SubtopicNote = {
  subtopicName: "Minerals, Energy and Industries",
  title: "Minerals, Energy and Industries",
  oneLineDefinition:
    "Metallic and non-metallic minerals and where they are mined, the three mineral belts, India's nuclear plants and the big coal projects, and the steel plants and industrial regions built on them.",
  whyItMatters:
    "Ten questions in the bank: four on minerals and their belts, four on nuclear plants and power projects, and two on a steel plant and the industrial regions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgiemi-minerals",
      name: "Minerals, their kinds and their belts",
      intuition:
        "Sort a mineral twice: first by kind (a metal or not), then by place. Most of India's metal and coal sits in one plateau in the east, so that belt answers many questions on its own.",
      definition:
        "- **Metallic** minerals give a metal. **Ferrous** ones contain iron (iron ore, manganese); **non-ferrous** ones do not (copper, bauxite, gold).\n" +
        "- **Non-metallic** minerals give no metal: **limestone** (for cement), mica, gypsum.\n" +
        "- **Energy minerals** are fuels: coal, petroleum, natural gas.\n" +
        "- **North-Eastern Plateau Region** (Chota Nagpur, the Odisha plateau, West Bengal and parts of Chhattisgarh): the richest belt, with **iron ore and coal** together, plus manganese, bauxite and mica. This is why the steel plants cluster there.\n" +
        "- **South-Western Plateau Region** (Karnataka, Goa and nearby Tamil Nadu and Kerala): iron ore, manganese and limestone, but little coal.\n" +
        "- **North-Western Region** (the Aravallis of Rajasthan, and Gujarat): copper, zinc and other non-ferrous minerals, building stone, and petroleum in Gujarat.\n" +
        "- High-grade ores are running out mainly because mines took the **richest ores first** and left the poorer ones. Recycling metals and using substitutes help conserve them.",
      table: {
        columns: ["Mineral", "Kind", "Where it is mined"],
        rows: [
          { cells: ["Iron ore", "Metallic, ferrous", "Odisha, Jharkhand, Chhattisgarh (Bailadila), Karnataka"] },
          { cells: ["Manganese", "Metallic, ferrous", "Odisha, Madhya Pradesh (Balaghat), Maharashtra"] },
          { cells: ["Copper", "Metallic, non-ferrous", "Khetri belt of Jhunjhunu and Alwar (Rajasthan), Malanjkhand (Madhya Pradesh)"], pyqExampleId: "18917111-b319-40b8-af2c-5d5b6455a0dc" },
          { cells: ["Bauxite (aluminium ore)", "Metallic, non-ferrous", "Odisha (Koraput, Panchpatmali), Jharkhand, Gujarat"] },
          { cells: ["Gold", "Metallic, non-ferrous", "Hutti and the old Kolar fields (Karnataka)"] },
          { cells: ["Mica", "Non-metallic", "Koderma (Jharkhand), Nellore (Andhra Pradesh), Rajasthan"] },
          { cells: ["Limestone", "Non-metallic", "Madhya Pradesh, Rajasthan, Andhra Pradesh; used for cement"] },
          { cells: ["Coal", "Energy mineral", "Jharia (Jharkhand), Raniganj (West Bengal), Talcher (Odisha), Korba (Chhattisgarh)"] },
        ],
      },
      pyqExampleId: "dac2dada-543e-4f39-a703-82e5736bc6df",
      selfCheckExample: {
        prompt: "Mica and bauxite are both mined in India. Which of the two is a metallic mineral, and which is non-metallic?",
        steps: [
          "Bauxite is the ore from which aluminium is made, so it is metallic (non-ferrous).",
          "Mica gives no metal; it is used as an insulator, so it is non-metallic.",
        ],
        answer: "Bauxite is metallic; mica is non-metallic.",
      },
      practiceSet: [
        { prompt: "Which metal is made from bauxite?", answer: "Aluminium" },
        { prompt: "In which State is the Koderma mica belt?", answer: "Jharkhand" },
        { prompt: "Which mineral belt of India is richest in non-ferrous minerals such as copper and zinc?", answer: "The North-Western Region (Rajasthan and Gujarat)" },
        { prompt: "Is manganese a ferrous or a non-ferrous mineral?", answer: "Ferrous" },
        { prompt: "Which non-metallic mineral is the main raw material for cement?", answer: "Limestone" },
      ],
      traps: [
        {
          title: "The South-West has iron but not coal",
          body: "Karnataka and Goa are rich in iron ore, but the belt with **both iron ore and coal** is the **North-Eastern Plateau Region** of Jharkhand, Odisha, West Bengal and Chhattisgarh.",
        },
        {
          title: "Iron ore is metallic, limestone is not",
          body: "Iron ore, copper and gold all give metals. **Limestone**, mica and gypsum give none, so they are the non-metallic minerals.",
        },
        {
          title: "Khetri is copper, not gold or mica",
          body: "The Khetri belt of Jhunjhunu and Alwar in Rajasthan is India's best known **copper** area. Gold comes from Karnataka and mica mainly from Jharkhand and Andhra Pradesh.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiemi-power",
      name: "Nuclear plants and big coal projects",
      intuition:
        "Fix each nuclear plant to its State on a mental map. Then the comparison questions answer themselves: the southernmost, the northernmost, the first and the biggest.",
      definition:
        "- **Tarapur** in Maharashtra was India's **first** nuclear power station (1969).\n" +
        "- **Kudankulam** in the Tirunelveli district of Tamil Nadu, built with Russian help, runs **two 1,000 MW** reactors. It has the **largest capacity** of any Indian nuclear station (as of 2023) and is the **southernmost**.\n" +
        "- **Narora**, on the Ganga in Uttar Pradesh, is the **northernmost** of the working plants.\n" +
        "- **Ultra Mega Power Projects (UMPP)**, launched by the Ministry of Power in 2005-06, are very large **coal** plants of about **4,000 MW** each, using supercritical technology and set at a coal mine (pithead) or on the coast. Sasan in Madhya Pradesh and Mundra in Gujarat are two that run.",
      table: {
        columns: ["Nuclear plant", "State", "Remember it as"],
        rows: [
          { cells: ["Tarapur", "Maharashtra", "The first, 1969"] },
          { cells: ["Rawatbhata", "Rajasthan", "Near Kota"] },
          { cells: ["Madras (Kalpakkam)", "Tamil Nadu", "Near Chennai, about 12.5 degrees north"] },
          { cells: ["Narora", "Uttar Pradesh", "The northernmost, on the Ganga"] },
          { cells: ["Kakrapar", "Gujarat", "India's first home-built 700 MW reactor"] },
          { cells: ["Kaiga", "Karnataka", "On the Kali river"] },
          { cells: ["Kudankulam", "Tamil Nadu", "Largest capacity and southernmost"], pyqExampleId: "44339411-64ac-411c-b545-e63534bb27e7" },
        ],
      },
      pyqExampleId: "45e47b8c-07c8-45f3-a461-a138f571dd51",
      selfCheckExample: {
        prompt: "Two nuclear power stations are in Tamil Nadu. Name both, and say which of them lies further south.",
        steps: [
          "Tamil Nadu has the Madras Atomic Power Station at Kalpakkam, near Chennai.",
          "It also has Kudankulam, in Tirunelveli district near the southern tip.",
          "Kudankulam, at about 8 degrees north, is further south than Kalpakkam.",
        ],
        answer: "Kalpakkam (Madras) and Kudankulam; Kudankulam is further south.",
      },
      practiceSet: [
        { prompt: "Which was India's first nuclear power station?", answer: "Tarapur, in Maharashtra (1969)" },
        { prompt: "In which State is the Kaiga nuclear power station?", answer: "Karnataka" },
        { prompt: "About how much capacity does each Ultra Mega Power Project have?", answer: "About 4,000 MW" },
        { prompt: "With which country's help was the Kudankulam nuclear power plant built?", answer: "Russia" },
        { prompt: "In which State is the Rawatbhata nuclear power station?", answer: "Rajasthan" },
      ],
      traps: [
        {
          title: "UMPPs burn coal, they are not solar or wind",
          body: "An Ultra Mega Power Project is a huge **coal-based** thermal plant of about 4,000 MW. Rooftop solar and rural wind farms are small renewable schemes, a different programme.",
        },
        {
          title: "Kalpakkam is not the southernmost",
          body: "Both Kalpakkam and Kudankulam are in Tamil Nadu, but Kalpakkam is near Chennai. **Kudankulam**, near the tip of the peninsula, is the southernmost.",
        },
        {
          title: "First is Tarapur, biggest is Kudankulam",
          body: "Tarapur in Maharashtra is the oldest station. The largest capacity, two 1,000 MW reactors, is at **Kudankulam**. Read whether the question asks for the first or the biggest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiemi-industry",
      name: "Steel plants and industrial regions",
      intuition:
        "Steel is made from iron ore and coal, so most steel plants sit on or near the eastern plateau where both are mined. Factories in general gather where raw material, power, labour and markets meet: those clusters are the industrial regions.",
      definition:
        "- **Tata Iron and Steel Company** at **Jamshedpur** (Jharkhand), set up in **1907**, was India's first large steel plant, in the private sector.\n" +
        "- After independence the public sector built **Bhilai** (Chhattisgarh, Soviet help), **Rourkela** (Odisha, West German help), **Durgapur** (West Bengal, British help) and **Bokaro** (Jharkhand, Soviet help). These and others are run by the Steel Authority of India (**SAIL**).\n" +
        "- **Salem** in **Tamil Nadu** is SAIL's **stainless steel** plant. **Visakhapatnam** in Andhra Pradesh is a coastal plant run by Rashtriya Ispat Nigam.\n" +
        "- NCERT names **eight major industrial regions**: Mumbai-Pune, Hugli, Bengaluru-Tamil Nadu, Gujarat, Chota Nagpur, Visakhapatnam-Guntur, Gurugram-Delhi-Meerut and Kollam-Thiruvananthapuram.\n" +
        "- It names **thirteen minor** ones, among them Ambala-Amritsar, Indore-Dewas-Ujjain, Jaipur-Ajmer, Durg-Raipur, Bilaspur-Korba and the **Brahmaputra valley**.",
      table: {
        columns: ["Plant or region", "Where", "Fact"],
        rows: [
          { cells: ["TISCO", "Jamshedpur, Jharkhand", "1907, private sector"] },
          { cells: ["Bhilai Steel Plant", "Chhattisgarh", "Built with Soviet help"] },
          { cells: ["Rourkela Steel Plant", "Odisha", "Built with West German help"] },
          { cells: ["Durgapur Steel Plant", "West Bengal", "Built with British help"] },
          { cells: ["Bokaro Steel Plant", "Jharkhand", "Built with Soviet help"] },
          { cells: ["Salem Steel Plant", "Tamil Nadu", "SAIL's stainless steel plant"], pyqExampleId: "1c4936e3-4eba-482a-8df0-5185e9ee5cc5" },
          { cells: ["Hugli industrial region", "West Bengal", "Major region"] },
          { cells: ["Brahmaputra valley", "Assam", "Minor region"] },
        ],
      },
      pyqExampleId: "f59039ee-2341-4c63-b149-5f9c45a1b63b",
      selfCheckExample: {
        prompt: "Which steel plant was built in Odisha with West German help, and which in West Bengal with British help?",
        steps: [
          "Rourkela, in Odisha, was built with West German help.",
          "Durgapur, in West Bengal, was built with British help.",
        ],
        answer: "Rourkela in Odisha; Durgapur in West Bengal.",
      },
      practiceSet: [
        { prompt: "In which year was the Tata Iron and Steel Company set up at Jamshedpur?", answer: "1907" },
        { prompt: "In which State is the Bhilai Steel Plant?", answer: "Chhattisgarh" },
        { prompt: "Is the Gujarat industrial region a major or a minor industrial region of India?", answer: "Major" },
        { prompt: "With which country's help was the Bokaro Steel Plant built?", answer: "The Soviet Union" },
        { prompt: "Is Durg-Raipur a major or a minor industrial region of India?", answer: "Minor" },
      ],
      traps: [
        {
          title: "Bhilai is in Chhattisgarh, Bokaro in Jharkhand",
          body: "Both were built with Soviet help, so they are easy to swap. **Bhilai** is in Chhattisgarh and **Bokaro** in Jharkhand.",
        },
        {
          title: "Chota Nagpur and Hugli are major regions",
          body: "The Gujarat, Hugli and Chota Nagpur regions are all among the eight **major** industrial regions. The **Brahmaputra valley** is one of the thirteen minor ones.",
        },
      ],
    },
  ],
};
