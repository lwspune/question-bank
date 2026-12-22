import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WW_INDIA_NOTE: SubtopicNote = {
  subtopicName: "India's Role in the World Wars",
  title: "India's Role in the World Wars",
  oneLineDefinition:
    "Indian soldiers fought for Britain on many fronts in both world wars, and the wars changed India too: heavy taxes, rising prices and forced recruitment in the first, and the Quit India Movement in the second.",
  whyItMatters:
    "2 questions, both on one memorial in New Delhi: a 2024 MCQ on where Teen Murti Bhavan is, and a 2025 one-mark question on where Teen Murti Haifa Chowk is. Learn the memorial, why it was built and the battle of Haifa.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxww-india-soldiers",
      name: "Indian soldiers abroad and their memorials",
      intuition:
        "Indian soldiers fought and died far from home, in France, Iraq, Egypt and Palestine. Delhi remembers them with memorials, and one of them, three bronze horsemen, gave its name to a famous house and a road crossing.",
      definition:
        "- **First World War:** more than ten lakh Indian soldiers served overseas, in France and Belgium, Mesopotamia (Iraq), Egypt and Palestine, East Africa and Gallipoli.\n" +
        "- **Khudadad Khan** became the first Indian soldier to win the Victoria Cross, in 1914.\n" +
        "- **Battle of Haifa (23 September 1918):** Indian cavalry, the **Mysore and Jodhpur Lancers**, charged on horseback and freed the town of Haifa (in present-day Israel) from Turkish and German forces.\n" +
        "- **Teen Murti memorial, New Delhi:** three bronze statues (teen murti) of soldiers of the **Mysore, Jodhpur and Hyderabad Lancers**, put up to honour their part in the war.\n" +
        "- **Teen Murti Bhavan**, the house beside it, takes its name from the statues. It was the home of Jawaharlal Nehru as Prime Minister.\n" +
        "- **Teen Murti Haifa Chowk:** in **2018** the crossing at the memorial was renamed in memory of the soldiers who freed Haifa.\n" +
        "- **India Gate**, New Delhi, also remembers Indian soldiers who died in the First World War.",
      table: {
        columns: ["Place", "Where", "Why it matters"],
        rows: [
          { cells: ["Teen Murti Bhavan", "New Delhi", "Named after the three statues of the Mysore, Jodhpur and Hyderabad Lancers"], pyqExampleId: "7d5c4c00-9626-4780-8722-1cb30e7eb795", noteAmber: "Board 2024 MCQ: Teen Murti Bhavan is in New Delhi. The other options are the states whose Lancers the statues honour." },
          { cells: ["Teen Murti Haifa Chowk", "New Delhi", "Renamed in 2018 for the soldiers who freed Haifa in the First World War"], pyqExampleId: "2f6748f0-68af-4732-bcca-be3f4ad05e4c", noteAmber: "Board 2025 asked where it is: New Delhi." },
          { cells: ["Haifa", "Present-day Israel", "Freed by the Mysore and Jodhpur Lancers on 23 September 1918"] },
          { cells: ["India Gate", "New Delhi", "War memorial for Indian soldiers who died in the First World War"] },
        ],
      },
      practiceSet: [
        { prompt: "Which two Indian cavalry units freed Haifa in 1918?", answer: "The Mysore Lancers and the Jodhpur Lancers" },
        { prompt: "In which present-day country is Haifa?", answer: "Israel" },
        { prompt: "Who was the first Indian soldier to win the Victoria Cross?", answer: "Khudadad Khan, in 1914" },
      ],
      pyqExampleId: "2f6748f0-68af-4732-bcca-be3f4ad05e4c",
      traps: [
        {
          title: "Teen Murti placed in Mysore, Jodhpur or Hyderabad",
          body: "Those are the states whose Lancers the three statues honour. The memorial, Teen Murti Bhavan and the Haifa Chowk are all in New Delhi.",
        },
        {
          title: "Haifa in the Second World War",
          body: "The battle of Haifa was fought in September 1918, in the First World War.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxww-india-home",
      name: "How the wars changed India",
      intuition:
        "Britain fought its wars with Indian men and Indian money. Each time, Indians paid a heavy price, and each time they came out of the war more determined to rule themselves.",
      definition:
        "- **First World War, at home:** defence spending rose sharply, paid for by war loans and higher taxes (customs duties were raised and income tax was introduced). Prices doubled between 1913 and 1918, and villages were made to supply soldiers through **forced recruitment**, which caused anger.\n" +
        "- **Indian business** made large profits during the first war and grew powerful.\n" +
        "- **Second World War:** in 1939 the Viceroy declared India at war **without asking Indian leaders**, so the Congress ministries in the provinces resigned.\n" +
        "- **The Cripps Mission (1942)** failed to satisfy Indians, and the **Quit India Movement** followed in August 1942.\n" +
        "- **Indian soldiers** fought again for Britain, in North Africa, Italy and Burma, while Subhash Chandra Bose's **Indian National Army** fought against the British.",
      authoredExample: {
        prompt: "Write three ways in which the First World War caused hardship in India.",
        steps: [
          "Taxes went up: customs duties were raised and income tax was introduced.",
          "Prices rose and doubled between 1913 and 1918.",
          "Forced recruitment of soldiers from the villages caused anger.",
        ],
        answer: "Higher taxes, rising prices and forced recruitment of soldiers",
      },
      selfCheckExample: {
        prompt: "Why did the Congress ministries resign in 1939?",
        steps: [
          "The Viceroy declared India a party to the Second World War.",
          "He did this without consulting Indian leaders, so the Congress protested by resigning.",
        ],
        answer: "Because India was taken into the Second World War without consulting Indians",
      },
      practiceSet: [
        { prompt: "What was forced recruitment?", answer: "A process by which the colonial state forced people to join the army" },
        { prompt: "Which mass movement did the Congress begin during the Second World War?", answer: "The Quit India Movement, in August 1942" },
      ],
      traps: [
        {
          title: "Only soldiers in India's role",
          body: "India's role also means what the wars did at home: taxes, prices, recruitment and, in the second war, the Quit India Movement.",
        },
      ],
    },
  ],
};
