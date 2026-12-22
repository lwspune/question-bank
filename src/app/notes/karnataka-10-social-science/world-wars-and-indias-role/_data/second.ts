import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WW_SECOND_NOTE: SubtopicNote = {
  subtopicName: "The Second World War",
  title: "The Second World War and the Cold War",
  oneLineDefinition:
    "The Second World War (1939 to 1945) was fought between the Axis powers (Germany, Italy and Japan) and the Allies (Britain, France, the Soviet Union and the USA). It ended with the defeat of the Axis, the birth of the United Nations and the Cold War between two superpowers.",
  whyItMatters:
    "3 questions: a 3-mark question in 2025 on the results of the war, and two from 2026, an MCQ on who defeated Germany at Stalingrad and a one-mark question on how the war led to the Cold War.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxww-second-events",
      name: "Causes and turning points",
      intuition:
        "Only twenty years after the first war, the anger it left behind, a world slump and greedy dictators led to a second, bigger war. It turned when the Germans were stopped deep inside Russia.",
      definition:
        "- **Causes:** the harsh **Treaty of Versailles**, which humiliated Germany; the **rise of dictators**, Hitler in Germany and Mussolini in Italy; the **Great Depression**; and the **failure of the League of Nations** to stop aggression.\n" +
        "- **Start:** Germany invaded **Poland on 1 September 1939**, and Britain and France declared war on Germany.\n" +
        "- **The USA joins:** Japan attacked the American base at **Pearl Harbour in December 1941**.\n" +
        "- **Turning point:** at **Stalingrad**, the German army was defeated by **Russia (the Soviet Union)**. The battle began in 1942 and the Germans surrendered early in 1943.\n" +
        "- **End:** Germany surrendered in **May 1945**. After the USA dropped **atomic bombs on Hiroshima and Nagasaki** in August 1945, Japan surrendered too.",
      table: {
        columns: ["Event", "When", "What it did"],
        rows: [
          { cells: ["Germany invades Poland", "1 September 1939", "Started the war in Europe"] },
          { cells: ["Japan attacks Pearl Harbour", "December 1941", "Brought the USA into the war"] },
          { cells: ["Battle of Stalingrad", "1942 to early 1943", "Russia defeated the Germans: the turning point"], pyqExampleId: "7d46a995-ed68-4089-a972-147808410015", noteAmber: "Board 2026 MCQ: the Germans were defeated at Stalingrad by Russia." },
          { cells: ["Atomic bombs on Hiroshima and Nagasaki", "August 1945", "Japan surrendered, and the war ended"] },
        ],
      },
      practiceSet: [
        { prompt: "Which country's invasion started the Second World War, and when?", answer: "Germany invaded Poland on 1 September 1939" },
        { prompt: "Which event brought the USA into the Second World War?", answer: "Japan's attack on Pearl Harbour in December 1941" },
        { prompt: "Name the two Japanese cities hit by atomic bombs in 1945.", answer: "Hiroshima and Nagasaki" },
      ],
      pyqExampleId: "7d46a995-ed68-4089-a972-147808410015",
      traps: [
        {
          title: "Britain or the USA at Stalingrad",
          body: "Stalingrad is in Russia, and the Soviet army (Russia) defeated the Germans there. Britain and the USA were not in that battle.",
        },
        {
          title: "Japan with the Allies",
          body: "Japan fought on the Axis side with Germany and Italy. In the first war Japan had been with the Allies, so do not mix the two wars.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxww-second-results",
      name: "Results of the Second World War",
      intuition:
        "When the guns stopped in 1945, the world map and the balance of power had changed. The old colonial masters were tired and poor, two giants stood tall, and nations agreed to build a body to keep peace.",
      definition:
        "- **Loss:** at least **60 million** people were killed, directly or indirectly, about 3 per cent of the world's 1939 population. Cities were destroyed, Hiroshima and Nagasaki by atomic bombs.\n" +
        "- **End of dictators:** Germany, Italy and Japan were defeated.\n" +
        "- **United Nations (1945):** formed to keep world peace.\n" +
        "- **Two superpowers:** the USA and the USSR, and the **Cold War** between them.\n" +
        "- **Freedom for colonies:** Britain and other colonial powers were weakened, and colonies such as India won independence.\n" +
        "- **Germany divided** into East and West Germany.",
      authoredExample: {
        prompt: "How did the Second World War help colonies like India win freedom? Answer in three points.",
        steps: [
          "The war left Britain weak and short of money.",
          "Colonial people, who had fought and suffered in the war, demanded their own freedom more strongly.",
          "World opinion after the war turned against ruling other peoples, so the colonial powers began to leave.",
        ],
        answer: "A weakened Britain, stronger demands from the colonies and world opinion against colonial rule",
      },
      selfCheckExample: {
        prompt: "Name the world body formed at the end of the Second World War, and say what it was for.",
        steps: [
          "The League of Nations had failed to stop the war.",
          "So a new body was set up to maintain world peace.",
        ],
        answer: "The United Nations Organisation, to maintain world peace",
      },
      practiceSet: [
        { prompt: "Into which two parts was Germany divided after the Second World War?", answer: "East Germany and West Germany" },
        { prompt: "Which two countries became superpowers after 1945?", answer: "The USA and the USSR" },
        { prompt: "Write one result of the war for the colonies.", answer: "Colonial powers grew weak, and colonies such as India won independence" },
      ],
      pyqExampleId: "10f918b0-dc4c-4318-bc90-6606a88653ba",
      traps: [
        {
          title: "Writing the causes for the results",
          body: "A results question wants what came after 1945: the UN, two superpowers, the Cold War, freedom for colonies and a divided Germany. The Treaty of Versailles is a cause.",
        },
        {
          title: "Three marks for one long point",
          body: "A 3-mark answer needs three separate results, one a line. One result explained at length earns one mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxww-cold-war",
      name: "How the war led to the Cold War",
      intuition:
        "The USA and the Soviet Union were partners against Hitler. Once he was gone, they found they wanted very different worlds, and they spent the next forty years in a contest without a direct war.",
      definition:
        "- **The Cold War** was the rivalry between the **USA** and the **Soviet Union (USSR)** after 1945. They did not fight each other directly, so it was called a cold war.\n" +
        "- **Why it began:** the war left both as **superpowers** with **opposite ideologies**: the USA stood for capitalism and the USSR for communism. Each tried to win influence over the rest of the world.\n" +
        "- **Two blocs:** the USA led the Western bloc and the USSR the Eastern bloc. Both built up weapons, including nuclear arms.",
      table: {
        columns: ["Point", "USA", "USSR"],
        rows: [
          { cells: ["Ideology", "Capitalism", "Communism"], pyqExampleId: "f2d7b622-3915-42bb-baf8-800051cbd86c", noteAmber: "Board 2026 asked how the war paved the way for the Cold War: two superpowers with opposite ideologies, rivals for influence." },
          { cells: ["Bloc it led", "The Western bloc", "The Eastern bloc"] },
          { cells: ["Part of Germany it backed", "West Germany", "East Germany"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the rivalry between the USA and the USSR called a cold war?", answer: "Because the two never fought each other directly" },
        { prompt: "Which ideology did the Soviet Union stand for?", answer: "Communism" },
      ],
      pyqExampleId: "f2d7b622-3915-42bb-baf8-800051cbd86c",
      traps: [
        {
          title: "Cold War as a war of fighting",
          body: "There was no direct war between the USA and the USSR. It was a rivalry of ideas, arms and influence.",
        },
        {
          title: "Leaving out the ideologies",
          body: "The one mark is for two points together: two superpowers emerged, and their opposite ideologies (capitalism and communism) made them rivals.",
        },
      ],
    },
  ],
};
