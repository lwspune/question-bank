import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_DV_GOALS_NOTE: SubtopicNote = {
  subtopicName: "Income and Other Goals",
  title: "Development Goals and Average Income",
  oneLineDefinition:
    "Different people want different things from development: more income, and also freedom, security, equal treatment and respect. The average income of a country is its total income divided by its total population, also called per capita income.",
  whyItMatters:
    "2 questions, both one-mark objective parts on the other name for average income: a 2023 fill in the blank and a 2026 true or false. The answer each time is per capita income.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxdv-goals",
      name: "Different people, different goals",
      intuition:
        "Ask a farm labourer, a rich farmer and a city girl what progress means and you get three answers. Each one wants what matters most in their own life. Sometimes what helps one person even hurts another.",
      definition:
        "- **Different people have different developmental goals.** Landless rural labourers want more days of work, better wages, a good local school for their children and no social discrimination. Prosperous farmers from Punjab want a high family income through higher support prices for their crops. A girl from a rich urban family wants as much freedom as her brother.\n" +
        "- **Goals can conflict.** Industrialists may want more dams to get more electricity. But a dam may submerge land and disrupt the lives of people such as tribals, who may prefer small check dams or tanks.\n" +
        "- So **what is development for one may not be development for another**. It may even be destructive for the other.\n" +
        "- **Income goals:** regular work, better wages and a decent price for crops. In other words, more income.\n" +
        "- **Other goals:** equal treatment, freedom, security and respect of others. People resent discrimination. These are not easy to measure, but it is wrong to think that what cannot be measured is not important.\n" +
        "- **National development** means asking what is a fair and just path for all, and whether an idea helps a large number of people or only a small group.",
      authoredExample: {
        prompt: "Explain with an example why development for one person may not be development for another.",
        steps: [
          "Point 1: different people have different life situations, so they seek different things.",
          "Point 2: industrialists may want a big dam, because it gives more electricity.",
          "Point 3: the same dam may submerge land and displace people such as tribals, so for them it is a loss.",
          "Point 4: they may prefer small check dams or tanks to irrigate their land.",
        ],
        answer: "Goals differ and can conflict: a dam that brings power to industry can uproot the people whose land it floods",
      },
      selfCheckExample: {
        prompt: "Job X pays more but has no job security and leaves no time for family. Job Y pays less but gives regular work. Name two things other than income that decide between them.",
        steps: [
          "Regular work gives a sense of security.",
          "Time with family and a good working atmosphere also matter.",
        ],
        answer: "Security of the job and time for the family (also working atmosphere, a chance to learn)",
      },
      practiceSet: [
        { prompt: "Write two developmental goals of landless rural labourers.", answer: "More days of work and better wages (also a good local school, no social discrimination)" },
        { prompt: "Name two goals other than income that people seek.", answer: "Freedom and security (also equal treatment, respect of others)" },
        { prompt: "What may tribals displaced by a big dam prefer instead?", answer: "Small check dams or tanks to irrigate their land" },
      ],
      traps: [
        {
          title: "Development means only more money",
          body: "Income is one goal. People also want freedom, security, equal treatment and respect. A 3 or 4 mark answer that talks only of income loses marks.",
        },
        {
          title: "Different goals and conflicting goals as the same",
          body: "Different goals simply differ. Conflicting goals clash, so one group's gain is another's loss, as with a dam that floods tribal land.",
        },
        {
          title: "What cannot be measured does not matter",
          body: "The book says this is a wrong conclusion. Friendship, respect and security are hard to measure but mean a lot to our lives.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxdv-per-capita",
      name: "Average income, or per capita income",
      intuition:
        "A big country can have a big total income simply because it has many people. To see what one person earns on average, share the total income equally among everyone. That share is the average income.",
      definition:
        "- **Total income of a country** is the income of all its residents.\n" +
        "- Countries have different populations, so total income does not tell us what an average person is likely to earn.\n" +
        "- So we compare **average income**: the total income of the country divided by its total population.\n" +
        "- **The average income is also called per capita income.** It is not the national income, which is the total.\n" +
        "- **Averages hide disparities.** Two countries can have the same average income while one shares it fairly and the other has one very rich person and many poor ones. The average does not tell us how income is distributed.",
      formula: {
        label: "Per capita (average) income",
        latex: "\\text{Per capita income} = \\dfrac{\\text{Total income of the country}}{\\text{Total population of the country}}",
      },
      authoredExample: {
        prompt: "A village of 400 people earns a total of Rs 48,00,000 in a year. Find its per capita income.",
        steps: [
          "Given: total income = Rs 48,00,000, population = 400.",
          "Formula: per capita income = total income divided by total population.",
          "Substitution: \\(\\dfrac{48{,}00{,}000}{400} = 12{,}000\\).",
        ],
        answer: "Rs 12,000 a year for each person",
      },
      selfCheckExample: {
        prompt: "Five citizens of Country P earn Rs 6,000, 6,200, 5,800, 6,100 and 5,900 a month. Five citizens of Country Q earn Rs 1,000, 1,000, 1,000, 1,000 and 26,000. Find each average and say which country shares its income more fairly.",
        steps: [
          "Country P: total = \\(6000 + 6200 + 5800 + 6100 + 5900 = 30{,}000\\), so average = \\(\\dfrac{30{,}000}{5} = 6{,}000\\).",
          "Country Q: total = \\(4 \\times 1000 + 26{,}000 = 30{,}000\\), so average = \\(6{,}000\\).",
          "The averages are equal, but in Q four people are poor and one is very rich.",
        ],
        answer: "Both averages are Rs 6,000; Country P shares its income more fairly, so the average alone hides the difference",
      },
      practiceSet: [
        { prompt: "A town of 2,000 people has a total income of Rs 3,00,00,000. Find its per capita income.", answer: "\\(\\dfrac{3{,}00{,}00{,}000}{2000} = 15{,}000\\), so Rs 15,000" },
        { prompt: "Why do we compare average income, not total income, between countries?", answer: "Because countries have different populations, so total income does not show what an average person earns" },
        { prompt: "Write one weakness of average income as a measure.", answer: "It hides disparities: it does not show how income is distributed among people" },
      ],
      pyqExampleId: "31a8ce6e-7843-4a1d-a82b-e2a83009a173",
      traps: [
        {
          title: "Average income called national income",
          body: "National income is the total income of the country. The average income, total income divided by population, is called per capita income.",
        },
        {
          title: "Dividing by the number of workers",
          body: "Per capita means per person. Divide the total income by the whole population, children and old people included.",
        },
        {
          title: "A higher average means everyone is better off",
          body: "One very rich person can pull the average up while most people stay poor. The average does not show how income is shared.",
        },
      ],
    },
  ],
};
