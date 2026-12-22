import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_ME_FERROUS_NOTE: SubtopicNote = {
  subtopicName: "Ferrous and Non-ferrous Minerals",
  title: "Ferrous and Non-ferrous Minerals",
  oneLineDefinition:
    "Ferrous minerals hold iron; non-ferrous metals such as copper and bauxite do not, and India is short of most of them.",
  whyItMatters:
    "3 questions, all map questions of 4 marks. The 2023 paper asked iron ore mines: Kudremukh, Ratnagiri, Chitradurga and Goa, or in its OR Ballari, Chikkamagaluru, Bailadila and Mayurbhanj. The 2026 paper asked Gua and Ballari with two Golden Quadrilateral cities.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxme-metal-ores",
      name: "Iron ore, manganese, copper and bauxite",
      intuition:
        "Iron is the backbone of every factory, from bridges to bicycles, so iron ore matters most. Manganese is the helper that goes into steel. Copper carries electricity and bauxite gives aluminium, but India has to buy much of its copper from outside.",
      definition:
        "- **Ferrous minerals** give about three-fourths of the value of all metallic minerals produced in India. India exports a good amount of them after meeting its own needs.\n" +
        "- **Magnetite** is the finest iron ore, with up to 70 per cent iron and strong magnetic qualities, useful in the electrical industry.\n" +
        "- **Hematite** has a little less iron (50 to 60 per cent) but is the ore used in the largest quantity by industry.\n" +
        "- In 2018-19 almost all iron ore (97 per cent) came from Odisha, Chhattisgarh, Karnataka and Jharkhand.\n" +
        "- **Manganese** goes mainly into steel and ferro-manganese alloy; nearly 10 kg is needed for one tonne of steel. It is also used for bleaching powder, insecticides and paints.\n" +
        "- **Copper:** India is critically short of it. It is malleable, ductile and a good conductor, so it goes into electric cables and electronics. Leading mines: Balaghat (Madhya Pradesh), **Khetri (Rajasthan)** and Singhbhum district (Jharkhand).\n" +
        "- **Bauxite** is a clay-like ore from which alumina and then aluminium are made. Deposits lie in the Amarkantak plateau, Maikal hills and the Bilaspur-Katni plateau. Odisha led in 2016-17, with the Panchpatmali deposits of Koraput district.",
      formula: {
        label: "Iron content of the two main iron ores",
        latex: "\\text{magnetite: up to } 70\\% \\qquad \\text{hematite: } 50 \\text{ to } 60\\%",
      },
      authoredExample: {
        prompt: "Distinguish between magnetite and hematite iron ore.",
        steps: [
          "Iron content: magnetite has up to 70 per cent iron; hematite has 50 to 60 per cent.",
          "Quality: magnetite is the finest iron ore; hematite is slightly poorer.",
          "Use: magnetite has excellent magnetic qualities, valued in the electrical industry; hematite is the most used industrial iron ore by quantity.",
        ],
        answer: "Magnetite is richer (up to 70 per cent iron) and magnetic; hematite is poorer (50 to 60 per cent) but used in the largest quantity.",
      },
      selfCheckExample: {
        prompt: "About how much manganese goes into one tonne of steel? Name two other things made with manganese.",
        steps: [
          "Nearly 10 kg of manganese is needed to make one tonne of steel.",
          "Manganese is also used to make bleaching powder, insecticides and paints.",
        ],
        answer: "Nearly 10 kg; bleaching powder and paints (or insecticides).",
      },
      practiceSet: [
        { prompt: "Which copper mines lie in Rajasthan?", answer: "Khetri" },
        { prompt: "In which district of Odisha are the Panchpatmali bauxite deposits?", answer: "Koraput" },
        { prompt: "Which four states gave 97 per cent of India's iron ore in 2018-19?", answer: "Odisha, Chhattisgarh, Karnataka and Jharkhand" },
      ],
      pyqExampleId: "14d9a055-92b2-4fe3-9af4-c3423a93ee85",
      traps: [
        {
          title: "Hematite as the richest ore",
          body: "Magnetite holds more iron (up to 70 per cent). Hematite has less but is used the most by industry.",
        },
        {
          title: "Balaghat in Rajasthan",
          body: "Balaghat copper mines are in Madhya Pradesh. Rajasthan's copper comes from Khetri.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxme-iron-belts",
      name: "The four iron ore belts",
      intuition:
        "India's iron ore is not spread everywhere. It sits in four long belts, three in the east and south-east of the peninsula and one along the west coast. Learn each belt with its states, its famous mine and one fact.",
      definition:
        "- Iron ore is the basic mineral of industry, and India has plenty of good quality ore.\n" +
        "- The book names four belts. Each answer on a mine should give its belt and its state.\n" +
        "- **Kudre** means horse in Kannada: the highest peak of the Western Ghats in Karnataka looks like a horse's face. The **Bailadila** hills look like the hump of an ox, which gives them their name.",
      table: {
        columns: ["Belt", "States", "Mines to know", "Fact to remember"],
        rows: [
          {
            cells: [
              "Odisha-Jharkhand",
              "Odisha, Jharkhand",
              "Badampahar (Mayurbhanj and Kendujhar districts); Gua and Noamundi (Singhbhum)",
              "High grade hematite",
            ],
          },
          {
            cells: [
              "Durg-Bastar-Chandrapur",
              "Chhattisgarh, Maharashtra",
              "Bailadila range, Bastar district of Chhattisgarh",
              "14 deposits of super high grade hematite; exported to Japan and South Korea through Visakhapatnam port",
            ],
          },
          {
            cells: [
              "Ballari-Chitradurga-Chikkamagaluru-Tumakuru",
              "Karnataka",
              "Kudremukh in the Western Ghats",
              "A 100 per cent export unit; the ore goes as slurry by pipeline to a port near Mangaluru",
            ],
            noteAmber: "Board 2023 asked Ballari, Chikkamagaluru, Bailadila and Mayurbhanj: three of the four belts in one question.",
          },
          {
            cells: [
              "Maharashtra-Goa",
              "Goa, Maharashtra (Ratnagiri district)",
              "Goa, Ratnagiri",
              "Ores not of very high quality but worked well; exported through Marmagao port",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "How does iron ore from Kudremukh reach the coast?",
        steps: [
          "The ore is mixed with water into a slurry.",
          "The slurry is sent through a pipeline to a port near Mangaluru.",
        ],
        answer: "As slurry, through a pipeline to a port near Mangaluru.",
      },
      practiceSet: [
        { prompt: "Through which port is Bailadila ore sent abroad, and to which two countries?", answer: "Visakhapatnam; Japan and South Korea" },
        { prompt: "In which state are the Noamundi iron ore mines?", answer: "Jharkhand" },
        { prompt: "Through which port is the ore of the Maharashtra-Goa belt exported?", answer: "Marmagao" },
      ],
      pyqExampleId: "c68d73a0-f5b4-49ae-be31-24c57ad4c461",
      traps: [
        {
          title: "Bailadila in Odisha",
          body: "Bailadila is in Chhattisgarh, in the Durg-Bastar-Chandrapur belt. Odisha's famous iron ore mine is Badampahar.",
        },
        {
          title: "Goa ore as the best in India",
          body: "The Maharashtra-Goa ores are not of very high quality. The super high grade hematite is at Bailadila.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxme-map-in-words",
      name: "Answering a mixed map question",
      intuition:
        "The map question gives four places and you mark each on an outline map of India. Often two places come from this chapter and two from another. Know where each place sits before the exam, so the dot goes in the right state.",
      definition:
        "- Read what kind of place each one is: a mine, a coalfield, a power plant, a port or a city.\n" +
        "- Put the place in its **state** first, then in the right part of the state (north, coast, a river, a hill range).\n" +
        "- Write the name beside the dot and add a key if the question asks for one.\n" +
        "- The Rajasthan paper mixes chapters: an iron ore mine may come with a city on the Golden Quadrilateral or an airport, so revise the Lifelines chapter too.",
      formula: {
        label: "Four steps for each place",
        latex: "\\text{kind of place} \\rightarrow \\text{state} \\rightarrow \\text{part of the state} \\rightarrow \\text{name it on the map}",
      },
      authoredExample: {
        prompt: "Say in words where you would mark Badampahar and Noamundi.",
        steps: [
          "Both are iron ore mines of the Odisha-Jharkhand belt.",
          "Badampahar is in Odisha, in the Mayurbhanj and Kendujhar districts in the north of the state.",
          "Noamundi is just across the border in the Singhbhum district of Jharkhand.",
        ],
        answer: "Badampahar in northern Odisha; Noamundi in the Singhbhum district of Jharkhand, next to it.",
      },
      selfCheckExample: {
        prompt: "Say in words where you would mark the Khetri copper mines.",
        steps: [
          "Khetri is a copper mine, so it is a non-ferrous mineral site.",
          "It lies in Rajasthan, in the north-east of the state (Jhunjhunu district).",
        ],
        answer: "In north-eastern Rajasthan, in Jhunjhunu district.",
      },
      practiceSet: [
        { prompt: "In which state is the Kudremukh iron ore mine?", answer: "Karnataka" },
        { prompt: "In which state is Ratnagiri district?", answer: "Maharashtra" },
        { prompt: "Which iron ore belt does Chitradurga belong to?", answer: "The Ballari-Chitradurga-Chikkamagaluru-Tumakuru belt of Karnataka" },
      ],
      pyqExampleId: "ef0b0ae6-9558-4949-b139-ad521d8715d6",
      traps: [
        {
          title: "Marking the belt, not the mine",
          body: "The question names one mine. Put one dot at that mine, not a shaded belt across several states.",
        },
        {
          title: "Skipping the places from other chapters",
          body: "Half the map question may come from another chapter, such as Golden Quadrilateral cities or airports. Revise those places with this chapter.",
        },
      ],
    },
  ],
};
