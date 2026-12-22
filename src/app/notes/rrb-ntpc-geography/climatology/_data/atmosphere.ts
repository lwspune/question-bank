import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GCL_ATMOSPHERE_NOTE: SubtopicNote = {
  subtopicName: "Atmosphere, Pressure and Winds",
  title: "Air, Height and Winds",
  oneLineDefinition:
    "What the air is made of and which of its gases trap heat, why the air gets colder as you climb, and how pressure differences, the turning of the Earth and warm seas make winds and cyclones.",
  whyItMatters:
    "Five questions in the bank: one on greenhouse gases, one on why a hill town is cooler than a plains town, two on the planetary winds and the Coriolis force, and one on what a cyclone does to a coast.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgclat-gases",
      name: "The gases and layers of the air",
      intuition:
        "Almost all of the air is nitrogen and oxygen, and neither of them holds back heat. The warming of the Earth comes from a handful of gases present in tiny amounts, and the amounts of most of them keep going up because of what people burn, farm and make.",
      definition:
        "- **Greenhouse gases** let sunlight in but absorb the heat the ground gives off, and send part of it back down. The main ones whose share keeps rising are **carbon dioxide, methane and nitrous oxide**. Water vapour, ozone and the man-made CFCs and HFCs also trap heat.\n" +
        "- **Nitrogen, oxygen and argon** together make up over 99% of dry air and trap **no** heat. An answer that lists any of them as a greenhouse gas is wrong.\n" +
        "- **Troposphere**: the lowest layer, up to about **8 km at the poles and 18 km at the equator**. Nearly all **weather and clouds** are here, and the temperature falls as you go up.\n" +
        "- **Stratosphere**: up to about **50 km**. It holds the **ozone layer**, which absorbs the Sun's ultraviolet rays.\n" +
        "- **Mesosphere**: up to about **80 km**, the coldest layer. **Meteors burn up** here.\n" +
        "- **Thermosphere**, with the **ionosphere** inside it (about 80 to 400 km): it reflects **radio waves** back to Earth, and **auroras** glow here.\n" +
        "- **Exosphere**: the thin outermost layer, fading into space.",
      table: {
        columns: ["Gas", "Share of the air", "Traps heat", "Note"],
        rows: [
          { cells: ["Nitrogen", "About 78%", "No", "Most of the air"] },
          { cells: ["Oxygen", "About 21%", "No", "Needed for breathing and burning"] },
          { cells: ["Argon", "About 0.93%", "No", "An inert gas, third by share"] },
          { cells: ["Carbon dioxide", "About 0.04%", "Yes", "Rising with the burning of coal, oil and gas, and with forest loss"], pyqExampleId: "7e9a7924-e304-4cbc-aaa1-4abd69a29da2" },
          { cells: ["Methane", "A trace", "Yes", "From paddy fields, cattle and landfills"] },
          { cells: ["Nitrous oxide", "A trace", "Yes", "From nitrogen fertilisers"] },
          { cells: ["Water vapour", "0 to 4%, it varies", "Yes", "Most in warm, damp air near the ground"] },
          { cells: ["Ozone", "A trace", "Yes", "Mostly in the stratosphere, where it absorbs ultraviolet rays"] },
          { cells: ["CFCs and HFCs", "A trace", "Yes", "Made by people for fridges and air conditioners; CFCs also thin the ozone layer"] },
        ],
      },
      pyqExampleId: "7e9a7924-e304-4cbc-aaa1-4abd69a29da2",
      selfCheckExample: {
        prompt: "From this list, pick every gas that traps heat: argon, methane, oxygen, water vapour, nitrogen.",
        steps: [
          "Nitrogen, oxygen and argon make up nearly all of dry air and trap no heat, so strike them out.",
          "Methane and water vapour both absorb the heat given off by the ground, so both are greenhouse gases.",
        ],
        answer: "Methane and water vapour.",
      },
      practiceSet: [
        { prompt: "Which gas makes up about 78% of the air?", answer: "Nitrogen" },
        { prompt: "Which heat-trapping gas comes from paddy fields and cattle?", answer: "Methane" },
        { prompt: "In which layer of the atmosphere does nearly all weather happen?", answer: "The troposphere" },
        { prompt: "Which layer of the atmosphere holds the ozone layer?", answer: "The stratosphere" },
        { prompt: "In which layer of the atmosphere do meteors burn up?", answer: "The mesosphere" },
        { prompt: "In which layer of the atmosphere do auroras glow?", answer: "The thermosphere (the ionosphere)" },
      ],
      traps: [
        {
          title: "Argon is not a greenhouse gas",
          body: "Argon is the third gas of the air by share, but it is inert and traps **no** heat. A list of gases is a list of greenhouse gases only if **every** gas in it traps heat; one oxygen, nitrogen or argon spoils it.",
        },
        {
          title: "HFCs do trap heat",
          body: "HFCs replaced CFCs because they do not harm the ozone layer, but they are still **greenhouse gases**. Do not reject a list for naming them.",
        },
        {
          title: "The ozone layer is not in the troposphere",
          body: "The troposphere holds the weather. The **ozone layer** is higher up, in the **stratosphere**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbgclat-height",
      name: "Temperature falls with height",
      intuition:
        "The Sun heats the ground, and the ground heats the air just above it. So the air is warmest at the bottom, and the higher you climb, the thinner and colder it gets. That is why a hill station is cool in May while the plains below it bake.",
      definition:
        "- **Normal lapse rate**: in the troposphere, the temperature falls by about **6.5 °C for every 1,000 m** of height.\n" +
        "- So two places on the **same latitude** get about the same sunshine, yet the **higher** one is cooler. Ooty, Shimla and Darjeeling are cool for this reason.\n" +
        "- Other controls of temperature: **latitude** (the nearer the equator, the more direct the Sun), **distance from the sea** (the sea warms and cools slowly, so a coastal town has milder summers and winters than an inland town), **ocean currents** and **winds**.\n" +
        "- **Speed move**: if a question says two places share a latitude and asks why one is cooler, look first for **height**, then for the **sea**.",
      formula: {
        label: "Fall in temperature with height (normal lapse rate)",
        latex: "\\Delta T \\approx 6.5\\,^\\circ\\text{C} \\times \\frac{h}{1000\\ \\text{m}}",
        symbols: [
          { symbol: "\\(\\Delta T\\)", meaning: "How much colder the higher place is, in °C" },
          { symbol: "\\(h\\)", meaning: "How much higher it stands, in metres" },
        ],
      },
      authoredExample: {
        prompt: "A railway station on the plains stands at 150 m and reads 33 °C at noon. A hill station on the same latitude stands at 1,950 m. Estimate the hill station's noon temperature.",
        steps: [
          "Height difference: \\(1950 - 150 = 1800\\) m, which is 1.8 thousand metres.",
          "Fall in temperature: \\(6.5 \\times 1.8 = 11.7\\) °C.",
          "Hill station: \\(33 - 11.7 = 21.3\\) °C.",
        ],
        answer: "About 21 °C.",
      },
      pyqExampleId: "62d1fe8b-1b0a-4d07-ba5d-2571a96a29a1",
      selfCheckExample: {
        prompt: "A valley at 500 m reads 28 °C. On the same day, a mountain pass above it stands at 3,500 m. About how cold is the pass?",
        steps: [
          "Height difference: \\(3500 - 500 = 3000\\) m.",
          "Fall: \\(6.5 \\times 3 = 19.5\\) °C.",
          "Pass: \\(28 - 19.5 = 8.5\\) °C.",
        ],
        answer: "About 8.5 °C.",
      },
      practiceSet: [
        { prompt: "By about how many degrees Celsius does the temperature fall for every 1,000 m of height in the troposphere?", answer: "About 6.5 °C" },
        { prompt: "Two towns lie on the same latitude, one 2,000 m higher than the other. About how much cooler is the higher town?", answer: "About 13 °C", method: "\\(6.5 \\times 2 = 13\\)" },
        { prompt: "A beach reads 30 °C. Estimate the temperature on a peak 4,000 m above it.", answer: "About 4 °C", method: "\\(30 - 6.5 \\times 4 = 30 - 26 = 4\\)" },
        { prompt: "Two towns share the same latitude and height, but one is on the coast. Which has the milder summer, and why?", answer: "The coastal town, because the sea warms slowly and keeps the air near it cooler" },
        { prompt: "What is the steady fall of temperature with height in the troposphere called?", answer: "The normal lapse rate" },
      ],
      tricks: [
        {
          title: "Same latitude, different heat: check the height",
          body: "Places on the same latitude get about the same sunshine, so options blaming less sunlight are out. The usual answer is that the cooler place stands **higher**; the next most likely is that the warmer place is **inland**, far from the sea.",
        },
      ],
      traps: [
        {
          title: "Higher is not hotter for being nearer the Sun",
          body: "A few kilometres is nothing next to the distance to the Sun. The air is heated from the **ground up**, so it gets **colder** with height.",
        },
        {
          title: "6.5 °C per 1,000 m is an average",
          body: "It is the **normal** lapse rate, good for estimates. Real air can differ, and on a still winter night a valley can even be colder than the slope above it (a temperature inversion).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgclat-winds",
      name: "Pressure belts, planetary winds and cyclones",
      intuition:
        "Air always flows from where the pressure is high to where it is low, the way water runs downhill. On its way the spinning Earth bends it to one side, so the great wind belts blow at a slant rather than straight north or south.",
      definition:
        "- **Pressure gradient force**: the push from high to low pressure that **starts** a wind. **Friction** with the ground **slows** it.\n" +
        "- **Coriolis force**: the apparent force caused by the **Earth's rotation**. It turns moving air to the **right in the Northern Hemisphere** and to the **left in the Southern** (Ferrel's law). It is **zero at the equator** and strongest at the poles.\n" +
        "- **Pressure belts**: the **equatorial low** (the calm doldrums), the **subtropical highs** near 30° N and S, the **subpolar lows** near 60°, and the **polar highs**.\n" +
        "- **Planetary (permanent) winds** blow all year from the high belts to the low belts: the **trade winds**, the **westerlies** and the **polar easterlies**.\n" +
        "- **Periodic winds** change with the season or the time of day: the **monsoons**, **land and sea breezes**, mountain and valley breezes. **Local winds** blow over a small area, such as the **Loo** of the north Indian plains.\n" +
        "- **Tropical cyclone**: a deep low that forms over warm seas (above about 27 °C), with a calm **eye** at its centre. Its greatest danger at the coast is the **storm surge**, sea water piled up and pushed inland by the winds. It is called a **cyclone** in the Indian Ocean, a **hurricane** in the Atlantic and a **typhoon** in the western Pacific.",
      table: {
        columns: ["Wind", "Kind", "Where or when", "Direction"],
        rows: [
          { cells: ["Trade winds", "Planetary, all year", "Between the 30° highs and the equator", "Towards the equator: from the north-east in the north, the south-east in the south"], pyqExampleId: "afd31ab6-7c2f-4021-badf-9ce0e6b146df" },
          { cells: ["Westerlies", "Planetary, all year", "Between about 30° and 60°", "Towards the poles, from the west"] },
          { cells: ["Polar easterlies", "Planetary, all year", "From the poles to about 60°", "From the east"] },
          { cells: ["Monsoon", "Periodic, by season", "South and South-east Asia", "Sea to land in summer, land to sea in winter"] },
          { cells: ["Sea breeze", "Periodic, by day", "Coasts", "Sea to land"] },
          { cells: ["Land breeze", "Periodic, by night", "Coasts", "Land to sea"] },
          { cells: ["Loo", "Local", "North Indian plains, May and June", "Hot, dry wind from the west"] },
        ],
      },
      pyqExampleId: "afd31ab6-7c2f-4021-badf-9ce0e6b146df",
      selfCheckExample: {
        prompt: "Air sets off from the high-pressure belt near 30° N and heads south towards the equator. Which way does the Earth's rotation turn it, and so from which direction does it finally blow?",
        steps: [
          "In the Northern Hemisphere the Coriolis force turns moving air to its right.",
          "Air heading south that turns to its right swings towards the west, so it moves towards the south-west.",
          "A wind is named by where it comes from, so this one blows from the north-east.",
        ],
        answer: "It is turned to the right and blows from the north-east: the north-east trade winds.",
      },
      practiceSet: [
        { prompt: "In which hemisphere does the Coriolis force turn winds to the left?", answer: "The Southern Hemisphere" },
        { prompt: "What is the calm low-pressure belt near the equator called?", answer: "The doldrums" },
        { prompt: "Which planetary winds blow between about 30° and 60° latitude?", answer: "The westerlies" },
        { prompt: "Which force starts a wind by pushing air from high to low pressure?", answer: "The pressure gradient force" },
        { prompt: "What is sea water pushed inland by a tropical cyclone's winds called?", answer: "A storm surge" },
        { prompt: "What is a tropical cyclone called in the western Pacific?", answer: "A typhoon" },
      ],
      traps: [
        {
          title: "The Coriolis force turns a wind; it does not start one",
          body: "The **pressure gradient force** starts the wind and **friction** slows it. Only the **Coriolis force** comes from the Earth's rotation, and it changes the wind's direction, not its cause.",
        },
        {
          title: "Monsoons are periodic, not planetary",
          body: "The monsoon reverses with the season. The winds that blow the same way **all year** from high to low pressure belts are the **planetary** winds: trades, westerlies and polar easterlies.",
        },
        {
          title: "A cyclone's worst blow at the coast is the storm surge",
          body: "Rain and fierce winds do damage, but most coastal deaths and destruction come from the **storm surge**, the sea pushed onto the land.",
        },
      ],
    },
  ],
};
