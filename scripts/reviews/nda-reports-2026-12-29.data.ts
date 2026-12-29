/**
 * Rulings for the 124 open NDA "wrong answer" reports (2026-12-29), read by
 * apply-nda-reports-2026-12-29.ts. Ids are the first 8 characters of the row id.
 *
 * FIXES change the row; KEEPS confirm the key. `note` goes to question_reviews and
 * closes the report, so it says why in one or two plain sentences.
 */
export type Fix = {
  key?: { from: string; to: string };
  text?: string;
  textEdits?: [find: string, to: string][];
  options?: Record<string, string>;
  solution?: string;
  hindi?: string;
  verdict: "key_fixed" | "stem_fixed" | "solution_rewritten" | "defect_preserved";
  note: string;
};

/** NDA 2 2019 Q22-30: "No error" was stored first; the paper prints it last, as (d). Key letters were right. */
export const ROTATE = ["2108bb2c", "210c5921", "e1043ef6", "807d7d11", "71447313", "d914074d", "bf5a12ea", "30de5447", "3ce60577"];
export const ROTATE_NOTE =
  "The four options were stored one place out: the NDA 2 2019 booklet prints 'No error' as (d). Options put back in printed order; the key letter was right.";

export const FIXES: Record<string, Fix> = {
  // ---- Past papers: key or options
  "34b3e452": {
    key: { from: "B", to: "C" },
    solution:
      "He made the promises first and broke them later. The earlier of two past actions takes the past perfect, so part (c) should read 'he had made to his people'. Parts (a) and (b) are correct: 'lose face' and 'break a promise' are standard phrases. Matches option C: (c).",
    verdict: "key_fixed",
    note: "Key B to C: the promises came before the breaking, so 'he made' should be 'he had made'.",
  },
  "8706b7c5": {
    options: { C: "Q P S R", D: "Q S R P" },
    key: { from: "A", to: "C" },
    solution:
      "S1 says the state signed away its independence. Q starts the list of what it lost: 'It lost the right of self defence'. P adds the next right, 'of maintaining diplomatic relations', and S adds the last one, 'and of settling its disputes'. R completes S: 'with its neighbours'. The order is Q P S R. Matches option C: Q P S R.",
    verdict: "key_fixed",
    note: "Options (c) and (d) were copied wrongly; the NDA 1 2018 booklet prints QPSR and QSRP. Restored, and the key moved from A to C (QPSR).",
  },
  f2c2d631: {
    key: { from: "B", to: "C" },
    solution:
      "In 'one of the ablest persons who ...', 'who' refers to 'persons', which is plural, so the verb must be plural: 'who have written on this subject'. The error is in part (c). Matches option C: who has written on this subject.",
    verdict: "key_fixed",
    note: "Key B to C: 'has' should be 'have', and that word is in part (c).",
  },
  fe916524: {
    key: { from: "A", to: "B" },
    solution:
      "The proverb is 'Slow and steady wins the race'. The sentence has 'owns' in place of 'wins', so the error is in part (b). Matches option B: owns the race.",
    verdict: "key_fixed",
    note: "Key A to B: 'owns' should be 'wins', and that word is in part (b).",
  },
  bfe74abe: {
    key: { from: "C", to: "B" },
    solution:
      "'Newton discovered that' needs a clause after it, so R comes first: 'the apple falls'. S says where: 'on the ground'. P gives the reason, 'due to the gravitational pull', and Q completes it, 'of the earth'. The order is R S P Q. Matches option B: RSPQ.",
    verdict: "key_fixed",
    note: "Key C to B: the sentence runs R S P Q, as the row's own solution worked out.",
  },
  "5d30e588": {
    key: { from: "B", to: "C" },
    solution:
      "We dictate answers to letters, not with them. Part (c) should read 'he dictated answers to them'. Parts (a) and (b) are correct: 'opening', 'reading' and 'sending' all describe 'he'. Matches option C: he dictated answers with them.",
    verdict: "key_fixed",
    note: "Key B to C: 'answers with them' should be 'answers to them', in part (c).",
  },
  "182609ae": {
    key: { from: "B", to: "D" },
    solution:
      "William Caxton, who was born in Kent, set up the first printing press in England in 1476, in the reign of Edward IV (1461 to 1483). The facts are right, and so are the passive verb 'was introduced into' and the phrase in apposition 'a native of Kent'. No part has an error. Matches option D: No error.",
    verdict: "key_fixed",
    note: "Key B to D: Caxton brought printing to England in 1476 under Edward IV, so the sentence has no error.",
  },
  "0b7f66d0": {
    key: { from: "D", to: "A" },
    solution:
      "S follows S1: we have great powers 'which we do not use properly'. P gives the example of that: 'For example, we are unable to manage our machines'. R explains what managing them takes: they must be fed and waited upon. Q then says we already find it hard to do without them, which leads to S6: 'In the course of time they may rule over us altogether'. The order is S P R Q. Matches option A: S P R Q.",
    verdict: "key_fixed",
    note: "Key D to A: 'For example, we are unable to manage our machines' illustrates S, so P follows S.",
  },
  "51db6291": {
    key: { from: "A", to: "C" },
    solution:
      "Part (c) has two mistakes. 'Nursery classes' is plural, so the verb should be 'start', and a month takes 'in', not 'on'. It should read 'start in April every year'. Matches option C: starts on April every year.",
    verdict: "key_fixed",
    note: "Key A to C: 'starts on April' should be 'start in April'.",
  },
  "99ecdfee": {
    key: { from: "A", to: "D" },
    solution:
      "When two subjects are joined by 'or', the verb agrees with the nearer one. The nearer subject is 'peacekeeping forces', which is plural, so 'are trying' is correct. 'Internationally organised' is an adverb and a participle describing 'forces', which is also correct. No part has an error. Matches option D: No error.",
    verdict: "key_fixed",
    note: "Key A to D: with 'or' the verb agrees with 'forces', so 'are' is right and the sentence has no error. Some coaching keys give (b); no official key was found.",
  },
  "38848c3f": {
    key: { from: "B", to: "C" },
    solution:
      "'Maleficent' means doing harm or evil. It comes from the same Latin root as 'malefactor', a person who does wrong. 'Criminal' is the nearest in meaning. 'Cunning' means clever at deceiving, which need not involve harm, and 'generous' and 'friendly' are close to the opposite. Matches option C: criminal.",
    verdict: "key_fixed",
    note: "Key B to C: 'maleficent' means doing evil or harm, so 'criminal' is nearer than 'cunning'. A judgement call; no official key was found.",
  },
  "48316262": {
    key: { from: "D", to: "A" },
    solution:
      "Statement 1 is correct: in January 1948, days before his death, Gandhiji argued for redistributing the provinces by language, saying the Congress had accepted that principle long before. Statement 2 is incorrect: the Dar Commission, set up in 1948 for the Constituent Assembly, advised against linguistic provinces, and the Assembly did not write the principle into the Constitution. Matches option A: 1 only.",
    hindi:
      "कथन 1 सही है: जनवरी 1948 में, अपनी मृत्यु से कुछ दिन पहले, गांधीजी ने भाषा के आधार पर प्रांतों के पुनर्गठन का समर्थन किया और कहा कि कांग्रेस यह सिद्धांत बहुत पहले स्वीकार कर चुकी है।\nकथन 2 गलत है: संविधान सभा के लिए 1948 में बने धर आयोग ने भाषाई प्रांतों के विरुद्ध सलाह दी, और संविधान सभा ने इस सिद्धांत को संविधान में शामिल नहीं किया।\nसही विकल्प: A।",
    verdict: "key_fixed",
    note: "Key D to A: Gandhiji did argue for linguistic provinces in January 1948, so statement 1 is true and statement 2 is false.",
  },
  "5566f098": {
    key: { from: "B", to: "D" },
    solution:
      "Statement 1 is correct: the ITCZ stays over the tropical wet belt through the year, so it is among the rainiest climates. Statement 2 is correct: the savanna is wet when the ITCZ moves over it and dry when the subtropical high takes its place. Statement 3 is correct: the monsoon climate lies close to the ITCZ for much of the year and gets heavy rain when the ITCZ is over or near it. Matches option D: 1, 2 and 3.",
    hindi:
      "1 सही: उष्णकटिबंधीय आर्द्र जलवायु पर वर्ष भर ITCZ का प्रभाव रहता है, अतः यह सबसे अधिक वर्षा वाली जलवायुओं में है।\n2 सही: सवाना में ITCZ के ऊपर आने पर आर्द्र मौसम और उपोष्णकटिबंधीय उच्च दाब के आने पर शुष्क मौसम होता है।\n3 सही: मानसून जलवायु वर्ष के अधिकांश समय ITCZ के निकट रहती है और ITCZ के ऊपर या पास होने पर भारी वर्षा पाती है।\nसही विकल्प: D।",
    verdict: "key_fixed",
    note: "Key B to D: the monsoon climate's heavy rain does come with the ITCZ close by, so all three statements hold. It now agrees with practice question d54b987d.",
  },

  // ---- Past papers: solution only, or two right options
  "02efa4e6": {
    solution:
      "**Note:** 'Put off' (C) fits as well as 'called off' (A): bad weather can cancel a match or postpone it, and the sentence does not say which. The answer shown is (A). In PYQ Vault mocks this question is awarded to every candidate.\n\n'Called off' means cancelled. 'Put off' means postponed. 'Turned off' is used for lights and machines, and 'continued' does not fit the reason given. Matches option A: called off.",
    verdict: "defect_preserved",
    note: "You are right that 'put off' fits too. A note now says so, the key stays A, and mocks give everyone the marks.",
  },
  "613bd0e0": {
    solution:
      "**Note:** 'Until he sends me the bill again' (B) is as correct as 'unless he sends me the bill again' (D). The answer shown is (D), the one in UPSC's provisional key. In PYQ Vault mocks this question is awarded to every candidate.\n\n'Unless' means 'if not': I will pay only if he sends the bill again. 'If he sends me the bill again' (C) reverses the sense. Matches option D: unless he sends me the bill again.",
    verdict: "defect_preserved",
    note: "You are right that 'until' is also correct. UPSC's provisional key has D, so D stays, with a note, and mocks give everyone the marks.",
  },
  "825acba3": {
    solution:
      "The crown-of-thorns starfish feeds on living coral. It eats the soft polyps and leaves the bare white skeleton behind, so a reef with too many of these starfish turns white. The Keppel Islands lie on the Great Barrier Reef, where such outbreaks happen. Blue whales, octopuses and sea horses do not feed on coral. Matches option A: Starfish.",
    hindi:
      "क्राउन-ऑफ-थॉर्न्स स्टारफ़िश जीवित प्रवाल खाती है। यह कोमल पॉलिप खा जाती है और केवल सफ़ेद कंकाल बचता है, इसलिए इनकी संख्या बहुत बढ़ने पर प्रवाल भित्ति सफ़ेद हो जाती है। केप्पल द्वीप ग्रेट बैरियर रीफ़ पर हैं, जहाँ इनका ऐसा प्रकोप होता है। ब्लू व्हेल, ऑक्टोपस और समुद्री घोड़ा प्रवाल नहीं खाते।\nसही विकल्प: A।",
    verdict: "solution_rewritten",
    note: "Key A stands: starfish is the only option that damages coral. The solution now explains how it turns the reef white.",
  },
  "1e55154c": {
    solution:
      "The usual form is 'Nitin exclaimed to his brother that it was a beautiful painting', which is not offered, so pick the option with the fewest mistakes. In indirect speech 'What a beautiful painting it is' becomes a statement, 'that it was a beautiful painting', with 'is' changed to 'was'. Only (B) does both. (A) keeps 'what a' after 'that', (C) keeps 'is', and (D) turns the exclamation into a question. Matches option B: Nitin wondered before his brother that it was a beautiful painting.",
    verdict: "solution_rewritten",
    note: "Key B stands as the only option with both the tense change and the statement form. The solution now gives the usual wording too.",
  },
  ba8b82f5: {
    solution:
      "Careful writers say 'He is considered the brightest', without 'as'. All four options have 'as', so it does not help you choose. Compare the rest: 'the brightest intellectual' (A) is correct for one person. After 'one among' and 'one of' the noun must be plural, 'intellectuals', so (B), (C) and (D) are wrong. Matches option A: He is considered as the brightest intellectual in the country.",
    verdict: "solution_rewritten",
    note: "Key A stands: all four options have 'considered as', and only A is otherwise correct. The solution now says this.",
  },
  "723d5eb2": {
    solution:
      "A 'plane' is a flat surface (it is also short for aeroplane). 'Plain' as an adjective means simple, not elaborate. Option (B) gives a correct meaning for both words. In (C), 'plain' as a noun is a large area of flat land, not any flat surface, so (B) is the better choice. (A) and (D) mix the two words up. Matches option B: 'Plane' means the flat surface, and 'plain' means not elaborate.",
    verdict: "solution_rewritten",
    note: "Key B stands: a plain is flat land, not a flat surface in general. The solution now says why C is weaker.",
  },

  // ---- Practice rows: key
  "33320aab": {
    key: { from: "A", to: "B" },
    solution:
      "The 44th Amendment (1978) removed the right to property from the Fundamental Rights and made it an ordinary legal right under Article 300A. It was passed by the Janata Party government led by Morarji Desai (1977 to 1979). Matches option B: Morarji Desai Government.",
    verdict: "key_fixed",
    note: "Key A to B: the 44th Amendment (1978) was passed under Morarji Desai.",
  },
  "1b76405e": {
    key: { from: "C", to: "B" },
    solution:
      "Statement 1 is incorrect: the Subsidiary Alliance was the opposite of non-intervention. It placed British troops and a British Resident in the state and gave the Company control of its foreign relations. Non-intervention was the policy of Sir John Shore, who came before Wellesley. Statement 2 is correct: the ruler had to accept British forces in his territory and pay for them. Matches option B: (2) only.",
    verdict: "key_fixed",
    note: "Key C to B: the Subsidiary Alliance was not a non-intervention policy, so only statement 2 is right.",
  },
  b3677684: {
    key: { from: "A", to: "D" },
    solution:
      "The AITUC was founded in Bombay on 31 October 1920, with Lala Lajpat Rai as its first president. Statement 1 is incorrect: Bal Gangadhar Tilak had died on 1 August 1920, so he could not have led its formation. Statement 2 is incorrect: the International Labour Organisation was formed in 1919, not 1915. Matches option D: Neither 1 nor 2.",
    verdict: "key_fixed",
    note: "Key A to D: Tilak died before the AITUC was founded, and the ILO dates from 1919.",
  },
  "04512b20": {
    key: { from: "A", to: "D" },
    solution:
      "Statement 1 is incorrect: Sri Gupta founded the Gupta dynasty. Chandragupta I, his grandson, was its first powerful ruler. Statement 2 is incorrect: the Allahabad pillar inscription, composed by Harishena, records the conquests of Samudragupta, not Chandragupta I. Matches option D: Neither (1) nor (2).",
    verdict: "key_fixed",
    note: "Key A to D: Sri Gupta founded the dynasty, and the Allahabad inscription is about Samudragupta.",
  },
  "57bcbaac": {
    key: { from: "C", to: "A" },
    solution:
      "Statement 1 is correct: the bomb thrown at Muzaffarpur on 30 April 1908 was meant for Douglas Kingsford, who had been Chief Presidency Magistrate of Calcutta. Statement 2 is incorrect: Khudiram Bose and Prafulla Chaki threw that bomb, but they were not tried in the Alipore case. Chaki shot himself to avoid arrest, and Khudiram was tried at Muzaffarpur and hanged. The main accused at Alipore were Aurobindo Ghosh and his brother Barindra. Matches option A: Only 1.",
    verdict: "key_fixed",
    note: "Key C to A: Khudiram and Chaki were not accused in the Alipore case, so only statement 1 is right.",
  },
  "233a45a3": {
    key: { from: "A", to: "D" },
    solution:
      "Statement I is false: the Motilal Nehru Committee was set up by the All Parties Conference in 1928 to draft a constitution for India, not to create linguistic provinces. Statement II is true: its report recommended that provinces be formed on the basis of language. Matches option D: Statement I is false but statement II is true.",
    verdict: "key_fixed",
    note: "Key A to D: the Nehru Committee was formed to draft a constitution; its report did recommend linguistic provinces.",
  },
  "494fbe94": {
    key: { from: "D", to: "A" },
    solution:
      "Statement 1 is correct: Kolkata, on the Hooghly, is India's only riverine major port. Statement 2 is correct: the port of Cochin is on Willingdon Island. Statement 3 is incorrect: Maharashtra has two working major ports, Mumbai and Jawaharlal Nehru Port, not four. Statement 4 is incorrect: Mundra in Gujarat is India's largest private port, but it is not a 'major port'. That term is used for ports under the central government, and Mundra comes under the Gujarat Maritime Board. Matches option A: 1 and 2 only.",
    verdict: "key_fixed",
    note: "Key D to A: Mundra is a private port under Gujarat's maritime board, not a major port.",
  },
  "3724e176": {
    key: { from: "B", to: "A" },
    solution:
      "Statement 1 is correct: coal is a sedimentary rock, formed from buried plant matter. Statement 2 is incorrect: basalt is an igneous rock, formed when lava cools. Matches option A: Only (1).",
    verdict: "key_fixed",
    note: "Key B to A: coal is sedimentary and basalt is igneous.",
  },
  "189be072": {
    key: { from: "D", to: "B" },
    solution:
      "Statement 1 is incorrect: rain in the doldrums is convectional. Strong heating makes moist air rise near the equator. Orographic rain needs a mountain barrier. Statement 2 is correct: the China type (humid subtropical) climate gets rain through the year, with more of it in summer. Matches option B: 2 only.",
    verdict: "key_fixed",
    note: "Key D to B: the China type climate gets rain all year; doldrums rain is convectional.",
  },
  bfc0e8b7: {
    key: { from: "A", to: "B" },
    solution:
      "Statement (1) is correct: NCERT, explaining landslides in the Western Ghats and the Nilgiris, says that mechanical weathering due to temperature changes and ranges is pronounced there. Statement (2) is correct: debris avalanches and landslides are very frequent in the Himalayas. Statement (3) is incorrect: the Himalayas are made mostly of sedimentary rocks and loose deposits, and they are still tectonically active. Two statements are correct. Matches option B: 2.",
    verdict: "key_fixed",
    note: "Key A to B: statement (1) is NCERT's own point about the Western Ghats, so two statements are right.",
  },
  b4c3bc66: {
    key: { from: "D", to: "C" },
    solution:
      "The blank opens the sentence and needs an expression that comments on the whole statement. 'Of course' does that. 'Although' would need a second clause. 'Anonymously' and 'predominantly' describe how something is done, and neither fits 'is of the opinion'. Matches option C: of course.",
    verdict: "key_fixed",
    note: "Key D to C: 'of course' is the one that fits, as the solution already said.",
  },

  // ---- Practice rows: wording repaired so that one option is right
  "323e42b1": {
    text: "From the sixth to the eighth century, which three kingdoms struggled for supremacy in South India?",
    solution:
      "The Chalukyas of Badami, the Pallavas of Kanchipuram and the Pandyas of Madurai fought one another for control of South India from the sixth to the eighth century. Do not mix this up with the tripartite struggle for Kanauj, which was between the Palas, the Gurjara-Pratiharas and the Rashtrakutas. Matches option B: Chalukyas, Pallavas and Pandyas.",
    verdict: "stem_fixed",
    note: "The stem read like the struggle for Kanauj, which no option gives. It now asks about South India, so B is right.",
  },
  ac1439d7: {
    options: { B: "They sang their hymns in Tamil." },
    solution:
      "The Nayanars were devoted to Shiva and the Alvars to Vishnu. They sang in Tamil and drew on the ideals of love and heroism in Sangam literature. They came from many social groups, including castes treated as 'untouchable', and did not support dividing society by birth. So the last statement is not correct. Matches option D: They believed in broad-based social partition.",
    verdict: "stem_fixed",
    note: "Option B was also untrue (their hymns were hostile to Buddhists and Jainas). It is replaced with a true statement, so D is the only answer.",
  },
  "7c641b8b": {
    textEdits: [["1. The first to start a joint-stock company to trade with India were the Dutch.", "1. The Dutch East India Company was formed in 1602, two years after the English East India Company."]],
    solution:
      "Statement 1 is correct: the English East India Company got its charter in 1600, and the Dutch East India Company (VOC) was formed in 1602. Statement 2 is incorrect: the first Dutch factory in India was at Masulipatnam, in 1605. Pulicat came later, in 1610, and became their main centre. Matches option A: only (1).",
    verdict: "stem_fixed",
    note: "Statement 1 was open to dispute, since the English company was older. It now states the dates, and A is right.",
  },
  "1c018464": {
    text: "Each approval by Parliament keeps a national emergency in operation for a further",
    options: { A: "three years.", B: "one year.", C: "six months.", D: "indefinite period." },
    solution:
      "Under Article 352, once both Houses approve a national emergency it continues for six months. It can be extended any number of times, but each extension needs a fresh approval and lasts six months. The 44th Amendment (1978) added this rule. Matches option C: six months.",
    verdict: "stem_fixed",
    note: "The emergency can go on indefinitely; it is each approval that lasts six months. The stem now asks that.",
  },
  "37bd2ce7": {
    options: { D: "Both (a) and (c)" },
    solution:
      "Under Article 239 the President appoints an administrator for each Union Territory and decides the title. Delhi, Puducherry, Andaman and Nicobar Islands, Jammu and Kashmir, and Ladakh have a Lieutenant Governor. Chandigarh, Lakshadweep, and Dadra and Nagar Haveli and Daman and Diu have an Administrator. 'Chief Commissioner' is an older title no longer in use. Matches option D: Both (a) and (c).",
    verdict: "stem_fixed",
    note: "Option D now reads 'Both (a) and (c)': the titles in use are Lieutenant Governor and Administrator.",
  },
  "5ba8a6a7": {
    text: "The Lieutenant Governor of a Union Territory holds office",
    options: { A: "for a fixed term of three years", B: "for a fixed term of five years", C: "during the pleasure of the President", D: "for a fixed term of six years" },
    solution:
      "The President appoints the administrator of a Union Territory under Article 239, and that Article fixes no term. So a Lieutenant Governor stays in office during the pleasure of the President. The five-year term in Article 156 is for the Governor of a State. Matches option C: during the pleasure of the President.",
    verdict: "stem_fixed",
    note: "No printed option was right: the Constitution fixes no term for a Lieutenant Governor. Question and options reworded; the answer is C.",
  },
  "0a975782": {
    text: "Which pressure belt is almost continuous in the Southern Hemisphere, but breaks up in the Northern Hemisphere into cells such as the Icelandic Low and the Aleutian Low?",
    solution:
      "Around 60 degrees south there is almost no land, so the temperate (subpolar) low forms a nearly unbroken belt over the Southern Ocean. In the Northern Hemisphere, continents and oceans lie side by side at that latitude, so the belt splits into the Icelandic and Aleutian lows over the oceans. Matches option C: Temperate Low.",
    verdict: "stem_fixed",
    note: "The stem had the hemispheres the wrong way round. Reworded; the answer is still C.",
  },
  "1d94f548": {
    text: "Trade winds blow from:",
    options: { A: "Subtropical High to Equatorial Low" },
    solution:
      "Winds blow from high pressure to low pressure. The trade winds blow from the subtropical highs, near 30 degrees north and south, towards the equatorial low. Option (B) describes the polar easterlies. Matches option A: Subtropical High to Equatorial Low.",
    verdict: "stem_fixed",
    note: "Option A had the direction reversed. It now reads 'Subtropical High to Equatorial Low'.",
  },
  "4dde61cd": {
    text: "Which of the following belts is formed by strong heating of the surface?",
    solution:
      "Near the equator the Sun heats the surface strongly all year. The warm air rises and leaves low pressure below, which is the equatorial low. The polar high is also caused by temperature, but by intense cold. The subtropical high and the temperate low are caused by the movement of air. Matches option C: Equatorial Low.",
    verdict: "stem_fixed",
    note: "The polar high is thermal too, so the stem now asks for the belt formed by strong heating. Only C fits.",
  },
  c8d0caa8: {
    options: { A: "They are almost absent or very narrow along some coasts, such as Chile", C: "They slope more steeply than the continental slope" },
    solution:
      "The continental shelf is the shallow, very gently sloping edge of a continent. It ends at the shelf break, where the much steeper continental slope begins, so (C) is not correct. The other statements are true: rivers and glaciers bring in thick sediment, sunlight and nutrients make shelves rich fishing areas, and shelves are almost absent or very narrow along coasts such as Chile. Matches option C: They slope more steeply than the continental slope.",
    verdict: "stem_fixed",
    note: "Option A was garbled and option C was true. Both reworded, so C is now the one incorrect statement.",
  },
  "6806f3d4": {
    textEdits: [["1. Oceans and lakes—95%", "1. Oceans: about 90%"], ["2. Frozen as ice—4%", "2. Frozen as ice: about 2%"], ["3. For man’s use—1%", "3. Fresh water available for human use: less than 1%"]],
    solution:
      "Oceans hold about 97% of the world's water, so 1 is incorrect. About 2% is frozen in glaciers and ice caps, so 2 is correct. Less than 1% is fresh water that people can use, in lakes, rivers and the ground, so 3 is correct. Matches option C: 2 and 3.",
    verdict: "stem_fixed",
    note: "The printed shares did not match the standard figures. They are corrected (oceans about 97%, ice about 2%), and C is right.",
  },
  ac8fa047: {
    textEdits: [["D. Andaman and Nicobar Islands", "D. High Himalayan slopes"]],
    options: { C: "A-2, B-3, C-1, D-4" },
    solution:
      "The Western Ghats get heavy rain and have tropical evergreen forest (2). The Eastern Ghats are drier and have tropical dry deciduous forest (3). The Shiwalik foothills have tropical moist deciduous forest, mainly sal (1). High Himalayan slopes have montane forest (4). So A-2, B-3, C-1, D-4. Matches option C: A-2, B-3, C-1, D-4.",
    verdict: "stem_fixed",
    note: "No option matched the real vegetation. One place and option C are changed so that C is right.",
  },
  "7f2cecf9": {
    textEdits: [["i. Penda", "i. Koman"], ["iv. Jhunn", "iv. Jhum"]],
    options: { B: "a-ii, b-iv, c-iii, d-i", C: "a-i, b-iv, c-ii, d-iii", D: "a-iv, b-ii, c-i, d-iii" },
    solution:
      "Shifting cultivation is called Kumari in the Western Ghats, Jhum in Meghalaya and the rest of the north-east, Podu in Andhra Pradesh and Koman in Odisha. So a-ii, b-iv, c-iii, d-i. Matches option B: a-ii, b-iv, c-iii, d-i.",
    verdict: "stem_fixed",
    note: "No option was right. The Odisha name is now Koman, the spelling Jhum is fixed, and B holds the right matching.",
  },
  fccec318: {
    textEdits: [["2. North Pole and South Pole have no time zones.", "2. All the meridians meet at the North Pole and the South Pole."]],
    solution:
      "Statement 1 is correct: China is very wide, but it uses one time for the whole country (UTC+8). Statement 2 is correct: every meridian runs from pole to pole, so they all meet there. Statement 3 is correct: the International Space Station keeps GMT (UTC). Matches option D: All of these.",
    verdict: "stem_fixed",
    note: "Statement 2 was open to dispute. It now says that all meridians meet at the poles, and D is right.",
  },
  "8bee3402": {
    textEdits: [
      ["Statement I: Incised meanders are formed in the mature stage of a river.", "Statement I: Incised meanders are deep meanders found cut into hard rock."],
      ["Statement II: Incised meanders are characterised by rejuvenation and upliftment of land.", "Statement II: When land is uplifted, a meandering river is rejuvenated and cuts down along its old course."],
    ],
    solution:
      "Statement I is true: incised (entrenched) meanders are deep, winding valleys cut into hard rock. Statement II is true: uplift makes the river flow faster and cut downwards, so it deepens the bends it already had. That is how incised meanders form, so Statement II explains Statement I. Matches option A.",
    verdict: "stem_fixed",
    note: "Books differ on the 'mature stage' claim. Both statements now follow the standard account of incised meanders; A is right.",
  },
  e3f569c8: {
    textEdits: [["will come with me", "had come with me"]],
    options: { B: "would come with me" },
    key: { from: "D", to: "A" },
    solution:
      "The main clause has 'shall be', so the sentence is about a real possibility in the future. In such a sentence the 'if' clause takes the simple present: 'If you come with me, I shall be happy.' 'Had come', 'would come' and 'came' do not go with 'shall be'. Matches option A: come with me.",
    verdict: "key_fixed",
    note: "'If you will come' is accepted only for willingness, so the old item had two answers. It is reworded and the answer is A.",
  },
  fc13ba88: {
    textEdits: [["which barked at him", "what barked at him"]],
    options: { B: "what barked at him" },
    solution:
      "'What' cannot refer back to a noun such as 'dog'. A relative pronoun is needed: 'the same dog that barked at him'. The error is in part (b). Matches option B: what barked at him.",
    verdict: "stem_fixed",
    note: "'The same dog which' is accepted English today. The part now has a clear error ('what'), so B is right.",
  },
  "388afb37": {
    textEdits: [["I have played", "I am playing"]],
    options: { A: "I am playing" },
    solution:
      "An action that began in the past and is still going on, with 'for' and a length of time, takes the present perfect continuous: 'I have been playing basketball for the past three hours.' 'I am playing' cannot be used with 'for the past three hours'. The error is in part (a). Matches option A: I am playing.",
    verdict: "stem_fixed",
    note: "'I have played ... for the past three hours' is acceptable English. The part now has a clear error ('I am playing'), so A is right.",
  },
  "20801fd2": {
    options: { B: "defuse" },
    solution:
      "A calm response makes a tense situation less tense. 'Defuse' means to take the danger or anger out of something, as when the fuse is removed from a bomb. 'Aggravate', 'provoke' and 'intensify' all make it worse. Do not confuse it with 'diffuse', which means to spread out. Matches option B: defuse.",
    verdict: "stem_fixed",
    note: "Option B was misspelt 'diffuse'. It now reads 'defuse'.",
  },
  "39aaf7b2": {
    options: {
      A: "She said that she is going to see her son tonight.",
      B: "She said that she was going to see her son that night.",
      C: "She said that she should be going to see her son that night.",
      D: "She said that she may be going to see her son that night.",
    },
    solution:
      "After 'said', 'am going' becomes 'was going', 'I' becomes 'she', 'my' becomes 'her', and 'tonight' becomes 'that night'. Only (B) makes every change. (A) keeps 'is' and 'tonight'. (C) and (D) add 'should' and 'may', which she did not say. Matches option B: She said that she was going to see her son that night.",
    verdict: "stem_fixed",
    note: "All four options said 'his son'; the speaker is a woman, so they now say 'her son'.",
  },
  "3de0bb5f": {
    options: { A: "Adjective" },
    solution: "'Favourite' stands before the noun 'flowers' and describes them, so it is an adjective. Matches option A: Adjective.",
    verdict: "stem_fixed",
    note: "No option was right. Option A now reads 'Adjective'.",
  },
  "85f49352": {
    options: { B: "Preposition" },
    solution: "'Since' is followed by 'early morning', a noun phrase, and marks when the driving began. A word that links a noun phrase to the sentence in this way is a preposition. Matches option B: Preposition.",
    verdict: "stem_fixed",
    note: "No option was right. Option B now reads 'Preposition'.",
  },
  cfd13e4f: {
    options: { A: "Preposition" },
    solution: "'Since' is followed by '2002', which acts as a noun, and marks when the work began. Used this way it is a preposition. Matches option A: Preposition.",
    verdict: "stem_fixed",
    note: "No option was right. Option A now reads 'Preposition'.",
  },
  a31f931c: {
    options: { A: "Something that turns out much less exciting than expected" },
    solution:
      "A squib is a small firework, and a damp one fails to go off. So 'a damp squib' is an event that was expected to be exciting or impressive but turns out to be a disappointment. Matches option A: Something that turns out much less exciting than expected.",
    verdict: "stem_fixed",
    note: "No option gave the meaning, and two were the same. Option A now gives the right meaning.",
  },
  ad66a6e5: {
    options: { B: "infinitive", C: "adverb" },
    solution: "'To' followed by the base form of a verb is an infinitive. 'Tend' is the main verb, and it is followed by the infinitive 'to be'. Matches option B: infinitive.",
    verdict: "stem_fixed",
    note: "'To be' is not a bare infinitive. Option B now reads 'infinitive', and option C, which was also arguable, reads 'adverb'.",
  },
  cf56fe22: {
    options: { C: "many" },
    solution:
      "'Tourist' is singular, so the blank needs a word that goes with a singular noun. 'Every tourist' is correct. 'Some', 'all' and 'many' need the plural 'tourists'. Matches option D: every.",
    verdict: "stem_fixed",
    note: "'Each' was as correct as 'every'. Option C now reads 'many', so D is the only answer.",
  },
  dfc1a227: {
    options: { D: "few" },
    solution:
      "'Patience' cannot be counted, so it takes 'much', which is usual in a negative sentence: 'She doesn't have much patience.' 'Many' and 'few' go with things we can count, and 'a lot' would need 'of'. Matches option C: much.",
    verdict: "stem_fixed",
    note: "'The patience' was also possible. Option D now reads 'few', so C is the only answer.",
  },
  "704c367c": {
    options: { D: "The Principal asked Anuj why he hadn't attended the flag hoisting ceremony." },
    solution:
      "In a reported question the verb comes after the subject, so 'why he hadn't', not 'why hadn't he'. After 'asked', 'didn't attend' moves back to 'hadn't attended'. 'Asked' takes the person directly, without 'to', so (B) is wrong. Matches option D: The Principal asked Anuj why he hadn't attended the flag hoisting ceremony.",
    verdict: "stem_fixed",
    note: "Option D now has 'hadn't attended', the tense change the exam expects.",
  },
  "243cfa6e": {
    options: { C: "My co-passenger wanted to know how long the journey took" },
    solution:
      "In a reported question the word order is that of a statement and there is no question mark. 'Does the journey take' becomes 'the journey took'. (A) keeps the question order, (B) changes who is asking, and (D) wrongly keeps 'did'. Matches option C: My co-passenger wanted to know how long the journey took.",
    verdict: "stem_fixed",
    note: "Option C now has 'took', the past of 'does take', in place of 'would take'.",
  },

  d90b4b49: {
    solution:
      "Bimbisara of the Haryanka dynasty began the rise of Magadha in the sixth century BCE. He conquered Anga, made marriage alliances with Kosala, the Lichchhavis and Madra, and ruled from Rajagriha. His son Ajatashatru carried the expansion further. Bindusara was a much later Maurya king, and Vasudeva was a Kanva or Kushana ruler. Matches option C: Bimbisara.",
    verdict: "solution_rewritten",
    note: "Key C stands: Bimbisara began Magadha's rise, and Ajatashatru built on it. Two wrong claims are removed from the solution.",
  },
};

