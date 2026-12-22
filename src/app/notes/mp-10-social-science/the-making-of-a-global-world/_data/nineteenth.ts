import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GW_NINETEENTH_NOTE: SubtopicNote = {
  subtopicName: "The Nineteenth Century (1815-1914)",
  title: "The Nineteenth Century: Corn Laws, Rinderpest and Indentured Labour",
  oneLineDefinition:
    "Between 1815 and 1914 goods, workers and money flowed across the world as never before, bringing cheap food to Britain but the loss of land, cattle and freedom to many colonised people.",
  whyItMatters:
    "7 questions, the most of any page. Four are one-mark parts: a blank on rinderpest in 2023 and again in 2025, and a true or false (2024) and a blank (2026) on London's old market at Smithfield. The three written answers asked who was called an indentured labourer (2024), what happened when the Corn Laws were scrapped (2025) and what the Corn Laws were (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxgw-cornlaws",
      name: "The Corn Laws and their abolition",
      intuition:
        "Landowners wanted high grain prices, and the law kept foreign grain out. Factory owners and town people wanted cheap bread. When the law went, cheap grain poured in, and the effects fell one after another like a row of dominoes, all the way to new farms in America and Australia.",
      definition:
        "- Economists see **three flows** in the world economy: **trade** (mostly goods such as cloth or wheat), **labour** (people moving in search of work) and **capital** (money invested over long distances).\n" +
        "- From the late eighteenth century Britain's **population grew**, towns and industry grew, and **food grain prices rose**.\n" +
        "- Under pressure from **landed groups**, the government **restricted the import of corn**. These laws were called the **Corn Laws**.\n" +
        "- Unhappy with high food prices, **industrialists and urban dwellers** forced the **abolition** of the Corn Laws.\n" +
        "- **After abolition:** food was imported more cheaply than Britain could grow it. British farming could not compete, vast areas of land were left **uncultivated**, and thousands of men and women were **thrown out of work**. They moved to the cities or **migrated overseas**.\n" +
        "- As food prices fell, people in Britain ate more. Lands in Eastern Europe, Russia, America and Australia were cleared to grow food for Britain. This needed **railways, ports, homes, capital** (from London) and **labour**, so migration rose. Nearly **50 million** people left Europe for America and Australia in the nineteenth century.",
      formula: {
        label: "The chain after the Corn Laws went",
        latex:
          "\\text{Corn Laws scrapped} \\rightarrow \\text{cheap food imports} \\rightarrow \\text{British land left idle} \\rightarrow \\text{jobs lost} \\rightarrow \\text{migration}",
      },
      authoredExample: {
        prompt: "Show in steps how Britain's decision to import food led to more migration to America and Australia.",
        steps: [
          "Step 1: With the Corn Laws gone, cheap food grain came into Britain and food prices fell.",
          "Step 2: People ate more, and as industry grew and incomes rose, Britain imported still more food.",
          "Step 3: To meet this demand, lands in America and Australia were cleared for farming.",
          "Step 4: Railways, harbours and homes had to be built, with capital that flowed from London.",
          "Step 5: These lands had too few workers, so people migrated there from Europe.",
        ],
        answer: "More food imports meant more farmland, railways and ports abroad, and the shortage of workers there drew migrants from Europe.",
      },
      selfCheckExample: {
        prompt: "Who wanted the Corn Laws, and who forced them to be removed?",
        steps: [
          "The laws kept grain prices high, which helped those who owned farmland: the landed groups.",
          "High food prices hurt industrialists and people in towns, so they pressed for the laws to go.",
        ],
        answer: "Landed groups wanted the Corn Laws; industrialists and urban dwellers forced their abolition.",
      },
      practiceSet: [
        { prompt: "Name the three flows in international economic exchange.", answer: "Trade in goods, the flow of labour (migration for work) and the movement of capital" },
        { prompt: "About how many people emigrated from Europe to America and Australia in the nineteenth century?", answer: "Nearly 50 million" },
        { prompt: "From which city did capital flow to build railways and ports for the new farmlands?", answer: "London" },
      ],
      pyqExampleId: "8fa3ae9f-0aa3-4493-8c8c-4599ead7b60c",
      traps: [
        {
          title: "Corn read as maize only",
          body: "Here corn means food grain. The Corn Laws restricted the import of grain into Britain.",
        },
        {
          title: "Landowners forced the abolition",
          body: "The landed groups WANTED the Corn Laws. Industrialists and urban dwellers, unhappy with high food prices, forced them out.",
        },
        {
          title: "Only half the effect",
          body: "\"What happened when the Corn Laws were scrapped\" needs both sides: cheap food came in, and British land lay idle while thousands lost work and moved to the cities or abroad.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgw-meat",
      name: "Technology and the meat trade",
      intuition:
        "Shipping a live cow across the ocean is like carrying a whole kitchen to deliver one meal. Refrigerated ships let traders send only the meat, frozen, and that made it cheap.",
      definition:
        "- **Railways, steamships and the telegraph** changed the nineteenth-century world. Colonisation pushed new investment in transport: faster railways, lighter wagons and larger ships moved food more cheaply and quickly.\n" +
        "- **Till the 1870s** animals were shipped **live** from America to Europe and slaughtered on arrival. They took up ship space, and many died, fell ill or lost weight on the voyage, so **meat was a costly luxury**.\n" +
        "- **Refrigerated ships** changed this. Animals were slaughtered in America, Australia or New Zealand and sent to Europe as **frozen meat**. Shipping costs and meat prices fell, and many of Europe's poor could add meat, butter and eggs to their bread and potatoes.\n" +
        "- Better living conditions brought social peace at home and support for imperialism abroad.\n" +
        "- **Smithfield** in London had one of the oldest **livestock markets**, where farmers brought cattle to fairs for sale. In the mid-nineteenth century a huge poultry and meat market was set up near the railway line that joined Smithfield to the meat-supplying centres of the country.",
      table: {
        columns: ["Before refrigerated ships", "After refrigerated ships"],
        rows: [
          { cells: ["Animals were shipped live", "Animals were slaughtered at the start and shipped as frozen meat"] },
          { cells: ["Live animals filled ship space", "Shipping costs came down"] },
          { cells: ["Many animals died, fell ill or lost weight on the way", "Perishable food reached Europe fit to eat"] },
          { cells: ["Meat was a luxury beyond the poor", "Many of the poor could add meat, butter and eggs to their diet"] },
        ],
      },
      practiceSet: [
        { prompt: "Which new technology let perishable food travel long distances by sea?", answer: "Refrigerated ships" },
        { prompt: "Until about when were animals shipped live from America to Europe?", answer: "Till the 1870s" },
        { prompt: "Name two lands besides America from which frozen meat was sent to Europe.", answer: "Australia and New Zealand" },
      ],
      pyqExampleId: "57009508-55d2-4e4f-a6d0-10ad230315b1",
      traps: [
        {
          title: "Smithfield as a cloth market",
          body: "Smithfield was one of London's oldest LIVESTOCK markets, where cattle were sold. Do not mix it up with the cloth trade.",
        },
        {
          title: "Technology made meat dearer",
          body: "Refrigerated ships LOWERED meat prices in Europe, because frozen meat cost less to ship than live animals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgw-rinderpest",
      name: "Rinderpest in Africa",
      intuition:
        "In Africa cattle were wealth and food. Take them away, and a family that never needed a wage suddenly has to work for one. That is how a cattle disease served the colonisers.",
      definition:
        "- In **1885** the big European powers met in **Berlin** to complete the carving up of Africa. Some borders run straight, as if drawn with a ruler.\n" +
        "- Africa had plenty of land and few people. Land and **livestock** kept families going, so few Africans worked for a wage. Europeans who came to set up **plantations and mines** found a **shortage of labour**.\n" +
        "- To force Africans to work they used **heavy taxes** that could be paid only from wages, **inheritance laws** that let only one family member inherit land, and **compounds** that confined mineworkers.\n" +
        "- **Rinderpest**, or **cattle plague**, a fast-spreading cattle disease, hit Africa in the 1890s. It arrived in the late 1880s with infected cattle from **British Asia**, brought to feed the **Italian soldiers invading Eritrea** in East Africa.\n" +
        "- It moved west \"like forest fire\", reached Africa's **Atlantic coast in 1892** and the **Cape**, Africa's southern tip, five years later. Along the way it killed **90 per cent of the cattle**.\n" +
        "- With the cattle gone, livelihoods were destroyed. Planters, mine owners and colonial governments took control of the cattle that remained and **forced Africans into the labour market**.",
      table: {
        columns: ["Question", "Fact from the book"],
        rows: [
          {
            cells: ["What was rinderpest?", "A fast-spreading cattle disease, also called cattle plague"],
            noteAmber: "Board 2023 asked this as a fill in the blank.",
            pyqExampleId: "30db9575-9573-492e-9955-3a1880be4f28",
          },
          { cells: ["How did it reach Africa?", "With infected cattle from British Asia, sent to feed Italian soldiers invading Eritrea"] },
          { cells: ["Where did it enter?", "East Africa, and from there it spread west"] },
          { cells: ["When did it reach the Atlantic coast?", "In 1892"] },
          { cells: ["When did it reach the Cape?", "Five years after the Atlantic coast"] },
          { cells: ["Share of cattle it killed", "90 per cent"] },
          { cells: ["Main effect", "Africans lost their livelihoods and were forced to work for wages"] },
        ],
      },
      selfCheckExample: {
        prompt: "Explain two ways in which the loss of cattle helped European colonisers in Africa.",
        steps: [
          "Point 1: Africans who lost their cattle lost their living, so they had to work for wages on plantations and in mines. This ended the labour shortage the Europeans faced.",
          "Point 2: Planters, mine owners and colonial governments took over the few cattle left. Control of this scarce resource helped them conquer and subdue Africa.",
        ],
        answer: "The disease pushed Africans into wage work and let the colonisers control the remaining cattle, and with it Africa.",
      },
      practiceSet: [
        { prompt: "Whose soldiers were invading Eritrea when rinderpest entered Africa?", answer: "Italian soldiers" },
        { prompt: "Name two methods Europeans used to push Africans into wage work.", answer: "Any two: heavy taxes payable only from wages, inheritance laws letting one family member inherit land, confining mineworkers in compounds" },
        { prompt: "In which city did the European powers meet in 1885 to complete the carving up of Africa?", answer: "Berlin" },
      ],
      pyqExampleId: "b86bd382-3bd1-43cb-9f2d-17ca986427f5",
      traps: [
        {
          title: "Rinderpest as a human disease",
          body: "Rinderpest killed CATTLE, not people. It hurt Africans by destroying the livestock their livelihoods rested on.",
        },
        {
          title: "Spread in the wrong direction",
          body: "Rinderpest entered Africa in the EAST, at Eritrea, and moved west to the Atlantic coast, then south to the Cape.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgw-indenture",
      name: "Indentured labour from India",
      intuition:
        "An indentured labourer signed away a fixed number of years of work to pay for the journey to a far country. By law he was not a slave, but on the plantations he often lived almost like one.",
      definition:
        "- **Indentured labourer:** a bonded labourer under contract to work for an employer for a **specific amount of time**, to pay off his passage to a new country or home.\n" +
        "- In India the contracts promised **return travel** after **five years** of work on the employer's plantation.\n" +
        "- Most came from **eastern Uttar Pradesh, Bihar, central India** and the **dry districts of Tamil Nadu**. There cottage industries declined, land rents rose and lands were cleared for mines and plantations, so the poor fell into debt and had to migrate.\n" +
        "- **Agents**, paid a small commission, recruited them, often with **false information** about the work and the journey. Some migrants were even abducted.\n" +
        "- Living and working conditions were harsh, with few legal rights, so indenture has been called a **\"new system of slavery\"**.\n" +
        "- Workers found new ways to express themselves: **Hosay** in Trinidad grew out of the Muharram procession, and **chutney music** became popular in Trinidad and Guyana.\n" +
        "- From the **1900s** India's nationalist leaders opposed the system as abusive and cruel. It was **abolished in 1921**.",
      table: {
        columns: ["Destination of Indian indentured workers", "Detail from the book"],
        rows: [
          { cells: ["Caribbean islands", "Mainly Trinidad, Guyana and Surinam"] },
          { cells: ["Mauritius and Fiji", "Among the main destinations"] },
          { cells: ["Ceylon and Malaya", "Closer home, where Tamil migrants went"] },
          { cells: ["Assam", "Tea plantations within India"] },
        ],
      },
      practiceSet: [
        { prompt: "After how many years of work did the contracts promise return travel to India?", answer: "Five years" },
        { prompt: "In which year was indentured labour migration abolished?", answer: "1921" },
        { prompt: "Name the carnival in Trinidad that grew out of the Muharram procession.", answer: "Hosay" },
      ],
      pyqExampleId: "3adec228-4e5e-483b-b121-64b12b93ebe1",
      traps: [
        {
          title: "Indentured read as free",
          body: "An indentured labourer was BONDED by a contract for a fixed time. The harsh conditions earned the system the name \"new system of slavery\".",
        },
        {
          title: "A definition with one part missing",
          body: "A two-mark definition needs both parts: a contract to work for a fixed time, AND that the work paid off the passage to the new country.",
        },
        {
          title: "Regions guessed",
          body: "Name the regions the book gives: eastern Uttar Pradesh, Bihar, central India and the dry districts of Tamil Nadu.",
        },
      ],
    },
  ],
};
