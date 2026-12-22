import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_AIR_NOTE: SubtopicNote = {
  subtopicName: "Air",
  title: "Air",
  oneLineDefinition:
    "The atmosphere is a blanket of gases held round the Earth by gravity, arranged in five layers; heat from the Sun sets up differences in temperature and pressure, and air moving from high to low pressure is wind.",
  whyItMatters:
    "14 questions, all from Paper II, from all eight sittings: two from August 2023, seven from the four 2024 sittings and five from the three 2026 sittings. The papers ask which gases make up the air, what holds the atmosphere round the Earth, which layer suits aeroplanes, carries the ozone layer or has the thinnest air, how temperature, pressure and humidity are linked, and the kinds of wind (permanent, seasonal, local) and why they turn. Several are Assertion-Reason items where the Reason reverses a fact.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgeai-layers",
      name: "What air is made of and its layers",
      intuition:
        "Air is mostly nitrogen with a fifth of oxygen, and it thins out as you go up, layer by layer, until it fades into space.",
      definition:
        "- The **atmosphere** is the thin layer of air round the Earth. The Earth's **gravity** holds it in place.\n" +
        "- **Nitrogen** (about 78%) is the most plentiful gas and **oxygen** (about 21%) the second; together they make up about 99% of the air. Argon, **carbon dioxide** and other gases make up the rest. Carbon dioxide traps heat given off by the Earth (the greenhouse effect).\n" +
        "- **Troposphere**, the lowest layer (about 13 km on average): the air we breathe; almost all **weather** (clouds, rain, storms) happens here.\n" +
        "- **Stratosphere** (up to about 50 km): almost **free from clouds and weather**, so it is ideal for **flying aeroplanes**. It holds the **ozone layer**, which shields us from harmful rays of the Sun.\n" +
        "- **Mesosphere** (up to about 80 km): meteorites burn up here.\n" +
        "- **Thermosphere** (about 80 to 400 km): temperature rises fast with height. Its part called the **ionosphere** helps **radio transmission** by sending radio waves back to the Earth.\n" +
        "- **Exosphere**, the top layer: the air is **very thin**; light gases such as helium and hydrogen float into space from here.",
      table: {
        columns: ["Layer", "Height", "Remember it for"],
        rows: [
          { cells: ["Troposphere", "About 13 km", "Weather"] },
          {
            cells: ["Stratosphere", "Up to about 50 km", "Ozone layer; clear skies for aeroplanes"],
            pyqExampleId: "849704f0-27c3-4416-932a-7fd7975d43bc",
            noteAmber: "Paper II, August 2023: the reason is freedom from clouds and weather, not air pressure.",
          },
          { cells: ["Mesosphere", "Up to about 80 km", "Meteorites burn up"] },
          { cells: ["Thermosphere", "About 80 to 400 km", "Ionosphere; radio transmission"] },
          { cells: ["Exosphere", "The uppermost layer", "Very thin air"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A weather balloon rises through the clouds and rain and then reaches a layer of calm, clear air that holds the ozone layer. Which two layers has it passed from and into?",
        steps: [
          "Clouds, rain and other weather are found in the lowest layer, the troposphere.",
          "The calm, cloud-free layer above it that holds the ozone layer is the stratosphere.",
        ],
        answer: "From the troposphere into the stratosphere",
      },
      practiceSet: [
        { prompt: "What keeps the atmosphere around the Earth?", answer: "The Earth's gravity" },
        { prompt: "Which two gases together make up about 99% of the air?", answer: "Nitrogen and oxygen" },
        { prompt: "In which layer do meteorites burn up?", answer: "The mesosphere" },
        { prompt: "Which part of the thermosphere helps radio transmission?", answer: "The ionosphere" },
      ],
      pyqExampleId: "d5987b35-b77d-4793-a727-55ff109eda59",
      traps: [
        {
          title: "Nitrogen first, oxygen second",
          body: "Oxygen is the gas we need, but nitrogen is the most plentiful. Hydrogen, helium and ozone are only traces.",
        },
        {
          title: "Weather below, aeroplanes above",
          body: "Weather is in the troposphere. The stratosphere suits aeroplanes because it is free of clouds and weather, not because of its air pressure or wind.",
        },
        {
          title: "Thinnest air at the top",
          body: "The exosphere, the uppermost layer, has the thinnest air. The thermosphere lies below it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeai-pressure",
      name: "Temperature, pressure and moisture",
      intuition:
        "Warm air is light and rises, leaving low pressure behind; cool air is heavy and sinks, piling up high pressure. Air then rushes from the heavy side to the light side.",
      definition:
        "- **Insolation** (incoming solar radiation) is the heat the Earth gets from the Sun. It is the **most important factor** in how temperature is spread over the Earth; it is greatest near the Equator and falls towards the poles.\n" +
        "- **Air pressure** is the weight of the air pressing on the Earth's surface. It is highest at sea level and falls as you go up.\n" +
        "- **Temperature affects pressure.** Warm air expands, becomes **lighter (less dense)** and **rises**, making **low pressure**. Cool air is **denser**, sinks and makes **high pressure**.\n" +
        "- **High pressure** brings **clear, sunny skies**; **low pressure** brings **cloudy skies and wet weather**.\n" +
        "- **Air always moves from high pressure to low pressure.** Air in motion is **wind**.\n" +
        "- **Humidity** is the amount of water vapour in the air. On a **humid** day the air already holds much moisture, so **evaporation is slower**: wet clothes take longer to dry and sweat does not dry easily.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          {
            cells: ["Hot air rises because it is lighter (less dense) than cool air", "True. 'Hot air is denser' is false"],
            pyqExampleId: "1f7672ae-efab-4778-af93-9fe57d1d5e25",
            noteAmber: "Paper II, 15 December 2024: the Assertion is true, the Reason false.",
          },
          {
            cells: ["Winds blow from high pressure to low pressure", "True"],
            pyqExampleId: "dbf93189-5e0f-4610-8c93-75232cb21c78",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Evaporation is faster on a humid day", "False: it is slower, so clothes dry slowly"],
            pyqExampleId: "ed1f669f-2ecf-496c-8116-131a896268bd",
            noteAmber: "Paper II, 1 March 2026.",
          },
          { cells: ["Air pressure falls as you go higher", "True"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Over a desert at noon the ground is very hot, while over a nearby lake the air is cooler. Where will the pressure be lower, and which way will the air move near the ground?",
        steps: [
          "The hot ground heats the air above it; that air expands, rises and leaves low pressure.",
          "The cooler air over the lake is denser, so the pressure there is higher.",
          "Air moves from high to low pressure: from the lake towards the desert.",
        ],
        answer: "Lower over the desert; air moves from the lake towards the desert",
      },
      practiceSet: [
        { prompt: "What kind of weather does low pressure usually bring?", answer: "Cloudy skies and wet weather" },
        { prompt: "What is insolation?", answer: "Incoming solar radiation: the heat the Earth receives from the Sun." },
        { prompt: "Is the air pressure higher at sea level or on a mountain top?", answer: "At sea level" },
        { prompt: "Why do wet clothes dry slowly on a humid day?", answer: "The air already holds much water vapour, so evaporation is slow." },
      ],
      pyqExampleId: "be1a9c31-b216-4401-8716-5e63eb489ae1",
      traps: [
        {
          title: "Hot air is lighter, not denser",
          body: "Hot air rises BECAUSE it is less dense. A Reason saying hot air is denser is false.",
        },
        {
          title: "Temperature does change pressure",
          body: "'Air pressure is not influenced by temperature' is false. Warm air makes low pressure and cool air makes high pressure.",
        },
        {
          title: "High to low, never low to high",
          body: "Wind always blows from high pressure to low pressure. Reject any option that reverses it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeai-winds",
      name: "Kinds of wind",
      intuition:
        "Some winds blow all year round the whole globe, some change with the seasons, and some blow over a small area for a few hours.",
      definition:
        "- **Permanent (planetary) winds** blow all year in the same direction: the **trade winds**, the **westerlies** and the **easterlies**.\n" +
        "- **Seasonal winds** change direction with the season. The **monsoons** of India are the main example.\n" +
        "- **Local winds** blow over a small area at a particular time of the day or year: **land and sea breezes**, and the **loo**, the hot dry wind of northern India in summer.\n" +
        "- A **sea breeze** blows from sea to land by day, because land heats faster and the pressure over it falls. A **land breeze** blows from land to sea at night, because land cools faster.\n" +
        "- The **Earth's rotation turns moving winds**: to the **right** in the northern hemisphere and to the left in the southern. So the polar easterlies of the north turn to the right.",
      table: {
        columns: ["Kind of wind", "Examples", "Feature"],
        rows: [
          { cells: ["Permanent", "Trade winds, westerlies, easterlies", "Same direction all year"] },
          { cells: ["Seasonal", "Monsoons", "Change direction with the season"] },
          {
            cells: ["Local", "Land and sea breezes, loo", "Small area, short time"],
            pyqExampleId: "51ce4e41-e929-4ee6-a65d-fefc5d6f33f3",
            noteAmber: "Paper II, 14 December 2024: land and sea breezes are local winds.",
          },
          {
            cells: ["Any wind in the northern hemisphere", "Polar easterlies, trade winds", "Turned to the right by the Earth's rotation"],
            pyqExampleId: "4b563f9f-8c44-4cdd-aff5-32c2ce7766a6",
            noteAmber: "Paper II, 1 March 2026: both statements true, the Reason explains the Assertion.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In May, a hot, dry, dusty wind blows across the plains of Uttar Pradesh in the afternoons. What kind of wind is it, and what is it called?",
        steps: [
          "It blows over one region at one season and time of day, so it is a local wind.",
          "The hot dry summer wind of northern India is the loo.",
        ],
        answer: "A local wind: the loo",
      },
      practiceSet: [
        { prompt: "Name three permanent winds.", answer: "The trade winds, the westerlies and the easterlies." },
        { prompt: "Which way does a land breeze blow, and when?", answer: "From land to sea, at night." },
        { prompt: "What makes winds in the southern hemisphere turn to the left?", answer: "The Earth's rotation on its axis" },
        { prompt: "Are monsoons permanent, seasonal or local winds?", answer: "Seasonal" },
      ],
      pyqExampleId: "832d7898-b2f8-43ae-8cdf-6928e50c81bc",
      traps: [
        {
          title: "Monsoons are not permanent",
          body: "Monsoons reverse direction between summer and winter, so they are seasonal. The trade winds, westerlies and easterlies are the permanent winds.",
        },
        {
          title: "A breeze is local, not seasonal",
          body: "Land and sea breezes change every day and night over a small coast. That makes them local winds, not seasonal winds or cyclones.",
        },
      ],
    },
  ],
};
