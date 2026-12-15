import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_DM_AWARE_NOTE: SubtopicNote = {
  subtopicName: "Health, Environment and Awareness",
  title: "Health, Environment and Awareness",
  oneLineDefinition:
    "Situations about public health, pollution, screens, fake news, stress and what children learn, where you are a parent, an educator or a health officer.",
  whyItMatters:
    "These questions ask how to change what people believe or do. MPSC rewards building understanding with the people concerned. Bans, neutrality and money alone score low.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsdmaw-empower",
      name: "Teach people to judge for themselves",
      intuition:
        "A ban protects only while it lasts. Teaching students to spot fake news or weigh research protects them for life.",
      definition:
        "- **Full marks:** make the skill part of learning, for example news analysis to spot fake news (खोट्या बातम्या) as a compulsory part of the curriculum.\n" +
        "- Decide on **authentic research**, not on fear or habit.\n" +
        "- Activities that run **continuously**, with parents and teachers, beat a single reading or pledge.\n" +
        "- **Zero:** a total ban, doing nothing because 'we grew up fine', or avoiding the topic.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["As director of a KG to PG institution, you worry about fake news on social media", "Make news analysis to identify fake news a compulsory part of the curriculum", "Ban internet access on all campuses"], pyqExampleId: "1cb603cb-6e9f-454a-be25-888dc92b39d0" },
          { cells: ["Experts warn that screens harm young children's development", "Study authentic research on the risks and benefits and decide judiciously", "Let toddlers play with iPads because you watched a lot of television"], pyqExampleId: "9b6efd63-e472-4b67-8ddd-30a46a750b13" },
          { cells: ["You feel the public sees glory rather than horror in war", "Help learners understand that war is the failure of the wise, through continuous activities with parents and teachers", "Avoid teaching peace so that the young will join the army"], pyqExampleId: "c9835e13-69ac-49e4-bc25-232a81840fdf" },
        ],
      },
      pyqExampleId: "1cb603cb-6e9f-454a-be25-888dc92b39d0",
      selfCheckExample: {
        prompt: "Students in your school share exam-paper 'leaks' that turn out fake. Which step earns full marks?",
        steps: ["Banning phones is the ban option.", "A pledge is weaker than a skill."],
        answer: "Teach them, in class, how to check whether a leak or a notice is genuine.",
      },
      practiceSet: [
        { prompt: "A total ban on the internet in a school earns what?", answer: "Zero" },
        { prompt: "What should a parent base screen rules on?", answer: "Authentic research on risks and benefits" },
      ],
      traps: [
        {
          title: "The strict option",
          body: "Banning phones or the internet looks responsible. MPSC gives it zero, because students are left unable to judge for themselves.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmaw-consult",
      name: "Consult the people and build a team",
      intuition:
        "A new curriculum, a health drive or a water study succeeds when the people it serves take part from the start.",
      definition:
        "- **Full marks:** consult (सल्लामसलत) educators, parents and students first; build teams of researchers with local people; create services with schools and CSR partners.\n" +
        "- **Part marks:** good steps taken alone, such as writing material or training teachers before anyone is asked.\n" +
        "- **Zero:** starting with money, staying neutral, or a step that makes the harm worse.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["A district plans a new curriculum on environmental sustainability", "Consult educators, parents and students for feedback", "Generate funds for designing the curriculum"], pyqExampleId: "2c19f0f6-1e62-4925-8d1f-3448f62df4c4" },
          { cells: ["You learn that your kidney stones, and many villages' illness, come from unsafe drinking water", "Build teams of researchers and activists and bring local people into conservation", "Stay neutral because people do not care about water bodies"], pyqExampleId: "5556b1f8-3d2a-439d-9793-33d62994a409" },
          { cells: ["Young people aged 10 to 24 are stressed and some take their own lives", "Create adolescent-friendly health services with schools and CSR partners", "Lower the legal age of marriage"], pyqExampleId: "f37138da-de98-4018-ad33-f764f63a5edc" },
        ],
      },
      pyqExampleId: "2c19f0f6-1e62-4925-8d1f-3448f62df4c4",
      selfCheckExample: {
        prompt: "A town wants to start separating wet and dry waste. What is the first full-marks step?",
        steps: ["Buying bins first is the 'money first' option.", "The plan works only if households take part."],
        answer: "Meet residents' groups, ward members and waste pickers to plan it with them.",
      },
      practiceSet: [
        { prompt: "What comes first for a new curriculum: funds, teacher training or consultation?", answer: "Consultation with educators, parents and students" },
      ],
      traps: [
        {
          title: "Money first",
          body: "Raising funds sounds practical, but MPSC gives 'generate funds' zero when nobody has yet been asked what is needed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmaw-health",
      name: "Put health and dignity first in a campaign",
      intuition:
        "When a campaign lists several reasons, MPSC wants the reason closest to human life first and the economic reason last.",
      definition:
        "- Order the messages: **health**, then surroundings, then **dignity**, then money and productivity.\n" +
        "- An order that starts with money or productivity is zero.",
      table: {
        columns: ["Situation", "Full marks order", "Zero marks order"],
        rows: [
          { cells: ["A campaign to make rural families use toilets", "Health, surroundings, dignity of women, farm productivity", "Productivity first, health last"], pyqExampleId: "45cf23e2-ba5f-4d36-8029-1ba4f61151f0" },
        ],
      },
      pyqExampleId: "45cf23e2-ba5f-4d36-8029-1ba4f61151f0",
      selfCheckExample: {
        prompt: "Order these for an anti-tobacco campaign: (a) saves money, (b) prevents cancer, (c) keeps public places clean.",
        steps: ["Life and health come first.", "Money comes last."],
        answer: "(b), (c), (a).",
      },
      practiceSet: [
        { prompt: "Which message goes last in a public health campaign?", answer: "The economic one" },
      ],
      traps: [
        {
          title: "The persuasive money argument",
          body: "Money may persuade people best, but in MPSC's key a campaign that leads with productivity scores zero.",
        },
      ],
    },
  ],
};
