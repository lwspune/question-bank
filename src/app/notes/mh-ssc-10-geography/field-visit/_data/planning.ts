import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_FV_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Purpose and Planning of a Field Visit",
  title: "Purpose and Planning of a Field Visit: Observe, Prepare, Stay Safe",
  oneLineDefinition:
    "A field visit is a planned trip to a place to observe it directly and note its relief, water bodies, vegetation, soil, agriculture and settlements, made with the right items and under the teachers' guidance.",
  whyItMatters:
    "Eleven questions, eight of them from board papers: an odd one out on the purpose of a visit (2020) and on the materials carried (2025), the fill in the blank 'field visit' (2024), and detailed answers on what a field visit is, the preparations, the precautions at a sea coast and its importance (2022, 2024, 2025 twice and 2026). A detailed answer is set in every board paper in this bank.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyfv-meaning",
      name: "What a field visit is and what we observe",
      intuition:
        "A textbook tells you that rainfall changes the crops. On a field visit you watch pulses give way to sugarcane and then to rice as you travel. The place itself becomes the lesson.",
      definition:
        "**The book's sample visit:** Rahul and his classmates travel with their teachers from **Naldurg in Osmanabad district to Alibag in Raigad district**, in a **special bus from State Transport**. They organise the visit **under their teachers' guidance** and watch how the **relief, soil, vegetation and human settlements** change on the way.\n\n" +
        "**The seven points to observe and note in the notebook** (the teacher names them at the start):\n" +
        "- relief\n" +
        "- water bodies\n" +
        "- vegetation\n" +
        "- soil\n" +
        "- agriculture\n" +
        "- human settlement\n" +
        "- settlement patterns\n\n" +
        "**Why we go:** the students compare the map in their hands with the land outside, see facts they learnt in class (linear settlements, basalt rock, sea waves at work) and learn the **application of geographical knowledge**. The book says the Naldurg to Alibag text is only a **sample**: board questions on field visits are asked **in general**, not on this one trip.\n\n" +
        "**The purpose is study:** geographical features, historical places such as forts, and the culture of the people (food stalls, markets). Enjoyment may come along, but it is not a purpose.",
      table: {
        columns: ["Point observed", "What the students saw in the book's visit"],
        rows: [
          { cells: ["Relief", "Undulating land with plains near Naldurg, a plain near Indapur (part of the Deccan Plateau), rugged hills at Sinhagad, the gentle east and steep west slopes of the Western Ghats at Rajmachi"] },
          { cells: ["Water bodies", "The backwaters of the Ujani dam on the river Bhima, the Khadakwasla reservoir, the Devtake (a sacred tank fed by a natural spring) on Sinhagad, the Arabian Sea"] },
          { cells: ["Vegetation", "Semi-arid thorny vegetation (bor, babool) and dry deciduous trees near Naldurg, anjan, banyan and peepal near Sinhagad, teak in the Ghats, vanrais and devrais"] },
          { cells: ["Agriculture", "Pulses (moog, urad) near Naldurg, sugarcane beyond Solapur because of irrigation, paddy near Sinhagad, rice near the coast, horticulture (coconut, betelnut, jackfruit, banana, spices) in the coastal plains"] },
          { cells: ["Human settlement", "Mud and wood houses (dhabyachi ghare) in villages, multi-storeyed brick houses and malls in Solapur city"] },
          { cells: ["Settlement patterns", "Linear settlements: houses in a straight line along the road"] },
          { cells: ["Purpose of the visit", "Study (geographical, historical, cultural), never entertainment"], pyqExampleId: "12df3aa5-4ed1-4faf-bfb9-2c8cbfef8a8d", noteAmber: "Board 2020 asked for the odd man out: entertainment." },
          { cells: ["Name of the activity", "Visiting a place to gain first hand information is a field visit"], pyqExampleId: "f4f11fef-57b7-4c73-ba41-2d4bd23b26f2", noteAmber: "Board 2024 asked this as a fill in the blank." },
        ],
      },
      pyqExampleId: "f4f11fef-57b7-4c73-ba41-2d4bd23b26f2",
      selfCheckExample: {
        prompt: "Near Naldurg the students saw bor and babool, but near Sinhagad they saw anjan, banyan and peepal. What does this change tell a geographer?",
        steps: [
          "Bor and babool are semi-arid thorny vegetation, so the Naldurg area gets little rain.",
          "The teacher says a change in the type of vegetation is an indicator of a change in the amount of rainfall.",
        ],
        answer: "The Sinhagad area gets more rainfall than the Naldurg area.",
      },
      practiceSet: [
        { prompt: "Name the seven points the students were asked to observe during the field visit.", answer: "Relief, water bodies, vegetation, soil, agriculture, human settlement and settlement patterns" },
        { prompt: "What are houses built in a straight line along a road called?", answer: "Linear settlements" },
        { prompt: "Why was sugarcane the main crop between Solapur and Pune, while pulses were grown near Naldurg?", answer: "Because irrigation facilities are available there" },
        { prompt: "State two ways in which a field visit helps a student of geography.", answer: "Any two: we see in reality what we learnt in class; we learn to observe and record; we compare the map with the land; we learn to apply geographical knowledge" },
      ],
      traps: [
        {
          title: "Entertainment is not a purpose",
          body: "In an odd man out on the purposes of a field visit, geographical, historical and cultural study stay in. **Entertainment** goes out: a field visit is planned for study, even if students enjoy it.",
        },
        {
          title: "Field visit, not census or tourism",
          body: "Gaining first hand information by visiting a place is a **field visit**. A census counts people, and health tourism is travel for treatment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyfv-preparations",
      name: "Preparations and the items to carry",
      intuition:
        "A visit that is not planned turns into a picnic. Deciding the route, the timetable, the questions and the kit in advance is what makes it a study.",
      definition:
        "**How the book's visit was planned:**\n" +
        "- The students **organised the visit under their teachers' guidance**.\n" +
        "- The **route** was fixed and drawn on a road map (Naldurg, Solapur, Indapur, Pune, Lonavala, Khopoli, Alibag).\n" +
        "- **Transport:** a special bus was engaged from State Transport.\n" +
        "- **Timetable:** Day 1 left at 06:00 hours, breakfast at Solapur, lunch near Sinhagad, night halt at Pune; Day 2 left at 07:00 hours for Alibag, with a night in lodges there.\n" +
        "- A **questionnaire was prepared in school** for the visit to the Talathi office.\n" +
        "- The teachers gave **clear instructions on precautions** before the visit to the sea coast.\n\n" +
        "**Items carried** besides personal luggage and **I-cards** (figure 1.2): a backpack, a water bottle, a notebook with pens, a first-aid box, a map of the area, binoculars, a camera, a cap and a compass. Before climbing Sinhagad they carried only the I-card, notebook, pen, binoculars, camera, cap, map and water bottle, and left the rest in the bus.\n\n" +
        "**In a detailed answer** on preparations, write the steps in order: aim and place, route and transport, timetable, the questionnaire, the items to carry, and the precautions.",
      table: {
        columns: ["Item", "Why it is carried"],
        rows: [
          { cells: ["Notebook and pen", "To note observations along the way against the seven points"], pyqExampleId: "a2e6f745-0d43-4305-be2d-5886ed8a563c", noteAmber: "Board 2025: the odd man out among questionnaire, camera, computer and note-book was the computer." },
          { cells: ["Map of the area", "To compare the topography outside with the map while travelling"] },
          { cells: ["Camera", "To click photographs of physical features, vegetation and structures"] },
          { cells: ["Binoculars", "To see distant features, as from the top of Sinhagad"] },
          { cells: ["Compass", "To find directions in the field"] },
          { cells: ["Questionnaire", "To collect information from people, as at the Talathi office"] },
          { cells: ["I-card, cap, water bottle, first-aid box", "For identity, protection from the sun, drinking water and small injuries"] },
        ],
      },
      pyqExampleId: "a2e6f745-0d43-4305-be2d-5886ed8a563c",
      selfCheckExample: {
        prompt: "Your class is going to a forest. Write the first four preparations in order.",
        steps: [
          "Fix the aim of the visit and the place to be visited, under the teachers' guidance.",
          "Plan the route and the transport, and draw the route on a map.",
          "Make a timetable for departure, meals and halts.",
          "Prepare a questionnaire in school before leaving.",
        ],
        answer: "Fix the aim and place, plan route and transport, make the timetable, prepare the questionnaire.",
      },
      practiceSet: [
        { prompt: "In the book's field visit, which vehicle was engaged for the journey?", answer: "A special bus from State Transport" },
        { prompt: "Why do students carry a map of the area on a field visit?", answer: "To compare the topography outside with the map as the journey goes on" },
        { prompt: "Name any four items the students carried besides personal luggage and I-cards.", answer: "Any four: backpack, water bottle, notebook with pens, first-aid box, map, binoculars, camera, cap, compass" },
        { prompt: "Where was the questionnaire for the Talathi office prepared?", answer: "In the school, before the visit" },
      ],
      traps: [
        {
          title: "A computer is not carried",
          body: "The items carried into the field are light: notebook, pen, map, camera, binoculars, compass, questionnaire. Bulky things such as a computer stay at home.",
        },
        {
          title: "Two-part questions need both parts",
          body: "\"What preparations would you make? Prepare a questionnaire\" is one question with two halves. Give the steps of preparation **and** a numbered questionnaire. An answer with only one half earns about half the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyfv-precautions",
      name: "Precautions during the visit",
      intuition:
        "A group of students far from school, near hills and the sea, must be kept safe and must leave each place as they found it. Precautions are part of the plan, not an afterthought.",
      definition:
        "**Precautions the book's visit shows:**\n" +
        "- Follow the **teachers' instructions**; the teachers gave clear instructions on precautions before going to the sea.\n" +
        "- Move in a **disciplined way**: at Indapur the students got down in a line and gathered around the teachers.\n" +
        "- Carry only what is needed when climbing; keep luggage and other items in the bus.\n" +
        "- At the sea coast, take into account the **timings of high and low tides**. The Kolaba (Alibag) fort stands a little away from the coast in the sea, on a wave-cut platform, so it can be visited only with the tide in mind.\n\n" +
        "**Litter:** collect wrappers, bottles and leftovers in a bag, keep it with you and put it in a dustbin at a halt. Do not throw anything at the beach, forts, waterfalls, devrais or forests you visit.",
      table: {
        columns: ["Where", "Precaution"],
        rows: [
          { cells: ["Sea coast and sea fort", "Find out the timings of high and low tides; stay with the group; follow the teachers' instructions"], pyqExampleId: "462c1d89-2abc-4cc7-82be-e004095b6c66", noteAmber: "Board 2024 asked what a field visit is and the precautions at a sea coast." },
          { cells: ["Getting off the bus", "Get down in a line and gather around the teachers"] },
          { cells: ["Climbing a hill fort", "Carry only the items needed; keep luggage in the bus"] },
          { cells: ["Litter on the way", "Collect it in a bag and put it in a dustbin at a halt"], pyqExampleId: "6de450c2-0752-41df-9f84-d3f74740b697" },
        ],
      },
      pyqExampleId: "462c1d89-2abc-4cc7-82be-e004095b6c66",
      selfCheckExample: {
        prompt: "Why must students know the tide timings before visiting a sea fort such as Kolaba?",
        steps: [
          "The Kolaba fort is a little away from the coast, in the sea, on a wave-cut platform.",
          "The way to it depends on the sea level, which changes with high and low tides.",
        ],
        answer: "So that they reach and leave the fort safely before the tide comes in.",
      },
      practiceSet: [
        { prompt: "Write two precautions to take continuously during a field visit.", answer: "Any two: follow the teachers' instructions; stay together in the group; move in a disciplined line; carry only needed items" },
        { prompt: "What should you do with food wrappers during a field visit?", answer: "Collect them in a bag and put them in a dustbin at a halt" },
      ],
      traps: [
        {
          title: "Name the tide, not just \"be careful\"",
          body: "For precautions at a sea coast, \"be careful near water\" earns little. Write the specific one: find out the timings of **high and low tides** before going to the beach or a sea fort.",
        },
      ],
    },
  ],
};
