import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SC_FOETICIDE_NOTE: SubtopicNote = {
  subtopicName: "Female Foeticide and Infanticide",
  title: "Female Foeticide and Infanticide",
  oneLineDefinition:
    "Female foeticide is killing a female foetus in the womb, and female infanticide is killing a girl baby after birth, both because a girl child is not wanted.",
  whyItMatters:
    "1 question, from 2025: a 1-mark answer on what female foeticide is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxsc-foeticide",
      name: "Female foeticide and infanticide",
      intuition:
        "The two words differ only in WHEN. A foetus is the unborn baby in the womb; an infant is a baby after birth. The crime is the same in spirit: a girl is killed only because she is a girl.",
      definition:
        "- **Female foeticide:** killing a **female foetus** in the mother's **womb**, because the parents do not want a girl child.\n" +
        "- **Female infanticide:** killing a **girl baby after she is born**.\n" +
        "- **Causes:** preference for sons, the burden of **dowry**, and the belief that a girl is a cost to the family.\n" +
        "- **Effect:** fewer girls than boys are born and survive, so the **sex ratio** falls.\n" +
        "- Finding out the sex of a foetus in order to abort a girl is banned under the **PCPNDT Act, 1994** (the Pre-Conception and Pre-Natal Diagnostic Techniques Act).",
      formula: {
        label: "Telling the two apart",
        latex: "\\text{Before birth: foeticide} \\quad \\text{After birth: infanticide}",
      },
      authoredExample: {
        prompt: "A newborn girl in a village is left to die because her family wanted a son. Name this crime and give one cause of it.",
        steps: [
          "The baby is killed after birth, so it is female infanticide, not foeticide.",
          "One cause is the preference for sons, often made worse by fear of a daughter's dowry.",
        ],
        answer: "Female infanticide; a cause is the preference for sons (or fear of dowry)",
      },
      selfCheckExample: {
        prompt: "How does female foeticide affect the sex ratio?",
        steps: [
          "Girls are killed before they are born.",
          "So fewer girls are born than boys.",
        ],
        answer: "The number of females per thousand males falls",
      },
      practiceSet: [
        { prompt: "What is female infanticide?", answer: "Killing a girl baby after she is born, because a girl child is not wanted" },
        { prompt: "Give two causes of female foeticide.", answer: "Preference for sons, and the burden of dowry" },
        { prompt: "Which law bans finding out the sex of a foetus to abort a girl?", answer: "The PCPNDT Act, 1994" },
      ],
      pyqExampleId: "5285910e-d5a8-4535-8e4f-157154438791",
      traps: [
        {
          title: "Mixing up foeticide and infanticide",
          body: "Foeticide happens before birth, in the womb. Infanticide happens after birth. Check the word before you define it.",
        },
        {
          title: "Leaving out the reason",
          body: "A full definition says why: the girl is killed because the parents do not want a girl child. Without the reason the answer is incomplete.",
        },
      ],
    },
  ],
};
