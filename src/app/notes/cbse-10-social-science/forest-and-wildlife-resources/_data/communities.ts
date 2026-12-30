import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FW_COMMUNITIES_NOTE: SubtopicNote = {
  subtopicName: "Communities and Conservation",
  title: "Communities and Conservation",
  oneLineDefinition:
    "Many forests are home to traditional communities, who protect them through beliefs, their own rules, movements and joint management with the government.",
  whyItMatters:
    "16 questions, fourteen from board papers of 2023 to 2026. The board sets passages on community action and sacred groves, asks about Joint Forest Management and tests movements such as Chipko and Beej Bachao.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxfw-community-action",
      name: "How communities protect forests",
      intuition:
        "Someone whose kitchen, fuel and income come from a forest has the strongest reason to guard it. Many villages do so without waiting to be asked.",
      definition:
        "- Forests are home to some traditional communities, who secure their own long-term livelihood by protecting them.\n" +
        "- In **Sariska**, Rajasthan, villagers fought mining by citing the Wildlife Protection Act.\n" +
        "- In **Alwar** district, five villages declared **1,200 hectares** as the **Bhairodev Dakav Sonchuri**, with their own rules banning hunting.\n" +
        "- Some communities reject government involvement; others work with officials.",
      formula: {
        label: "A community answer",
        latex: "\\text{stake in forest} + \\text{own rules} + \\text{a named example}",
      },
      authoredExample: {
        prompt: "Why do forest dwelling communities join hands with officials in some places?",
        steps: [
          "The forest is their home and the source of their living.",
          "Protecting it together secures their livelihood for the long term.",
        ],
        answer: "Because guarding the forest protects their own future living.",
      },
      selfCheckExample: {
        prompt: "What did the villagers of the five Alwar villages forbid in their sanctuary?",
        steps: ["Their rules do not allow hunting, and they guard against outside encroachment."],
        answer: "Hunting (and outside encroachment)",
      },
      practiceSet: [
        { prompt: "Against which activity did villagers of Sariska fight?", answer: "Mining" },
        { prompt: "What area of forest did the five villages declare as their sanctuary?", answer: "1,200 hectares" },
      ],
      pyqExampleId: "b1ef9bf4-95f9-4812-ab8b-f8b4e843d8d5",
      traps: [
        {
          title: "No named example",
          body: "Where the question says explain with example, name Sariska or the Bhairodev Dakav Sonchuri.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfw-sacred-groves",
      name: "Sacred groves and nature worship",
      intuition:
        "A forest believed to belong to a god is a forest nobody dares to cut. Faith works as a fence.",
      definition:
        "- **Nature worship:** an old tribal belief that all creations of nature must be protected.\n" +
        "- **Sacred groves:** virgin forests or patches left untouched, the forests of gods and goddesses, where interference is banned.\n" +
        "- **Tree worship:** Mundas and Santhals of Chota Nagpur worship **mahua** and **kadamba**; tribals of Odisha and Bihar worship **tamarind** and **mango** at weddings.\n" +
        "- **Peepal and banyan** are held sacred by many.\n" +
        "- **Animals:** macaques and langurs are fed at temples; in Bishnoi villages blackbuck, nilgai and peacocks live unharmed.",
      formula: {
        label: "Belief to protection",
        latex: "\\text{reverence} \\rightarrow \\text{ban on harm} \\rightarrow \\text{conservation}",
      },
      authoredExample: {
        prompt: "A village never cuts the old trees around its shrine. What idea from this chapter explains this, and what does it save?",
        steps: [
          "The idea is nature worship: trees and patches of forest are treated as sacred.",
          "Such places are sacred groves, where any interference is banned.",
          "The old trees and the many species living on them are saved.",
        ],
        answer: "Sacred groves born of nature worship; they save old forest and its species.",
      },
      selfCheckExample: {
        prompt: "Which two trees do the Mundas and the Santhals of Chota Nagpur worship?",
        steps: ["The book names mahua and kadamba."],
        answer: "Mahua and kadamba",
      },
      practiceSet: [
        { prompt: "Where are herds of blackbuck a part of the community?", answer: "In and around Bishnoi villages in Rajasthan" },
        { prompt: "On what occasion do tribals of Odisha and Bihar worship tamarind and mango trees?", answer: "During weddings" },
      ],
      pyqExampleId: "5556b53c-4986-48fa-acf0-53e9b5fafc89",
      traps: [
        {
          title: "Answering outside the passage",
          body: "In a source set, use names from the passage: the tribe, the tree and the place.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfw-jfm",
      name: "Joint Forest Management",
      intuition:
        "The forest department owns the damaged land, and the village provides the watch. Both gain when the trees return.",
      definition:
        "- **JFM** involves local communities in managing and restoring **degraded forests**.\n" +
        "- In formal existence since **1988**, when **Odisha** passed the first resolution.\n" +
        "- Village institutions take up protection, mostly on degraded forest land of the forest department.\n" +
        "- Members get **non-timber forest produce** and a **share in timber** from successful protection.\n" +
        "- Communities still have a long way to go before they are at the centre of decisions.",
      formula: {
        label: "The give and take",
        latex: "\\text{village protects} \\rightarrow \\text{forest recovers} \\rightarrow \\text{village gets benefits}",
      },
      authoredExample: {
        prompt: "What do village members gain from Joint Forest Management, and why does that matter?",
        steps: [
          "They get non-timber forest produce.",
          "They share in timber harvested after successful protection.",
          "These benefits give them a reason to keep protecting the forest.",
        ],
        answer: "Produce and a timber share, which keep the community interested in protection.",
      },
      selfCheckExample: {
        prompt: "Which state passed the first resolution for Joint Forest Management, and when?",
        steps: ["Odisha, in 1988."],
        answer: "Odisha, 1988",
      },
      practiceSet: [
        { prompt: "On what kind of forest land does JFM mostly work?", answer: "Degraded forest land managed by the forest department" },
        { prompt: "What does the textbook say local communities are still far from?", answer: "Being at the centre-stage in decision-making" },
      ],
      pyqExampleId: "024942b1-ade9-4a64-8c2e-37b57a35b662",
      traps: [
        {
          title: "JFM on all forests",
          body: "JFM is mainly for degraded forests on forest department land, not for every forest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxfw-movements",
      name: "Chipko, Beej Bachao and Navdanya",
      intuition:
        "Some guard trees with their arms and some guard seeds. Each movement protects a different part of nature.",
      definition:
        "Efforts to revive old methods and find new ways of ecological farming are now widespread. In assertion and reason questions, read all four options first: the order of the codes can differ from the one you expect.",
      table: {
        columns: ["Movement", "Where", "What it showed"],
        rows: [
          {
            cells: ["Chipko movement", "Himalayas (Uttarakhand)", "Resisted deforestation; community planting of local species can succeed"],
            noteAmber: "Board 2026 asked the state linked with Chipko: Uttarakhand.",
          },
          { cells: ["Beej Bachao Andolan", "Tehri", "Varied crops can be grown without synthetic chemicals and it pays"] },
          { cells: ["Navdanya", "A farmers and citizens group", "Varied crop production without chemicals is possible"] },
        ],
      },
      selfCheckExample: {
        prompt: "What did the Chipko movement show about planting local species?",
        steps: ["It showed that community afforestation with indigenous species can be enormously successful."],
        answer: "That it can be very successful",
      },
      practiceSet: [
        { prompt: "What kind of chemicals did these farmers' groups avoid?", answer: "Synthetic chemicals" },
        { prompt: "In which mountain region did the Chipko movement work?", answer: "The Himalayas" },
      ],
      pyqExampleId: "66901041-51c8-4c46-83df-f9fd53e57957",
      traps: [
        {
          title: "Chipko and Beej Bachao mixed up",
          body: "Chipko stopped tree felling. Beej Bachao is about saving seeds and growing varied crops.",
        },
      ],
    },
  ],
};
