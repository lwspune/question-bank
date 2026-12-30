import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AI_COLONIES_NOTE: SubtopicNote = {
  subtopicName: "Industrialisation in the Colonies",
  title: "Industrialisation in the Colonies",
  oneLineDefinition:
    "India once supplied the world with fine textiles; Company control and Manchester imports then ruined weavers, until the First World War opened the home market to Indian mills.",
  whyItMatters:
    "8 questions, the biggest page of the chapter, 3 of them from board papers: all parts of one source based question of 2023 on the First World War and Manchester's decline. The NCERT exercises ask about Surat, the gomasthas, Company control of weavers and the American Civil War.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxai-textile-trade",
      name: "India's textile trade and the fall of Surat",
      intuition:
        "When a new group of traders takes over the roads and the ports, the old port through which others traded can empty quickly.",
      definition:
        "- Before machines, Indian **silk and cotton** led the world textile market; the finest cloth often came from India.\n" +
        "- Overland, Armenian and Persian merchants carried cloth from Punjab to Afghanistan, Persia and Central Asia.\n" +
        "- By sea: **Surat** (Gujarat) linked the Gulf and Red Sea; **Masulipatam** and **Hoogly** linked Southeast Asia.\n" +
        "- By the **1750s** this network of Indian merchants was breaking down. European companies won concessions and then **monopoly rights**.\n" +
        "- **Bombay** and **Calcutta** rose as Surat and Hoogly fell, a sign of growing colonial power.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Why Surat declined", "European companies took over; the Indian merchant network, credit and bankers broke down"],
            pyqExampleId: "91c50aad-265d-41c3-8819-5e19d66c6b0c",
          },
          { cells: ["Surat's trade", "Rs 16 million in the last years of the 17th century, Rs 3 million by the 1740s"] },
          { cells: ["Who linked inland weavers to ports", "Supply merchants who gave advances to weavers"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the pre-colonial port on the Coromandel coast.", answer: "Masulipatam" },
        { prompt: "Which ports grew while Surat and Hoogly decayed?", answer: "Bombay and Calcutta" },
      ],
      pyqExampleId: "91c50aad-265d-41c3-8819-5e19d66c6b0c",
      traps: [
        {
          title: "Surat placed on the east coast",
          body: "Surat is on the Gujarat coast; Masulipatam is on the Coromandel coast.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxai-company-weavers",
      name: "How the Company controlled the weavers",
      intuition:
        "Give a weaver money in advance and he is tied to you. He must hand you the cloth, even if another buyer would pay more.",
      definition:
        "- After gaining political power in Bengal and Carnatic in the **1760s and 1770s**, the East India Company asserted a **monopoly** to trade.\n" +
        "- It removed old traders and brokers and appointed a paid servant, the **gomastha**, to supervise weavers, collect supplies and check quality.\n" +
        "- A system of **advances** (loans for raw material) barred the weaver from selling to anyone else.\n" +
        "- Gomasthas were **outsiders** who came with sepoys and peons and punished delays, often by flogging.\n" +
        "- Many weavers deserted villages, revolted, or closed looms and took to farm labour.",
      formula: {
        label: "The chain of control",
        latex: "\\text{political power} \\rightarrow \\text{gomastha} + \\text{advances} \\rightarrow \\text{no other buyer} \\rightarrow \\text{weaver tied to the Company}",
      },
      authoredExample: {
        prompt: "Why were there clashes between weavers and gomasthas? (3 marks)",
        steps: [
          "Gomasthas were outsiders with no social link to the village, unlike the old supply merchants who lived among weavers.",
          "They behaved arrogantly, came with sepoys and peons and punished weavers for late supply.",
          "Weavers could not bargain or sell elsewhere, because advances tied them to the Company at a very low price.",
        ],
        answer: "Harsh outsiders, punishments and a low price that weavers could not escape",
      },
      selfCheckExample: {
        prompt: "Before the Company had political power, why could weavers bargain?",
        steps: [
          "French, Dutch, Portuguese and local buyers all competed for woven cloth, so a weaver could sell to the best buyer.",
        ],
        answer: "Many buyers were competing",
      },
      practiceSet: [
        { prompt: "What was a sepoy?", answer: "The British way of saying sipahi, an Indian soldier in British service" },
        { prompt: "What did many weavers do with their small plots once they took advances?", answer: "They leased them out and gave all their time to weaving" },
      ],
      pyqExampleId: "3cc3bf03-efa1-4deb-8b40-a92070ef2cd5",
      traps: [
        {
          title: "Gomastha called a weaver or an independent trader",
          body: "He was a paid servant of the Company.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxai-manchester",
      name: "Manchester imports and the weavers' troubles",
      intuition:
        "First the weavers lost buyers abroad, then buyers at home, and finally even the cotton they needed became too costly.",
      definition:
        "- British makers pushed for **import duties** on cotton goods at home and got the Company to sell British cloth in India.\n" +
        "- Piece goods were **33 per cent** of India's exports in **1811 to 1812** and only **3 per cent** by **1850 to 1851**.\n" +
        "- Cotton piece goods were over **31 per cent** of the value of Indian imports by **1850** and over **50 per cent** by the 1870s.\n" +
        "- Cheap machine cloth glutted the home market.\n" +
        "- In the **1860s** the **American Civil War** stopped US cotton supplies; Britain bought Indian raw cotton, the price shot up and weavers were starved.\n" +
        "- By the end of the century Indian factories added machine goods.",
      formula: {
        label: "Three blows to weavers",
        latex: "\\text{export market lost} + \\text{home market flooded} + \\text{costly raw cotton} \\rightarrow \\text{distress}",
      },
      authoredExample: {
        prompt: "What two problems did Indian cotton weavers face at the same time in the first half of the nineteenth century? (2 marks)",
        steps: [
          "Their export market collapsed.",
          "Their home market shrank because it was flooded with cheap Manchester cloth that they could not match.",
        ],
        answer: "Lost exports and a home market swamped by cheap imports",
      },
      practiceSet: [
        { prompt: "What did British industrial groups ask their government to put on imported cotton textiles?", answer: "Import duties, so that Manchester cloth would face no outside competition at home" },
        { prompt: "Why was machine made cloth from Manchester so cheap?", answer: "Machines produced it at much lower cost" },
      ],
      pyqExampleId: "6bee7ef1-fd36-4b69-b2aa-13f666a0d46f",
      traps: [
        {
          title: "Raw cotton and cotton cloth mixed up",
          body: "In the 1860s it was raw cotton that left India in large amounts. Weavers, who needed it, had to pay far more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxai-war-boom",
      name: "The First World War and Manchester's decline",
      intuition:
        "When British mills turned to making things for soldiers, their cloth stopped arriving. Indian mills suddenly had buyers waiting at home.",
      definition:
        "- British mills were busy with **war production**, so Manchester imports into India **declined**.\n" +
        "- Indian mills gained a **vast home market**.\n" +
        "- They also supplied the army: jute bags, uniforms, tents, leather boots, saddles.\n" +
        "- New factories opened, old ones ran **multiple shifts**, more workers were hired and hours grew longer.\n" +
        "- After the war Manchester **never recaptured** its position: Britain could not modernise and compete with the US, Germany and Japan.",
      formula: {
        label: "Source question: war to home market",
        latex: "\\text{British mills busy with war} \\rightarrow \\text{fewer imports} \\rightarrow \\text{Indian mills take the home market}",
      },
      authoredExample: {
        prompt: "Why could Britain not win back its place in the Indian market after the war? (2 marks)",
        steps: [
          "Britain could not modernise and compete with the US, Germany and Japan, so its economy weakened.",
          "Its cotton production collapsed and cloth exports fell sharply, while Indian industrialists took over the home market.",
        ],
        answer: "A weakened British industry could not compete, and local makers held on to the market",
      },
      practiceSet: [
        { prompt: "Till when had Indian industrial growth stayed slow?", answer: "Till the First World War" },
        { prompt: "What did local industrialists in the colonies do after the war?", answer: "They strengthened their position, took the place of foreign goods and captured the home market" },
      ],
      pyqExampleId: "10b73e08-7f1d-4400-b0f6-58c29e83d28d",
      traps: [
        {
          title: "War said to damage Indian mills",
          body: "For India's factories the war meant a boom: less competition and large army orders.",
        },
      ],
    },
  ],
};
