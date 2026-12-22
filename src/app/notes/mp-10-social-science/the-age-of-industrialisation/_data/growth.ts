import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AI_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "The Peculiarities of Industrial Growth",
  title: "The Peculiarities of Industrial Growth: Yarn, Swadeshi, the War and the Handloom",
  oneLineDefinition:
    "Indian mills first made coarse yarn to stay clear of Manchester, turned to cloth after 1906 and boomed in the First World War, while small workshops and handlooms still employed most industrial workers.",
  whyItMatters:
    "2 questions: the 2026 paper asked, for 3 marks, why industrial production in India increased during the First World War, and the 2024 paper asked, for 2 marks, what problem weavers and artisans faced at the end of the nineteenth century.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxai-war",
      name: "From yarn to cloth, and the wartime boom",
      intuition:
        "Indian mill owners first kept out of Manchester's way. Then swadeshi gave them buyers, and the First World War took Manchester out of the Indian market altogether.",
      definition:
        "- **European Managing Agencies** put their money into **tea and coffee plantations** (on land bought cheap from the colonial government), **mining, indigo and jute**: goods mainly for **export**, not for sale in India.\n" +
        "- When **Indian businessmen** set up industries in the late nineteenth century, they **avoided competing with Manchester goods**. Yarn was not an important part of British imports, so the early Indian mills made **coarse cotton yarn** rather than cloth. This yarn went to Indian **handloom weavers** or was **exported to China**.\n" +
        "- **First decade of the twentieth century, three changes:** the **swadeshi movement** asked people to boycott foreign cloth; industrial groups pressed the government for **more tariff protection**; and from **1906** the export of Indian yarn to China fell, as Chinese and Japanese mills flooded that market. So Indian mills **shifted from yarn to cloth**. Cotton piece-goods production **doubled between 1900 and 1912**.\n" +
        "- **The First World War:** British mills were busy with **war production for the army**, so **Manchester imports into India fell** and Indian mills suddenly had a **vast home market**.\n" +
        "- Indian factories were asked to supply **war needs**: jute bags, cloth for army uniforms, tents, leather boots, horse and mule saddles and much more.\n" +
        "- **New factories** were set up, old ones ran **multiple shifts**, many new workers were hired and everyone worked **longer hours**. Industrial production **boomed**.\n" +
        "- **After the war** Manchester never got back its old place. Britain could not modernise and compete with the **US, Germany and Japan**; its cotton exports fell sharply, and Indian industrialists captured the home market.",
      formula: {
        label: "Frame for the wartime boom answer",
        latex:
          "\\text{Manchester imports fall} + \\text{war orders} \\rightarrow \\text{new factories, more shifts, more workers} \\rightarrow \\text{production booms}",
      },
      authoredExample: {
        prompt: "Why did Indian mills shift from yarn to cloth production in the first decade of the twentieth century? Give three points.",
        steps: [
          "The swadeshi movement gathered force and nationalists asked people to boycott foreign cloth, so Indian cloth found buyers.",
          "Industrial groups organised and pressed the government for more tariff protection and other concessions.",
          "From 1906 the export of Indian yarn to China fell, because Chinese and Japanese mills flooded the Chinese market.",
        ],
        answer: "Swadeshi boycotts, pressure for tariff protection, and the fall in yarn exports to China after 1906",
      },
      selfCheckExample: {
        prompt: "Why could Manchester never win back its old position in the Indian market after the First World War?",
        steps: [
          "Britain could not modernise and compete with the US, Germany and Japan, and its economy crumbled after the war.",
          "Its cotton production collapsed and cotton exports fell sharply, while Indian industrialists replaced foreign goods and captured the home market.",
        ],
        answer: "Britain fell behind the US, Germany and Japan, and Indian mills had taken over the home market",
      },
      practiceSet: [
        { prompt: "Why did the early Indian cotton mills make coarse yarn rather than cloth?", answer: "To avoid competing with Manchester goods, since yarn was not an important part of British imports" },
        { prompt: "Name two war needs that Indian factories supplied during the First World War.", answer: "Jute bags and tents (also army uniform cloth, leather boots, and horse and mule saddles)" },
        { prompt: "Between which two years did cotton piece-goods production in India double?", answer: "1900 and 1912" },
      ],
      pyqExampleId: "60aa636a-09b9-49f6-a2a3-23b69173d740",
      traps: [
        {
          title: "The war hurt Indian industry",
          body: "It did the opposite. With Manchester imports cut, Indian mills had the home market, and war orders made production boom.",
        },
        {
          title: "Managing Agencies made goods for Indians",
          body: "They invested in plantations, mining, indigo and jute, mostly for export, not for sale in India.",
        },
        {
          title: "One point for a 3-mark answer",
          body: "Give three separate points: Manchester imports fell, factories got war orders, and new factories, extra shifts and longer hours raised output.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxai-handloom",
      name: "Small-scale industries and the survival of handlooms",
      intuition:
        "Mills grew, but most Indians making things still worked in small home workshops. Weavers who used a better loom, or wove fine cloth that machines could not copy, kept going.",
      definition:
        "- **The weavers' troubles by 1900:** first the loss of markets to Manchester cloth, then costly raw cotton in the 1860s, and **by the end of the nineteenth century** a new blow: **factories in India began production, flooding the market with machine-made goods**.\n" +
        "- Even after the war, **large industries were only a small part** of the economy. About **67 per cent** of them in **1911** were in **Bengal and Bombay**.\n" +
        "- Only **5 per cent** of the industrial workforce in **1911**, and **10 per cent** in **1931**, worked in registered factories. The rest worked in small workshops and household units.\n" +
        "- Cheap machine-made thread wiped out **hand spinning** in the nineteenth century, but **weavers survived**: handloom cloth production **almost trebled between 1900 and 1940**.\n" +
        "- **Fly shuttle:** a device moved by ropes and pulleys that places the weft (horizontal threads) into the warp (vertical threads). It let weavers work large looms and weave wide cloth, raised output per worker and cut labour demand. By **1941** over **35 per cent** of handlooms had one; in Travancore, Madras, Mysore, Cochin and Bengal, **70 to 80 per cent**.\n" +
        "- **Fine cloth survived better than coarse cloth.** The poor bought coarse cloth, and its demand fell sharply in bad harvests and famines. The well-to-do bought fine cloth even then: famines did not affect the sale of **Banarasi or Baluchari saris**. Mills also could not copy **saris with woven borders** or the **lungis and handkerchiefs of Madras**.\n" +
        "- These weavers did not always prosper. They worked long hours, with the whole household, women and children too, at different stages.",
      formula: {
        label: "Why some weavers survived",
        latex:
          "\\text{fly shuttle} + \\text{steady demand for fine cloth} + \\text{special weaves mills could not copy}",
      },
      authoredExample: {
        prompt: "How did the fly shuttle help handloom weavers? Write two points.",
        steps: [
          "It raised the output of each worker, speeded up production and reduced the labour needed.",
          "It let weavers operate large looms and weave wide pieces of cloth.",
        ],
        answer: "More output per worker with less labour, and wider cloth on larger looms",
      },
      selfCheckExample: {
        prompt: "Why were weavers of fine cloth better placed to survive than weavers of coarse cloth?",
        steps: [
          "Coarse cloth was bought by the poor. In bad harvests and famines they had no cash, so its demand swung wildly.",
          "Fine cloth was bought by the well-to-do, whose demand stayed steady: famines did not affect the sale of Banarasi or Baluchari saris.",
        ],
        answer: "The demand for fine cloth from the rich stayed steady, while the demand for coarse cloth from the poor rose and fell",
      },
      practiceSet: [
        { prompt: "What share of the industrial workforce worked in registered factories in 1931?", answer: "10 per cent" },
        { prompt: "Name two saris whose sale famines did not affect.", answer: "Banarasi and Baluchari saris" },
        { prompt: "By 1941, what share of handlooms in India had fly shuttles?", answer: "Over 35 per cent" },
      ],
      traps: [
        {
          title: "Handlooms died out once mills came",
          body: "Hand spinning was wiped out, but handloom weaving grew: its cloth output almost trebled between 1900 and 1940.",
        },
        {
          title: "The end of the nineteenth century, answered with Manchester",
          body: "Manchester imports and costly raw cotton came earlier. By the end of the nineteenth century the new problem was Indian factories flooding the market with machine-made goods.",
        },
        {
          title: "Most workers were in factories",
          body: "Only 5 per cent in 1911 and 10 per cent in 1931 worked in registered factories; most worked in small workshops and homes.",
        },
      ],
    },
  ],
};
