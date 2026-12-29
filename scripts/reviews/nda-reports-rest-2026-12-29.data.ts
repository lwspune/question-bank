/**
 * Rulings for the other 69 open NDA reports (2026-12-29: incorrect solution, wording,
 * formatting, wrong topic), read by apply-nda-reports-rest-2026-12-29.ts. Ids are the first
 * 8 characters of the row id. No answer key changes here.
 *
 * FIXES change the row; KEEPS leave it as it is; MOVES change only the subtopic. `note` goes
 * to question_reviews and closes the report.
 */
import type { Fix as BaseFix } from "./nda-reports-2026-12-29.data";

export type Fix = BaseFix & { hint?: string };

const PRINT = "Past paper, so the wording stays as printed.";

export const FIXES: Record<string, Fix> = {
  // ---- English
  "47871fa7": {
    solution:
      "She met Guru before she shifted, and she shifted 'two years ago'. The meeting is over, so the present perfect 'has met' is wrong in part (a). 'Sujini met her old friend' is correct, and so is 'Sujini had met', because 'before' already shows which came first. Matches option A: Sujini has met her old friend.",
    verdict: "solution_rewritten",
    note: "Solution now accepts both 'met' and 'had met'.",
  },
  "51f7d286": {
    solution:
      "The clause after 'It is often argued that' needs a subject. P starts with the plural verb 'are' and speaks of what is 'not the result of innate talent alone', so its subject is R, 'extraordinary achievements'. S, 'sustained effort and deliberate practice', is also a noun phrase, but effort is what produces the achievements, not what is being explained. 'Not ... but rather' joins P to Q, and Q ends in 'the product of', which S completes. The order is R P Q S. Matches option C: RPQS.",
    hint: "After 'It is often argued that' you need a subject. Two parts are noun phrases, so ask which one is the result and which one is the cause. Then join the 'not ... but rather' pair, and see what 'product of' needs next.",
    verdict: "solution_rewritten",
    note: "R and S are both noun phrases; the solution and hint now say why the meaning picks R.",
  },
  cc595ad5: {
    solution:
      "'The number of books' is singular, so 'is' is right. But the subject is a number, and a number is small or large, not less. Part (c) should be 'is small', or 'is smaller' in a comparison: 'The number of books in our library is small.' Matches option C: is less.",
    hint: "Check the verb after 'the number of' first. Then ask which word describes a number: can a number be 'less', or is it small or large?",
    verdict: "solution_rewritten",
    note: "The correction 'the number is fewer' was wrong. It is 'small' or 'smaller'; hint changed to match.",
  },
  "948299ed": {
    solution:
      "'Honest' starts with a vowel sound because the 'h' is silent, so it takes 'an': 'an honest livelihood'. The error is in part (b). Part (c) would also read better as 'a basic right', but 'a honest' is the clear mistake the question tests. Matches option B: and pursue a honest livelihood.",
    verdict: "solution_rewritten",
    note: `The NDA 2 2022 booklet prints 'as basic right'. ${PRINT} The solution now mentions part (c) too.`,
  },
  "053eabe0": {
    options: {
      A: "No other mountain range is taller than the Himalayas.",
      B: "No other mountain range is tall than the Himalayas.",
      C: "No other mountain ranges taller than the Himalayas.",
      D: "No other mountain range is taller then the Himalayas.",
    },
    solution:
      "A comparison needs the comparative form with 'than': 'taller than'. Option B has 'tall than', option C has no verb, and option D has 'then' in place of 'than'. Matches option A: No other mountain range is taller than the Himalayas.",
    verdict: "stem_fixed",
    note: "Practice question reworded to 'mountain range', since the Himalayas are a range.",
  },
  "18b1b7d3": {
    textEdits: [["close relationship (b)", "a close relationship (b)"]],
    options: { B: "a close relationship" },
    solution:
      "'Between' is used for two things and 'among' for more than two. Only two countries are involved, so part (c) should be 'between the two countries'. Corrected sentence: The main purpose of the visit is to develop a close relationship between the two countries. Matches option C: among the two countries.",
    verdict: "stem_fixed",
    note: "Added the missing 'a' to part (b), so the sentence has only one error.",
  },
  "61aa3b7f": {
    options: { B: "possessive adjective", C: "adverb", D: "conjunction" },
    solution:
      "'Their' stands before the noun 'victory' and says whose victory it was, so it is a possessive adjective. A possessive pronoun, 'theirs', stands alone in place of a noun. Matches option B: possessive adjective.",
    verdict: "stem_fixed",
    note: "'Their' before a noun is a possessive adjective. Options changed so both 'their' questions agree.",
  },
  c42a50e4: {
    textEdits: [["Taj Mahal is one of", "The Taj Mahal is one of"]],
    solution:
      "'Greatest' is a superlative, and a superlative takes 'the': 'one of the greatest wonders of the world'. Matches option C: the.",
    verdict: "stem_fixed",
    note: "The stem now starts 'The Taj Mahal'.",
  },
  // ---- Geography
  b122a3e3: {
    options: { A: "The air is heated from below by the Earth's surface" },
    solution:
      "Sunlight mostly passes through the air and warms the ground, and the ground then warms the air above it. So air is warmest near the surface and cooler higher up. Absorption of ultraviolet radiation warms the stratosphere, not the troposphere, and the extra distance from the Sun is far too small to matter. Matches option A: The air is heated from below by the Earth's surface.",
    verdict: "stem_fixed",
    note: "Option A changed from 'Decrease in pressure' to the real reason: the air is heated from below.",
  },
  "84afdb0b": {
    text: "The temperature in the troposphere falls by about 6 degrees Celsius for every kilometre of height. This is a fall of 1 degree Celsius for about every",
    solution:
      "A fall of 6 degrees over 1000 m is a fall of 1 degree over \\(1000 \\div 6 \\approx 167\\) m, and the nearest option is 166 m. Many books give the normal lapse rate as 1 degree for every 165 m. NCERT gives 6.5 degrees for every 1000 m, which is 1 degree for about 154 m. Matches option C: 166 m.",
    verdict: "stem_fixed",
    note: "Books differ (1 degree per 165 m, or 6.5 degrees per km), so the stem now gives the rate to use.",
  },
  "0e3293cf": {
    solution:
      "The Peru-Chile Trench, also called the Atacama Trench, runs along the west coast of South America for about 5,900 km, which makes it the longest. The Mariana Trench is the deepest, at about 11 km, but it is only about 2,550 km long. Matches option B: Peru, Chile.",
    verdict: "solution_rewritten",
    note: "The solution called the Mariana the longest trench; it is the deepest.",
  },
  b08388f2: {
    text: "Air pressure is compared between places after it is reduced to sea level. On this basis, which one of the following places in India is likely to have the highest pressure in winter, because of its very cold air?",
    solution:
      "Cold air is dense and sinks, which gives high pressure. Leh is by far the coldest of the four places in winter, so its pressure reduced to sea level is the highest. The pressure actually measured at Leh is low, because pressure falls with height. Matches option B: Leh.",
    verdict: "stem_fixed",
    note: "Height lowers pressure, so the stem no longer gives altitude as the reason.",
  },
  d3936cb8: {
    solution:
      "Statement 1 is correct: iron oxide gives laterite its red colour. Statement 2 is wrong: heavy rain washes out nitrogen, phosphate and calcium, so laterite is poor in nitrogen, though potash is in excess. Statement 3 is wrong: laterite forms where it is hot and very wet, as in Kerala, Karnataka, Tamil Nadu, Odisha and Meghalaya, not in dry Rajasthan. Statement 4 is correct: tapioca and cashew grow well on it. So 1 and 4 are correct. Matches option C: 1 and 4.",
    verdict: "solution_rewritten",
    note: "NCERT Class 11 says potash is in excess in laterite soil. Statement 2 still fails on nitrogen.",
  },
  "55364d61": {
    solution:
      "Himachal Pradesh touches Tibet (China) in its Kinnaur and Lahaul and Spiti districts. The other Indian states and union territories on this border are Ladakh, Uttarakhand, Sikkim and Arunachal Pradesh. Assam, Andhra Pradesh and Rajasthan do not touch China. Matches option D: Himachal Pradesh.",
    verdict: "solution_rewritten",
    note: "The Shyok river is in Ladakh. The solution now names Kinnaur and Lahaul and Spiti.",
  },
  "351c3a81": {
    solution:
      "Uttar Pradesh touches eight states: Uttarakhand, Himachal Pradesh, Haryana, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand and Bihar. It also touches Delhi, a union territory, and has an international border with Nepal. Madhya Pradesh touches five states, Maharashtra six and Bihar three. Matches option C: Uttar Pradesh.",
    verdict: "solution_rewritten",
    note: "Corrected to eight states and Delhi.",
  },
  "85372aae": {
    solution:
      "The South Eastern Railway has its headquarters at Garden Reach, Kolkata. Bilaspur is the headquarters of the South East Central Railway, Secunderabad of the South Central Railway, and Bhubaneswar of the East Coast Railway. Matches option C: Kolkata.",
    verdict: "solution_rewritten",
    note: "Bilaspur belongs to the South East Central Railway; the South Eastern Railway is at Kolkata.",
  },
  "3b13aa96": {
    text: "Around which latitude do the calm belts called the 'horse latitudes' lie?",
    solution:
      "The horse latitudes are the subtropical high pressure belts at about 30 degrees north and south. Air sinks there, so winds are light and the sky is mostly clear. The calm belt near the equator is called the doldrums. Matches option B: \\(30^\\circ\\).",
    verdict: "stem_fixed",
    note: "Both the equator and 30 degrees have calm belts, so the stem now names the horse latitudes.",
  },
  e032eadf: {
    text: "Hurricanes are very strong tropical cyclones originating in:",
    solution:
      "Tropical cyclones have different names in different seas. In the Caribbean Sea and the Atlantic they are called hurricanes, in the China Sea typhoons, and in the Arabian Sea and the Bay of Bengal simply cyclones. The Black Sea does not have them. A tornado is different: it is a small, violent, funnel-shaped storm over land. Matches option A: Caribbean Sea.",
    verdict: "stem_fixed",
    note: "The stem said tornadoes; it means hurricanes.",
  },
  b05c6955: {
    solution:
      "Match each mineral with a state known for it. Manganese goes with Odisha, A-4. Gypsum goes with Rajasthan, which produces most of India's gypsum, B-3. Limestone goes with Karnataka, C-2. Magnesite goes with Uttarakhand (Almora and Pithoragarh), D-1. Ranks change from year to year, and Madhya Pradesh is often first for manganese, but only this set of pairs is offered. Matches option D: 4  3  2  1.",
    hindi:
      "हर खनिज को उसके लिए जाने जाने वाले राज्य से मिलाएँ। मैंगनीज़ ओडिशा से: A-4। जिप्सम राजस्थान से, जहाँ भारत के अधिकांश जिप्सम का उत्पादन होता है: B-3। चूनापत्थर कर्नाटक से: C-2। मैग्नेसाइट उत्तराखंड (अल्मोड़ा, पिथौरागढ़) से: D-1। राज्यों का क्रम हर साल बदलता है और मैंगनीज़ में अक्सर मध्य प्रदेश पहले स्थान पर रहता है, पर विकल्पों में यही मेल दिया गया है।\nसही विकल्प: D।",
    verdict: "solution_rewritten",
    note: `The solution now says the ranks change by year. ${PRINT}`,
  },
  "12f9e910": {
    text: "Which of the following states and union territories of India have a common border with Pakistan?\nI. Jammu and Kashmir\nII. Himachal Pradesh\nIII. Punjab\nIV. Gujarat\nV. Rajasthan",
    solution:
      "Jammu and Kashmir, Punjab, Rajasthan and Gujarat touch Pakistan. Jammu and Kashmir has been a union territory since 2019, and the union territory of Ladakh also lies on this border. Himachal Pradesh does not touch Pakistan. Matches option D: I, III, IV, V.",
    verdict: "stem_fixed",
    note: "The stem now says 'states and union territories'.",
  },
  "271645f7": {
    textEdits: [
      ["A. Coral island", "A. Sandbar at a river mouth (now under water)"],
      ["D. Continental island", "D. Peaks of a mountain range under the sea"],
    ],
    solution:
      "New Moore Island was a low sandbar at the mouth of the Hariabhanga river in the Bay of Bengal and is now under water, A-2. The Lakshadweep islands are coral atolls, B-1. Barren Island is India's only active volcano, C-4. The Andaman and Nicobar Islands are the peaks of a mountain range under the sea, D-3. Matches option B: A-2, B-1, C-4, D-3.",
    verdict: "stem_fixed",
    note: "New Moore was a sandbar, not a coral island. List I now describes it, and the Andaman and Nicobar Islands, correctly.",
  },
  c64c4c8d: {
    options: { A: "Puducherry", C: "Dadra and Nagar Haveli and Daman and Diu" },
    solution:
      "Lakshadweep has a land area of only about 32 square km, the smallest of all union territories. Chandigarh has about 114 square km, Puducherry about 490, and Dadra and Nagar Haveli and Daman and Diu about 603. Matches option D: Lakshadweep.",
    verdict: "stem_fixed",
    note: "Options updated: Dadra and Nagar Haveli and Daman and Diu have been one union territory since 26 January 2020.",
  },
  "439bdb89": {
    options: { D: "Dadra and Nagar Haveli and Daman and Diu" },
    solution:
      "The length of the coast settles it. Puducherry has a coastline of about 45 km, spread over its four parts: Puducherry, Karaikal, Mahe and Yanam. It also has a large farming population. Lakshadweep (about 132 km) and the Andaman and Nicobar Islands (about 1,900 km) have far longer coasts, and the coast at Daman and at Diu is shorter. Matches option B: Puducherry.",
    verdict: "stem_fixed",
    note: "Option D updated to the merged union territory.",
  },
  "736cdf27": {
    solution:
      "Nine states have a sea coast. On the west are Gujarat, Maharashtra, Goa, Karnataka and Kerala, and on the east are Tamil Nadu, Andhra Pradesh, Odisha and West Bengal. Puducherry, Dadra and Nagar Haveli and Daman and Diu, Lakshadweep, and the Andaman and Nicobar Islands also have coasts, but they are union territories. Matches option C: 9.",
    verdict: "solution_rewritten",
    note: "Solution updated to the merged union territory.",
  },
  "71b784cf": {
    solution:
      "The Jamshedpur (Tata) steel plant stands where the Subarnarekha and Kharkai rivers meet, not the Damodar and Barakar, so statement (b) is not correct. Statement (c) is loosely worded, since Salem is some distance from the Kaveri, but (b) is plainly false. Matches option B: Jamshedpur steel plant is located on the confluence of Damodar and Barakar.",
    hindi:
      "जमशेदपुर का टाटा इस्पात संयंत्र सुवर्णरेखा और खरकई नदियों के संगम पर है, दामोदर और बराकर के संगम पर नहीं। इसलिए कथन (b) सही नहीं है। कथन (c) की भाषा भी ढीली है, क्योंकि सेलम कावेरी से कुछ दूर है, पर (b) साफ़ तौर पर गलत है।\nसही विकल्प: B।",
    verdict: "solution_rewritten",
    note: `The solution now says option C is loose too. ${PRINT}`,
  },
  "8c22028c": {
    textEdits: [["How many of the statements given above are correct?", "Which of the statements given above is/are correct?"]],
    options: { A: "1 only", B: "1 and 3 only", C: "1, 2 and 3" },
    solution:
      "Statement 1 is correct: a young soil has changed little, so it still resembles its parent rock. Statement 2 is wrong: heat and heavy rain cause deep weathering, so soils in the hot, wet tropics have deep profiles. Statement 3 is correct: in cold subarctic regions dead plant matter decays slowly, so humus builds up. Matches option B: 1 and 3 only.",
    verdict: "stem_fixed",
    note: "The stem now asks 'Which of the statements', to suit the options.",
  },
  e2fea558: {
    text: "High above the ground, the Coriolis force balances the pressure gradient force and the wind blows parallel to the isobars. This wind is called",
    options: { A: "geostrophic wind" },
    solution:
      "A wind that blows parallel to the isobars, because the Coriolis force balances the pressure gradient force, is a geostrophic wind. It is found high up, where there is almost no friction. The turning of winds by the Earth's rotation is the Coriolis effect. Polar winds, westerlies and trade winds are the planetary winds near the surface. Matches option A: geostrophic wind.",
    verdict: "stem_fixed",
    note: "The stem described the Coriolis effect, not the geostrophic wind. Stem and spelling corrected.",
  },
  cbd856b6: {
    solution:
      "GPS is used by everyone: phones, cars, ships and aircraft use it as well as the military, so statement (d) is not correct. Statement (b) is accepted here, though the exact term is trilateration: a receiver finds its position from its distances to several satellites, not from angles. Matches option D: It provides information exclusively for military operations.",
    hindi:
      "GPS का उपयोग केवल सेना नहीं, सभी करते हैं: फ़ोन, गाड़ियाँ, जहाज़ और विमान। इसलिए कथन (d) सही नहीं है। कथन (b) यहाँ मान्य है, पर सटीक शब्द ट्राइलेटरेशन है: रिसीवर अपनी स्थिति कोणों से नहीं, कई उपग्रहों से अपनी दूरियों से निकालता है।\nसही विकल्प: D।",
    verdict: "solution_rewritten",
    note: `The solution now gives the exact term, trilateration. ${PRINT}`,
  },
  // ---- History
  "7f845ce8": {
    solution:
      "The English East India Company got the site at Madras (now Chennai) in 1639 and built Fort St. George there; the fort was finished in 1644. Fort William is in Calcutta. Matches option B: Fort St. George.",
    hindi:
      "ईस्ट इंडिया कंपनी को मद्रास (अब चेन्नई) की ज़मीन 1639 में मिली और उसने वहाँ फोर्ट सेंट जॉर्ज बनाया, जो 1644 में पूरा हुआ। फोर्ट विलियम कलकत्ता में है।\nसही विकल्प: B।",
    verdict: "solution_rewritten",
    note: "Settlement 1639, fort finished 1644.",
  },
  "7afcfd74": {
    solution:
      "Copernicus put the Sun at the centre, with the Earth and the other planets moving around it, in his book of 1543. The later work of Kepler, Galileo and Newton gave the proof, but the idea is credited to Copernicus. Matches option A: Copernicus.",
    hindi:
      "कॉपरनिकस ने 1543 की अपनी पुस्तक में सूर्य को केंद्र में रखा, जिसके चारों ओर पृथ्वी और अन्य ग्रह घूमते हैं। इसका प्रमाण बाद में केप्लर, गैलीलियो और न्यूटन के काम से मिला, पर इस विचार का श्रेय कॉपरनिकस को दिया जाता है।\nसही विकल्प: A।",
    verdict: "solution_rewritten",
    note: "Copernicus proposed the model; the proof came later.",
  },
  c889ca87: {
    textEdits: [["1. In this war the Nizam", "1. When this war began, the Nizam"]],
    solution:
      "Statement 1 is correct: the war (1767-69) began with the English, the Nizam and the Marathas allied against Haidar Ali. The alliance did not last. Haidar bought off the Marathas, and the Nizam changed sides for a time. Statement 2 is correct: Haidar reached the gates of Madras, and the Treaty of Madras (April 1769) returned prisoners and conquered areas. The English also promised to help him if he was attacked. Matches option C: Both (1) and (2).",
    verdict: "stem_fixed",
    note: "Statement 1 now says 'When this war began', since the Nizam later changed sides.",
  },
  c743c4d9: {
    text: "Who was the Mughal emperor at the time of the Third Battle of Panipat (1761), fought against Ahmad Shah Abdali?",
    options: { C: "Muhammad Shah" },
    solution:
      "Shah Alam II, who became emperor in 1759, was the Mughal emperor when Abdali defeated the Marathas at Panipat in January 1761. Abdali's first invasion, in 1748, came in the reign of Muhammad Shah. Bahadur Shah I died in 1712, and Bahadur Shah II was the last Mughal emperor, removed after 1857. Matches option D: Shah Alam-II.",
    verdict: "stem_fixed",
    note: "Abdali invaded several times, so the stem now names Panipat 1761. Option C was the same person as option A and is now Muhammad Shah.",
  },
  "6d621084": {
    textEdits: [
      ["1. Religious Disabilities Act, 1856 which protected", "1. The Caste Disabilities Removal Act, 1850, which protected"],
      ["ordered all sepoys to be ready", "ordered all new recruits to be ready"],
    ],
    solution:
      "Both were causes. The Act of 1850 let a convert from Hinduism keep the right to inherit family property, and many people saw it as help for missionaries. The Act of 1856 made every new recruit of the Bengal Army agree to serve overseas if ordered, and many high-caste sepoys believed that crossing the sea would cost them their caste. Matches option C: Both (1) and (2).",
    verdict: "stem_fixed",
    note: "The Act is the Caste Disabilities Removal Act of 1850, and the 1856 Act applied to new recruits. Both statements corrected.",
  },
  c321cd57: {
    textEdits: [["2. She was the leader of the 1857 revolt in Lucknow, Agra, and Awadh.", "2. She was the leader of the 1857 revolt in Lucknow, the capital of Awadh."]],
    solution:
      "Both are correct. Begum Hazrat Mahal, a wife of Nawab Wajid Ali Shah, led the revolt at Lucknow and put her young son Birjis Qadr on the throne of Awadh. She worked with Nana Saheb and the Maulavi of Faizabad (Ahmadullah Shah). She later went to Nepal and died in Kathmandu. Matches option C: Both (1) and (2).",
    verdict: "stem_fixed",
    note: "Agra removed: she led the revolt at Lucknow, in Awadh.",
  },
  a18f7ce7: {
    textEdits: [
      ["Match the following on the basis of the end of lives of the following revolutionaries.", "Match each revolutionary with what happened to him or her."],
      ["1. During life imprisonment", "1. Sentenced to transportation for life"],
      ["2. Hunger strike", "2. Died on hunger strike"],
      ["3. During encounter", "3. Died in a gunfight with the police"],
    ],
    solution:
      "Jatin Das died in Lahore jail in 1929 after a hunger strike of 63 days, A-2. Chandrashekhar Azad died in a gunfight with the police at Alfred Park, Allahabad, in 1931, B-3. Bhagat Singh was hanged in 1931, C-4. Kalpana Datt was sentenced to transportation for life in the Chittagong armoury raid case; she was released in 1939 and lived until 1995, D-1. Matches option B: A-2, B-3, C-4, D-1.",
    verdict: "stem_fixed",
    note: "Kalpana Datt did not die in prison. The list now says what happened to each person.",
  },
  "21fdc62d": {
    textEdits: [["(B) It was taken in the form of forced labour, and kadamai, or land revenue.", "(B) It was taken in the form of forced labour."]],
    solution:
      "Vetti is the tax named most often in the inscriptions of the Cholas, so (A) is correct. It was taken not in cash but as forced labour, so (B) is correct and (C) is wrong. Kadamai, or land revenue, was a separate tax. Matches option A: Both (A) and (B).",
    verdict: "stem_fixed",
    note: "Kadamai (land revenue) was a separate tax, so it is out of statement B.",
  },
  "310ccf50": {
    text: "Who invaded India in 1398 AD, during the reign of Nasiruddin Mahmud Tughlaq?",
    solution:
      "Timur (Taimur Lang) invaded India in 1398, in the reign of Nasiruddin Mahmud Tughlaq, and sacked Delhi. Alexander came much earlier, in 326 BC. Matches option A: Taimur Lang.",
    verdict: "stem_fixed",
    note: "The Sultan's name corrected to Nasiruddin Mahmud Tughlaq.",
  },
  // ---- Polity
  "0e06b12f": {
    solution:
      "Statement 1 is correct: Sachchidananda Sinha was the temporary chairman when the Constituent Assembly first met on 9 December 1946. Rajendra Prasad was elected its President two days later. Statement 2 is wrong: the symbol (seal) of the Constituent Assembly was the elephant, not the tiger. Matches option A: (1) only.",
    verdict: "solution_rewritten",
    note: "The Assembly's symbol was the elephant.",
  },
  "433a792a": {
    solution:
      "Delhi and Puducherry elect members to the Rajya Sabha because they have legislative assemblies. Lakshadweep and Chandigarh have no assembly and no seats there. Jammu and Kashmir, a union territory since 2019, also has Rajya Sabha seats, but it is not in this list. Matches option D: I and II.",
    verdict: "solution_rewritten",
    note: "Jammu and Kashmir added to the solution.",
  },
  "36f6ff0f": {
    solution:
      "Article 68 says that a vacancy in the office of Vice-President caused by death, resignation or removal is filled by an election held 'as soon as possible'. It gives no fixed time limit. The six-month limit in Article 62 is for the President. Matches option D: must be filled within reasonable time, as there is no time limit prescribed in the Constitution.",
    verdict: "solution_rewritten",
    note: "The solution quoted the rule for the President. Article 68(2) is the one for the Vice-President.",
  },
  c6707465: {
    solution:
      "Article 51, a Directive Principle of State Policy, asks the State to promote international peace and security. The Preamble and the Fundamental Duties do not mention it, and the Ninth Schedule lists laws protected from challenge in the courts. Matches option B: Directive Principles of State Policy.",
    verdict: "solution_rewritten",
    note: "It is Article 51; the Preamble does not mention international peace.",
  },
  d525b25c: {
    solution:
      "Rajasthan has only one House, the Legislative Assembly. Six states have two Houses, an Assembly and a Legislative Council: Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana and Uttar Pradesh. Jammu and Kashmir lost its Council when it became a union territory in 2019. Matches option C: Rajasthan.",
    verdict: "solution_rewritten",
    note: "List corrected to the six states with two Houses.",
  },
  c84e74c8: {
    text: "How many states in India had a bicameral legislature in 2024?",
    solution:
      "Six states had two Houses, a Legislative Assembly and a Legislative Council: Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana and Uttar Pradesh. The number was seven until 2019, when Jammu and Kashmir became a union territory and its Council was abolished. Matches option D: Six.",
    verdict: "stem_fixed",
    note: "The stem now gives a year, and the solution (which was about another topic) is rewritten.",
  },
  "8bc0a283": {
    solution:
      "Under Article 352(3), the President can declare a national emergency only after the decision of the Union Cabinet is sent to him in writing. The grounds are war, external aggression or armed rebellion. The 44th Amendment (1978) added the written advice and replaced 'internal disturbance' with 'armed rebellion'. Articles 356 and 360 do not ask for a written Cabinet decision. Matches option A: Emergency due to war, external aggression or armed rebellion.",
    verdict: "solution_rewritten",
    note: "Ground corrected to 'armed rebellion' (44th Amendment).",
  },
  f3fec6fe: {
    solution:
      "Article 124(1) lets Parliament fix the number of Supreme Court judges by an ordinary law, and Parliament has raised it several times by amending the Supreme Court (Number of Judges) Act, 1956. No constitutional amendment and no approval by the states is needed. Matches option B: By a Parliamentary Act.",
    verdict: "solution_rewritten",
    note: "No approval by the states is needed; an ordinary law is enough.",
  },
  b0a9cc79: {
    solution:
      "Article 124 of the Constitution says 'There shall be a Supreme Court of India', and the Court came into being with the Constitution on 26 January 1950. It replaced the Federal Court, which was set up under the Government of India Act, 1935. The older Supreme Court at Calcutta (1774) was a different court, set up under the Regulating Act of 1773. Matches option A: by the Constitution.",
    verdict: "solution_rewritten",
    note: "Corrected to the Regulating Act of 1773 and the Calcutta court of 1774.",
  },
  "7e6e9bc3": {
    text: "The power to extend the jurisdiction of a High Court to a Union Territory, or to exclude a Union Territory from it, rests with:",
    solution:
      "Article 230 gives Parliament the power to extend the jurisdiction of a High Court to a Union Territory, or to exclude it from one. For example, the Kerala High Court also covers Lakshadweep. Matches option B: the Parliament.",
    verdict: "stem_fixed",
    note: "A state legislature also has some power over High Court jurisdiction (State List, entry 65), so the stem now asks about Article 230 only.",
  },
  ff328ff5: {
    solution:
      "Article 75(2) says ministers hold office during the pleasure of the President, so each minister is individually responsible to the President. In practice the President acts on the Prime Minister's advice. The whole Council of Ministers is collectively responsible to the Lok Sabha under Article 75(3). Matches option A: the President.",
    verdict: "solution_rewritten",
    note: "The solution said the Prime Minister; Article 75(2) says the President.",
  },
  "4cd00266": {
    solution:
      "Panchsheel, the five principles of peaceful coexistence, was first set out in the agreement between India and China on trade with Tibet, signed in Beijing on 29 April 1954 by N. Raghavan for India and Chang Han-fu for China. The five principles are respect for each other's territory and sovereignty, non-aggression, non-interference, equality and mutual benefit, and peaceful coexistence. Matches option C: India and China.",
    verdict: "solution_rewritten",
    note: "Signed by N. Raghavan and Chang Han-fu, not by the two Prime Ministers.",
  },
  "2134518b": {
    textEdits: [["3. In Kesavanand Bharati case, the Preamble was considered the basic structure of the Constitution.", "3. In the Kesavananda Bharati case, the Supreme Court held that the Preamble is a part of the Constitution."]],
    solution:
      "Statement 1 is wrong: the 42nd Amendment (1976) added 'socialist', 'secular' and 'integrity', while 'democratic' was there from the start. Statement 2 is correct: liberty of thought, expression, belief, faith and worship. Statement 3 is correct: in 1973 the Court held that the Preamble is a part of the Constitution. Statement 4 is correct: social, economic and political justice is traced to the Russian Revolution, and liberty, equality and fraternity to the French Revolution. Matches option B: 2, 3 & 4.",
    verdict: "stem_fixed",
    note: "Statement 3 now says what the Court held. Statement 4 is how standard books put it, so it stays.",
  },
  "8b12fe38": {
    options: { B: "he is taken to have vacated his seat on the date he enters upon his office as President." },
    solution:
      "Article 59(1) says the President cannot be a member of Parliament or of a State Legislature. If a member is elected President, the seat is taken to be vacated on the date he enters upon his office as President. He need not resign before the election. Matches option B: he is taken to have vacated his seat on the date he enters upon his office as President.",
    verdict: "stem_fixed",
    note: "Option B now follows Article 59(1): the seat goes on the day he takes office, not on election.",
  },
  "44324a99": {
    text: "Article 14 of the Indian Constitution guarantees to every person in India:",
    solution:
      "Article 14 says the State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India. It gives both, and to every person, not only to citizens. Equality before law means nobody is above the law. Equal protection means people in the same situation are treated alike. Matches option D: Equality before law and equal protection of the laws.",
    verdict: "stem_fixed",
    note: "Article 14 covers every person, not only citizens.",
  },
  "0d9b7e7a": {
    options: { A: "Emergency due to war, external aggression or armed rebellion" },
    solution:
      "The President acts on the advice of the Council of Ministers in all three cases: a national emergency (Article 352, where the Cabinet must advise in writing), President's rule in a state (Article 356) and a financial emergency (Article 360). He cannot declare any of them on his own. Matches option D: None of the above.",
    verdict: "stem_fixed",
    note: "Option A updated to the wording in force since the 44th Amendment (1978).",
  },
  "76603ffe": {
    text: "Who appoints the Lieutenant Governor of the Union Territory of Jammu and Kashmir?",
    options: { A: "Chief Minister of the Union Territory" },
    solution:
      "A union territory is run by the President through an administrator whom the President appoints (Article 239). In Jammu and Kashmir, a union territory since 31 October 2019, the administrator is called the Lieutenant Governor. Matches option C: President.",
    verdict: "stem_fixed",
    note: "Jammu and Kashmir has a Lieutenant Governor since 2019. Stem and solution updated.",
  },
  "175dc3ea": {
    textEdits: [["features of a monarchy", "features of an absolute monarchy"]],
    solution:
      "In an absolute monarchy one ruler holds supreme power, the throne usually passes down the family, and the ruler does not answer to the people. All three are correct. In a constitutional monarchy, such as the United Kingdom, an elected government holds the real power. Matches option D: 1, 2, and 3.",
    verdict: "stem_fixed",
    note: "All three hold only for an absolute monarchy, so the stem says so.",
  },
  "05a3b2f0": {
    solution:
      "The 52nd Amendment (1985) added the Tenth Schedule on disqualification for defection, A-4. The 73rd Amendment (1992) gave Panchayati Raj constitutional status, B-3. The 61st Amendment (1988) lowered the voting age from 21 to 18, C-1. The 86th Amendment added Article 21A, the right to education, D-2. The paper prints 2006 for the 86th Amendment, but it is of 2002. Matches option B: 4  3  1  2.",
    hindi:
      "52वें संशोधन (1985) ने दल-बदल पर अयोग्यता की दसवीं अनुसूची जोड़ी: A-4। 73वें संशोधन (1992) ने पंचायती राज को संवैधानिक दर्जा दिया: B-3। 61वें संशोधन (1988) ने मतदान की आयु 21 से घटाकर 18 वर्ष की: C-1। 86वें संशोधन ने अनुच्छेद 21A, शिक्षा का अधिकार, जोड़ा: D-2। प्रश्न-पत्र में 86वें संशोधन का वर्ष 2006 छपा है, पर वह 2002 का है।\nसही विकल्प: B।",
    verdict: "solution_rewritten",
    note: `The NDA 1 2017 booklet itself prints 2006. ${PRINT} The solution points out that the year is 2002.`,
  },
  "3ea5a076": {
    text: "The number of seats in the Vidhan Sabha of a state is:",
    options: {
      A: "not more than 552 and not less than 60",
      B: "not more than 500 and not less than 60, with exceptions for some small states",
      C: "not more than 600 and not less than 500",
      D: "decided by each Vidhan Sabha for itself",
    },
    solution:
      "Article 170 says a Legislative Assembly (Vidhan Sabha) has not more than 500 and not less than 60 members. A few small states are allowed fewer: Sikkim has 32, and Goa and Mizoram have 40 each. Matches option B: not more than 500 and not less than 60, with exceptions for some small states.",
    verdict: "stem_fixed",
    note: "Garbled option B rewritten, and option A changed because it gave the same limits as B.",
  },
};