export const KEEPS: Record<string, string> = {
  // GK
  "89b1b04b": "Key D stands: Alauddin is credited with asking for land revenue in cash as far as possible, though grain was taken from the Doab for his stores. Statement 2 is the false one.",
  ffdfa2d0: "Key D stands: the Sachiv handled the royal correspondence, which these books label 'home secretary'. Amatya was the finance minister, so pair 1 is the wrong one.",
  "54841679": "Key D stands: the slogan belongs to Tilak's Home Rule campaign of 1916, and the Lucknow session of 1916 is the only option from that time.",
  c5785825: "Key A stands: the submerged west coast has the natural harbours, and it carries most of the largest ports.",
  "29df446b": "Key C stands: both statements follow the standard account of Himalayan forests, rainforest in the wet east and deciduous forest in the foothills.",
  a982ef3f: "Key C stands: land heats faster than sea by day, which draws the sea breeze in. The report is about a different question, on tropical cyclones.",
  d54b987d: "Key D stands: all three statements are right. The contradicting past-paper question (NDA 1 2024) has been corrected to match.",
  e265edf1: "Key C stands. Statement 3 is misprinted in the paper, and the solution already says so.",
  "49a326c1": "Key C stands: Ajatashatru fortified the site. The solution already says that his son Udayin moved the capital there.",
  f1c9602b: "Already settled: UPSC dropped this question from its final key, and it is marked as cancelled with full marks for everyone.",
  acdddf0c: "Key A stands: the Eastern and Western Ghats meet at the Nilgiris, and the Cardamom Hills continue the Western Ghats.",
  "18eb2b43": "Key C stands: alkaline soils are rich in sodium, not calcium, so statement 1 is wrong.",
  "7c0c76a0": "The answer 4 is right: the two vowels fill the two even places in 2 ways and the consonants the other two in 2 ways. The message asked about a subscription; plans are on the Pricing page.",
  e07be138: "The answer 17/108 (A) is right. Sum 4 comes in 3 ways, sum 9 in 25 ways and sum 16 in 6 ways: 34 out of 216, which is 17/108.",
  // English, past papers
  "09635470": "Key A stands: 'asked' has two objects, so 'My name was asked by them' is a possible passive, though 'I was asked my name' is more usual. Pair II is wrong.",
  e511cfcd: "Key C stands: 'A company' is singular, so 'have' should be 'has'.",
  b3011922: "Key C stands: this exam expects a singular pronoun after 'every person', though 'their' is common today.",
  e0862ca9: "Key A stands: the paper treats 'The Olympic Games' as plural, so 'reflects' should be 'reflect'.",
  e9238fc7: "Key A stands: a universal truth keeps its present tense, so 'the sun rose' is wrong.",
  ebe34b3e: "Key C stands. The solution already notes that 'had known' would be fully correct and is not offered.",
  edc9d328: "Key B stands: 'organise a picnic' needs the article, and 'the class decided' points to one picnic.",
  eddb22e6: "Key A stands: it is the answer in UPSC's provisional key. The solution already says that B is also grammatical.",
  "07e85585": "Key C stands: 'A gunman who held a hostage for hours in the shop demanded ransom' runs Q R P S.",
  "1735953a": "Key D stands: S says the Bill grants rights and R then adds what it forbids, which leads to the court that enforces them.",
  "2babf6b2": "Key C stands: 'a pair of spectacles' is the form the exam expects for one item bought.",
  "2f50cd83": "Already noted: the solution says both A and B fit, and mocks give everyone the marks.",
  "33d5be13": "Key B stands: with 'asked', 'were' moves back to 'had been' under the rule this exam tests.",
  "3425024c": "Key D stands: it is the answer in UPSC's provisional key. 'Yesterday' becomes 'the day before' in reported speech.",
  "369e174d": "Key A stands: 'stay at home' is the set phrase.",
  "46a288a2": "Key D stands: this exam tests 'as if' with 'were'.",
  "55e4b34a": "Key B stands: a car damaged beyond repair points to the strongest word, and 'ghastly accident' is the usual phrase.",
  "5b4141d1": "Key B stands: 'wouldn't' is the standard form after 'If I were you'. 'Shouldn't' in this sense is old-fashioned British usage.",
  "682d5acf": "Key A stands: it is the answer in UPSC's provisional key. 'Although' does not take 'yet' or 'still' after it.",
  "79fc855f": "Key C stands: the idiom is 'cut a sorry figure'.",
  "831abf6d": "Key B stands: it is the answer in UPSC's provisional key, which follows British 'at the weekend'.",
  baf07fe6: "Key A stands: 'these' points back to changes just mentioned.",
  c00e2d3e: "Key A stands: it is the answer in UPSC's provisional key. The usual passive is 'The weak should not be insulted'.",
  c28d59c1: "Key A stands: R and S both give reasons, and Q ('therefore crucial') draws the conclusion from them.",
  ce79630f: "Key A stands: R Q P S is the only option that reads correctly. R S Q P is not offered.",
  // English, practice
  e136e304: "Key C stands: exams follow 'different from'.",
  eda45fa3: "Key B stands: 'wouldn't' is the standard form after 'If I were you'.",
  ee81c182: "Key D stands: 'also' can be left out after 'not only ... but'.",
  f3333ae6: "Key A stands: it is the only option that keeps the meaning. 'Take' for a habit that is still true is not offered.",
  "7fb57644": "Key A stands: it is the only option that keeps the meaning. 'Take' for a habit that is still true is not offered.",
  f6638650: "Key A stands: formal grammar, which exams follow, has 'It was he who came'.",
  ff9a8129: "Key A stands: all four options have 'this medicine', and only A has the right tense and verb.",
  "9b3ede98": "Key A stands: all four options have 'this medicine', and only A has the right tense and verb.",
  "63b7529d": "Key A stands: exams expect 'angry with' a person.",
  "744a01dc": "Key A stands: exams expect the speaker last, 'Gopal and I'.",
  "8d266b10": "Key C stands: exams expect 'one' to be followed by 'one's'.",
  "99b120e1": "Key C stands: exams expect 'on foot'.",
  "9bf63108": "Key A stands: 'comprised of' without 'was' is wrong; it should be 'comprised' or 'was composed of'.",
  a46dec9a: "Key B stands: 'their opinions' shows the members acting separately, so the verb is plural. No other option fits.",
  ae59ac1e: "Key C stands: this exam expects a singular pronoun after 'every one', and the boys are all male, so 'his'.",
  b1df1418: "Key D stands: 'Let me be listened to' is not offered, and D is the only option that keeps the sense of a request.",
};

/** Two right answers as printed: full marks for everyone in mocks (src/lib/mocks/flawed.json). */
export const GRACE = ["02efa4e6", "613bd0e0"];

/** Card hints that no longer suited the corrected row (written to `questions.hint` the same day). */
export const HINTS: Record<string, string> = {
  "8706b7c5": "Find the one fragment that is a complete sentence by itself: it comes first. The two fragments that begin with 'of' then continue its list, and the one with 'and' comes last in that list. Ask which of them 'with its neighbours' completes.",
  cf56fe22: "'Tourist' is singular. Check which of these words can stand before a singular noun that we can count.",
};
