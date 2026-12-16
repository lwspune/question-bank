import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RD_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industries",
  title: "Industries",
  oneLineDefinition:
    "Industries are grouped by where their raw material comes from (farms, mines, the sea, forests), and India's big steel and textile centres each have a place and a nickname to remember.",
  whyItMatters:
    "Six questions are on this page. Two ask what a marine based industry is, and four are about industrial centres: Jamshedpur, Rourkela and Bokaro, the river beside TISCO, the state of the Rourkela plant, and why Ahmedabad is the Manchester of India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rdin-kinds",
      name: "Kinds of industry by raw material",
      intuition:
        "Ask one question: where does the raw material come from? Cotton comes from a farm, iron ore from a mine, fish from the sea, wood from a forest. The answer names the kind of industry.",
      definition:
        "- **Agro based** industries use plant and animal products from farms: cotton textile, food processing, vegetable oil, dairy, leather.\n" +
        "- **Mineral based** industries use minerals: iron and steel, cement, machine tools.\n" +
        "- **Marine based** industries use products from the **sea or ocean**: **sea food processing**, fish oil.\n" +
        "- **Forest based** industries use forest products: pulp and paper, furniture.\n" +
        "- Industries are also grouped by **size** (small scale, large scale) and by **ownership** (private, public, joint, cooperative).",
      table: {
        columns: ["Kind", "Raw material from", "Examples"],
        rows: [
          { cells: ["Agro based", "Farms", "Cotton textile, dairy, food processing"] },
          { cells: ["Mineral based", "Mines", "Iron and steel, cement"] },
          { cells: ["Marine based", "Sea and ocean", "Sea food processing, fish oil"] },
          { cells: ["Forest based", "Forests", "Pulp and paper, furniture"] },
        ],
      },
      selfCheckExample: {
        prompt: "A factory makes paper from wood pulp. What kind of industry is it, by raw material?",
        steps: ["Wood comes from forests, so a paper mill is forest based."],
        answer: "Forest based",
      },
      practiceSet: [
        { prompt: "Is a cotton textile mill agro based or mineral based?", answer: "Agro based" },
        { prompt: "Is a cement factory agro based or mineral based?", answer: "Mineral based" },
        { prompt: "Name one example of an agro based industry.", answer: "Dairy (or cotton textile, or food processing)" },
        { prompt: "Name the two kinds of industry by size.", answer: "Small scale and large scale" },
      ],
      pyqExampleId: "c94bff78-f505-42f1-8738-24da752e67e6",
      traps: [
        {
          title: "Iron ore is a raw material",
          body: "Iron ore is a mineral that an industry uses. The iron and steel industry that uses it is mineral based.",
        },
        {
          title: "Cotton textile is agro based",
          body: "Cotton grows on farms, so the cotton textile industry is agro based, not marine or mineral based.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdin-centres",
      name: "India's industrial centres",
      intuition:
        "Steel plants grow where iron ore, coal and water are close together, which is why so many lie in the mineral-rich Chota Nagpur region. Textile cities grow where cotton, a damp climate and a port meet.",
      definition:
        "- **Tata Iron and Steel Company (TISCO)**, set up in **1907**, is at **Jamshedpur** in **Jharkhand**, where the **Subarnarekha** and **Kharkai** rivers meet.\n" +
        "- Jamshedpur, Rourkela and Bokaro are important mining and steel centres of the mineral-rich **Chota Nagpur** region.\n" +
        "- **Rourkela** steel plant is in **Odisha** (set up with German help). **Bhilai** is in **Chhattisgarh** and **Durgapur** in **West Bengal**.\n" +
        "- **Ahmedabad** has many cotton textile mills, like Manchester in England, so it is called the **Manchester of India**.\n" +
        "- **Bengaluru** is called the **Silicon Valley of India** for its information technology industry.",
      table: {
        columns: ["Centre", "State", "Known for"],
        rows: [
          { cells: ["Jamshedpur", "Jharkhand", "TISCO steel, on the Subarnarekha"] },
          { cells: ["Bokaro", "Jharkhand", "Steel"] },
          { cells: ["Rourkela", "Odisha", "Steel"] },
          { cells: ["Bhilai", "Chhattisgarh", "Steel"] },
          { cells: ["Durgapur", "West Bengal", "Steel"] },
          { cells: ["Ahmedabad", "Gujarat", "Cotton textiles; the Manchester of India"] },
          { cells: ["Bengaluru", "Karnataka", "Information technology; the Silicon Valley of India"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which Indian city is called the Silicon Valley of India?",
        steps: ["Bengaluru is the centre of India's information technology industry."],
        answer: "Bengaluru",
      },
      practiceSet: [
        { prompt: "In which state is the Bhilai steel plant?", answer: "Chhattisgarh" },
        { prompt: "Why is Ahmedabad compared with Manchester in England?", answer: "Both are big cotton textile centres" },
        { prompt: "In which state is Jamshedpur?", answer: "Jharkhand" },
        { prompt: "In which year was TISCO set up?", answer: "1907" },
      ],
      pyqExampleId: "88715eaf-35ac-4a2b-bbd7-194a5fdd6db1",
      traps: [
        {
          title: "Rourkela is in Odisha",
          body: "Jamshedpur and Bokaro are in Jharkhand, but Rourkela is in Odisha.",
        },
        {
          title: "Subarnarekha, not the Hooghly",
          body: "Jamshedpur stands on the Subarnarekha. The Hooghly flows past Kolkata.",
        },
        {
          title: "Manchester, not Ruhr",
          body: "Ahmedabad is the Manchester of India for its textile mills. The Ruhr is a coal and steel region of Germany.",
        },
      ],
    },
  ],
};