/** Row stays as it is. */
export const KEEPS: Record<string, string> = {
  "2625699f": `Key A stands: it is the only grammatical option. ${PRINT}`,
  c91d9d68: "Correct as it is: 'their' before a noun is a possessive adjective. The other question (61aa3b7f) was changed to agree.",
  "9ce620b2": `Key A stands: Damin-i-Koh was marked out as the land of the Santhals. Option D is vaguer and does not name them. ${PRINT}`,
  "461714d7": `Key D stands: the Cabinet Mission's own words were 'a Union of India, embracing both British India and the States'. ${PRINT}`,
  "8771baff": "Nothing to fix: the answer and the solution are right. The slip was in a chat reply, not in this question.",
  e07be138: "Nothing to fix: the solution already counts 34 outcomes and gets 17/108.",
  "438c09fa": "Not about the question (the message asks for a subscription). Question checked: the answer is right.",
};

/** The sentence-improvement set of this mock carried the directions of its parts-of-speech set. */
export const SET_CONTEXT = {
  reported: "613540ca",
  setId: "f22e2d1c-ba11-54bb-b689-505ad0a32f27:S3",
  rows: 10,
  from: "find which part of speech the underlined word belongs to",
  to: "Each of the following sentences has a part underlined. Choose the option that improves the underlined part. If the sentence is already correct, choose 'No improvement'. Indicate your response on the Answer Sheet accordingly.",
  note: "The directions now ask for sentence improvement, on all 10 questions of the set.",
};

