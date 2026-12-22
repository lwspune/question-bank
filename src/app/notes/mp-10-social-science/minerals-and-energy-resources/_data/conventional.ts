import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_ME_CONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conventional Sources of Energy",
  title: "Conventional Sources of Energy",
  oneLineDefinition:
    "Conventional energy comes from firewood, cattle dung cake, coal, petroleum, natural gas and electricity; coal is the most plentiful fossil fuel in India.",
  whyItMatters:
    "5 questions, every one a map question of 4 marks. The paper asked for Kakrapar (2023); Satpura, Ennore, Namrup and Talcher (2024); Digboi, Mumbai High and Raniganj (2025); and Mumbai High, Korba and Naraura (2026). All but the 2024 one also mixed in places from other chapters, such as Tuticorin, Goa, Lakshadweep, Sikkim and the Tapi.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxme-coal",
      name: "Coal: its grades and its fields",
      intuition:
        "Coal is old plant material pressed under the ground for millions of years. The deeper and hotter it was buried, the more carbon it holds and the better it burns. So the grades go from wet, weak peat up to hard, shiny anthracite.",
      definition:
        "- Coal is India's **most abundantly available fossil fuel**. It is used for power, for industry and at home, and India depends heavily on it for commercial energy.\n" +
        "**Grades, from lowest to highest:**\n" +
        "- **Peat:** from decaying plants in swamps; low carbon, high moisture, low heating capacity.\n" +
        "- **Lignite:** low grade brown coal, soft, with high moisture. The main reserves are at **Neyveli (Tamil Nadu)**, used to make electricity.\n" +
        "- **Bituminous:** buried deep at higher temperatures; the most popular coal in commercial use. **Metallurgical coal** is high grade bituminous coal for smelting iron in blast furnaces.\n" +
        "- **Anthracite:** the highest quality hard coal.\n" +
        "**Two geological ages:**\n" +
        "- **Gondwana coal**, a little over **200 million years** old, is metallurgical coal. Its main resources are in the **Damodar valley** (West Bengal and Jharkhand): **Jharia, Raniganj and Bokaro**. The Godavari, Mahanadi, Son and Wardha valleys also have coal.\n" +
        "- **Tertiary coal**, only about **55 million years** old, is in **Meghalaya, Assam, Arunachal Pradesh and Nagaland**.\n" +
        "- Coal is bulky and loses weight as it burns to ash, so heavy industries and thermal power stations are set up **on or near the coalfields**.",
      formula: {
        label: "Coal grades from lowest to highest",
        latex: "\\text{peat} \\rightarrow \\text{lignite} \\rightarrow \\text{bituminous} \\rightarrow \\text{anthracite}",
      },
      authoredExample: {
        prompt: "Describe the distribution of coal in India.",
        steps: [
          "India's coal comes from rocks of two geological ages: Gondwana and tertiary.",
          "Gondwana coal is a little over 200 million years old and is metallurgical coal.",
          "Its major resources are in the Damodar valley of West Bengal and Jharkhand: Jharia, Raniganj and Bokaro are the important coalfields.",
          "The Godavari, Mahanadi, Son and Wardha valleys also contain coal.",
          "Tertiary coal, about 55 million years old, occurs in Meghalaya, Assam, Arunachal Pradesh and Nagaland.",
          "Lignite, a low grade coal, is found mainly at Neyveli in Tamil Nadu.",
        ],
        answer:
          "Gondwana coal in the Damodar valley (Jharia, Raniganj, Bokaro) and the Godavari, Mahanadi, Son and Wardha valleys; tertiary coal in Meghalaya, Assam, Arunachal Pradesh and Nagaland; lignite at Neyveli.",
      },
      selfCheckExample: {
        prompt: "Why are thermal power stations and heavy industries usually set up on or near coalfields?",
        steps: [
          "Coal is a bulky material, so carrying it far is costly.",
          "It loses weight when it is used, because it turns to ash.",
          "So it is cheaper to bring the plant to the coal than the coal to the plant.",
        ],
        answer: "Coal is bulky and loses weight as ash on burning, so plants are built close to where it is mined.",
      },
      practiceSet: [
        { prompt: "Where are India's principal lignite reserves?", answer: "Neyveli in Tamil Nadu" },
        { prompt: "Which coal is the highest quality hard coal?", answer: "Anthracite" },
        {
          prompt: "Name the four north-eastern states that have tertiary coal.",
          answer: "Meghalaya, Assam, Arunachal Pradesh and Nagaland",
        },
      ],
      pyqExampleId: "7bdc961a-24e8-461d-8f20-678ecf51f065",
      traps: [
        {
          title: "Tertiary coal as the older one",
          body: "Gondwana coal is the older, at a little over 200 million years. Tertiary coal is about 55 million years old.",
        },
        {
          title: "Lignite as good coal",
          body: "Lignite is a low grade brown coal, soft and moist. Anthracite is the best, and bituminous is the most used.",
        },
        {
          title: "Every Damodar coalfield in one state",
          body: "The Damodar valley spans West Bengal and Jharkhand. Raniganj lies in West Bengal; Jharia and Bokaro lie in Jharkhand.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxme-oil-gas",
      name: "Petroleum and natural gas fields",
      intuition:
        "Oil soaks into porous rock like water in a sponge, and a layer of rock above it acts like a lid. Where the layers bend up into a dome, the oil collects at the top, with the lighter gas sitting above it.",
      definition:
        "- **Petroleum** (mineral oil) is India's next major energy source after coal. It gives fuel for heat and lighting, lubricants for machines and raw materials for many industries.\n" +
        "- **Refineries are a nodal industry** for synthetic textile, fertiliser and many chemical industries.\n" +
        "- Most petroleum in India is found in **anticlines and fault traps** in rocks of the **tertiary age**. The oil bearing layer is porous limestone or sandstone; non-porous layers stop the oil from rising or sinking. Gas, being lighter, usually lies above the oil.\n" +
        "- **Natural gas** is found with petroleum. It is used to make electricity, to heat in industries, as a raw material for chemical, petrochemical and fertilizer industries, and as transport fuel (CNG) and cooking fuel (PNG).\n" +
        "- The first **1,700 km Hazira-Vijaipur-Jagdishpur (HVJ)** gas pipeline, built by GAIL (India), linked the Mumbai High and Bassein gas fields with fertilizer, power and industrial complexes in western and northern India. Gas pipelines have since grown to **18,500 km**.",
      table: {
        columns: ["Field or basin", "Where it lies", "What it gives"],
        rows: [
          {
            cells: ["Mumbai High", "Offshore, in the Arabian Sea off Mumbai (Maharashtra)", "Petroleum; with allied fields, India's major gas reserves"],
            noteAmber: "Board 2025 and 2026 both put Mumbai High on the map question.",
          },
          { cells: ["Ankleshwar", "Gujarat", "Petroleum; the most important field of Gujarat"] },
          { cells: ["Cambay basin", "Gujarat", "Natural gas finds that add to Mumbai High"] },
          {
            cells: ["Digboi", "North-eastern Assam", "Petroleum; Assam is the oldest oil producing state"],
            noteAmber: "Board 2025 asked for Digboi.",
          },
          { cells: ["Naharkatiya and Moran-Hugrijan", "Assam", "Petroleum"] },
          { cells: ["Krishna-Godavari basin", "East coast", "New reserves of natural gas"] },
        ],
      },
      selfCheckExample: {
        prompt: "Explain how petroleum is held in an anticline.",
        steps: [
          "In regions of folding, the rock layers bend up into an anticline or dome.",
          "Oil moves through a porous layer of limestone or sandstone and is trapped at the crest of the upfold.",
          "Non-porous layers above and below stop it from rising or sinking. Gas, being lighter, sits above the oil.",
        ],
        answer: "Oil gathers at the crest of the upfold in a porous layer, sealed by non-porous layers, with gas above it.",
      },
      practiceSet: [
        { prompt: "Which is the oldest oil producing state of India?", answer: "Assam" },
        { prompt: "Where on the east coast have new natural gas reserves been found?", answer: "In the Krishna-Godavari basin" },
        {
          prompt: "Which two gas fields did the HVJ pipeline first link to industries in western and northern India?",
          answer: "Mumbai High and Bassein",
        },
      ],
      pyqExampleId: "507295ab-953f-4b33-8a4d-d91834bee35e",
      traps: [
        {
          title: "Gas below the oil",
          body: "Gas is lighter than oil, so in a trap it usually lies above the oil, not below it.",
        },
        {
          title: "Digboi in Gujarat",
          body: "Digboi, Naharkatiya and Moran-Hugrijan are in Assam. Ankleshwar is the field of Gujarat.",
        },
        {
          title: "Mumbai High on land",
          body: "Mumbai High is an offshore field, in the Arabian Sea off the Mumbai coast. Mark it in the sea, not inside Maharashtra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxme-power",
      name: "Electricity and the power plants on the map",
      intuition:
        "Electricity is made in two main ways: falling water turns a turbine, or burning fuel makes steam that turns it. The power that comes out is exactly the same. What differs is whether the fuel runs out.",
      definition:
        "- **Conventional sources:** firewood, cattle dung cake, coal, petroleum, natural gas and electricity (both hydel and thermal). **Non-conventional sources:** solar, wind, tidal, geothermal, biogas and atomic energy.\n" +
        "- Firewood and cattle dung cake meet **more than 70 per cent** of the energy needs of rural households. This is getting harder as forests shrink, and burning dung wastes valuable manure.\n" +
        "- The **per capita consumption of electricity** is taken as an index of development.\n" +
        "- **Hydro electricity** comes from fast flowing water, a renewable resource. Projects: Bhakra Nangal, the Damodar Valley Corporation, the Kopili Hydel Project.\n" +
        "- **Thermal electricity** comes from burning coal, petroleum and natural gas, which are non-renewable fossil fuels.\n" +
        "- **Nuclear power** is non-conventional in the book. It uses uranium and thorium from Jharkhand and the Aravalli ranges of Rajasthan; the monazite sands of Kerala are rich in thorium.",
      table: {
        columns: ["Power plant", "State and position", "Type"],
        rows: [
          {
            cells: ["Satpura", "Madhya Pradesh, at Sarni in Betul district", "Thermal"],
            noteAmber: "Board 2024 asked for four thermal plants: Satpura, Ennore, Namrup and Talcher.",
          },
          { cells: ["Korba", "Chhattisgarh, on a coalfield", "Thermal"] },
          { cells: ["Talcher", "Odisha", "Thermal"] },
          { cells: ["Ennore", "Tamil Nadu, near Chennai", "Thermal"] },
          { cells: ["Namrup", "Assam, in the north-east", "Thermal"] },
          { cells: ["Naraura", "Uttar Pradesh, on the Ganga", "Nuclear"] },
          { cells: ["Kakrapar", "Gujarat, near Surat", "Nuclear"] },
          { cells: ["Tarapur", "Maharashtra, on the west coast", "Nuclear"] },
          { cells: ["Rawatbhata", "Rajasthan", "Nuclear"] },
          { cells: ["Kaiga", "Karnataka", "Nuclear"] },
          { cells: ["Kalpakkam", "Tamil Nadu, on the east coast", "Nuclear"] },
        ],
      },
      selfCheckExample: {
        prompt: "Distinguish between conventional and non-conventional sources of energy, with two examples of each.",
        steps: [
          "Conventional sources have been in use for a long time, and most of them, like coal and petroleum, are fossil fuels that run out. Examples: coal, firewood.",
          "Non-conventional sources are newer sources, most of them renewable, that India is now developing. Examples: solar energy, wind energy.",
        ],
        answer: "Conventional: long used, mostly exhaustible (coal, firewood). Non-conventional: newer, mostly renewable (solar, wind).",
      },
      practiceSet: [
        { prompt: "Name two hydel projects named in the book.", answer: "Bhakra Nangal and the Kopili Hydel Project (also the Damodar Valley Corporation)" },
        { prompt: "Which sands of Kerala are rich in thorium?", answer: "The monazite sands" },
        {
          prompt: "What share of rural household energy comes from firewood and cattle dung cake?",
          answer: "More than 70 per cent",
        },
      ],
      pyqExampleId: "dc29dc03-5ae8-411a-83da-86dc403d52b1",
      traps: [
        {
          title: "Thermal power as renewable",
          body: "Hydel power uses running water, which is renewable. Thermal power burns coal, oil or gas, which are non-renewable fossil fuels.",
        },
        {
          title: "Nuclear plants marked as thermal",
          body: "Naraura, Kakrapar, Tarapur, Rawatbhata, Kaiga and Kalpakkam are nuclear plants. In the book, nuclear energy is a non-conventional source.",
        },
        {
          title: "Firewood as non-conventional",
          body: "Firewood and cattle dung cake are conventional sources, the most common ones in rural India. Biogas from dung is the non-conventional one.",
        },
        {
          title: "Talcher in the wrong state",
          body: "Talcher is in Odisha and Korba is in Chhattisgarh. Both stand near coal, which is why they were built there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxme-map-method",
      name: "Answering the map question in words",
      intuition:
        "On the outline map you put a dot and a name. Revising without a map, carry each place as a short card: what it is, which state, where in the state, and why it is famous. With the card in your head, the dot goes in the right spot.",
      definition:
        "- The map question (Q23, and its OR) gives **four places for 4 marks**, one mark each. It asked places of this chapter every year from 2023 to 2026, and most years it mixed in rivers, states, capitals and ports from other chapters.\n" +
        "- For each place, know **four facts**: the kind of place, its state, its position, and what it is known for.\n" +
        "**Places from other chapters that these map questions mixed in:**\n" +
        "- **Narmada:** a river; rises at Amarkantak (Madhya Pradesh) and flows west between the Vindhya and Satpura ranges into the Gulf of Khambhat.\n" +
        "- **Tapi:** a river; rises in the Satpura range in Betul (Madhya Pradesh) and flows west through Maharashtra and Gujarat to the Arabian Sea near Surat.\n" +
        "- **Shillong:** the capital of Meghalaya, in the north-east. **Sikkim:** a north-eastern state between Nepal and Bhutan.\n" +
        "- **Goa:** a west coast state south of Maharashtra, with iron ore and the port of Marmagao. **Durg:** in Chhattisgarh, part of the Durg-Bastar-Chandrapur iron ore belt.\n" +
        "- **Lakshadweep:** a Union Territory of coral islands in the Arabian Sea, off Kerala. **Delhi:** the national capital, on the Yamuna. **Tuticorin:** a port on the south-east coast of Tamil Nadu.",
      formula: {
        label: "Four facts for each place",
        latex: "\\text{kind of place} + \\text{state} + \\text{position} + \\text{known for}",
      },
      authoredExample: {
        prompt: "Say in words where these lie: (i) Jharia (ii) Kalpakkam (iii) Ankleshwar (iv) Neyveli.",
        steps: [
          "Jharia: a coalfield in Jharkhand, in the Damodar valley; Gondwana coal.",
          "Kalpakkam: a nuclear power plant in Tamil Nadu, on the east coast.",
          "Ankleshwar: an oil field in Gujarat, the most important one in the state.",
          "Neyveli: in Tamil Nadu; India's main lignite reserves, used to make electricity.",
        ],
        answer:
          "Jharia: coalfield, Jharkhand. Kalpakkam: nuclear plant, Tamil Nadu coast. Ankleshwar: oil field, Gujarat. Neyveli: lignite, Tamil Nadu.",
      },
      selfCheckExample: {
        prompt: "Say in words where Bokaro and Moran-Hugrijan lie, and what each is known for.",
        steps: [
          "Bokaro: a coalfield in Jharkhand, in the Damodar valley.",
          "Moran-Hugrijan: an oil field in Assam, the oldest oil producing state.",
        ],
        answer: "Bokaro: coalfield in the Damodar valley, Jharkhand. Moran-Hugrijan: oil field in Assam.",
      },
      practiceSet: [
        {
          prompt: "Say in words where Kudremukh lies.",
          answer: "In Karnataka, in the Western Ghats; iron ore mines that form a 100 per cent export unit",
        },
        {
          prompt: "Which river rises at Amarkantak and flows west into the Gulf of Khambhat?",
          answer: "The Narmada",
        },
        {
          prompt: "Which Union Territory of coral islands lies in the Arabian Sea off Kerala?",
          answer: "Lakshadweep",
        },
      ],
      pyqExampleId: "9ab47050-fa98-4c4f-b95e-ac2e0ceb5222",
      traps: [
        {
          title: "Swapping the two western rivers",
          body: "Both flow west. The Narmada rises at Amarkantak and enters the Gulf of Khambhat; the Tapi rises in the Satpura range in Betul and reaches the sea near Surat.",
        },
        {
          title: "Thrown by a misprinted name",
          body: "The 2023 paper printed Kakrapar as Kakapara and Chitradurga as Chitradurg. Mark the place the name points to: the nuclear plant near Surat, and the iron ore area of Karnataka.",
        },
        {
          title: "A dot without its label",
          body: "The mark needs the place named on the map beside its dot. Write each name clearly next to the dot you put.",
        },
      ],
    },
  ],
};
