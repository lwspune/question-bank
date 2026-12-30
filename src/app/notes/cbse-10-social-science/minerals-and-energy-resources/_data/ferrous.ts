import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_ME_FERROUS_NOTE: SubtopicNote = {
  subtopicName: "Ferrous and Non-ferrous Minerals",
  title: "Ferrous and Non-ferrous Minerals",
  oneLineDefinition:
    "Ferrous minerals contain iron and feed the metal industries, while non-ferrous ones such as copper and bauxite contain none.",
  whyItMatters:
    "14 questions. Board papers of 2023 to 2026 matched minerals to groups, uses and mines, asked the Durg-Bastar-Chandrapur belt, manganese and bauxite states, a passage on iron ore and the ferrous and non-ferrous difference.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxme-metal-groups",
      name: "Ferrous, non-ferrous and precious metals",
      intuition:
        "Ask one question of any metal mineral: does it go with iron? If yes it is ferrous. If not, check whether it is one of the costly ornament metals before calling it non-ferrous.",
      definition:
        "- **Ferrous:** iron ore, manganese, nickel, cobalt.\n" +
        "- **Non-ferrous:** copper, bauxite, lead, zinc.\n" +
        "- **Precious:** gold, silver, platinum.\n" +
        "- Ferrous minerals make up about **three fourths** of the total value of metallic mineral production. India exports a large amount after meeting its own needs.\n" +
        "- India's reserves and output of non-ferrous minerals are not very satisfactory.",
      table: {
        columns: ["Point", "Ferrous", "Non-ferrous"],
        rows: [
          { cells: ["Iron content", "Contain iron", "Contain no iron"], noteAmber: "Asked as a difference in 2026 and in the NCERT exercise.", pyqExampleId: "908fa49f-888c-4cfb-9e64-107d74a7976a" },
          { cells: ["Examples", "Iron ore, manganese", "Copper, bauxite"] },
          { cells: ["Strength in India", "About three fourths of metallic mineral value", "Reserves not very satisfactory"] },
          { cells: ["Main use", "Base for metallurgical industries", "Metallurgical, engineering and electrical industries"] },
        ],
        caption: "Give the points in pairs, one side against the other.",
      },
      pyqExampleId: "908fa49f-888c-4cfb-9e64-107d74a7976a",
      selfCheckExample: {
        prompt: "Which of these is ferrous: zinc, cobalt, lead, gold?",
        steps: ["Only one of them is grouped with iron.", "Zinc and lead are non-ferrous and gold is precious."],
        answer: "Cobalt",
      },
      practiceSet: [
        { prompt: "To which group does platinum belong?", answer: "Precious metals" },
        { prompt: "Name two non-ferrous minerals other than copper and bauxite.", answer: "Lead and zinc" },
      ],
      traps: [
        {
          title: "Nickel counted as non-ferrous",
          body: "Nickel, manganese and cobalt are all ferrous, though none of them is iron itself.",
        },
        {
          title: "One-sided difference",
          body: "A point about ferrous minerals earns little without the matching point about non-ferrous ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxme-iron-ore",
      name: "Iron ore: types and belts",
      intuition:
        "Two ores matter. One is richer in iron and magnetic. The other is a little leaner but is used far more. Then learn four belts from east to west.",
      definition:
        "- **Magnetite:** finest ore, up to 70 per cent iron, excellent magnetic quality, valued in the electrical industry.\n" +
        "- **Hematite:** most important industrial ore by quantity used, 50 to 60 per cent iron.\n" +
        "- In 2018 to 2019, 97 per cent of output came from Odisha, Chhattisgarh, Karnataka and Jharkhand.\n" +
        "- Iron ore is the backbone of industrial development.",
      table: {
        columns: ["Belt", "Places", "Remember"],
        rows: [
          { cells: ["Odisha-Jharkhand", "Badampahar (Mayurbhanj, Kendujhar), Gua and Noamundi (Singbhum)", "High grade hematite"] },
          { cells: ["Durg-Bastar-Chandrapur", "Bailadila hills in Bastar, Chhattisgarh and Maharashtra", "14 deposits of super high grade hematite, exported to Japan and South Korea through Vishakhapatnam"], noteAmber: "2023 asked for three features of this belt.", pyqExampleId: "9e96986d-a418-4c8e-b9b8-faafc04891e0" },
          { cells: ["Ballari-Chitradurga-Chikkamagaluru-Tumakuru", "Kudremukh in the Western Ghats of Karnataka", "100 per cent export unit, ore sent as slurry by pipeline to a port near Mangaluru"] },
          { cells: ["Maharashtra-Goa", "Goa and Ratnagiri district", "Ore not of very high quality, exported through Marmagao port"] },
        ],
        caption: "Learn each belt with one place and one special fact.",
      },
      pyqExampleId: "9e96986d-a418-4c8e-b9b8-faafc04891e0",
      selfCheckExample: {
        prompt: "Which port ships ore from the Maharashtra-Goa belt?",
        steps: ["It is the port in Goa."],
        answer: "Marmagao",
      },
      practiceSet: [
        { prompt: "How does the ore from Kudremukh reach the port?", answer: "As slurry through a pipeline to a port near Mangaluru" },
        { prompt: "Gua and Noamundi lie in which district?", answer: "Singbhum, in Jharkhand" },
      ],
      traps: [
        {
          title: "Magnetite and hematite swapped",
          body: "Magnetite has more iron. Hematite is used in larger quantity by industry. The paper asks both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxme-other-metals",
      name: "Manganese, copper and bauxite",
      intuition:
        "Three metals, three questions each: what is it for, where is it mined, and which state leads.",
      definition:
        "- **Manganese:** steel and ferro-manganese alloy (nearly 10 kg for one tonne of steel), bleaching powder, insecticides, paints.\n" +
        "- **Manganese shares, 2018 to 2019:** Madhya Pradesh 33, Maharashtra 27, Odisha 16, Karnataka 12, Andhra Pradesh 10 per cent.\n" +
        "- **Copper:** India is critically short. It is malleable, ductile and a good conductor.\n" +
        "- **Bauxite:** the ore of aluminium, which is strong, very light, a good conductor and malleable.",
      table: {
        columns: ["Mineral", "Used for", "Where mined"],
        rows: [
          { cells: ["Manganese", "Steel, bleaching powder, paints", "Madhya Pradesh leads"] },
          { cells: ["Copper", "Electric cables, electronics, chemicals", "Balaghat (Madhya Pradesh), Khetri (Rajasthan), Singhbhum (Jharkhand)"], noteAmber: "2025 matched copper, bauxite, mica and manganese to uses.", pyqExampleId: "7865b6ee-1108-4b79-baac-4dc14a8961ea" },
          { cells: ["Bauxite", "Alumina and aluminium", "Amarkantak plateau, Maikal hills, Bilaspur-Katni; Odisha leads, Panchpatmali in Koraput"] },
        ],
      },
      pyqExampleId: "7865b6ee-1108-4b79-baac-4dc14a8961ea",
      selfCheckExample: {
        prompt: "Which Indian state was the largest producer of bauxite, and where is its chief deposit?",
        steps: ["The book names the state and the district."],
        answer: "Odisha, with the Panchpatmali deposits in Koraput district",
      },
      practiceSet: [
        { prompt: "Khetri mines are famous for which mineral?", answer: "Copper" },
        { prompt: "About how much manganese goes into a tonne of steel?", answer: "Nearly 10 kg" },
      ],
      traps: [
        {
          title: "Manganese leader and bauxite leader mixed",
          body: "Madhya Pradesh leads in manganese. Odisha leads in bauxite.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxme-mine-places",
      name: "Mines and ports to match and mark",
      intuition:
        "For a match or a map item you need only two words for each name: what it is and which state it is in.",
      definition:
        "- Learn each mine with its mineral and state.\n" +
        "- For a map item, picture the state first, then the part of the state.\n" +
        "- The paper gives four places and asks for any three.",
      table: {
        columns: ["Place", "What it is", "Where"],
        rows: [
          { cells: ["Bailadila", "Iron ore mines", "Southern Chhattisgarh, Bastar region"], noteAmber: "Map item in 2024.", pyqExampleId: "1be75da2-4860-4b83-a942-7578347dc052" },
          { cells: ["Gaya and Hazaribagh", "Mica", "Bihar and Jharkhand"], noteAmber: "Matched in 2025." },
          { cells: ["Maikala hills", "Bauxite", "Madhya Pradesh and Chhattisgarh"] },
          { cells: ["Kandla", "Sea port", "Gulf of Kachchh, Gujarat"] },
          { cells: ["Singrauli", "Coal", "Madhya Pradesh"] },
        ],
      },
      pyqExampleId: "1be75da2-4860-4b83-a942-7578347dc052",
      selfCheckExample: {
        prompt: "In which state and region are the Kudremukh iron ore mines?",
        steps: ["They are in the Western Ghats."],
        answer: "Karnataka, in the Western Ghats",
      },
      practiceSet: [
        { prompt: "Badampahar mines supply which mineral?", answer: "Iron ore (hematite), in Odisha" },
        { prompt: "Which port sends Bailadila ore abroad?", answer: "Vishakhapatnam" },
      ],
      traps: [
        {
          title: "Marking without a label",
          body: "A symbol alone does not score. Write the name of the place next to it.",
        },
      ],
    },
  ],
};
