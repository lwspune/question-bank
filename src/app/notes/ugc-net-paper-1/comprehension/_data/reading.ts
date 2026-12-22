import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_CA_READING_NOTE: SubtopicNote = {
  subtopicName: "Reading comprehension",
  title: "Reading comprehension",
  oneLineDefinition:
    "Answering questions on an unseen passage from what the passage itself says: its stated facts, its figures and terms, its main idea and what follows from it.",
  whyItMatters:
    "100 questions, five on each of twenty passages, one passage in every shift (always Q46 to Q50). Sixty-two ask for a fact the passage states in so many words: a name, a place, a reason or an effect. The rest ask for a figure, a date or the meaning of a term, test a set of statements or an option the passage does NOT support, ask for the passage's message or main aim, or ask what can be inferred. Ninety-five of the hundred are easy, so care with the passage's exact words decides the marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugncare-locate",
      name: "Finding a stated fact",
      intuition:
        "Most passage questions are a search, not a puzzle: find the one sentence the question points to and let it choose the option.",
      definition:
        "- **Pick the question's search word:** a name, a place, a number or an unusual term (Badadanda, Bahuda Jatra, levees, myelination).\n" +
        "- **Scan the passage for it**, or for a word with the same meaning, then read the whole sentence and the sentences on either side.\n" +
        "- **Choose the option that says what that sentence says.** Options are often built from real words taken from OTHER sentences of the same passage, so a familiar word in an option proves nothing.\n" +
        "- **Watch the small words:** 'only', 'all', 'never' and 'always' in an option usually make it narrower or wider than the passage.\n" +
        "- **Pointing words** ('the former', 'the latter', 'this', 'such') refer back: find what they stand for before you answer.\n" +
        "- Your own knowledge of the topic is not the test. When the passage says something you did not expect (that in Japanese business the process matters more than the result), the passage wins.",
      authoredExample: {
        prompt:
          "Passage: 'The old town library was built in 1921 with money raised by the weavers' guild. For forty years it lent books free of charge. In 1961 the town council took it over and began charging a small fee, but children under twelve still borrow free. The library's largest collection today is not fiction but local newspapers, some more than a century old.' Question: What is the library's largest collection today?",
        options: [
          "Fiction",
          "Local newspapers",
          "Children's books",
          "Records of the weavers' guild",
        ],
        steps: [
          "Search words: 'largest collection'. They appear in the last sentence.",
          "That sentence says the largest collection is 'not fiction but local newspapers'.",
          "Fiction (A) is named in the same sentence only to be ruled out. Children (C) and the weavers' guild (D) come from other sentences and say nothing about the collection.",
          "So the stated answer is local newspapers.",
        ],
        answer: "(B) Local newspapers",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'Mangrove forests grow where rivers meet the sea. Their tangled roots slow down storm waves and trap mud, so the coastline behind them wears away less. Fishermen value them because many fish lay their eggs among the roots.' According to the passage, why do fishermen value mangroves?",
        steps: [
          "Search word: 'fishermen'. It appears in the last sentence.",
          "That sentence gives the reason: many fish lay their eggs among the roots.",
          "Slowing storm waves is true in the passage, but it is not the reason given for fishermen.",
        ],
        answer: "Because many fish lay their eggs among the mangrove roots",
      },
      practiceSet: [
        {
          prompt:
            "A passage says: 'The fair begins on the full-moon night and lasts nine days; on the tenth day the idols return to the temple.' How long does the fair last?",
          answer: "Nine days",
          method: "The tenth day is the return journey, not part of the nine.",
        },
        {
          prompt:
            "A passage says: 'Rice, not wheat, is the main crop of the delta, though wheat is grown on the higher land to the north.' What is the delta's main crop?",
          answer: "Rice",
          method: "Wheat is named, but for the higher land, not the delta.",
        },
        {
          prompt:
            "A passage lists 'salt, cloth, iron and horses' as goods sold at a fair. Is the option 'Only salt and iron' correct?",
          answer: "No. The word 'only' leaves out cloth and horses.",
        },
        {
          prompt:
            "A passage says: 'The town has two groups of settlers, farmers and traders. The former came from the plains.' Who came from the plains?",
          answer: "The farmers",
          method: "'The former' is the first of the two groups named.",
        },
      ],
      pyqExampleId: "88e9d07f-1323-49a9-bb31-10129f68af65",
      tricks: [
        {
          title: "Read the questions before the passage",
          body: "Glance at the five questions first and note their search words. Then, as you read, you will recognise the sentence each one needs and can answer most of them in one pass.",
        },
      ],
      traps: [
        {
          title: "The right word from the wrong sentence",
          body: "An option can use a name the passage really contains and still be wrong. In a passage on the Rath Yatra, the month Ashadha and the chariot names appear, so they are offered as the name of the road. Check that the option's word comes from the sentence the question asks about.",
        },
        {
          title: "'Only' options against a list",
          body: "When the passage lists several things (salt, metals, gold, trade routes and oil as motives for war), an option that picks out one of them with 'only' is too narrow. Choose the option that covers the whole list.",
        },
        {
          title: "Common sense against the passage",
          body: "An option can sound like plain good sense and still reverse the passage. If a passage says that in Japanese business manners and process matter more than the final result, 'results come first' is wrong, however businesslike it sounds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugncare-figures",
      name: "Numbers, dates and terms",
      intuition:
        "A passage often holds several figures, and the question wants exactly one of them, sometimes said in other words.",
      definition:
        "- **Match the figure to what it describes.** A passage on cigarette smoke may give more than 7,000 chemicals, at least 250 of them harmful, and nicotine reaching the brain in 20 seconds; each question wants one of these, and the others turn up as wrong options.\n" +
        "- **Convert time words** before you look at the options: a decade is 10 years, a century 100 years, a millennium 1,000 years, so 'millennia' means several thousand years.\n" +
        "- **Two groups, two figures:** when a survey gives one figure for men and another for women, read which group the question names.\n" +
        "- **A term the passage defines takes the passage's definition.** If it says a word comes from a root meaning 'to grow to maturity', the answer is 'moving towards maturity', whatever else the word suggests to you.\n" +
        "- **A misprinted option** ('timely gaps' printed for 'tiny gaps') is still the answer when the rest of it matches the passage word for word and every other option is plainly wrong.",
      formula: {
        label: "Time words as numbers",
        latex:
          "1\\ \\text{decade} = 10\\ \\text{years},\\quad 1\\ \\text{century} = 100\\ \\text{years},\\quad 1\\ \\text{millennium} = 1000\\ \\text{years}",
      },
      authoredExample: {
        prompt:
          "Passage: 'The canal was dug about three centuries ago. For its first hundred years it carried only boats; irrigation began about two centuries ago, when side channels were cut. The present stone lining is barely four decades old.' Question: For about how long has the canal been used for irrigation?",
        options: ["40 years", "100 years", "200 years", "300 years"],
        steps: [
          "The passage gives four time figures: three centuries, a hundred years, two centuries and four decades.",
          "The question names irrigation. The sentence on irrigation says it began 'about two centuries ago'.",
          "Two centuries = \\(2 \\times 100 = 200\\) years.",
          "Check: the canal is about 300 years old and carried only boats for its first 100 years, and \\(300-100=200\\), so the figures agree. 40 years is the age of the lining.",
        ],
        answer: "(C) 200 years",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'In the village survey, 70% of households own a mobile phone and 45% own a television. Among the phone owners, two in five use the phone for banking.' What share of phone-owning households use the phone for banking?",
        steps: [
          "The question names phone owners who bank. The sentence says 'two in five' of them.",
          "Two in five = \\(\\frac{2}{5} = 40\\%\\).",
          "45% is the television figure and 70% the phone figure, so both are traps.",
        ],
        answer: "40% of phone-owning households",
      },
      practiceSet: [
        {
          prompt: "A passage says a tradition is 'about five decades old'. About how many years old is it?",
          answer: "About 50 years",
          method: "\\(5 \\times 10 = 50\\).",
        },
        {
          prompt: "A passage says a temple was built 'about four centuries ago'. About how many years ago is that?",
          answer: "About 400 years ago",
          method: "\\(4 \\times 100 = 400\\).",
        },
        {
          prompt:
            "A passage says: 'The word comes from a root meaning to shine.' According to the passage, what does the root mean?",
          answer: "To shine",
          method: "A meaning the passage gives is the answer to a meaning question.",
        },
        {
          prompt:
            "A passage says 48% of men and 31% of women in a survey walk to work. What share of the women walk to work?",
          answer: "31%",
          method: "Read which group the question names.",
        },
      ],
      pyqExampleId: "e4611d51-f4c4-43e2-8f99-b6d064479241",
      traps: [
        {
          title: "The neighbouring figure",
          body: "The wrong options are usually the passage's OTHER figures. If a passage gives 62% for men and 40% for women, a question about men has 40% among its options. Find the sentence, then the group, then the number.",
        },
        {
          title: "Leaving a time word unconverted",
          body: "An option written as 'about 60 years' answers a passage that says 'six decades'. Convert the passage's words to numbers before you compare.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugncare-statements",
      name: "Statement sets and NOT questions",
      intuition:
        "Mark each statement true or false against the passage, then let the false ones strike out the codes.",
      definition:
        "- **Statement sets** ('Identify the correct statements. A, B, C, D') are answered one statement at a time: mark each **true** (the passage says it), **false** (the passage says the opposite) or **not given** (the passage does not say it). Only true statements go into the answer.\n" +
        "- **Strike codes as you go.** As soon as one statement is surely false, every code that contains it is out; often two marks settle the answer.\n" +
        "- **Reversals are the usual false statements:** 'harmony' where the passage says discord, 'large gaps' where it says tiny gaps, 'static' where it shows change over time.\n" +
        "- **NOT, EXCEPT and 'incorrect' questions** turn the search round: three options are in the passage and one is missing or contradicted. Underline the word NOT before you start.\n" +
        "- A trait or item that sounds similar to the listed ones but is not in the list (sycophancy among integrity, honesty and compassion) is the one left out.",
      authoredExample: {
        prompt:
          "Passage: 'Earthworms loosen the soil as they burrow, letting air and water reach plant roots. Their droppings, called casts, are rich in nutrients. Earthworms avoid dry, sandy soil and come to the surface after heavy rain.' Which statements are correct? A. Earthworms help air reach plant roots. B. Worm casts are poor in nutrients. C. Earthworms prefer dry, sandy soil. D. Earthworms come to the surface after heavy rain.",
        options: ["A and B only", "A and D only", "B and C only", "A, C and D only"],
        steps: [
          "A: the passage says burrowing lets air and water reach roots. True.",
          "B: the passage says casts are rich in nutrients, the opposite. False, so strike codes (1) and (3).",
          "C: the passage says earthworms avoid dry, sandy soil, the opposite. False, so strike code (4).",
          "D: stated in the last sentence. True. Only code (2) is left, and it is A and D.",
        ],
        answer: "(2) A and D only",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'The co-operative sells milk, butter and ghee from its members' dairies, and it also sells cattle feed from its own shop.' Which of these is NOT sold by the co-operative according to the passage: (a) butter, (b) cheese, (c) ghee, (d) cattle feed?",
        steps: [
          "Butter, ghee and cattle feed are all named in the passage.",
          "Cheese is not named anywhere, so it is the one the passage does not support.",
        ],
        answer: "(b) Cheese",
      },
      practiceSet: [
        {
          prompt: "In a statement set, you find statement B false. Which codes can you strike at once?",
          answer: "Every code that includes B.",
        },
        {
          prompt:
            "A question asks which statement is 'incorrect in the context of the passage'. Three options repeat the passage and one says its opposite. Which do you choose?",
          answer: "The one that says the opposite of the passage.",
        },
        {
          prompt:
            "A passage says: 'Honesty, courage and kindness help a person flourish.' Is flattery one of the traits it lists?",
          answer: "No. Only honesty, courage and kindness are listed.",
        },
        {
          prompt:
            "A passage says a dance is performed 'in Kerala and parts of Karnataka'. By the passage, is the statement 'The dance is performed only in Kerala' true or false?",
          answer: "False. The word 'only' leaves out Karnataka.",
        },
      ],
      pyqExampleId: "d8435ef9-a423-42b1-8559-a11ef04d9e09",
      traps: [
        {
          title: "Missing the NOT",
          body: "A NOT or 'incorrect' question is answered by the one option the passage does not support. Reading it as an ordinary question makes you pick one of the three true options. Underline NOT first.",
        },
        {
          title: "Not given is not true",
          body: "A statement that sounds sensible but is not in the passage is not a correct statement. In a statement set, it counts as false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugncare-main",
      name: "Main idea, aim, title and tone",
      intuition:
        "The main idea is the one sentence the whole passage, not one paragraph of it, was written to say.",
      definition:
        "- **Questions worded** 'key message', 'main aim', 'primary focus', 'role of ...', 'best title' or 'how does the passage describe ...' ask for the main idea of the passage, or of the part named.\n" +
        "- **Look first at the opening and closing sentences**: a passage often states its point there or sums it up there.\n" +
        "- **Test each option** against four faults: **too narrow** (one detail of the passage), **too wide** (more than the passage covers), **opposite** (against what it says) and **extreme** ('completely', 'never', 'only' where the passage is balanced).\n" +
        "- **A title** is short and covers the whole passage; an option naming one example is too narrow.\n" +
        "- **Tone** comes from the writer's words: praise words make it appreciative, 'sadly' or 'failed' make it critical or regretful, plain facts make it informative, and 'probably harmless, but ...' makes it balanced and cautionary.",
      authoredExample: {
        prompt:
          "Passage: 'Many cities plant trees along roads for shade. But trees also cool the air around them, soak up rainwater that would otherwise flood the drains, and give birds a place to nest. A street lined with trees can be several degrees cooler in summer than a bare one. City planners who count trees only as decoration miss most of what they do.' Question: Which is the best title for the passage?",
        options: [
          "Shade on city roads",
          "Trees: more than decoration in a city",
          "How birds build nests",
          "Floods in city drains",
        ],
        steps: [
          "List what the passage covers: shade, cooler air, rainwater, birds, and a closing line that trees do more than decorate.",
          "Options (A), (C) and (D) each name one of these details, so they are too narrow.",
          "Option (B) covers every benefit and repeats the closing point.",
        ],
        answer: "(B) Trees: more than decoration in a city",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'The new bridge opened in March. It has cut the journey between the two villages from two hours to twenty minutes, and children now reach school before the first bell. Traders, too, sell their vegetables fresh in the town market.' What is the writer's tone towards the bridge?",
        steps: [
          "Every sentence names a benefit: a shorter journey, children on time, fresh vegetables.",
          "No sentence names a cost or a doubt.",
        ],
        answer: "Appreciative (approving) of the bridge",
      },
      practiceSet: [
        {
          prompt:
            "A passage gives three facts about honeybees and ends: 'Without bees, many crops would fail.' Where is its main idea most likely stated?",
          answer: "In the last sentence, which sums up the facts",
        },
        {
          prompt: "An option for the best title names only one example the passage gives. Is it a good title?",
          answer: "No. It is too narrow.",
        },
        {
          prompt:
            "A passage says a short rest in exam season helps, but weeks without study hurt results. Is 'Never rest before an exam' its message?",
          answer: "No. The message is balanced: short rests help, long breaks hurt.",
        },
        {
          prompt: "A passage uses words like 'sadly', 'neglected' and 'failed'. Is its tone optimistic?",
          answer: "No. Those words make it critical or regretful.",
        },
      ],
      pyqExampleId: "a0118484-717d-4f74-acbd-b7b337c16ea5",
      traps: [
        {
          title: "A true detail is not the main idea",
          body: "An option can be stated in the passage and still be wrong for a main-idea question, because it covers one sentence. Ask whether the whole passage leads to it.",
        },
        {
          title: "The extreme version of a balanced point",
          body: "When a passage says something does little harm now and then but much harm in excess, an option like 'avoid it completely' is too strong. Match the passage's balance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugncare-infer",
      name: "Inference, stated fact and outside knowledge",
      intuition:
        "An inference must follow from the passage; a guess that only might be true, or a fact you know from elsewhere, is not an inference.",
      definition:
        "- **Stated:** the passage says it in so many words.\n" +
        "- **Inferred:** the passage does not say it, but it must be true if the passage is true (if a festival is 'celebrated not only in Puri but in many other places', Puri is its home).\n" +
        "- **Beyond the passage:** the option goes further than the text. A passage that says the onset of adolescence 'varies from culture to culture' does not say no one can predict it.\n" +
        "- **Outside knowledge:** the option may be true in the world but is not in the passage, or even disagrees with it. In a comprehension question, answer from the passage.\n" +
        "- **Questions worded** 'which statement is true', 'it can be inferred', 'it is imperative to have' or 'what influences' ask for a stated or inferred point. Reject options that add a cause, a 'never' or an 'all' the passage did not give.",
      authoredExample: {
        prompt:
          "Passage: 'In the village of Rampur, the school began serving a midday meal in 2019. Over the next two years, attendance rose from 60 to 85 children a day, and the number of children leaving after Class 5 fell by half.' Question: Which of the following can be inferred?",
        options: [
          "The meal alone caused attendance to rise",
          "More children came to school each day after the meal began than before",
          "Every village that adds a meal sees attendance rise",
          "The children were hungry before 2019",
        ],
        steps: [
          "(B) follows from the figures: attendance went from 60 to 85, a rise of \\(85-60=25\\) children a day, after the meal began.",
          "(A) adds 'alone': the passage does not rule out other causes.",
          "(C) spreads one village to every village: beyond the passage.",
          "(D) may be likely, but the passage never says it: an assumption, not an inference.",
        ],
        answer: "(B) More children came to school each day after the meal began",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'The river carries snowmelt from the mountains, so it runs full in May and June even when no rain falls.' Can you infer (a) that the river's water in May comes partly from melting snow, and (b) that the river floods every June?",
        steps: [
          "(a) The passage says the river carries snowmelt and runs full in May without rain, so its May water must come at least partly from snow. Inferred.",
          "(b) 'Runs full' is not the same as flooding, and the passage says nothing about floods. Not inferred.",
        ],
        answer: "(a) Yes; (b) No",
      },
      practiceSet: [
        {
          prompt:
            "A passage says the start of a festival season 'varies from region to region'. Does it follow that no one can say when the season begins?",
          answer: "No. 'Varies' does not mean 'cannot be predicted'.",
        },
        {
          prompt:
            "A passage says a town was founded by traders, but you have read elsewhere that soldiers founded it. A question asks who founded it according to the passage. What do you answer?",
          answer: "Traders",
          method: "A comprehension question is answered from the passage.",
        },
        {
          prompt:
            "A passage says the lantern fair 'is held not only in Kalyanpur but in many towns of the district'. Which place is the fair's home?",
          answer: "Kalyanpur",
          method: "'Not only in X but in many other places' marks X as its main place.",
        },
        {
          prompt:
            "A passage says a shop's sales rose every month after it moved to the main road. Can you infer that the move alone caused the rise?",
          answer: "No. The rise followed the move, but the passage does not rule out other causes.",
        },
      ],
      pyqExampleId: "616837b5-4d66-4d37-ba4f-418398c734a1",
      traps: [
        {
          title: "Going a step too far",
          body: "An option that turns 'varies' into 'cannot be predicted', or 'helped' into 'alone caused', says more than the passage. Choose the option that stays inside what the passage supports.",
        },
        {
          title: "Your knowledge against the passage",
          body: "If the passage gives a fact you believe is wrong (the language a word comes from, a date, a cause), the question is still about the passage. Answer with what it says.",
        },
      ],
    },
  ],
};
