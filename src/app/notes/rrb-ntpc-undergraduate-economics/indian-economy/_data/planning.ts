import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XIE_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Planning and Foreign Trade",
  title: "Planning and Foreign Trade",
  oneLineDefinition:
    "The bodies that planned India's growth, the mixed economy and import substitution chosen after 1947, the trade bodies and foreign exchange laws with their years, and how the balance of payments records a change in reserves.",
  whyItMatters:
    "Ten questions in the bank, five from the shifts of May 2026 and five from June. Seven are EASY and five of the ten ask only a year, so the tables carry most of this page. The one HARD question asks where a rise in foreign exchange reserves is entered in the balance of payments, which is a rule to understand, not a date to learn.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxiepl-commission",
      name: "The Planning Commission and NITI Aayog",
      intuition:
        "Before India could make a plan it needed a body to write one. The Planning Commission did that job for 65 years. In 2015 it gave way to NITI Aayog, which advises rather than hands out plan money.",
      definition:
        "The **Planning Commission**:\n" +
        "- Set up on **15 March 1950** by a **resolution of the Government of India**. It was neither in the Constitution nor made by an Act of Parliament.\n" +
        "- The **Prime Minister** chaired it; Jawaharlal Nehru was the first chairman.\n" +
        "- It drew up the Five Year Plans, from the First (which began in **1951**) to the Twelfth (**2012 to 2017**), the last one.\n\n" +
        "The **National Development Council** (**1952**) brought the Chief Ministers together with the Centre to approve each plan.\n\n" +
        "**NITI Aayog** replaced the Planning Commission on **1 January 2015**:\n" +
        "- NITI stands for **National Institution for Transforming India**.\n" +
        "- It is a **think tank** chaired by the Prime Minister. Like the old Commission, it is set up by a government resolution.",
      table: {
        columns: ["Body", "Set up", "What to remember"],
        rows: [
          { cells: ["Planning Commission", "15 March 1950", "Government resolution; chaired by the Prime Minister"], pyqExampleId: "650f3b4c-1ccd-4e7e-9c4b-9ad9fb8fe93e" },
          { cells: ["National Development Council", "1952", "Chief Ministers approve the plans with the Centre"] },
          { cells: ["NITI Aayog", "1 January 2015", "National Institution for Transforming India"], pyqExampleId: "8cedbba6-4846-4596-af2d-0c733dbc0f2a" },
          { cells: ["Last Five Year Plan", "Twelfth, 2012 to 2017", "Plans ended after NITI Aayog came"] },
        ],
      },
      pyqExampleId: "8cedbba6-4846-4596-af2d-0c733dbc0f2a",
      selfCheckExample: {
        prompt: "Which came first, the Planning Commission or the First Five Year Plan, and by about how long?",
        steps: [
          "The Planning Commission was set up in March 1950.",
          "The First Plan began in 1951, about a year later, once the Commission had written it.",
        ],
        answer: "The Planning Commission, by about a year (1950, then the First Plan in 1951).",
      },
      practiceSet: [
        { prompt: "Who chairs NITI Aayog?", answer: "The Prime Minister" },
        { prompt: "Was the Planning Commission set up by the Constitution, by an Act of Parliament or by a government resolution?", answer: "By a government resolution" },
        { prompt: "Which body brought the Chief Ministers together to approve the Five Year Plans?", answer: "The National Development Council" },
      ],
      traps: [
        {
          title: "1947 is Independence, not planning",
          body: "The Planning Commission was not set up in 1947. It came on **15 March 1950**, and the First Plan began in **1951**.",
        },
        {
          title: "Institution, not Initiative",
          body: "NITI is **National Institution for Transforming India**. Options with Initiative, Independent or Interface are made-up expansions.",
        },
        {
          title: "Neither body is in the Constitution",
          body: "The Planning Commission and NITI Aayog were both set up by a **government resolution**. Neither is a constitutional or a statutory body.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxiepl-path",
      name: "The path chosen after Independence",
      intuition:
        "In 1947 India had little industry and was wary of foreign control. So it chose a middle road: the state would build the base, private firms would carry on beside it, and goods once bought abroad would be made at home.",
      definition:
        "- **Mixed economy**: the **public and private sectors work side by side**. Private property was kept, so it was not a socialist system, and the state led core industries, so it was not free market capitalism.\n" +
        "- **First Plan** (1951 to 1956): the **Harrod-Domar** model, growth from **savings and investment**, with **agriculture** first.\n" +
        "- **Second Plan** (1956 to 1961): the **P. C. Mahalanobis** model, **rapid industrialisation** through **heavy and basic industries** such as steel and machines.\n" +
        "- **Import substitution**: high **tariffs and quotas** kept foreign goods out so that Indian factories could make them instead. This inward-looking trade policy lasted until the **1991** reforms, which turned India towards freer trade and exports.",
      table: {
        columns: ["Idea", "What it meant", "Linked with"],
        rows: [
          { cells: ["Mixed economy", "Public and private sectors side by side", "The choice after 1947"], pyqExampleId: "0caf88d7-3c7a-49c2-82a3-5c5a3f5abd17" },
          { cells: ["Harrod-Domar model", "Growth from savings and investment", "First Plan, agriculture first"] },
          { cells: ["Mahalanobis model", "Heavy and basic industries first", "Second Plan, 1956 to 1961"], pyqExampleId: "cba6fe9b-3edd-40dd-ac6a-d1bbd307f9ee" },
          { cells: ["Import substitution", "Make at home what was imported, behind tariffs", "Trade policy until 1991"], pyqExampleId: "6f75ae1c-0c63-4078-854b-4904c2505d83" },
        ],
      },
      pyqExampleId: "cba6fe9b-3edd-40dd-ac6a-d1bbd307f9ee",
      selfCheckExample: {
        prompt: "A country puts a heavy tax on imported bicycles so that bicycle factories at home can grow. Which trade strategy is this?",
        steps: [
          "The tax keeps a foreign good out so that a home-made one takes its place.",
          "Replacing imports with home production is import substitution, the policy India followed until 1991.",
        ],
        answer: "Import substitution",
      },
      practiceSet: [
        { prompt: "Which growth model did India's First Five Year Plan follow?", answer: "The Harrod-Domar model" },
        { prompt: "In a mixed economy, which two sectors work side by side?", answer: "The public sector and the private sector" },
        { prompt: "The reforms of which year ended India's inward-looking import substitution policy?", answer: "1991" },
      ],
      traps: [
        {
          title: "Mixed, not socialist",
          body: "India did not end private ownership after Independence. It chose a **mixed economy**, with the public and private sectors together.",
        },
        {
          title: "Harrod-Domar is the First Plan",
          body: "The **First Plan** followed Harrod-Domar and put agriculture first. The **Second Plan** followed **Mahalanobis** and put heavy industry first.",
        },
        {
          title: "Export-led growth came later",
          body: "Free trade and export-led growth belong to the **1991** reforms. After Independence India followed **import substitution**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxiepl-bodies",
      name: "GATT, the WTO, and FERA to FEMA",
      intuition:
        "Two pairs of names, each an old rule replaced by a new one. GATT gave way to the WTO in world trade, and FERA gave way to FEMA in India's foreign exchange law. RRB asks the years, and offers the year next door as the decoy.",
      definition:
        "World trade:\n" +
        "- **GATT** (General Agreement on Tariffs and Trade) was **signed on 30 October 1947 in Geneva** by 23 countries, India among them. It came into force on **1 January 1948**.\n" +
        "- The **WTO** came into being on **1 January 1995** and took over from GATT. India has been a member **from that first day**. Its head office is in **Geneva**.\n" +
        "- **1944** is the **Bretton Woods** conference, which created the **IMF** and the **World Bank**. It is a decoy for GATT.\n\n" +
        "India's foreign exchange law:\n" +
        "- **FERA**, the Foreign Exchange Regulation Act of **1973**, treated a breach as a **criminal** offence.\n" +
        "- **FEMA**, the Foreign Exchange Management Act, was **passed in 1999** to replace it and treats a breach as a **civil** matter.\n" +
        "- FEMA **came into force on 1 June 2000**. So 'passed' or 'replaced' points to **1999**, and 'came into force' to **2000**.",
      table: {
        columns: ["Name", "Key year", "Remember"],
        rows: [
          { cells: ["GATT", "Signed 1947", "Geneva, 23 countries; in force 1 January 1948"], pyqExampleId: "ee8b25a8-f5d7-4c88-acd0-917a4b187c6b" },
          { cells: ["WTO", "1 January 1995", "Replaced GATT; India a founding member"], pyqExampleId: "d10fe01f-97a9-4e27-958a-790620bf9158" },
          { cells: ["Bretton Woods", "1944", "Created the IMF and the World Bank"] },
          { cells: ["FERA", "1973", "Breach a criminal offence"] },
          { cells: ["FEMA passed", "1999", "Replaced FERA; breach a civil matter"], pyqExampleId: "494f5a9a-82e4-4f0f-b8e7-6564da2d11db" },
          { cells: ["FEMA in force", "1 June 2000", "The year for 'came into force'"], pyqExampleId: "0b36e685-4471-4182-bf95-0fdc9cb95d97" },
        ],
      },
      pyqExampleId: "0b36e685-4471-4182-bf95-0fdc9cb95d97",
      selfCheckExample: {
        prompt: "A statement reads: 'India joined the WTO in 2001, the year the WTO replaced GATT.' Correct it.",
        steps: [
          "The WTO replaced GATT on 1 January 1995, not in 2001.",
          "India was a GATT member, so it joined the WTO on that first day, as a founding member.",
        ],
        answer: "Both happened in 1995: the WTO replaced GATT on 1 January 1995 and India was a member from that day.",
      },
      practiceSet: [
        { prompt: "Which Indian law, passed in 1973, did FEMA replace?", answer: "FERA, the Foreign Exchange Regulation Act" },
        { prompt: "In which city was GATT signed in 1947?", answer: "Geneva" },
        { prompt: "Which conference, held in 1944, created the IMF and the World Bank?", answer: "The Bretton Woods conference" },
        { prompt: "Under FEMA, is a breach of the foreign exchange law a criminal or a civil matter?", answer: "A civil matter" },
      ],
      traps: [
        {
          title: "Passed in 1999, in force in 2000",
          body: "FEMA was **passed in 1999** but **came into force on 1 June 2000**. Read the verb in the stem before you pick the year.",
        },
        {
          title: "1944 and 1995 are not GATT",
          body: "GATT was signed in **1947**. 1944 is the Bretton Woods conference, and 1995 is when the **WTO** replaced GATT.",
        },
        {
          title: "India joined the WTO in 1995",
          body: "India has been a WTO member since **1 January 1995**, as a founding member. 1991 is the year of India's reforms, not of the WTO.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruxiepl-bop",
      name: "Reading the balance of payments",
      intuition:
        "The balance of payments is a country's account book with the rest of the world. Foreign currency coming in is a credit; foreign currency going out, or spent on a foreign asset, is a debit. Adding to reserves is like buying a foreign asset, so it is a debit.",
      definition:
        "The two main accounts:\n" +
        "- **Current account**: trade in **goods** (visible items), **services** such as software and tourism (invisible items), income such as interest and profits, and **transfers** such as money sent home by workers abroad.\n" +
        "- **Capital account**: **foreign investment** (FDI and shares), **loans** and borrowing, and the change in **official foreign exchange reserves**. In India's presentation the reserves sit here; international manuals now call this part the financial account.\n\n" +
        "The sign rule:\n" +
        "- **Credit**: foreign currency comes in (exports, investment into India, borrowing from abroad).\n" +
        "- **Debit**: foreign currency goes out or buys a foreign asset (imports, investment abroad).\n" +
        "- The **overall balance** is the current account balance plus the capital account balance. A surplus is added to the reserves, and that **rise in reserves is entered as a debit** (with a minus sign), so the whole account adds up to zero. A **fall in reserves is a credit**.\n" +
        "- The **trade balance** covers goods only; the current account adds services, income and transfers to it.",
      formula: {
        label: "Overall balance and reserves",
        latex:
          "\\text{Overall balance} = \\text{Current account balance} + \\text{Capital account balance (before reserves)} \\qquad \\text{surplus} \\Rightarrow \\text{reserves rise, a debit entry}",
      },
      authoredExample: {
        prompt:
          "In a year a country's current account shows a deficit of ₹30,000 crore and its capital account, before reserves, a surplus of ₹45,000 crore. Ignore errors and omissions. What happens to its foreign exchange reserves, and how is the change entered?",
        steps: [
          "Overall balance: \\(-30{,}000 + 45{,}000 = +15{,}000\\) crore, a surplus.",
          "The surplus is added to the reserves, so reserves rise by ₹15,000 crore.",
          "A rise in reserves is a use of foreign currency, so it is entered as a debit of ₹15,000 crore, and the account totals zero.",
        ],
        answer: "Reserves rise by ₹15,000 crore, entered as a debit (minus) in the reserves line.",
      },
      pyqExampleId: "cfb01d1f-5f2f-4687-867f-0c7ed25f1d60",
      selfCheckExample: {
        prompt:
          "A country's current account deficit is ₹50,000 crore and its capital account, before reserves, shows a surplus of ₹38,000 crore. Ignore errors and omissions. Do its reserves rise or fall, by how much, and is the entry a credit or a debit?",
        steps: [
          "Overall balance: \\(-50{,}000 + 38{,}000 = -12{,}000\\) crore, a deficit.",
          "The gap is paid from the reserves, so they fall by ₹12,000 crore.",
          "A fall in reserves brings foreign currency into use, so it is entered as a credit.",
        ],
        answer: "They fall by ₹12,000 crore, entered as a credit.",
      },
      practiceSet: [
        { prompt: "Is the money India earns from its software exports a credit or a debit in the balance of payments?", answer: "A credit" },
        { prompt: "In which account of the balance of payments are imports of goods recorded?", answer: "The current account" },
        { prompt: "A country's foreign exchange reserves fall during a year. Is the change entered as a credit or a debit?", answer: "A credit" },
        { prompt: "Foreign investors buy shares in an Indian company. Which account records it, and is it a credit or a debit?", answer: "The capital account, as a credit" },
      ],
      traps: [
        {
          title: "A rise in reserves is a debit",
          body: "It feels like good news, so students mark it a credit. In the balance of payments a **rise** in reserves is a **debit** (a minus entry), and a **fall** is a credit.",
        },
        {
          title: "Reserves are not in the current account",
          body: "The current account holds goods, services, income and transfers. The change in **foreign exchange reserves** is recorded in the **capital account**.",
        },
        {
          title: "The trade balance is not the current account",
          body: "The **trade balance** counts goods alone. The **current account** also counts services, income and transfers, so a trade deficit can sit beside a smaller current account deficit.",
        },
      ],
    },
  ],
};
