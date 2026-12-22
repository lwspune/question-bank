import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SFI_WORLD_NOTE: SubtopicNote = {
  subtopicName: "International Organisations",
  title: "International Organisations",
  oneLineDefinition:
    "The members, founding years and headquarters of SAARC, ASEAN and the Shanghai Cooperation Organisation, the make-up of the UN Security Council, and where global bodies such as WADA are based.",
  whyItMatters:
    "Seven questions in the bank, all from the 2025 shifts: six EASY and one MODERATE. Four of them say \"as of 31st July 2025\", because a membership list can change, so learn each list with the date it holds for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsfiwo-saarc",
      name: "SAARC",
      intuition:
        "SAARC is South Asia's grouping: India and the countries that border it or sit in the seas around it, plus Afghanistan. A country from West Asia, Africa or South-East Asia is never a member.",
      definition:
        "The facts:\n" +
        "- The **South Asian Association for Regional Cooperation (SAARC)** was founded at **Dhaka** on **8 December 1985**.\n" +
        "- Its **Secretariat** is in **Kathmandu** (1987).\n" +
        "- Seven founders: **Bangladesh, Bhutan, India, the Maldives, Nepal, Pakistan and Sri Lanka**.\n" +
        "- **Afghanistan** joined in **2007** as the eighth member. As of July 2025 SAARC still has these **eight** members.\n" +
        "- **Myanmar** is **not** a member: it is in ASEAN.",
      table: {
        columns: ["Member", "Joined"],
        rows: [
          { cells: ["Bangladesh", "1985, founder"] },
          { cells: ["Bhutan", "1985, founder"] },
          { cells: ["India", "1985, founder"] },
          { cells: ["Maldives", "1985, founder"] },
          { cells: ["Nepal", "1985, founder"] },
          { cells: ["Pakistan", "1985, founder"] },
          { cells: ["Sri Lanka", "1985, founder"] },
          { cells: ["Afghanistan", "2007"] },
        ],
      },
      pyqExampleId: "0584f73b-1fda-4b9b-89d3-643a5b4d3671",
      selfCheckExample: {
        prompt: "Is Myanmar a member of SAARC?",
        steps: ["SAARC is the eight South Asian countries.", "Myanmar is counted with South-East Asia and belongs to ASEAN."],
        answer: "No. Myanmar is a member of ASEAN, not SAARC.",
      },
      practiceSet: [
        { prompt: "In which city is the SAARC Secretariat?", answer: "Kathmandu" },
        { prompt: "In which city was SAARC founded in 1985?", answer: "Dhaka" },
        { prompt: "How many members did SAARC have as of July 2025?", answer: "Eight" },
      ],
      traps: [
        {
          title: "Afghanistan is a member but not a founder",
          body: "SAARC had **seven** founders in 1985. **Afghanistan** came in **2007**, so it is a member, but a question on the founders must leave it out.",
        },
        {
          title: "The Secretariat is not where SAARC began",
          body: "SAARC was **founded in Dhaka**, but its **Secretariat** is in **Kathmandu**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfiwo-asean",
      name: "ASEAN",
      intuition:
        "ASEAN is South-East Asia: the countries between India and China to the east, and the island nations to their south. Any South Asian country in the options, Pakistan or Bangladesh or India, is the one that is not a member.",
      definition:
        "The facts:\n" +
        "- The **Association of Southeast Asian Nations (ASEAN)** was founded by the **Bangkok Declaration** on **8 August 1967**.\n" +
        "- Five founders: **Indonesia, Malaysia, the Philippines, Singapore and Thailand**.\n" +
        "- Later members: **Brunei** (1984), **Vietnam** (1995), **Laos** and **Myanmar** (1997), **Cambodia** (1999). That made **ten** members, the list as of July 2025.\n" +
        "- **Timor-Leste** was admitted as the eleventh member in **October 2025**.\n" +
        "- The **ASEAN Secretariat** was set up in **1976**, by an agreement signed at the first ASEAN Summit in **Bali**, and is in **Jakarta**.",
      table: {
        columns: ["Member", "Joined"],
        rows: [
          { cells: ["Indonesia, Malaysia, the Philippines, Singapore, Thailand", "1967, founders"] },
          { cells: ["Brunei", "1984"] },
          { cells: ["Vietnam", "1995"] },
          { cells: ["Laos and Myanmar", "1997"] },
          { cells: ["Cambodia", "1999"] },
          { cells: ["Timor-Leste", "October 2025"] },
        ],
      },
      pyqExampleId: "d4ac83d6-9532-4cdf-8a30-d6320efcbe31",
      selfCheckExample: {
        prompt: "Name the five countries that founded ASEAN in 1967.",
        steps: ["The founders signed the Bangkok Declaration, so Thailand is one.", "The other four are the island and peninsula states around it: Indonesia, Malaysia, the Philippines and Singapore."],
        answer: "Indonesia, Malaysia, the Philippines, Singapore and Thailand.",
      },
      practiceSet: [
        { prompt: "In which city is the ASEAN Secretariat?", answer: "Jakarta" },
        { prompt: "In which year was ASEAN founded?", answer: "1967" },
        { prompt: "Which country joined ASEAN in 1984?", answer: "Brunei" },
        { prompt: "Which country joined ASEAN in 1999, completing its first ten members?", answer: "Cambodia" },
      ],
      traps: [
        {
          title: "1967 is ASEAN, 1976 is its Secretariat",
          body: "**ASEAN** was founded in **1967**. Its **Secretariat** came in **1976**. The two years use the same digits, so read whether the question asks about the body or its Secretariat.",
        },
        {
          title: "No South Asian country is in ASEAN",
          body: "**India, Pakistan, Bangladesh** and **Sri Lanka** belong to SAARC, not ASEAN. India works with ASEAN as a partner, not as a member.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfiwo-sco",
      name: "The Shanghai Cooperation Organisation",
      intuition:
        "The SCO grew out of China and Russia working with their Central Asian neighbours, so its two working languages are theirs: Chinese and Russian. Its bodies sit in its own capitals, Beijing and Tashkent.",
      definition:
        "The facts:\n" +
        "- The **Shanghai Five** (1996): **China, Russia, Kazakhstan, Kyrgyzstan and Tajikistan**.\n" +
        "- With **Uzbekistan** they founded the **Shanghai Cooperation Organisation (SCO)** at **Shanghai** on **15 June 2001**.\n" +
        "- **India** and **Pakistan** became full members in **2017**, **Iran** in **2023** and **Belarus** in **2024**: ten members as of July 2025.\n" +
        "- **Official languages**: **Chinese** and **Russian**.\n" +
        "- **Secretariat**: **Beijing**.\n" +
        "- **Regional Anti-Terrorist Structure (RATS)**: a permanent SCO body against terrorism, separatism and extremism, with its executive committee in **Tashkent**, Uzbekistan.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          { cells: ["Founded", "15 June 2001, Shanghai"] },
          { cells: ["Grew from", "The Shanghai Five, 1996"] },
          { cells: ["Official languages", "Chinese and Russian"] },
          { cells: ["Secretariat", "Beijing"] },
          { cells: ["RATS executive committee", "Tashkent"] },
          { cells: ["India a full member", "2017, with Pakistan"] },
          { cells: ["Newest members by July 2025", "Iran (2023), Belarus (2024)"] },
        ],
      },
      pyqExampleId: "ed56b151-3928-4451-982b-3dd03add70d5",
      selfCheckExample: {
        prompt: "Which group of five countries, formed in 1996, grew into the Shanghai Cooperation Organisation?",
        steps: ["The SCO was founded at Shanghai in 2001 by six countries.", "Five of them had already met as a group since 1996, named after the same city."],
        answer: "The Shanghai Five.",
      },
      practiceSet: [
        { prompt: "In which city is the SCO Secretariat?", answer: "Beijing" },
        { prompt: "In which year did India become a full member of the SCO?", answer: "2017" },
        { prompt: "Which country became a member of the SCO in 2024?", answer: "Belarus" },
        { prompt: "In which year was the Shanghai Cooperation Organisation founded?", answer: "2001" },
      ],
      traps: [
        {
          title: "English is not an SCO language",
          body: "The SCO works in **Chinese** and **Russian** only. English, French and Persian are not its official languages, even though Iran is a member.",
        },
        {
          title: "RATS is not a BRICS or SAARC body",
          body: "The **Regional Anti-Terrorist Structure** belongs to the **SCO**. Its executive committee is in **Tashkent**, not in Beijing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfiwo-bodies",
      name: "The UN Security Council and where global bodies sit",
      intuition:
        "A headquarters question offers four famous cities, and most global bodies sit in a handful of them: New York, Geneva, Paris, Vienna, Lausanne, Montréal. Tie each body to its city once and the options sort themselves.",
      definition:
        "The UN Security Council:\n" +
        "- **15 members**: **5 permanent** members with the veto (**China, France, Russia, the UK and the USA**) and **10 non-permanent** members.\n" +
        "- The General Assembly elects the non-permanent members for **two-year** terms, five each year.\n" +
        "- The Council had **11** members until **1965**, when it grew to 15.\n\n" +
        "Headquarters:\n" +
        "- **World Anti-Doping Agency (WADA)**: set up in **1999**, headquarters in **Montréal**, Canada.\n" +
        "- **ICAO**, the UN civil aviation body: also **Montréal**.\n" +
        "- **International Olympic Committee**: **Lausanne**, Switzerland.\n" +
        "- **UNESCO**: **Paris**.\n" +
        "- **World Health Organization**: **Geneva**.\n" +
        "- **International Atomic Energy Agency**: **Vienna**.",
      table: {
        columns: ["Body", "Headquarters", "Remember"],
        rows: [
          { cells: ["UN Security Council", "New York", "15 members: 5 permanent, 10 elected"] },
          { cells: ["WADA", "Montréal", "Anti-doping; set up 1999"] },
          { cells: ["ICAO", "Montréal", "Civil aviation"] },
          { cells: ["International Olympic Committee", "Lausanne", "Runs the Olympics"] },
          { cells: ["UNESCO", "Paris", "Education, science and culture"] },
          { cells: ["World Health Organization", "Geneva", "Health"] },
          { cells: ["IAEA", "Vienna", "Nuclear energy"] },
        ],
      },
      pyqExampleId: "9395be67-9da8-467a-95b2-c31e20d73dae",
      selfCheckExample: {
        prompt: "In which city is the International Olympic Committee based?",
        steps: ["The Olympic body is one of the sports bodies in Switzerland.", "It sits on Lake Geneva, but in Lausanne, not Geneva."],
        answer: "Lausanne.",
      },
      practiceSet: [
        { prompt: "How many permanent members does the UN Security Council have?", answer: "Five" },
        { prompt: "For how long is a non-permanent member of the UN Security Council elected?", answer: "Two years" },
        { prompt: "In which city does UNESCO have its headquarters?", answer: "Paris" },
        { prompt: "In which city is the International Atomic Energy Agency?", answer: "Vienna" },
        { prompt: "Which UN civil aviation body is headquartered in Montréal?", answer: "ICAO" },
      ],
      traps: [
        {
          title: "WADA is in Canada, not Switzerland",
          body: "Many sports bodies are in Switzerland, but **WADA** has its headquarters in **Montréal**, Canada. Paris, Geneva and Vienna are wrong for it.",
        },
        {
          title: "Count both kinds of Security Council member",
          body: "The Security Council has **5 permanent + 10 non-permanent = 15** members. Answering 5 counts only the permanent ones, and **11** was its size before 1965.",
        },
      ],
    },
  ],
};
