import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_FAS_UNIVERSE_NOTE: SubtopicNote = {
  subtopicName: "The Universe and Satellites",
  title: "The Universe and Satellites",
  oneLineDefinition:
    "Nebulae, stars and constellations, the planets people discovered, how long light takes to cross space, geostationary and polar orbits, Lagrange points and India's space missions.",
  whyItMatters:
    "Eight questions in the bank, four from the 2024 shifts and four from the 2025 shifts: four about stars, constellations and planets, one about light time, and three about satellites and missions. Each asks for one fact, and the wrong options are usually objects of a different kind.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslfasun-stars",
      name: "Stars, nebulae, constellations and planets",
      intuition:
        "Most questions here name one object of the night sky and ask for the feature that gives it away: a cloud, a shape made by stars, a distance, or the person who found it.",
      definition:
        "- A **nebula** is a giant cloud of gas (mostly hydrogen and helium) and dust inside a galaxy. Many nebulae are places where new stars are born.\n" +
        "- A **galaxy** is a huge system of stars, gas and dust held together by gravity. The Sun is one star of the **Milky Way**.\n" +
        "- The Sun's visible surface is the **photosphere**. Above it lie the **chromosphere** and then the outermost layer, the **corona**. These are layers of a star, not objects of their own.\n" +
        "- A **black hole** pulls so strongly that nothing, not even light, can get out of it.\n" +
        "- The nearest star to the Earth is the **Sun**. The next nearest is **Proxima Centauri**, a small red star about 4.24 light years away, in the Alpha Centauri system. **Sirius** is the brightest star of the night sky (about 8.6 light years away). **Polaris**, the Pole Star, is far more distant (over 400 light years).\n" +
        "- The sky is divided into **88 constellations**. Know the famous ones by their shape: **Cassiopeia**, five bright stars in a W; **Ursa Major**, the seven stars of the Saptarishi (the Big Dipper); **Orion**, the hunter, with three stars in a row for his belt; **Cygnus**, the swan, also called the Northern Cross. Polaris belongs to **Ursa Minor**.\n" +
        "- Planets found by people: **Uranus** by William Herschel (1781). **Neptune** was seen by Johann Galle in Berlin (1846) close to the spot **Urbain Le Verrier** had worked out from the pull an unseen planet was putting on Uranus; John Couch Adams made a similar calculation in England. **Pluto** was found by Clyde Tombaugh (1930) and has been called a dwarf planet since 2006.\n\n" +
        "**Speed move**: before recalling anything, sort the options by kind (a cloud, a layer of the Sun, a star, a group of stars, a person who predicted or a person who observed). Usually only one option is of the kind the stem describes.",
      table: {
        columns: ["Name", "What identifies it"],
        rows: [
          { cells: ["Nebula", "A cloud of gas and dust inside a galaxy"], pyqExampleId: "25d8c8be-a981-4ea2-b8a1-1a816c73e7a9" },
          { cells: ["Photosphere", "The Sun's visible surface"] },
          { cells: ["Chromosphere", "The layer just above the photosphere"] },
          { cells: ["Corona", "The Sun's outermost layer"] },
          { cells: ["Proxima Centauri", "Nearest star after the Sun, about 4.24 light years"], pyqExampleId: "c35987cb-535b-45e9-adff-5739d4542d9e" },
          { cells: ["Sirius", "Brightest star in the night sky"] },
          { cells: ["Polaris", "The Pole Star, in Ursa Minor"] },
          { cells: ["Cassiopeia", "Five bright stars in a W"], pyqExampleId: "87a3e976-7a43-4c99-95b3-99b7eb17f383" },
          { cells: ["Ursa Major", "Seven stars of the Saptarishi"] },
          { cells: ["Orion", "Three stars in a row for the hunter's belt"] },
          { cells: ["Le Verrier", "Worked out where Neptune must be (1846)"] },
          { cells: ["William Herschel", "Discovered Uranus (1781)"] },
        ],
      },
      pyqExampleId: "87a3e976-7a43-4c99-95b3-99b7eb17f383",
      selfCheckExample: {
        prompt: "Which star is the Pole Star, and in which constellation does it lie?",
        steps: [
          "The Pole Star stays almost fixed above the north of the sky; its name is Polaris.",
          "Polaris is the last star in the handle of Ursa Minor, the Little Dipper.",
        ],
        answer: "Polaris, in Ursa Minor.",
      },
      practiceSet: [
        { prompt: "Which outermost layer of the Sun's atmosphere lies above the chromosphere?", answer: "The corona" },
        { prompt: "In which galaxy does the Sun lie?", answer: "The Milky Way" },
        { prompt: "Which constellation holds the seven stars Indians call the Saptarishi?", answer: "Ursa Major" },
        { prompt: "Who discovered the planet Uranus, and in which year?", answer: "William Herschel, in 1781" },
        { prompt: "Which astronomer first saw Neptune through a telescope, in 1846?", answer: "Johann Galle" },
        { prompt: "Which star is the brightest in the night sky?", answer: "Sirius" },
        { prompt: "Into how many constellations is the sky divided?", answer: "88" },
      ],
      traps: [
        {
          title: "The nearest star is the Sun",
          body: "A question asking for the nearest star to the Earth wants the Sun. Proxima Centauri is the answer only when the stem asks for the second nearest star, or the nearest one outside the Solar System.",
        },
        {
          title: "Photosphere and chromosphere are not clouds",
          body: "Both are layers of the Sun's own atmosphere. A cloud of gas and dust floating inside a galaxy is a nebula.",
        },
        {
          title: "The Pole Star is not the brightest star",
          body: "Sirius is the brightest star of the night sky. Polaris is famous because it hardly moves above the north of the sky, not because it shines the most.",
        },
        {
          title: "Galle observed Neptune, Le Verrier predicted it",
          body: "Le Verrier calculated where Neptune had to be (Adams did a similar sum in England). Galle was the observer who then found it. Percival Lowell predicted a planet beyond Neptune, the search that later led to Pluto.",
        },
        {
          title: "A W is Cassiopeia, not the Big Dipper",
          body: "Five stars in a W (or an M, seen the other way up) make Cassiopeia. The seven stars of the Saptarishi make Ursa Major, shaped like a ladle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslfasun-light",
      name: "Light time and distances in space",
      intuition:
        "Light is the fastest thing there is, yet space is so wide that even light needs time to cross it. So astronomers give a distance as the time light takes to cover it.",
      definition:
        "- Light travels about **\\(3 \\times 10^{5}\\) km every second** (3 lakh km/s) in empty space. Radio signals from spacecraft travel at the same speed.\n" +
        "- **Light time = distance ÷ speed of light.** With the distance in km and the speed in km/s, the answer comes out in **seconds**; divide by 60 for minutes.\n" +
        "- The Sun is about **15 crore km** (\\(1.5 \\times 10^{8}\\) km) from the Earth. This average distance is **1 astronomical unit (AU)**. Light covers it in about **500 seconds**, a little over **8 minutes** (8 minutes 20 seconds).\n" +
        "- The Moon is about 3,84,400 km away, so its light reaches us in about 1.3 seconds.\n" +
        "- A **light year** is a **distance**, not a time: how far light travels in one year, about \\(9.46 \\times 10^{12}\\) km. A **parsec** is about 3.26 light years.\n\n" +
        "**Speed move**: write both numbers as powers of ten and divide the front numbers and the powers apart, for example \\(1.5 \\times 10^{8} \\div 3 \\times 10^{5} = 0.5 \\times 10^{3} = 500\\) seconds. This is safe only when the units match: km with km/s, or metres with \\(3 \\times 10^{8}\\) m/s.",
      formula: {
        label: "Light travel time",
        latex: "\\(t = \\dfrac{d}{c},\\quad c \\approx 3 \\times 10^{5}\\ \\text{km/s},\\quad 1\\ \\text{light year} \\approx 9.46 \\times 10^{12}\\ \\text{km}\\)",
        symbols: [
          { symbol: "\\(t\\)", meaning: "time light takes, in seconds" },
          { symbol: "\\(d\\)", meaning: "distance, in km" },
          { symbol: "\\(c\\)", meaning: "speed of light" },
        ],
      },
      authoredExample: {
        prompt:
          "At its closest, Mars is about \\(5.4 \\times 10^{7}\\) km from the Earth. How long does a radio signal from a spacecraft at Mars then take to reach the Earth? (Radio waves travel at the speed of light.)",
        steps: [
          "\\(t = d \\div c = 5.4 \\times 10^{7} \\div 3 \\times 10^{5}\\).",
          "Front numbers: \\(5.4 \\div 3 = 1.8\\). Powers: \\(10^{7} \\div 10^{5} = 10^{2}\\). So \\(t = 1.8 \\times 10^{2} = 180\\) seconds.",
          "\\(180 \\div 60 = 3\\) minutes.",
        ],
        answer: "About 3 minutes.",
      },
      pyqExampleId: "818f2cfc-a6c7-4769-9317-25b0eef9c14d",
      selfCheckExample: {
        prompt: "A spacecraft is \\(9 \\times 10^{5}\\) km from the Earth. How many seconds does its radio signal take to reach the Earth?",
        steps: ["\\(t = 9 \\times 10^{5} \\div 3 \\times 10^{5}\\).", "The powers cancel, leaving \\(9 \\div 3 = 3\\)."],
        answer: "3 seconds.",
      },
      practiceSet: [
        { prompt: "Is a light year a unit of time or of distance?", answer: "Distance: how far light travels in one year" },
        { prompt: "About how long does light take to travel from the Moon to the Earth?", answer: "About 1.3 seconds" },
        {
          prompt: "A space probe is \\(6 \\times 10^{8}\\) km from the Earth. How long does its radio signal take to reach the Earth?",
          answer: "2,000 seconds, about 33 minutes",
        },
        { prompt: "About how many light years make one parsec?", answer: "About 3.26" },
        { prompt: "What distance is one astronomical unit?", answer: "The average distance from the Earth to the Sun, about 15 crore km" },
      ],
      traps: [
        {
          title: "A light year measures distance",
          body: "A light year is how far light goes in a year, about \\(9.46 \\times 10^{12}\\) km. It is never a time. A stem that asks for minutes wants light time, so the number to look for is about 8.3 for the Sun, not 9.46.",
        },
        {
          title: "Seconds first, then minutes",
          body: "Dividing km by km/s gives seconds. Sunlight takes about 500 seconds, which is 8.3 minutes; reading 500 as minutes is the slip.",
        },
        {
          title: "Match the units of the speed of light",
          body: "Use \\(3 \\times 10^{5}\\) km/s with a distance in km and \\(3 \\times 10^{8}\\) m/s with a distance in metres. Mixing the two makes the answer a thousand times too big or too small.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslfasun-satellites",
      name: "Satellites, Lagrange points and India's missions",
      intuition:
        "A satellite's orbit decides its job. One that keeps pace with the Earth's spin can watch a single region all day; one that crosses the poles sees the whole planet, strip by strip.",
      definition:
        "- A **geostationary** satellite circles above the **equator**, about **36,000 km** up, from **west to east** (the way the Earth turns), once in about **24 hours**. It keeps over the same spot, so it can watch one region all the time: weather and cloud pictures, TV and telephone links. India's INSAT satellites work this way.\n" +
        "- A **polar** satellite passes near both poles in a low orbit (a few hundred km up) while the Earth turns beneath it, so it covers the whole Earth in strips: maps and remote sensing.\n" +
        "- **Lagrange points**: in a pair of bodies such as the Sun and the Earth there are **five** points, **L1 to L5**, where a small craft keeps its place with respect to both using very little fuel. They are also called **libration points**, and are named after the mathematician Joseph-Louis Lagrange.\n" +
        "- Sun-Earth **L1** lies about **15 lakh km** from the Earth towards the Sun and has an unbroken view of the Sun. **Aditya-L1** (launched 2023), India's first mission to study the Sun, works there. Sun-Earth **L2** lies about as far on the side away from the Sun.\n" +
        "- An **interplanetary** mission travels to **another planet**. India's first was **Mangalyaan**, the **Mars Orbiter Mission**: ISRO launched it on 5 November 2013 and it entered Mars orbit on 24 September 2014, at the first attempt.\n" +
        "- The Moon is not a planet, so the **Chandrayaan** missions are lunar: Chandrayaan-1 (2008) was India's first Moon mission, and Chandrayaan-3 landed near the Moon's south pole on 23 August 2023. **Shukrayaan** is ISRO's planned mission to **Venus**. India's first satellite was **Aryabhata** (1975).\n\n" +
        "**Speed move**: for a why question about a satellite, match the job to the orbit (watching one place: geostationary; covering the whole Earth: polar). For India's first interplanetary mission, strike every option bound for the Moon or the Sun, and every mission not yet flown.",
      table: {
        columns: ["Name", "Fact"],
        rows: [
          { cells: ["Geostationary orbit", "Over the equator, about 36,000 km up, once round in about 24 hours"], pyqExampleId: "64feea45-78a5-4214-9ee8-193305835b4c" },
          { cells: ["Polar orbit", "Low, over both poles, maps the whole Earth"] },
          { cells: ["Lagrange points", "Five points, L1 to L5, also called libration points"], pyqExampleId: "a855b3b7-4b79-49d6-9fe1-738302d66886" },
          { cells: ["Aditya-L1 (2023)", "India's first solar mission, at Sun-Earth L1"] },
          { cells: ["Mangalyaan (2013)", "India's first interplanetary mission, to Mars"], pyqExampleId: "897706db-2be3-42f1-8fbb-b3fb8dfe3811" },
          { cells: ["Chandrayaan-1 (2008)", "India's first mission to the Moon"] },
          { cells: ["Chandrayaan-3 (2023)", "Landed near the Moon's south pole"] },
          { cells: ["Aryabhata (1975)", "India's first satellite"] },
        ],
      },
      pyqExampleId: "64feea45-78a5-4214-9ee8-193305835b4c",
      selfCheckExample: {
        prompt: "Which kind of orbit suits a satellite that must photograph every part of the Earth's surface to make maps?",
        steps: [
          "A geostationary satellite stays over one spot, so it never sees the rest of the Earth.",
          "A polar satellite crosses the poles while the Earth turns under it, so in time it passes over every place.",
        ],
        answer: "A polar orbit.",
      },
      practiceSet: [
        { prompt: "In which direction does a geostationary satellite move round the Earth?", answer: "West to east, the way the Earth turns" },
        { prompt: "Above which line of the Earth does every geostationary satellite orbit?", answer: "The equator" },
        { prompt: "How many Lagrange points does a pair of bodies such as the Sun and the Earth have?", answer: "Five (L1 to L5)" },
        { prompt: "At which Lagrange point does India's Aditya-L1 work?", answer: "Sun-Earth L1" },
        { prompt: "In which year did India's Mars Orbiter Mission enter Mars orbit?", answer: "2014" },
        { prompt: "Which was India's first satellite?", answer: "Aryabhata (1975)" },
        { prompt: "Which planet is ISRO's planned Shukrayaan mission meant for?", answer: "Venus" },
      ],
      traps: [
        {
          title: "Geostationary does not mean motionless",
          body: "A geostationary satellite moves at about 3 km every second. It only seems to stand still because it goes round once a day, in step with the Earth's turning.",
        },
        {
          title: "North to south is a polar satellite",
          body: "A satellite moving north to south (or south to north) is in a polar orbit. A geostationary satellite moves west to east above the equator.",
        },
        {
          title: "The Moon is not a planet",
          body: "Chandrayaan went to the Moon and Aditya-L1 to a point between the Earth and the Sun, so neither is interplanetary. Mangalyaan, which went to Mars, was India's first interplanetary mission.",
        },
        {
          title: "Libration points are not the centre of mass",
          body: "Libration point is the other name for a Lagrange point. These five points are not the balance point (centre of mass) of the Sun and the Earth, and only L1 lies between the two bodies.",
        },
      ],
    },
  ],
};
