import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_ME_FERROUS_NOTE: SubtopicNote = {
  subtopicName: "Ferrous and Non-ferrous Minerals",
  title: "Ferrous and Non-ferrous Minerals",
  oneLineDefinition:
    "Ferrous minerals such as iron ore and manganese contain iron and give about three-fourths of the value of India's metallic minerals; non-ferrous minerals such as copper and bauxite do not.",
  whyItMatters:
    "2 questions, both from 2023. The 4-mark OR question asked for four iron ore belts of India, and the map question asked for Bailadila along with the Narmada, Shillong and the HVJ gas pipeline.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxme-iron-belts",
      name: "Iron ore, manganese and the four iron ore belts",
      intuition:
        "Iron ore is the backbone of industry: no iron, no steel, no machines. India's good ore sits in four belts, and each belt has one or two famous mines. Learn the belt name, its state and its star mine together.",
      definition:
        "- **Ferrous minerals** give about **three-fourths** of the value of India's metallic mineral production. They are the base of the metallurgical industries, and India exports a good amount after meeting its own needs.\n" +
        "- **Magnetite** is the finest iron ore, with up to **70 per cent** iron. Its magnetic quality makes it valuable in the electrical industry.\n" +
        "- **Hematite** is the most important industrial ore by the quantity used, with **50 to 60 per cent** iron.\n" +
        "- In 2018 to 19, about **97 per cent** of iron ore came from **Odisha, Chhattisgarh, Karnataka and Jharkhand**.\n" +
        "- **Manganese** is used to make steel and ferro-manganese alloy: nearly **10 kg** of it goes into one tonne of steel. It is also used for bleaching powder, insecticides and paints. **Madhya Pradesh** had the largest share of its production (33 per cent) in 2018 to 19.",
      table: {
        columns: ["Belt", "State", "Key mines and facts"],
        rows: [
          {
            cells: [
              "Odisha-Jharkhand belt",
              "Odisha and Jharkhand",
              "High grade hematite at Badampahar (Mayurbhanj and Kendujhar, Odisha); Gua and Noamundi in Singhbhum (Jharkhand)",
            ],
            noteAmber: "Board 2023 asked for four iron ore belts: give each with its state and a mine.",
          },
          {
            cells: [
              "Durg-Bastar-Chandrapur belt",
              "Chhattisgarh and Maharashtra",
              "Bailadila hills in Bastar: 14 deposits of super high grade hematite, exported to Japan and South Korea through Visakhapatnam port",
            ],
          },
          {
            cells: [
              "Ballari-Chitradurga-Chikkamagaluru-Tumakuru belt",
              "Karnataka",
              "Kudremukh mines in the Western Ghats: a 100 per cent export unit; the ore goes as slurry by pipeline to a port near Mangaluru",
            ],
          },
          {
            cells: [
              "Maharashtra-Goa belt",
              "Goa and Ratnagiri district of Maharashtra",
              "Ore not of very high quality but well used; exported through Marmagao port",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Write two differences between magnetite and hematite.",
        steps: [
          "Iron content: magnetite has up to 70 per cent; hematite has 50 to 60 per cent.",
          "Use: magnetite is valued in the electrical industry for its magnetic quality; hematite is the most used industrial ore by quantity.",
        ],
        answer:
          "Magnetite is richer (up to 70 per cent iron) and magnetic; hematite has a little less iron (50 to 60 per cent) but is used in the largest quantity.",
      },
      practiceSet: [
        { prompt: "About how much manganese is needed to make one tonne of steel?", answer: "Nearly 10 kg" },
        {
          prompt: "Through which port is iron ore from the Bailadila hills sent to Japan and South Korea?",
          answer: "Visakhapatnam",
        },
        {
          prompt: "Which four states gave about 97 per cent of India's iron ore in 2018 to 19?",
          answer: "Odisha, Chhattisgarh, Karnataka and Jharkhand",
        },
      ],
      pyqExampleId: "0bd5663e-d868-409d-89e8-41f9f485bd14",
      traps: [
        {
          title: "Hematite as the finest ore",
          body: "Magnetite is the finest iron ore (up to 70 per cent iron). Hematite has less iron but is used in the largest quantity.",
        },
        {
          title: "Kudremukh ore by train",
          body: "Kudremukh ore is turned into slurry and sent through a pipeline to a port near Mangaluru.",
        },
        {
          title: "The wrong port for Bailadila",
          body: "Bailadila ore goes out through Visakhapatnam on the east coast. Marmagao in Goa serves the Maharashtra-Goa belt.",
        },
        {
          title: "Half a belt name",
          body: "Write the whole belt name and its state, such as Durg-Bastar-Chandrapur belt in Chhattisgarh and Maharashtra, then one mine. A bare state name does not count as a belt.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxme-mine-places",
      name: "Non-ferrous and other minerals, and where the mines lie",
      intuition:
        "Copper, bauxite, mica and limestone each do one big job: wires, aluminium, electronics, cement. For each mineral, remember that job and two or three places. Those places are what the map question picks from.",
      definition:
        "- India's reserves and output of **non-ferrous minerals** (copper, bauxite, lead, zinc, gold) are not very satisfactory, yet they matter to metallurgical, engineering and electrical industries.\n" +
        "- **Copper:** India is critically short of it. It is malleable, ductile and a good conductor, so it goes into electrical cables, electronics and chemical industries.\n" +
        "- **Bauxite:** a clay-like substance from which alumina and then aluminium are obtained. It forms by the decomposition of rocks rich in aluminium silicates. Aluminium joins the strength of a metal like iron with extreme lightness, good conductivity and great malleability.\n" +
        "- **Mica:** made of plates or leaves that split into thin sheets. Its di-electric strength, low power loss, insulating property and resistance to high voltage make it indispensable in electric and electronic industries.\n" +
        "- **Limestone:** a rock mineral of calcium carbonates (or calcium and magnesium carbonates) in sedimentary rocks. It is the basic raw material for cement and is needed to smelt iron ore in the blast furnace.\n" +
        "- On a map question, write for each place what it is, its state and what it is known for.",
      table: {
        columns: ["Place", "State", "Known for"],
        rows: [
          {
            cells: ["Bailadila", "Chhattisgarh (Bastar)", "Very high grade hematite iron ore"],
            noteAmber: "Board 2023 put Bailadila on the map question.",
          },
          { cells: ["Kudremukh", "Karnataka (Western Ghats)", "Iron ore, a 100 per cent export unit"] },
          { cells: ["Badampahar", "Odisha", "High grade hematite iron ore"] },
          { cells: ["Balaghat", "Madhya Pradesh", "Copper mines"] },
          { cells: ["Khetri", "Rajasthan", "Copper mines"] },
          { cells: ["Singhbhum district", "Jharkhand", "Copper, and iron ore at Gua and Noamundi"] },
          { cells: ["Panchpatmali (Koraput district)", "Odisha", "The state's most important bauxite deposits"] },
          {
            cells: [
              "Amarkantak plateau, Maikal hills, Bilaspur-Katni plateau",
              "Madhya Pradesh and Chhattisgarh",
              "Bauxite",
            ],
          },
          { cells: ["Koderma-Gaya-Hazaribagh belt", "Jharkhand", "The leading mica belt, on the northern edge of the Chota Nagpur plateau"] },
          { cells: ["Ajmer", "Rajasthan", "Mica"] },
          { cells: ["Nellore", "Andhra Pradesh", "Mica belt"] },
        ],
      },
      selfCheckExample: {
        prompt: "Distinguish between ferrous and non-ferrous minerals, with one example of each.",
        steps: [
          "Ferrous minerals contain iron; they give about three-fourths of the value of India's metallic minerals. Example: iron ore or manganese.",
          "Non-ferrous minerals contain no iron; India's output of them is not very satisfactory. Example: copper or bauxite.",
        ],
        answer: "Ferrous minerals contain iron (iron ore, manganese); non-ferrous minerals do not (copper, bauxite).",
      },
      practiceSet: [
        { prompt: "Which mineral is the basic raw material of the cement industry?", answer: "Limestone" },
        {
          prompt: "Give two properties of mica that make it useful in the electronic industry.",
          answer: "Its excellent di-electric strength and its insulating property (also low power loss and resistance to high voltage)",
        },
        { prompt: "Name the copper mines of Rajasthan.", answer: "Khetri" },
      ],
      pyqExampleId: "3bf3faeb-cb97-4033-aee8-da6f785a12bb",
      traps: [
        {
          title: "Bauxite is aluminium",
          body: "Bauxite is the ore. Alumina is taken from it first, and aluminium after that.",
        },
        {
          title: "Koderma for iron",
          body: "Koderma in Jharkhand leads in mica, not iron ore. Its belt runs with Gaya and Hazaribagh.",
        },
        {
          title: "Limestone only for cement",
          body: "Limestone is also needed to smelt iron ore in the blast furnace. Give both uses when a question asks why it matters.",
        },
        {
          title: "Copper as a strength of India",
          body: "India is critically deficient in both the reserves and the production of copper. Write that it is short of copper, then name the Balaghat, Khetri and Singhbhum mines.",
        },
      ],
    },
  ],
};