/** NDA 2 2018 Q41-45 rearrange the parts of one sentence. Q43 (bfe74abe) had no report. */
export const MOVES = {
  ids: ["3993742d", "8b311f0d", "8ff5dd3d", "9893b5c2", "bfe74abe"],
  unreported: ["bfe74abe"],
  from: "cdc77c56-4eb1-4aef-a437-55bd6537fddb", // Paragraph Sequencing (S1–S6)
  to: "85e69d96-5bda-4546-9db3-ecd8dde751b5", // Sentence Part Rearrangement (PQRS)
  note: "Moved to Sentence Part Rearrangement: the item rearranges the parts of one sentence.",
};

/** NDA 1 2018 GAT Q33: printed options restored. None of them is right, so grace in mocks (flawed.json). */
export const Q33 = {
  id: "68372a3f-76aa-4951-bd39-9091dacdb552",
  hash: "5656267e48a7104adaac48c04009c0c246e9ccdab255f00c0433e2cb3598be96",
  options: { A: "R S P Q", B: "P Q R S", C: "S R P Q", D: "Q R P S" } as Record<string, string>,
  key: "C",
  solution:
    "**Note:** None of the four printed options is fully right. The correct order is S P Q R. Option C is the only one that starts with S, so it is shown as the answer. In PYQ Vault mocks this question is awarded to every candidate.\n\nS1 says the Revolt broke out. S tells how: 'It began with a mutiny of the'. P completes that sentence: 'sepoys, or the Indian soldiers of the Company's army'. Q follows with 'but soon engulfed wide regions', and R ends it: 'and nearly swept away the British rule'. The nearest printed option starts with S. Matches option C: S R P Q.",
  note: "Printed options of the NDA 1 2018 booklet (RSPQ, PQRS, SRPQ, QRPS) restored; the row had SPQR, which is not printed. None is right, so the row carries a note and is grace in mocks.",
};
