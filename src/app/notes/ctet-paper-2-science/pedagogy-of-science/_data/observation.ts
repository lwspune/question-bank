import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_OBSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Observation, Experiment and Discovery",
  title: "Observation, Experiment and Discovery",
  oneLineDefinition:
    "Children learn science by doing it: they observe, classify, predict, infer, hypothesise and communicate, they tell what they saw from what they concluded, and they find ideas out through inquiry rather than being told.",
  whyItMatters:
    "20 questions, all from Paper II, with at least one in each of its eight papers and eight from the three 2026 papers. The papers ask which process skills an activity builds, whether a statement is an observation or an inference, what makes a question testable, and which activity or demonstration suits an inquiry approach.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spsob-skills",
      name: "The science process skills",
      intuition:
        "Process skills are what a scientist's hands and mind do: look closely, sort, guess what will happen, explain why, and tell others.",
      definition:
        "- **Basic skills**: **observing** (using the senses to gather information), **classifying** (sorting by a property), **measuring** (finding a quantity with an instrument), **predicting** (saying what will happen before it happens), **inferring** (drawing a conclusion from what was observed) and **communicating** (recording and sharing findings).\n" +
        "- **Hypothesising**: proposing a **tentative, testable explanation**. Its signs: framing questions that lead to inquiry, explaining observations by a principle, and identifying the variables of a test.\n" +
        "- **Inductive reasoning**: going from particular cases to a general idea (a boat, a fish and an aeroplane are all streamlined, so a streamlined shape helps movement).\n" +
        "- A **testable question** can be answered by an investigation or observation carried out now. A question about the far future (when will fossil fuels run out?) can only be estimated.\n" +
        "- Name only the skills the task really uses: if nothing is measured, measuring is not one of them.",
      table: {
        columns: ["Process skill", "The learner", "Classroom sign"],
        rows: [
          { cells: ["Observing", "Uses the senses to gather information", "Watches which bars attract and which repel"] },
          {
            cells: ["Classifying", "Sorts things by a property", "Groups materials into those that can and cannot be beaten into sheets"],
            pyqExampleId: "11aae9c6-96eb-4553-8620-b228b8f217c1",
            noteAmber: "Paper II, 1 March 2026: classifying, communicating and observing.",
          },
          { cells: ["Measuring", "Finds a quantity with an instrument", "Reads the temperature on a thermometer"] },
          {
            cells: ["Inferring", "Draws a conclusion from observations", "Decides which two iron bars are magnets because they repel"],
            pyqExampleId: "0640bb43-0f17-43c9-b2c6-e40e6d408529",
            noteAmber: "Paper II, 14 December 2024: observation, classification and inferring.",
          },
          {
            cells: ["Predicting", "Forecasts an outcome before testing", "Says which test tube will hold the most carbon dioxide"],
            pyqExampleId: "69a76c36-dc07-43ae-8735-30dc6c29ac12",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Hypothesising", "Proposes a testable explanation", "Suggests why iron in an old pillar has not rusted"],
            pyqExampleId: "241b3b01-15b7-4ec1-8725-b2a6b6e25e6d",
            noteAmber: "Paper II, January 2024: using the senses to gather information is observing, not hypothesising.",
          },
          { cells: ["Communicating", "Records and shares findings", "Writes the results in a table for the class"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Students time how long ice cubes take to melt in the sun and in the shade, then conclude that ice melts faster in the sun. Name two process skills they use.",
        steps: [
          "Timing with a clock finds a quantity: measuring.",
          "Reaching 'ice melts faster in the sun' from their readings is a conclusion: inferring.",
        ],
        answer: "Measuring and inferring",
      },
      practiceSet: [
        { prompt: "A student uses the senses to gather information. Which skill is this?", answer: "Observing" },
        { prompt: "Before mixing vinegar and baking soda, a child says, 'It will fizz.' Which skill is this?", answer: "Predicting" },
        { prompt: "Is 'Will people live on Mars in the year 3000?' a testable question?", answer: "No. It cannot be answered by an investigation carried out now." },
        { prompt: "Name one sign of the hypothesising skill.", answer: "Any one of: framing questions that lead to inquiry, explaining observations by a principle, identifying the variables of a test." },
      ],
      pyqExampleId: "34bb276a-66e7-4ddc-8322-d696c1fb85b0",
      traps: [
        {
          title: "Do not add skills the task lacks",
          body: "If nothing is measured, estimated or controlled, drop the options with measuring, estimation or controlling variables, however scientific they sound.",
        },
        {
          title: "Who asks the question?",
          body: "When the teacher asks 'Which tube will have the most carbon dioxide?', the students are predicting. Question raising is their skill only when they frame the question.",
        },
        {
          title: "'Why' and 'what will make it' point to hypothesising",
          body: "Once children have already seen what happens, a teacher's 'Why do you think it happened? What would change it?' asks them to hypothesise, not to observe again.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2spsob-inference",
      name: "Observation or inference",
      intuition:
        "An observation is what your eyes, ears or instruments record right now. Everything you then say about why, or about all such things, is an inference.",
      definition:
        "- An **observation** is what is directly seen, heard, felt or measured in this one instance: 'the leaves moved apart', 'lime water turned milky'.\n" +
        "- An **inference** is a **conclusion** drawn from observations or from what one knows. It includes a **cause** ('because charges passed on'), a **property** of a substance ('oxygen supports combustion'), a **general rule** ('heat flows from hot to cold'), an **average** from many readings ('normal body temperature is 37 °C') and a **classification** ('cactus is a desert plant').\n" +
        "- **The test**: could I see or measure exactly this, here and now? If yes, it is an observation. If it explains, generalises or names a property, it is an inference.\n" +
        "- Charge, energy and other things that cannot be seen are always inferred.",
      authoredExample: {
        prompt:
          "During an activity a student writes: (P) 'The candle under the glass jar went out after a while.' (Q) 'The candle went out because the oxygen in the jar was used up.' Which statement is an observation and which an inference?",
        options: [
          "Both are observations",
          "P is an observation and Q is an inference",
          "P is an inference and Q is an observation",
          "Both are inferences",
        ],
        steps: [
          "Apply the test to P: the flame going out can be seen directly. P is an observation.",
          "Apply the test to Q: oxygen being used up cannot be seen; it is a reason the student gives. Q is an inference.",
          "So P is an observation and Q is an inference (B).",
        ],
        answer: "(B) P is an observation and Q is an inference",
      },
      selfCheckExample: {
        prompt:
          "A child sees that the road is wet in the morning and says, 'It rained last night.' Which part is observation and which is inference?",
        steps: [
          "The wet road is seen directly: observation.",
          "Rain at night was not seen; it is a reason given for the wet road: inference.",
        ],
        answer: "The wet road is an observation; 'it rained last night' is an inference",
      },
      practiceSet: [
        { prompt: "'The iron nail has a brown coat on it.' Observation or inference?", answer: "Observation" },
        { prompt: "'Iron rusts when it meets air and water.' Observation or inference?", answer: "Inference: it is a general rule." },
        { prompt: "'Water boils at 100 °C at sea level.' Observation or inference?", answer: "Inference: it is a rule drawn from many measurements." },
        { prompt: "'The thermometer in this beaker reads 42 °C.' Observation or inference?", answer: "Observation" },
      ],
      pyqExampleId: "997097d5-b5b4-49ce-8627-a9b4281db75d",
      traps: [
        {
          title: "A famous fact can still be an inference",
          body: "'Normal body temperature is 37 °C' and 'heat flows from hot to cold' are well known, but they are rules drawn from many readings, so they are inferences.",
        },
        {
          title: "A property of a substance is inferred",
          body: "'Oxygen supports combustion' and 'metal oxides are basic' are conclusions about substances, drawn from tests. What was seen in the test (a splinter bursting into flame) is the observation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2spsob-inquiry",
      name: "Choosing the inquiry activity",
      intuition:
        "In an inquiry class the children hold the materials and the questions. The teacher sets up the chance to find out and then steps back.",
      definition:
        "- In the **inquiry approach** learners explore, predict, investigate, observe and explain for themselves; the teacher is a facilitator. **Transmission** strategies (lecturing, defining, a slide show, reading the textbook, a teacher's demonstration) hand over knowledge ready-made.\n" +
        "- **Introduce a concept concretely** with a familiar object: a shiny steel spoon shows curved-mirror images before any ray diagram.\n" +
        "- **Inductive** activities go from many cases to the rule (measure the angle of reflection for several angles of incidence and find the pattern). Stating a law, verifying a given law or solving sums on it start from the rule: **deductive**.\n" +
        "- A good **demonstration** is rehearsed, explained alongside and followed by discussion. The teacher does **not** announce beforehand the links students must make.\n" +
        "- An **alternative conception** changes when learners see evidence that **directly contradicts** it with their own eyes.\n" +
        "- A **discrepant event** (a result that surprises) makes learners ask questions and build explanations from what they observe, and shows that experiments test ideas.",
      authoredExample: {
        prompt:
          "A Class 6 teacher wants children to learn which substances dissolve in water, using the inquiry approach. Which strategy suits best?",
        options: [
          "Read out a list of substances that dissolve and those that do not",
          "Give each group glasses of water with salt, sugar, sand and chalk powder, let them stir and record what happens, and discuss their findings",
          "Show a short video of substances dissolving",
          "Dissolve sugar in water at the front of the class while the children watch",
        ],
        steps: [
          "Ask of each option: who finds out, the children or the teacher?",
          "A list, a video and a teacher's demonstration all give the answer ready-made (A, C, D).",
          "In B the children test, observe, record and conclude themselves, which is inquiry.",
        ],
        answer: "(B) Let the groups test the substances themselves and discuss",
      },
      selfCheckExample: {
        prompt:
          "Which activity builds inductive reasoning about a pendulum: (a) the teacher says 'a longer string makes a slower swing' and asks students to check it, or (b) students count the swings in 30 seconds for strings of three lengths and look for a pattern?",
        steps: [
          "In (a) the rule is given first and only checked: deductive.",
          "In (b) the students go from their own cases to the rule: inductive.",
        ],
        answer: "(b) Counting swings for three lengths and finding the pattern",
      },
      practiceSet: [
        { prompt: "What is the reasoning that goes from particular observations to a general rule called?", answer: "Inductive reasoning" },
        { prompt: "Before a demonstration, should the teacher tell students the conclusions they must reach?", answer: "No. Students should observe and reach their own conclusions." },
        { prompt: "A student thinks heavier things always fall faster. How can the teacher best challenge this idea?", answer: "Let her drop two balls of the same size, one heavy and one light, from the same height and watch them land together." },
        { prompt: "What is a discrepant event and how does it help learning?", answer: "A surprising result that does not fit what learners expect; it makes them ask questions and build explanations." },
      ],
      pyqExampleId: "54844c8c-375e-4f96-9b7f-80ead186c577",
      traps: [
        {
          title: "A demonstration is not inquiry",
          body: "However lively, a teacher's demonstration keeps the children as watchers. In inquiry items, choose the option where the learners handle materials and find out.",
        },
        {
          title: "Verifying a law is deductive",
          body: "Stating the laws of reflection, verifying them or solving numericals all start from the rule. Measuring many cases and finding the rule is the inductive choice.",
        },
        {
          title: "The evidence must hit the wrong idea",
          body: "To challenge 'air contracts on heating', the test must show air expanding when heated (a balloon on a bottle in hot water). A test that shows contraction on cooling can seem to support the wrong idea.",
        },
      ],
    },
  ],
};
