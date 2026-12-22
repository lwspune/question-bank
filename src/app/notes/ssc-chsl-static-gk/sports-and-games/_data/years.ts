import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SSP_YEARS_NOTE: SubtopicNote = {
  subtopicName: "Sports Bodies and Milestone Years",
  title: "Sports Bodies and Milestone Years",
  oneLineDefinition:
    "When India's sports bodies were set up, who invented basketball, volleyball and judo, and when sports first appeared at the Olympic and Asian Games.",
  whyItMatters:
    "Thirteen questions in the bank, ten of them from the 2025 shifts, and eleven ask for nothing but a year. All three HARD questions of the chapter are on this page. The options are often ten years apart, so one sure anchor year usually settles the question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslsspbo-anchor",
      name: "Pin a year with an anchor",
      intuition:
        "You do not need every year by heart. One year you are sure of, tied to the same body or event, often rules out three options at once.",
      definition:
        "The method:\n" +
        "1. Find an **anchor**: a year you are sure of that is tied to the question. Good anchors: India's first Test match (**1932**), Independence (**1947**), the first Asian Games in Delhi (**1951**), the second Delhi Asian Games (**1982**).\n" +
        "2. Strike every option the anchor rules out. A body must exist before the team it runs plays; a body set up to use the stadiums of the 1982 Games came after them.\n" +
        "3. Choose among what is left by the timeline below: hockey's federation (1925), then cricket's board (1928), then football's (1937).\n" +
        "- **Safe** only when the anchor is really tied to the question. **It breaks** when two options sit on the same side of the anchor: then you need the year itself.",
      authoredExample: {
        prompt: "The Sports Authority of India was set up to run the stadiums built for the 1982 Asian Games in Delhi. In which year was it set up? (a) 1974 (b) 1984 (c) 1964 (d) 1980",
        steps: [
          "The anchor is 1982: SAI was made to run what those Games left behind, so it came after 1982.",
          "1974, 1964 and 1980 are all before 1982. Strike them.",
          "Only 1984 is left.",
        ],
        answer: "(b) 1984",
      },
      selfCheckExample: {
        prompt: "India's hockey team, sent by the Indian Hockey Federation, won its first Olympic gold in 1928. Which of these cannot be the year that federation was formed: 1925, 1932, 1948?",
        steps: [
          "The federation sent the team to the Games of 1928, so it existed before then.",
          "1932 and 1948 are after 1928, so both go.",
        ],
        answer: "1932 and 1948 (it was formed in 1925).",
      },
      practiceSet: [
        { prompt: "In which year did Delhi host the Asian Games for the second time?", answer: "1982" },
        { prompt: "In which year did India play its first Test match?", answer: "1932" },
      ],
      traps: [
        {
          title: "An anchor must belong to the question",
          body: "An anchor only helps when it is tied to the same body or event. **1947** says nothing about when a hockey club in Calcutta began; that was **1885-86**, long before.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsspbo-bodies",
      name: "Indian sports bodies by year",
      intuition:
        "Lay the bodies on one line from the Calcutta hockey club to the anti-doping agency. Three bodies came before Independence, the kabaddi federation soon after it, and the newer ones followed the big Delhi Games.",
      definition:
        "The timeline:\n" +
        "- **1885-86**: India's **first hockey club**, in **Calcutta**.\n" +
        "- **1925**: the **Indian Hockey Federation**.\n" +
        "- **1928**: the **Board of Control for Cricket in India (BCCI)**, formed in December and registered in **Madras**.\n" +
        "- **1937**: the **All India Football Federation (AIFF)**; it joined **FIFA** in **1948**.\n" +
        "- **1950**: the **All India Kabaddi Federation**, which made the game's rules common across the country.\n" +
        "- **1972**: the **Handball Federation of India**; the first senior National Handball Championship was held at **Rohtak, Haryana**, the same year.\n" +
        "- **1984**: the **Sports Authority of India (SAI)**.\n" +
        "- **2005**: the **National Anti Doping Agency (NADA)**, with its headquarters in **New Delhi**.",
      table: {
        columns: ["Body", "Year", "Hook"],
        rows: [
          { cells: ["First hockey club", "1885-86", "Calcutta"] },
          { cells: ["Indian Hockey Federation", "1925", "Three years before the first Olympic gold"] },
          { cells: ["BCCI", "1928", "Registered in Madras"] },
          { cells: ["All India Football Federation", "1937", "Joined FIFA in 1948"] },
          { cells: ["All India Kabaddi Federation", "1950", "Common rules for kabaddi"] },
          { cells: ["Handball Federation of India", "1972", "First senior nationals at Rohtak"] },
          { cells: ["Sports Authority of India", "1984", "After the 1982 Asian Games"] },
          { cells: ["National Anti Doping Agency", "2005", "Headquarters in New Delhi"] },
        ],
      },
      pyqExampleId: "a483862e-880f-4b7d-be81-0e54f7893b9b",
      selfCheckExample: {
        prompt: "Which was formed first, the All India Football Federation or the Handball Federation of India, and in which years?",
        steps: [
          "The football federation was formed before Independence, in 1937.",
          "The handball federation came in 1972.",
        ],
        answer: "The AIFF (1937); the Handball Federation followed in 1972.",
      },
      practiceSet: [
        { prompt: "In which city was India's first hockey club formed?", answer: "Calcutta (Kolkata)" },
        { prompt: "In which city was the first senior National Handball Championship held?", answer: "Rohtak, Haryana" },
        { prompt: "In which city was the BCCI registered in 1928?", answer: "Madras (Chennai)" },
        { prompt: "In which year did the All India Football Federation join FIFA?", answer: "1948" },
      ],
      traps: [
        {
          title: "The AIFF is 1937; 1948 is its FIFA year",
          body: "The **All India Football Federation** was formed in **1937** and joined **FIFA** in **1948**. An option of 1947 or 1948 is the near miss.",
        },
        {
          title: "Handball: federation and nationals in one year",
          body: "The **Handball Federation of India** and the first senior **National Handball Championship** at **Rohtak** both belong to **1972**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsspbo-origins",
      name: "Who invented a game, and when",
      intuition:
        "Two of the world's big team games began in the same American state within four years, and one martial art began in Japan a little earlier. Learn the three as one small set.",
      definition:
        "The games:\n" +
        "- **Basketball**: invented by **James Naismith** in **1891** at the YMCA training school in **Springfield, Massachusetts**, with peach baskets as goals.\n" +
        "- **Volleyball**: invented by **William G. Morgan** in **1895** at **Holyoke, Massachusetts**.\n" +
        "- **Judo**: founded by **Jigoro Kano** in **1882**, when he opened the Kodokan school in **Tokyo, Japan**.\n" +
        "- The modern **Olympic Games** were revived by **Pierre de Coubertin**; the first were held at **Athens** in **1896**.",
      table: {
        columns: ["Game", "Begun by", "Year and place"],
        rows: [
          { cells: ["Basketball", "James Naismith", "1891, Springfield, USA"] },
          { cells: ["Volleyball", "William G. Morgan", "1895, Holyoke, USA"] },
          { cells: ["Judo", "Jigoro Kano", "1882, Tokyo, Japan"] },
          { cells: ["Modern Olympic Games", "Pierre de Coubertin", "1896, Athens, Greece"] },
        ],
      },
      pyqExampleId: "008a52a5-a1f8-4a0f-9516-5924abb8a2ad",
      selfCheckExample: {
        prompt: "Which game did William G. Morgan create in 1895?",
        steps: ["Morgan worked at Holyoke, close to Springfield, where basketball had begun four years earlier.", "His game was volleyball."],
        answer: "Volleyball",
      },
      practiceSet: [
        { prompt: "In which year was basketball invented?", answer: "1891" },
        { prompt: "Who founded judo?", answer: "Jigoro Kano" },
        { prompt: "Who revived the modern Olympic Games?", answer: "Pierre de Coubertin" },
        { prompt: "In which country did judo begin?", answer: "Japan" },
      ],
      traps: [
        {
          title: "Naismith is basketball, Morgan volleyball",
          body: "**James Naismith** invented **basketball** (1891); **William G. Morgan** invented **volleyball** (1895). Both games began in **Massachusetts**, so the state does not tell them apart.",
        },
        {
          title: "Judo is 1882",
          body: "**Judo** dates from **1882**, when Jigoro Kano opened the Kodokan. Any year before 1860, when Kano was born, is impossible.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsspbo-debuts",
      name: "Olympic and Asian Games debuts",
      intuition:
        "A debut question names a sport and a Games and asks the year. Seoul 1988 is the year to remember: it brought in table tennis and brought tennis back.",
      definition:
        "The debuts:\n" +
        "- **Asian Games**: the first were held in **New Delhi** in **1951**; Delhi hosted again in **1982**.\n" +
        "- **Tennis** was in the first modern Olympics (**Athens 1896**), dropped after **1924**, and came back as a full medal sport at **Seoul 1988**.\n" +
        "- **Table tennis** entered the Olympics at **Seoul 1988**; **badminton** at **Barcelona 1992**.\n" +
        "- **Volleyball** entered the **Asian Games** at **Tokyo 1958** for **men** and at **Jakarta 1962** for **women**; it entered the **Olympics** at **Tokyo 1964**.\n" +
        "- Men's **hockey** first appeared at the **London 1908** Olympics; India won its first hockey gold in **1928**.",
      table: {
        columns: ["Sport or Games", "Debut", "Hook"],
        rows: [
          { cells: ["Asian Games", "1951, New Delhi", "Delhi hosted again in 1982"] },
          { cells: ["Olympic tennis", "1896, Athens", "Dropped after 1924, back in 1988"] },
          { cells: ["Olympic table tennis", "1988, Seoul", "Same Games as tennis's return"] },
          { cells: ["Olympic badminton", "1992, Barcelona", "Four years after table tennis"] },
          { cells: ["Asian Games volleyball, men", "1958, Tokyo", "Women four years later"] },
          { cells: ["Asian Games volleyball, women", "1962, Jakarta", "Two years before the Olympics"] },
          { cells: ["Olympic volleyball", "1964, Tokyo", "Men and women together"] },
          { cells: ["Olympic men's hockey", "1908, London", "India's first gold in 1928"] },
        ],
      },
      pyqExampleId: "a61932fe-8df9-4dd0-9af6-c7a80d287476",
      selfCheckExample: {
        prompt: "In which year and in which city did badminton make its Olympic debut?",
        steps: ["Table tennis came first, at Seoul in 1988.", "Badminton followed at the next Games, Barcelona 1992."],
        answer: "1992, Barcelona",
      },
      practiceSet: [
        { prompt: "Which city hosted the first Asian Games?", answer: "New Delhi" },
        { prompt: "In which year did tennis return as a full Olympic medal sport?", answer: "1988" },
        { prompt: "In which year did volleyball enter the Olympic Games?", answer: "1964" },
        { prompt: "In which city did table tennis make its Olympic debut?", answer: "Seoul" },
      ],
      traps: [
        {
          title: "Tennis began in 1896, not 1988",
          body: "Tennis was at the very first modern Olympics, **1896**. **1988** is the year it **returned** as a full medal sport, and the year **table tennis** began.",
        },
        {
          title: "Volleyball: men 1958, women 1962",
          body: "At the **Asian Games**, men's volleyball began in **1958** and women's in **1962**. The Olympic debut, **1964**, is a separate fact.",
        },
      ],
    },
  ],
};
