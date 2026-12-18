import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_WC_JUSTICE_NOTE: SubtopicNote = {
  subtopicName: "Social Justice and Equality",
  title: "Social Justice and Equality: Reservation, Minorities and Women",
  oneLineDefinition:
    "Social justice means removing the social conditions that cause injustice and giving every individual equal dignity and equal opportunity, through reservation, laws and representation.",
  whyItMatters:
    "13 questions, nine of them from the board papers of 2024 to 2026: women's seats in Maharashtra's local bodies (2025, 2026), the meaning of social justice (2024), reservation of seats (2024, 2026), provisions for minorities (2025), women's empowerment and laws for women (2025, 2026) and women's representation in the Lok Sabha (2026). The page the board asks most in this chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspwc-social-justice",
      name: "Meaning of social justice",
      intuition:
        "Equality on paper means little if some people are still treated as low by birth. Social justice goes to the root: it removes the conditions that cause injustice so that everyone gets equal dignity and an equal chance.",
      definition:
        "**Social justice and equality** are important objectives of our Constitution, which has given the guidelines to establish a new society based on these two values.\n\n" +
        "**To establish social justice** is to **remove those social conditions which are responsible for injustice** and to insist on the **equality of dignity** for all individuals.\n" +
        "- Justice and equality aim at **ending discrimination** in social status, such as superior or inferior on the basis of **caste, religion, language and gender, place of birth, race and property**.\n" +
        "- They aim at giving **equality of opportunity** for development to every individual.\n" +
        "- Efforts are needed at all levels of society, but the **government's efforts and policies** are more important.\n" +
        "- For democracy to be **inclusive**, all sections of society must be brought into the **mainstream**. Democracy is a process of **accommodating different sections**, and it helps in **reducing social conflicts**.",
      table: {
        columns: ["Part of social justice", "What it means"],
        rows: [
          { cells: ["Remove causes", "Remove social conditions responsible for injustice"] },
          { cells: ["Equal dignity", "Equality of dignity for all individuals"] },
          { cells: ["No discrimination", "No superior or inferior status by caste, religion, language, gender, place of birth, race or property"] },
          { cells: ["Equal opportunity", "Equality of opportunity for development to every individual"] },
          { cells: ["Inclusive democracy", "All sections brought into the mainstream; fewer social conflicts"] },
        ],
      },
      pyqExampleId: "fe43bfd7-e7e4-4106-868d-b829099e0d85",
      selfCheckExample: {
        prompt: "Why does the book say the government's efforts matter more than others in establishing justice and equality?",
        steps: [
          "The book says efforts are needed at all levels of society.",
          "But it calls the government's efforts and policies more important, because policies such as reservation and laws reach every section.",
        ],
        answer: "Efforts are needed at every level, but the government's policies and laws are more important because they bring all sections into the mainstream.",
      },
      practiceSet: [
        { prompt: "Name the two values on which the Constitution guides us to build a new society.", answer: "Social justice and equality" },
        { prompt: "On what grounds does the principle of equality forbid treating people as superior or inferior? Name any four.", answer: "Any four: caste, religion, language, gender, place of birth, race, property" },
        { prompt: "What does democracy help in reducing, according to the book?", answer: "Social conflicts" },
      ],
      traps: [
        {
          title: "Social justice is more than equal laws",
          body: "Define it the book's way: **remove the social conditions responsible for injustice** and **insist on equality of dignity**. Then add equality of opportunity. A line about \"equal treatment\" alone is half an answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspwc-reservation",
      name: "Reservation, the Atrocities Act and minorities",
      intuition:
        "Some groups were kept away from schools and jobs for generations. Reserved seats and special laws give them a fair start and protection, so that equality becomes real.",
      definition:
        "**Policy of reservation of seats:** meant for those sections of society who have been **deprived of the opportunities for education and employment for a long period of time**.\n" +
        "- In **educational institutions** and **government services** some seats are reserved for **Scheduled Castes and Scheduled Tribes**.\n" +
        "- There is also a provision of reservation for **Other Backward Classes**.\n\n" +
        "**The Scheduled Castes and Tribes (Prevention of Atrocities) Act:** an important Act for establishing social justice and equality. It prevents injustice against people of the Scheduled Castes and Scheduled Tribes, and any act of atrocity against them is **liable for punishment**.\n\n" +
        "**Provisions for minorities:** the Constitution has made several provisions for their protection, and the government has adopted policies to give them opportunities for **education and employment**.\n" +
        "- The Constitution **prohibits discrimination** on the basis of **caste, religion, race, language and region**.\n" +
        "- This comprehensive provision protects their **right to equality, freedom, right against exploitation and cultural and educational rights**.",
      table: {
        columns: ["Measure", "For whom", "What it does"],
        rows: [
          { cells: ["Reservation of seats", "SC, ST and OBC", "Seats in education and government services"], pyqExampleId: "f8d8db66-f5ce-403c-a9f5-381c63de9160", noteAmber: "Board 2026 asked if reservation is important for social justice (True)." },
          { cells: ["Prevention of Atrocities Act", "SC and ST", "Atrocities against them are punishable"] },
          { cells: ["Provisions for minorities", "Minorities", "No discrimination; equality, freedom, protection from exploitation, cultural and educational rights"], pyqExampleId: "ace4f639-d609-4a0c-b4af-62d7953a91e6", noteAmber: "Board 2025 asked this as explain the concept." },
        ],
      },
      pyqExampleId: "c26e675b-fd47-4369-8771-5d0d0dd39656",
      selfCheckExample: {
        prompt: "Which Act makes any atrocity against Scheduled Castes and Scheduled Tribes punishable, and why is it important?",
        steps: [
          "The book names the Scheduled Castes and Tribes (Prevention of Atrocities) Act.",
          "It prevents injustice against these people and punishes any atrocity against them.",
        ],
        answer: "The Scheduled Castes and Tribes (Prevention of Atrocities) Act; it is an important Act for establishing social justice and equality.",
      },
      practiceSet: [
        { prompt: "In which two areas are seats reserved for Scheduled Castes and Scheduled Tribes?", answer: "Educational institutions and government services" },
        { prompt: "Apart from SC and ST, which group has a provision of reservation?", answer: "Other Backward Classes" },
        { prompt: "On which five bases does the Constitution prohibit discrimination, protecting minorities?", answer: "Caste, religion, race, language and region" },
      ],
      traps: [
        {
          title: "Say who reservation is for and why",
          body: "Reservation is for sections **deprived of education and employment for a long time**. An answer that names the groups but not this reason does not explain the concept.",
        },
        {
          title: "Minorities: name the rights protected",
          body: "For provisions for minorities, list the rights the book names: **equality, freedom, right against exploitation, cultural and educational rights**, along with the ban on discrimination.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspwc-women-laws",
      name: "Laws for women's empowerment",
      intuition:
        "Women faced problems at home, at work and in property. After independence, laws were made one by one to protect their freedom and help them develop.",
      definition:
        "In the post-independence period, **efforts were made for empowering women**. Several policies were adopted at national and international level to **remove illiteracy among women** and to give them **opportunities for development**.\n\n" +
        "**Important laws** which create a favourable environment for protecting the **freedom of women** and securing their **development**:\n" +
        "- The right to an **equal share in the property** of the father and husband\n" +
        "- The **Dowry Prohibition Act**\n" +
        "- The **act against sexual harassment**\n" +
        "- The **Domestic Violence Prohibition Act**\n\n" +
        "A **National Commission for Women** has been established, and similar commissions exist at the State level. The Act for the protection of women against **domestic violence** underlined the need to protect the **dignity and self-esteem** of women, rejected traditional forms of domination and authoritarianism, and made Indian democracy **inclusive** in the true sense.",
      table: {
        columns: ["Law or body", "What it protects"],
        rows: [
          { cells: ["Equal share in property of father and husband", "Women's economic rights"] },
          { cells: ["Dowry Prohibition Act", "Freedom of women from dowry"], pyqExampleId: "a48c8285-ec07-4e6c-be45-89b4ff805873" },
          { cells: ["Act against sexual harassment", "Safety and dignity of women"] },
          { cells: ["Domestic Violence Prohibition Act", "Dignity and self-esteem of women at home"] },
          { cells: ["National Commission for Women", "Women's interests, with similar State commissions"] },
        ],
      },
      pyqExampleId: "b17833d9-62b1-4632-a815-411f7735cd18",
      selfCheckExample: {
        prompt: "How did the Act protecting women against domestic violence make Indian democracy more inclusive, according to the book?",
        steps: [
          "It underlined the need to protect the dignity and self-esteem of women.",
          "It rejected traditional forms of domination and authoritarianism.",
        ],
        answer: "By protecting women's dignity and self-esteem and rejecting traditional domination and authoritarianism, it expanded democracy to include women in the true sense.",
      },
      practiceSet: [
        { prompt: "Which national body has been set up for women, with similar bodies in the States?", answer: "The National Commission for Women" },
        { prompt: "In whose property does the law give women an equal share?", answer: "The property of the father and husband" },
        { prompt: "Name two problems which post-independence policies tried to tackle for women.", answer: "Illiteracy among women and lack of opportunities for their development" },
      ],
      traps: [
        {
          title: "RTI and food security are not women's laws",
          body: "In a question on laws that helped women secure freedom and self-development, the answer is the **Dowry Prohibition Act**. The Right to Information and food security are rights for all citizens, not laws for women.",
        },
        {
          title: "Fill every box of the concept map",
          body: "A concept map on laws related to women has four boxes. Fill all four with the book's four provisions; a half-filled map loses marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspwc-women-representation",
      name: "Women's representation",
      intuition:
        "Women are half the people, but very few of them sit in the Lok Sabha. Reserving seats in local bodies is the step India took to bring more women into decision making.",
      definition:
        "From the very beginning, women in India have had **inadequate representation** in politics and political institutions. Many countries have made efforts to increase it, and changes are taking place in India as well.\n" +
        "- The **73rd and 74th amendment** reserved **33%** of seats for women in **local self-governing institutions**.\n" +
        "- This percentage has been raised to **50%** in several states **including Maharashtra**.\n\n" +
        "**Women MPs in the Lok Sabha (book's chart, 1951-52 to 2014):** the number was **lowest in 1977** (19 MPs, 3.51%) and **highest in 2014** (66 MPs, 12.15%). Even at its best the share stayed low.\n\n" +
        "The visibility of women in public life is very low. If the family structure, social surrounding, economic sector and political sphere become more open, women will get a chance to take part in decision making, which can give **a different direction to politics**. So women's participation in **representative institutions** should be increased.",
      table: {
        columns: ["Lok Sabha election", "Women MPs", "Percentage"],
        rows: [
          { cells: ["1951-52", "22", "4.50%"] },
          { cells: ["1977 (lowest)", "19", "3.51%"] },
          { cells: ["1984", "43", "7.95%"] },
          { cells: ["2009", "59", "10.87%"] },
          { cells: ["2014 (highest)", "66", "12.15%"], pyqExampleId: "6a553da1-f9fc-4c7d-9674-6a9e1d529cbf", noteAmber: "Board 2026 asked women's representation in the Lok Sabha as explain the concept." },
        ],
      },
      pyqExampleId: "5226e57a-f7a5-4d96-9b27-ce77fe94f2ad",
      selfCheckExample: {
        prompt: "From the book's chart of women MPs, name the Lok Sabha election with the fewest women MPs and the one with the most.",
        steps: [
          "The lowest figure in the chart is 19 women MPs, 3.51%.",
          "The highest figure is 66 women MPs, 12.15%.",
        ],
        answer: "Fewest in 1977 (19 MPs); most in 2014 (66 MPs).",
      },
      practiceSet: [
        { prompt: "Which amendments first reserved seats for women in local self-governing institutions?", answer: "The 73rd and 74th amendments" },
        { prompt: "What share of seats did the 73rd and 74th amendments reserve for women in local bodies?", answer: "33%" },
        { prompt: "What, according to the book, can more women in decision making give to politics?", answer: "A different direction" },
      ],
      traps: [
        {
          title: "33% nationally, raised in Maharashtra",
          body: "The amendments reserved **33%** of local body seats for women; several states **including Maharashtra** raised it further. A question naming Maharashtra wants the raised figure, not 33%.",
        },
        {
          title: "Lok Sabha share stayed low",
          body: "Even in 2014, its best year in the book's chart, women were only **12.15%** of the Lok Sabha. Do not write that reservation in local bodies applied to the Lok Sabha.",
        },
      ],
    },
  ],
};
