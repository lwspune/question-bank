import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_CG_AWARENESS_NOTE: SubtopicNote = {
  subtopicName: "History, Civics and Everyday Awareness",
  title: "History, Civics and Everyday Awareness",
  oneLineDefinition:
    "Early civilisations and trade routes, road signs and number plates, designing a message for the people who will read it, and the odd facts of language and the web.",
  whyItMatters:
    "This page has 11 questions, from 2015 to 2026, 5 of them EASY, 5 MODERATE and 1 HARD. Several ask what a sign, poster or rule means for the person using it, which is a designer's question as much as a general knowledge one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucecg-history",
      name: "Early civilisations, trade routes and national leaders",
      intuition:
        "History statements in UCEED test a few well-known facts and catch an exaggeration: a number made too big, a place too far, a claim too sure.",
      definition:
        "- **Indus Valley (Harappan) Civilisation** (about 2600-1900 BCE): the largest of the early civilisations by area; planned cities on a grid with covered drains and baked bricks (Harappa, Mohenjo-daro, Dholavira, Lothal, a dockyard); its script is **still undeciphered**; there are **no palaces, royal tombs or images of kings**, so no clear sign of rulers. Its seals reached **Mesopotamia** and the Gulf. Its largest cities held perhaps 30,000 to 60,000 people.\n" +
        "- **Silk Route:** named for **Chinese** silk; really a **network of routes**, many of them rough caravan tracks, linking China, India, Central Asia, the Middle East and Europe. Trade grew sharply after Rome took Egypt in 30 BCE. **Buddhism** spread along it into Central Asia and China.\n" +
        "- **National leaders:** Jawaharlal Nehru, first Prime Minister; Sardar Patel, who united the princely states; Subhas Chandra Bose, the Indian National Army; Sarojini Naidu, first woman governor of a state.",
      table: {
        columns: ["Topic", "Fact to remember"],
        rows: [
          { cells: ["Indus cities", "Grid plans, drains, no palaces or kings"] },
          { cells: ["Indus script", "Still undeciphered"] },
          { cells: ["Indus seals abroad", "Mesopotamia and the Gulf"] },
          { cells: ["Silk Route", "Named for Chinese silk, a network of routes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A statement says Indus Valley seals have been found in ancient Greece. True or false?",
        steps: ["Indus seals have been found in Mesopotamia and the Gulf region, not in Greece."],
        answer: "False",
      },
      practiceSet: [
        { prompt: "Has the Indus script been deciphered?", answer: "No" },
        { prompt: "The Silk Route is named after silk from which country?", answer: "China" },
        { prompt: "Which Harappan site had a dockyard?", answer: "Lothal, in Gujarat" },
      ],
      pyqExampleId: "e0ea8dfb-96a4-44b7-a76d-14eacc73a6a6",
      traps: [
        {
          title: "Chinese silk, not Indian",
          body: "The Silk Route takes its name from Chinese silk. A statement crediting Indian silk is false.",
        },
        {
          title: "Not a single road",
          body: "The Silk Route was many routes, not one paved highway. Statements calling it a network are the true ones.",
        },
        {
          title: "Watch the big number",
          body: "Harappa and Mohenjo-daro were large for their time, but not cities of 100,000 people. An inflated figure makes a statement false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucecg-civic-signs",
      name: "Signs, plates and messages for real people",
      intuition:
        "A design is judged by whether the people it is for can use it. Road markings, number plates and public posters all follow codes; a message for a community must suit how those people live.",
      definition:
        "- **Centre line markings:** a **broken** line may be crossed to overtake when safe; a **solid** line must not be crossed; **double solid** lines must never be crossed. Markings control traffic; they are not decoration.\n" +
        "- **Number plates:** **white with black** letters, private; **yellow with black**, commercial (taxis, trucks); **green with white**, private electric; **green with yellow**, commercial electric; **black with yellow**, self-drive rental; **BH series**, private vehicles of people who move between states; an **upward arrow** marks a defence vehicle; **red**, a temporary registration; the **national emblem** on red, the President or a Governor.\n" +
        "- **Messages for a community:** low literacy rules out text-heavy booklets and websites; no electricity rules out phones and smart devices; **folk songs, folk theatre, radio (on batteries), camps and picture posters** reach such people.\n" +
        "- **Public posters:** check what each one actually shows, a distance, a mask, a gesture, before agreeing that it communicates everything.",
      table: {
        columns: ["Plate", "Meaning"],
        rows: [
          { cells: ["White, black letters", "Private"] },
          { cells: ["Yellow, black letters", "Commercial"] },
          { cells: ["Green, white letters", "Private electric"] },
          { cells: ["Green, yellow letters", "Commercial electric"] },
          { cells: ["Black, yellow letters", "Self-drive rental"] },
          { cells: ["Upward arrow", "Defence"] },
        ],
      },
      selfCheckExample: {
        prompt: "The road ahead has two solid yellow lines at the centre and a slow tractor in front. May you cross them to overtake?",
        steps: ["Double solid centre lines must never be crossed, whatever is ahead."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "What colour plate does a taxi carry?", answer: "Yellow with black letters" },
        { prompt: "May a broken centre line be crossed to overtake?", answer: "Yes, when it is safe" },
        { prompt: "Which plates are for people who move between states often?", answer: "BH (Bharat) series" },
      ],
      pyqExampleId: "735c39e7-3563-4b91-828c-9be452d6007b",
      traps: [
        {
          title: "Green is not always private",
          body: "Green plates are electric vehicles. White letters on green are private, yellow letters on green are commercial.",
        },
        {
          title: "Solid means stop",
          body: "A solid centre line never permits overtaking. An option saying it always does is false.",
        },
        {
          title: "Fit the medium to the people",
          body: "Apps and websites need literacy, power and a network. For a community without them, they are the wrong answer however modern they sound.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucecg-general",
      name: "Idioms, the web and cultural recognition",
      intuition:
        "A few general knowledge questions ask where a phrase comes from, what a web code means, or which cities have won an international title. Learn the origin of common phrases and the codes a designer meets.",
      definition:
        "- **Sports idioms:** *jump the gun* (athletics, a false start); *below par* (golf); *pole position* (motor racing, not pole vault); *back to square one* (board games); *saved by the bell* and *throw in the towel* (boxing); *stalemate* (chess); *touche* (fencing); *ball in his court* (tennis); *breaking one's duck* and *on the back foot* (cricket); *full court press* (basketball); *play it close to one's chest* (card games).\n" +
        "- **HTTP codes:** **200** OK; **301** moved permanently; **403** forbidden; **404** not found; **500** server error; **451** unavailable for legal reasons, named after Ray Bradbury's novel *Fahrenheit 451*, about burning books.\n" +
        "- **UNESCO Creative Cities** (fields such as film, music, crafts, gastronomy, literature, design): Jaipur (crafts), Chennai (music), Mumbai (film), Hyderabad (gastronomy), Srinagar (crafts).",
      table: {
        columns: ["Idiom", "Sport"],
        rows: [
          { cells: ["Jump the gun", "Athletics"] },
          { cells: ["Below par", "Golf"] },
          { cells: ["Pole position", "Motor racing"] },
          { cells: ["Stalemate", "Chess"] },
          { cells: ["Throw in the towel", "Boxing"] },
          { cells: ["Touche", "Fencing"] },
        ],
      },
      selfCheckExample: {
        prompt: "A website shows error 404 when you open a link. What does it mean?",
        steps: ["404 is the code for a page that was not found on the server."],
        answer: "The page was not found",
      },
      practiceSet: [
        { prompt: "Which sport does 'pole position' come from?", answer: "Motor racing" },
        { prompt: "Which HTTP code means forbidden?", answer: "403" },
        { prompt: "Which Indian city is a UNESCO Creative City of Film?", answer: "Mumbai" },
      ],
      pyqExampleId: "315d440d-e244-4dce-bac2-9b867c5d8cd5",
      traps: [
        {
          title: "Pole position is racing",
          body: "Pole position is the front spot on a race grid. It has nothing to do with pole vault.",
        },
        {
          title: "Square one is a board game",
          body: "Back to square one comes from board games such as snakes and ladders, not from a field sport.",
        },
      ],
    },
  ],
};
