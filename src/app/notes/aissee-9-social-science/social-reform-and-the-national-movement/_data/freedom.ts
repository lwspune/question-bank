import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_NM_FREEDOM_NOTE: SubtopicNote = {
  subtopicName: "The National Movement",
  title: "The National Movement",
  oneLineDefinition:
    "Under Gandhiji the freedom struggle became a mass movement, from Champaran in 1917 to Quit India in 1942, while leaders and revolutionaries from every region fought in their own ways until freedom in 1947.",
  whyItMatters:
    "Ten questions are on this page. Five are about Gandhiji's movements and their years (the Rowlatt Act, Jallianwala Bagh, the Dandi March, the 1918 strike, and a list of movement years) and five about leaders (Sarojini Naidu, Khan Abdul Ghaffar Khan, Bhagat Singh, Subhas Chandra Bose and the Governor General of free India).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9nmfr-gandhi",
      name: "Gandhiji's movements and their years",
      intuition:
        "Line the movements up in time and each one leads to the next: local struggles in 1917 and 1918, anger at the Rowlatt Act and Jallianwala Bagh in 1919, then three great national movements about ten years apart.",
      definition:
        "- Gandhiji returned from **South Africa** in **1915**.\n" +
        "- **1917**: the **Champaran** movement for indigo farmers in Bihar. **1918**: the peasants' satyagraha at **Kheda** and the mill workers' strike at **Ahmedabad**, both in Gujarat.\n" +
        "- **1919**: the **Rowlatt Act** let the government jail people without trial. Gandhiji, Jinnah and others called it devilish and tyrannical.\n" +
        "- **13 April 1919**: General Dyer's troops fired on a peaceful crowd at **Jallianwala Bagh**, Amritsar. **Rabindranath Tagore** gave up his **knighthood** in protest.\n" +
        "- **1920**: the **Non-Cooperation Movement**, with the Khilafat movement. **1930**: the **Dandi March** to break the **salt law**, which began the **Civil Disobedience Movement**. **1942**: the **Quit India Movement**, with the call Do or die.",
      table: {
        columns: ["Year", "Movement or event"],
        rows: [
          { cells: ["1917", "Champaran (Bihar), for indigo farmers"] },
          { cells: ["1918", "Kheda satyagraha and the Ahmedabad mill workers' strike"] },
          { cells: ["1919", "Rowlatt Act and the Jallianwala Bagh massacre"] },
          { cells: ["1920", "Non-Cooperation and Khilafat Movements"] },
          { cells: ["1930", "Dandi March and the Civil Disobedience Movement"] },
          { cells: ["1942", "Quit India Movement"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which year did the Quit India Movement begin?",
        steps: ["Quit India, with the call Do or die, began in 1942."],
        answer: "1942",
      },
      practiceSet: [
        { prompt: "Where did General Dyer's troops fire on a peaceful crowd in 1919?", answer: "Jallianwala Bagh, Amritsar" },
        { prompt: "In which state is Champaran, where Gandhiji's 1917 movement took place?", answer: "Bihar" },
        { prompt: "What call did Gandhiji give in the Quit India Movement?", answer: "Do or die" },
        { prompt: "Which law let the government of 1919 jail people without trial?", answer: "The Rowlatt Act" },
      ],
      pyqExampleId: "5fe97836-2be6-4713-8df4-04024fc34fb3",
      traps: [
        {
          title: "Non-Cooperation is 1920",
          body: "The Non-Cooperation Movement began in 1920. 1930 is Civil Disobedience and 1942 is Quit India.",
        },
        {
          title: "Kheda and Ahmedabad in 1918",
          body: "Both were in Gujarat in 1918: Kheda was a peasants' satyagraha, Ahmedabad a mill workers' strike.",
        },
        {
          title: "The Dandi March broke the salt law",
          body: "In 1930 Gandhiji walked from Sabarmati to Dandi to make salt, breaking the British salt law, not to oppose the Rowlatt Act.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9nmfr-leaders",
      name: "Leaders and revolutionaries",
      intuition:
        "The struggle had many faces: Congress leaders, a Pathan who followed non-violence, young revolutionaries, and an army raised abroad. Learn each name with the one thing they are known for.",
      definition:
        "- The **Indian National Congress** was founded in **1885**. **Sarojini Naidu** was the first **Indian woman** to be its President (Kanpur, **1925**).\n" +
        "- **Khan Abdul Ghaffar Khan**, the **Frontier Gandhi**, founded the **Khudai Khidmatgars**, a non-violent movement among the Pathans.\n" +
        "- **Bhagat Singh** and **Batukeshwar Dutt** threw a bomb in the **Central Legislative Assembly** on **8 April 1929**. Bhagat Singh, Rajguru and Sukhdev were hanged in **1931**.\n" +
        "- **Subhas Chandra Bose** (**Netaji**) led the **Azad Hind Fauj** (Indian National Army) in the Second World War.\n" +
        "- At freedom on 15 August 1947, **Lord Mountbatten** became the first Governor General of free India. **C. Rajagopalachari** followed in 1948 as the **first and only Indian Governor General**.",
      table: {
        columns: ["Leader", "Known for"],
        rows: [
          { cells: ["Sarojini Naidu", "First Indian woman President of the Congress, 1925"] },
          { cells: ["Khan Abdul Ghaffar Khan", "Khudai Khidmatgars; the Frontier Gandhi"] },
          { cells: ["Bhagat Singh", "Bomb in the Central Legislative Assembly, 1929"] },
          { cells: ["Subhas Chandra Bose", "Netaji; the Azad Hind Fauj"] },
          { cells: ["Lord Mountbatten", "First Governor General of free India"] },
          { cells: ["C. Rajagopalachari", "The only Indian Governor General"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who was called the Frontier Gandhi?",
        steps: ["Khan Abdul Ghaffar Khan, who led a non-violent movement among the Pathans, was called the Frontier Gandhi."],
        answer: "Khan Abdul Ghaffar Khan",
      },
      practiceSet: [
        { prompt: "In which year was the Indian National Congress founded?", answer: "1885" },
        { prompt: "Who threw a bomb in the Central Legislative Assembly along with Bhagat Singh?", answer: "Batukeshwar Dutt" },
        { prompt: "Who was the only Indian Governor General of India?", answer: "C. Rajagopalachari" },
        { prompt: "In which year were Bhagat Singh, Rajguru and Sukhdev hanged?", answer: "1931" },
      ],
      pyqExampleId: "cac82f3c-40fd-4fac-a565-b890299a90f2",
      traps: [
        {
          title: "Bose raised the army, not Bhagat Singh",
          body: "The Azad Hind Fauj was led by Subhas Chandra Bose. Bhagat Singh was a revolutionary of the 1920s.",
        },
        {
          title: "Mountbatten first, Rajagopalachari the only Indian",
          body: "The first Governor General of free India was Lord Mountbatten. C. Rajagopalachari was the first and only Indian to hold the post.",
        },
        {
          title: "Bhagat Singh, not Chandrashekhar Azad",
          body: "The bomb in the Central Legislative Assembly in 1929 was thrown by Bhagat Singh with Batukeshwar Dutt.",
        },
      ],
    },
  ],
};
