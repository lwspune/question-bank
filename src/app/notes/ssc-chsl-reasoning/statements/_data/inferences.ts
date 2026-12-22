import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RST_INFERENCES_NOTE: SubtopicNote = {
  subtopicName: "Inferences and Conclusions",
  title: "Inferences and Conclusions",
  oneLineDefinition:
    "A short statement is given, and you pick the inference or conclusion that the statement itself forces, adding nothing of your own.",
  whyItMatters:
    "Eleven questions in the bank, all from the 2025 shifts: ten EASY and one MODERATE. Each needs no outside knowledge, only the habit of reading the statement as the whole truth, so with a fixed method each one takes well under the 36 seconds a question that Tier I allows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrstin-stated",
      name: "Keeping only what the statement says",
      intuition:
        "Treat the statement as the whole world. An inference follows only when the statement leaves no other choice. Anything that needs one more fact from you (a motive, the past, the future) is a guess, however likely it sounds.",
      definition:
        "1. Read the statement and find its reason or purpose words: due to, because, to, in order to.\n" +
        "2. Take each inference on its own and ask: does the statement force this, or do I need an extra fact?\n" +
        "3. Reject an inference that does any one of these:\n" +
        "- gives a different reason from the one stated (poor work, when the statement says money trouble);\n" +
        "- says what will happen later (the company will recover, pay will rise);\n" +
        "- says how things were before, when the statement is only about now;\n" +
        "- goes against the statement (no impact, no interest).\n" +
        "4. Match the inferences that survive to the options.\n" +
        "- **Fast route:** find the inference that goes against the statement first and strike every option that contains it. Then check the one that repeats the stated reason or purpose: in all four three-inference questions in the bank, that was the only one that followed. This is a pattern, not a rule, so still test the others before you mark.",
      authoredExample: {
        prompt:
          "Statement: The city council has opened three new public libraries to encourage reading among children. Inferences: I. The council wants more children to read. II. Children in the city did not read at all before. III. The libraries will close within a year. Which follows? (a) Only I (b) Only II (c) Both I and III (d) Both II and III",
        steps: [
          "The purpose word is 'to': the libraries are opened to encourage reading. So I repeats the stated purpose and follows.",
          "II is about the past. Wanting more reading does not mean there was none, so II does not follow.",
          "III is about the future and nothing in the statement points to it, so III does not follow.",
          "Only I follows.",
        ],
        answer: "(a)",
      },
      selfCheckExample: {
        prompt:
          "Statement: A bus company has cancelled 40 night services because of a shortage of drivers. Inferences: I. The company does not have enough drivers. II. Passengers complained about the night buses. III. The company will hire new drivers next month. Which follows? (a) Only I (b) Only II (c) Both I and II (d) Both I and III",
        steps: [
          "The reason word is 'because of': a shortage of drivers. I says the same, so it follows.",
          "II gives a different reason (complaints) that the statement never mentions.",
          "III is a guess about next month.",
        ],
        answer: "(a)",
      },
      practiceSet: [
        {
          prompt:
            "Statement: A shop has cut the price of its winter jackets by 30% to clear old stock. Does the inference 'The shop has old stock it wants to sell' follow?",
          answer: "Yes. It repeats the stated purpose of the price cut.",
        },
        {
          prompt:
            "Statement: A hospital has added 50 beds to its children's ward. Does the inference 'The children's ward was badly run before' follow?",
          answer: "No. A new step says nothing about how things were before.",
        },
        {
          prompt:
            "Statement: A factory has shut one of its units because orders are falling. Does the inference 'The factory will make a profit next year' follow?",
          answer: "No. It is a guess about the future that the statement does not support.",
        },
        {
          prompt:
            "Statement: A college has made attendance compulsory to improve its results. Does the inference 'The college wants better results' follow?",
          answer: "Yes. Improving results is the purpose the statement gives.",
        },
      ],
      pyqExampleId: "a6054708-9795-4603-bd5a-72ccb314d9b0",
      traps: [
        {
          title: "Reading a new step as proof of an old wrong",
          body:
            "A new rule to promote fairness does not show that the old rule was unfair; the old rule may simply have said nothing. Unless the statement describes the past, the past stays unknown.",
        },
        {
          title: "Swapping the stated reason for one that sounds likely",
          body:
            "When job cuts are said to be due to losses, an inference that blames the workers' performance brings in a reason the statement never gave. Keep the statement's own reason and reject any other.",
        },
        {
          title: "Accepting a forecast as an inference",
          body:
            "Words like will recover, will rise or will close predict the future. A statement about today cannot force what happens tomorrow, so such an inference does not follow unless the statement itself makes the promise.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrstin-rules",
      name: "Applying an every, only or no rule",
      intuition:
        "Many statements here are a rule plus one person. The rule works in one direction only. Write it as 'if this, then that', place the person on the correct side, and move forward along the rule, never back.",
      definition:
        "1. Turn the rule into an 'if, then' line:\n" +
        "- 'Every A is B': if someone is A, then they are B. Knowing someone is B tells you nothing certain about A.\n" +
        "- 'Only A can do B': if someone did B, then they are A. Knowing someone is A does not mean they did B.\n" +
        "- 'No A is B': if someone is A, they are not B; and if someone is B, they are not A.\n" +
        "- 'Doing A gives B' (finishing a course gives a prize): if A, then B. Knowing B alone gives only 'might have done A'.\n" +
        "- A limit ('7 or more years'): test the person's value against it, and remember the limit itself passes.\n" +
        "2. Place the person: which side of the rule does the statement put them on?\n" +
        "3. If the person is on the 'if' side, the 'then' part must be true. If they are on the 'then' side of an 'every' or 'gives' rule, only a 'might' answer is safe.\n" +
        "4. Strike every option about something the rule never mentions (age, skill, home town, motive).\n" +
        "- **Fast route:** the correct option repeats the rule's own words, and an option that brings in a new idea is out at once. This is safe when the options are plain facts. It breaks when the options mix 'must' and 'might' about the rule's own words: then step 3 decides.",
      authoredExample: {
        prompt:
          "Rule: Only staff with an ID card may enter the server room. Meena entered the server room, and Arun has an ID card. Which is certain? (a) Arun entered the server room (b) Meena has an ID card (c) Meena works in the IT team (d) Arun does not work in the building",
        steps: [
          "As an 'if, then' line: if someone entered the server room, then they have an ID card.",
          "Meena entered, so she is on the 'if' side: Meena has an ID card. That is (b).",
          "Arun has a card, which is the 'then' side. Having a card does not mean he went in, so (a) is not certain.",
          "(c) and (d) bring in ideas the rule never mentions.",
        ],
        answer: "(b)",
      },
      selfCheckExample: {
        prompt:
          "Rule: Only applicants aged 21 or above may apply for the driver's post; others will be turned away. Neha is exactly 21 and Sahil is 20. Which follows? (a) Only Neha may apply (b) Only Sahil may apply (c) Both may apply (d) Neither may apply",
        steps: [
          "The limit is 21 or above, and 21 itself passes, so Neha may apply.",
          "20 is below the limit, so Sahil will be turned away.",
        ],
        answer: "(a)",
      },
      practiceSet: [
        {
          prompt:
            "Rule: Every pilot of the airline has passed a medical test. Aman is a pilot of the airline. Has Aman passed a medical test?",
          answer: "Yes. Aman is on the 'if' side of an 'every' rule.",
        },
        {
          prompt:
            "Rule: Only ticket holders can enter the stadium. Priya entered the stadium. Must Priya hold a ticket?",
          answer: "Yes. Entering the stadium means she holds a ticket.",
        },
        {
          prompt:
            "Rule: Every pilot of the airline has passed a medical test. Sunil has passed the medical test. Must Sunil be a pilot of the airline?",
          answer: "No. The rule runs one way only; Sunil might or might not be a pilot.",
        },
        {
          prompt:
            "Rule: No shop in the old market opens on Sunday. A shop was open last Sunday. Is that shop in the old market?",
          answer: "No. A 'no' rule works both ways, so an open shop is not in the old market.",
        },
      ],
      pyqExampleId: "4b4ea171-ba70-41d6-84d0-2bedf90abe35",
      traps: [
        {
          title: "Running an every rule backwards",
          body:
            "'Every member of the club pays a fee' and 'Ravi pays a fee' do not make Ravi a member: other people may pay fees too. From the 'then' side, the only safe answer is 'might'.",
        },
        {
          title: "Treating the limit as outside the range",
          body:
            "'7 or more years' includes 7 exactly, and 'above 7' does not. Read the limit word (or more, at least, above, below) before you test the value.",
        },
        {
          title: "Adding a fact the rule never mentions",
          body:
            "A rule about residency says nothing about age, a rule about registration says nothing about where a person lives. An option built on such a fact cannot be certain, however natural it sounds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrstin-support",
      name: "Finding the fact that supports a claim",
      intuition:
        "A claim joins a step to a result: this ban will cut that harm. A fact supports the claim when it makes that link stronger, and weakens it when it shows the harm comes from somewhere else.",
      definition:
        "1. Write the claim as 'step leads to result' (banning X will reduce Y).\n" +
        "2. A fact **supports** it when it shows X is a large part of Y, or that the same step cut Y somewhere else.\n" +
        "3. A fact **weakens** it when it shows Y comes mostly from something other than X, or that the step will not reach Y.\n" +
        "4. A fact about a side matter (cost, awareness, who likes the plan) does neither, so reject it.\n" +
        "- **Fast route:** look for the option that names both halves of the claim, the step and the harm, and says they are tied. An option that names only one half is usually a side matter. Check the direction: an option can name both halves and still weaken the claim.",
      authoredExample: {
        prompt:
          "A town closes its central market area to cars, claiming this will cut traffic jams in the town centre. Which of the following, if true, best supports the decision? (a) Most cars in the town centre are going to the market (b) Market prices rose last year (c) Most jams in the town are caused by buses on the ring road (d) Shopkeepers in the market dislike the plan",
        steps: [
          "The claim: no cars in the market area leads to fewer jams in the centre.",
          "(a) says the market cars are most of the centre's traffic, so removing them cuts the jams: it supports.",
          "(c) says the jams come from elsewhere, so it weakens.",
          "(b) and (d) are side matters.",
        ],
        answer: "(a)",
      },
      selfCheckExample: {
        prompt:
          "A school bans phones in class, claiming it will improve students' attention. Which, if true, best supports this? (a) Phones are cheaper than before (b) In a nearby school, attention scores rose after a similar ban (c) Most students lose focus because of noise from the road outside (d) Parents give children phones for safety",
        steps: [
          "The claim: no phones leads to better attention.",
          "(b) shows the same step raised attention elsewhere: it supports.",
          "(c) points to another cause and weakens; (a) and (d) are side matters.",
        ],
        answer: "(b)",
      },
      practiceSet: [
        {
          prompt:
            "Claim: a speed limit of 40 km/h near schools will cut accidents there. Does the fact 'Most accidents near schools involve vehicles going above 40 km/h' support the claim or weaken it?",
          answer: "It supports the claim: the limit targets the cause of most of those accidents.",
        },
        {
          prompt:
            "Claim: a tax on sugary drinks will cut people's sugar intake. Does the fact 'Most of the sugar in people's diet comes from sweets, not drinks' support the claim or weaken it?",
          answer: "It weakens the claim: the tax misses the main source of sugar.",
        },
        {
          prompt:
            "Claim: planting trees along a road will lower its summer heat. Does the fact 'Each sapling costs ₹200' support the claim or weaken it?",
          answer: "Neither: the cost is a side matter that says nothing about the heat.",
        },
        {
          prompt:
            "Claim: free bus passes for students will raise school attendance. Does the fact 'Many absent students say they cannot pay the bus fare' support the claim or weaken it?",
          answer: "It supports the claim: the passes remove a stated reason for staying away.",
        },
      ],
      pyqExampleId: "8b0b46b3-c753-43dc-b96a-f43faf08772a",
      traps: [
        {
          title: "Picking a true fact that is off the link",
          body:
            "An option can be perfectly true and still not support the claim, because it is about a different matter (how much people know about recycling, how costly a substitute is). Support must touch the link between the step and the result.",
        },
        {
          title: "Taking a weakening option because it names the same things",
          body:
            "An option that mentions both the banned item and the harm may say the harm comes mostly from elsewhere. That weakens the claim. Read which way the option pushes, not just which words it uses.",
        },
      ],
    },
  ],
};
