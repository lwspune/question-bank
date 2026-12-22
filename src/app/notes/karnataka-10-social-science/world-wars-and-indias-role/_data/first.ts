import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WW_FIRST_NOTE: SubtopicNote = {
  subtopicName: "The First World War",
  title: "The First World War (1914 to 1918)",
  oneLineDefinition:
    "The First World War was fought from 1914 to 1918 between the Allies and the Central Powers. Its immediate cause was the murder of Archduke Franz Ferdinand of Austria-Hungary at Sarajevo in June 1914.",
  whyItMatters:
    "2 questions, the same one-mark question in 2023 and 2024: what was the immediate cause of the First World War? Learn the murder at Sarajevo in one full sentence, and the deeper causes for a longer answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxww-first-causes",
      name: "Causes of the First World War",
      intuition:
        "Europe in 1914 was like a room full of gunpowder: rival empires, a race for weapons and two armed groups of friends. One spark at Sarajevo set it all alight, because each country was bound to join in for its partners.",
      definition:
        "- **The two blocs:** the **Allies** (Britain, France and Russia, later joined by the USA) against the **Central Powers** (Germany, Austria-Hungary and Ottoman Turkey).\n" +
        "- **Deeper cause 1, nationalism:** each nation wanted to prove itself greater than the others.\n" +
        "- **Deeper cause 2, imperialism:** the powers competed for colonies, markets and raw materials.\n" +
        "- **Deeper cause 3, the arms race:** countries built huge armies and navies.\n" +
        "- **Deeper cause 4, secret alliances:** countries promised to fight for one another, so a local quarrel could pull in all of Europe.\n" +
        "- **Immediate cause:** in **June 1914** **Archduke Franz Ferdinand**, heir to the throne of **Austria-Hungary**, and his wife were murdered at **Sarajevo** in Bosnia by a Serbian nationalist. Austria-Hungary then declared war on Serbia, and the alliances brought the other powers in.",
      authoredExample: {
        prompt: "Write any three deeper causes of the First World War, one a line.",
        steps: [
          "Aggressive nationalism: each country wanted to show it was the greatest.",
          "Imperialism: rivalry for colonies, markets and raw materials.",
          "Secret alliances and the arms race: two armed blocs ready to fight for their partners.",
        ],
        answer: "Nationalism, imperialism and secret alliances with an arms race",
      },
      selfCheckExample: {
        prompt: "Which country did Austria-Hungary declare war on after the murder at Sarajevo, and why did the war then spread?",
        steps: [
          "The killer was a Serbian nationalist, so Austria-Hungary declared war on Serbia.",
          "Through the alliances, the other powers joined in on each side.",
        ],
        answer: "Serbia; the secret alliances pulled the other powers into the war",
      },
      practiceSet: [
        { prompt: "Name the countries of the Central Powers in the First World War.", answer: "Germany, Austria-Hungary and Ottoman Turkey" },
        { prompt: "Where was Archduke Franz Ferdinand murdered?", answer: "At Sarajevo, in Bosnia" },
        { prompt: "Which country joined the Allies later in the war?", answer: "The USA" },
      ],
      pyqExampleId: "0e0aca4b-014f-4701-b64c-3feaa10d6ea1",
      traps: [
        {
          title: "Giving a deeper cause as the immediate cause",
          body: "Nationalism or the arms race are deeper causes. The immediate cause is one event: the murder of Archduke Franz Ferdinand at Sarajevo in June 1914.",
        },
        {
          title: "The wrong country for the Archduke",
          body: "Franz Ferdinand was the heir to the throne of Austria-Hungary, not of Germany or Serbia. Write his country, or the one-mark answer is incomplete.",
        },
        {
          title: "Putting Russia with Germany",
          body: "In the First World War Russia was one of the Allies, with Britain and France.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxww-first-results",
      name: "Results of the First World War",
      intuition:
        "The war ended in 1918, but its peace was harsh. The losers were punished, old empires fell apart, and a new body was set up to keep the peace. Many of these results became the seeds of the next war.",
      definition:
        "- **Loss of life:** about **9 million dead and 20 million injured**, a scale never seen before the industrial age.\n" +
        "- **Treaty of Versailles (1919):** Germany was blamed for the war, lost territory and colonies and had to pay heavy war damages. Germans felt humiliated.\n" +
        "- **Empires fell:** the German, Austro-Hungarian, Russian and Ottoman empires broke up, and new nations were formed.\n" +
        "- **League of Nations (1920):** set up to keep peace in the world.\n" +
        "- **New powers:** the USA rose as a strong economic power, and Britain grew weaker.",
      authoredExample: {
        prompt: "How did the Treaty of Versailles help to cause the Second World War? Answer in three points.",
        steps: [
          "It blamed Germany for the war and made it pay heavy war damages.",
          "Germany lost land and all its colonies, so Germans felt humiliated.",
          "Hitler used this anger to win support and to break the treaty.",
        ],
        answer: "Its harsh terms humiliated Germany, and Hitler used that anger to rise and to prepare for war",
      },
      selfCheckExample: {
        prompt: "Name the world body set up after the First World War to keep peace, and its year.",
        steps: [
          "After the war the powers set up a body to settle quarrels by talks.",
          "It was the League of Nations, formed in 1920.",
        ],
        answer: "The League of Nations, 1920",
      },
      practiceSet: [
        { prompt: "Which treaty ended the First World War with Germany?", answer: "The Treaty of Versailles, 1919" },
        { prompt: "Name two empires that broke up after the First World War.", answer: "The Austro-Hungarian and Ottoman empires (also the German and Russian empires)" },
      ],
      traps: [
        {
          title: "League of Nations and United Nations",
          body: "The League of Nations came after the First World War (1920). The United Nations was formed after the Second World War (1945).",
        },
      ],
    },
  ],
};
