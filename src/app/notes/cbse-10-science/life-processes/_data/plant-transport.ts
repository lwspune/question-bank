import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LP_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Plants",
  title: "Transport in Plants: Xylem, Transpiration and Phloem",
  oneLineDefinition:
    "Xylem carries water and minerals up from the roots, pulled mainly by transpiration from the leaves; phloem carries food and other soluble products from the leaves to every part of the plant, which is called translocation.",
  whyItMatters:
    "19 questions, fourteen of them from the board papers. The board asks how water from the soil reaches the topmost leaves (2024 twice, 2026), what transpiration does for the plant, why water enters the root, and what translocation carries and where.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslp-xylem",
      name: "Water transport and transpiration",
      intuition:
        "Root cells take up ions from the soil, so water follows them in. Up top, leaves lose water vapour through their stomata all day, and the water lost is pulled up from below, like drinking through a very long straw.",
      definition:
        "- **Xylem** moves **water and minerals** obtained from the soil. Its **vessels and tracheids** in roots, stems and leaves form a **continuous system** of water-conducting channels.\n" +
        "- At the roots, cells **take up ions** from the soil. This creates a **difference in ion concentration** between root and soil, so **water moves into the root** and is pushed up the xylem (root pressure).\n" +
        "- **Transpiration:** loss of water as **vapour** from the aerial parts of the plant, mainly through **stomata**. It creates a **suction** that pulls water up the xylem: the **main driving force**, especially in the **day** when stomata are open. Root pressure matters more at night.\n" +
        "- Transpiration also helps in **temperature regulation**.\n" +
        "- Plants need less energy than animals because they do not move and have many dead cells, so their transport system is **relatively slow**.",
      formula: {
        label: "Path of water",
        latex: "\\text{Soil} \\rightarrow \\text{Root hairs} \\rightarrow \\text{Xylem of root, stem, leaf} \\rightarrow \\text{Stomata (vapour)}",
      },
      authoredExample: {
        prompt: "We water the soil, yet the water reaches the topmost leaves. Explain how.",
        steps: [
          "Root cells take up ions from the soil, creating a concentration difference, so water enters the root.",
          "The xylem of root, stem and leaves forms one continuous channel.",
          "Leaves lose water vapour through stomata (transpiration); the lost water is replaced from the xylem, creating a suction.",
          "This suction pulls the water column up from the roots to the top leaves.",
        ],
        answer: "Root pressure plus the suction created by transpiration",
      },
      practiceSet: [
        { prompt: "Why does water enter the root?", answer: "Root cells take up ions, creating a difference in ion concentration with the soil" },
        { prompt: "Name the process that creates a suction force pulling water up in plants.", answer: "Transpiration" },
        { prompt: "What would happen if the xylem of a plant were removed?", answer: "Water and minerals could not reach the leaves; the plant would wilt and die" },
      ],
      pyqExampleId: "5ee20105-b77c-4215-8ca3-7a4d24107ffc",
      traps: [
        {
          title: "Saying xylem is only in the roots",
          body: "Xylem runs through roots, stems and leaves as one continuous system (board 2025: that Reason is false).",
        },
        {
          title: "Transpiration only wastes water",
          body: "It also pulls water and minerals up and keeps the leaves cool. That is why it is called a necessary evil.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-translocation",
      name: "Phloem and translocation",
      intuition:
        "Sugar is made in the leaves but needed everywhere: in roots, fruits, seeds and growing tips. The phloem acts as a delivery service, and unlike the xylem it spends energy to push its load wherever it is needed.",
      definition:
        "- **Translocation:** the transport of **soluble products of photosynthesis** (and amino acids, other substances) from the **leaves to other parts** of the plant, through the **phloem**.\n" +
        "- It occurs in **sieve tubes** with the help of **companion cells**, in both **upward and downward** directions.\n" +
        "- It uses **energy from ATP**: sugar loaded into the phloem raises its osmotic pressure, water moves in, and the pressure moves the material to tissues with less pressure.\n" +
        "- Xylem and phloem together form the **vascular bundle**.",
      table: {
        columns: ["Point", "Xylem", "Phloem"],
        rows: [
          { cells: ["Carries", "Water and minerals", "Food (sugars), amino acids"] },
          { cells: ["Direction", "Upward, roots to leaves", "Both ways, leaves to other parts"] },
          { cells: ["Energy", "Physical forces (transpiration pull, root pressure)", "Uses ATP"] },
          {
            cells: ["Process name", "Conduction of water", "Translocation"],
            pyqExampleId: "06f39bfb-03b1-4932-b994-4ca8c22bab81",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is translocation?", answer: "Transport of soluble products of photosynthesis from the leaves to other parts, through phloem" },
        { prompt: "Name the tissues that form the vascular bundle and their functions.", answer: "Xylem carries water and minerals; phloem carries food" },
        { prompt: "Does translocation need energy?", answer: "Yes: energy from ATP" },
      ],
      pyqExampleId: "4df65f08-8442-4b0d-8e1c-6a01a17bbe90",
      traps: [
        {
          title: "Translocation of water",
          body: "Translocation moves organic substances such as sugars from the leaves. Water and minerals go up the xylem (board 2026).",
        },
        {
          title: "Phloem works only downward",
          body: "Phloem carries food both upward and downward, to wherever it is needed.",
        },
      ],
    },
  ],
};
