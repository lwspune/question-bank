import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_NP_PHENOMENA_NOTE: SubtopicNote = {
  subtopicName: "Natural Phenomena",
  title: "Light, sound, heat, pressure and weather",
  oneLineDefinition:
    "Natural phenomena are the everyday happenings of light, sound, heat, pressure and weather: light travels in straight lines and bounces off mirrors, sound comes from vibrations, heat moves in three ways, and pressure differences drive water jets, winds and cyclones.",
  whyItMatters:
    "28 questions, all from Paper II, from all eight sittings: one from August 2023, eighteen from the four 2024 sittings and nine from the three 2026 sittings. The papers ask which mirror forms which image and which device uses mirrors, what changes when light enters a new medium, which part of an instrument vibrates, how heat is lost or trapped (thermos flask, solar cooker, black and white surfaces), how to convert Celsius to Fahrenheit, and how pressure explains water jets, cooking on hills, floating, winds and cyclones. Many are Assertion-Reason items and tables to fill in.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2snpph-mirrors",
      name: "Light in straight lines and mirrors",
      intuition:
        "Light goes in straight lines until something sends it back. A flat mirror gives a true-size copy, a mirror curved inwards can make things bigger, and a mirror curved outwards always makes them smaller but shows more.",
      definition:
        "- Light travels in a **straight line**. That is why shadows form and why a **pinhole camera** gives a **real, inverted** image: rays from each point of the object pass straight through the hole and meet on the screen.\n" +
        "- A **plane mirror** forms an image that is **virtual, erect, the same size** as the object and as far behind the mirror as the object is in front. Left and right are swapped (**lateral inversion**).\n" +
        "- A **concave mirror** (curved inwards, like the inside of a spoon) forms a **real, inverted** image when the object is far from it; the image is the **same size** when the object is at the centre of curvature and **enlarged** when it is between the focus and the centre of curvature. When the object is **very close**, the image is **virtual, erect and enlarged**. Uses: shaving mirror, dentist's mirror, torch and headlight reflectors.\n" +
        "- A **convex mirror** (curved outwards, like the back of a spoon) **always** forms a **virtual, erect, diminished** image and shows a **wide field of view**. Use: rear-view mirror of vehicles.\n" +
        "- A **periscope** uses **two plane mirrors** at 45 degrees to see over a wall or round a corner. It works by **reflection**.\n" +
        "- A **kaleidoscope** uses **three rectangular mirror strips** joined in a tube, with pieces of broken bangles between glass plates at one end. **Repeated reflection** makes beautiful patterns.",
      table: {
        columns: ["Mirror or device", "Image or working", "Used for"],
        rows: [
          {
            cells: ["Plane mirror", "Virtual, erect, same size, laterally inverted", "Looking glass"],
            pyqExampleId: "844766cf-6b86-4de6-9b5f-45ca097e74d5",
            noteAmber: "Paper II, July 2024: a real, inverted image of the same size can only be a concave mirror.",
          },
          { cells: ["Concave mirror", "Real and inverted when far; virtual, erect and enlarged when very close", "Shaving, dentist, torch reflector"] },
          {
            cells: ["Convex mirror", "Always virtual, erect and diminished; wide view", "Rear-view mirror"],
            pyqExampleId: "adbca6f0-e219-4fb0-9786-6634875993fd",
            noteAmber: "Paper II, 14 December 2024: the reason is the wider view, not an enlarged image.",
          },
          {
            cells: ["Pinhole camera", "Real, inverted image because light travels in straight lines", "Showing how light travels"],
            pyqExampleId: "0984ada0-3147-4851-bbbb-1388ffadf5f8",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Periscope", "Two plane mirrors at 45 degrees; reflection", "Seeing over walls and round corners"],
            pyqExampleId: "73209938-de95-421d-93e4-e370290e7953",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Kaleidoscope", "Three mirror strips in a tube; repeated reflection", "Making patterns, design ideas"],
            pyqExampleId: "058111d6-f17a-4104-a866-d91413758497",
            noteAmber: "Paper II, 15 December 2024: bangle pieces and three glass strips make a kaleidoscope; two plane mirrors and a box make a periscope.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A child looks into the shiny inner side of a steel spoon held close to her nose and sees a big, upright face. She turns the spoon over and sees a small, upright face. Which kind of mirror is each side?",
        steps: [
          "An enlarged, upright image of a very close object comes from a mirror curved inwards: the inner side is a concave mirror.",
          "A small, upright image comes from a mirror curved outwards, which always diminishes: the back is a convex mirror.",
        ],
        answer: "Inner side concave, back convex",
      },
      practiceSet: [
        { prompt: "Which mirror always forms a virtual, erect and diminished image?", answer: "A convex mirror" },
        { prompt: "What kind of image does a pinhole camera form?", answer: "Real and inverted" },
        { prompt: "How many plane mirrors does a simple periscope use?", answer: "Two, set at 45 degrees" },
        { prompt: "Your raised right hand looks like the left hand of your image in a plane mirror. What is this called?", answer: "Lateral inversion" },
      ],
      pyqExampleId: "1c7405de-7c5b-413a-80a4-4a269d25eca1",
      traps: [
        {
          title: "A convex mirror never enlarges",
          body: "Its image is always erect but diminished. A Reason saying a rear-view mirror gives an enlarged image is false; the true reason is the wider view.",
        },
        {
          title: "Concave can be real or virtual",
          body: "Only the concave mirror gives both kinds of image: real and inverted when the object is far, virtual and enlarged when it is very close.",
        },
        {
          title: "Periscope and pinhole: no bending of light",
          body: "A periscope works by reflection, not refraction or dispersion. A pinhole camera works because light travels straight, not because of diffraction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2snpph-refraction",
      name: "Light entering a new medium",
      intuition:
        "The source decides how many waves leave it each second, and no medium can change that. So when light slows down its waves must bunch up, and when it speeds up they spread out.",
      definition:
        "- When light passes from one transparent medium into another, its **speed changes**. It **slows down** in an **optically denser** medium (one with a higher refractive index) and **speeds up** in an **optically rarer** one.\n" +
        "- The **frequency** of light is set by its **source** and **never changes** when it enters a new medium.\n" +
        "- Since speed = frequency × wavelength and frequency stays fixed, **speed and wavelength change together**: speed up, wavelength longer; slow down, wavelength shorter. If the speed stays the same, so does the wavelength.\n" +
        "- Of air, water and glass, light is fastest in **air** (fastest of all in a vacuum), slower in water and slower still in glass.\n" +
        "- **Comparing media**: if light slows from A to B, B is denser than A. Each step tells you about one pair only, so two media that were never compared directly cannot be ranked against each other.",
      formula: {
        label: "Speed, frequency and wavelength",
        latex: "v = f \\times \\lambda",
        symbols: [
          { symbol: "v", meaning: "speed of light in the medium" },
          { symbol: "f", meaning: "frequency, fixed by the source" },
          { symbol: "λ", meaning: "wavelength in the medium" },
        ],
      },
      authoredExample: {
        prompt:
          "Light of frequency \\(5 \\times 10^{14}\\) Hz travels in water at \\(2.25 \\times 10^{8}\\) m/s. Find its wavelength in water. It then passes into air, where its speed is \\(3 \\times 10^{8}\\) m/s. What are its frequency and wavelength in air?",
        steps: [
          "In water: \\(\\lambda = v \\div f = (2.25 \\times 10^{8}) \\div (5 \\times 10^{14}) = 4.5 \\times 10^{-7}\\) m, that is 450 nm.",
          "Frequency is fixed by the source, so in air it is still \\(5 \\times 10^{14}\\) Hz.",
          "In air: \\(\\lambda = (3 \\times 10^{8}) \\div (5 \\times 10^{14}) = 6 \\times 10^{-7}\\) m, that is 600 nm.",
          "Check: the speed went up, and so did the wavelength.",
        ],
        answer: "450 nm in water; in air the frequency stays \\(5 \\times 10^{14}\\) Hz and the wavelength becomes 600 nm",
      },
      selfCheckExample: {
        prompt:
          "Light goes from medium P into medium Q and slows down. It then goes from Q into medium R and slows down again. Arrange P, Q and R in increasing order of refractive index.",
        steps: [
          "Slowing down means entering a denser medium, so Q is denser than P.",
          "It slows again from Q to R, so R is denser than Q.",
        ],
        answer: "P, then Q, then R (R has the highest refractive index)",
      },
      practiceSet: [
        { prompt: "Light slows down on entering a medium. Is that medium optically denser or rarer than the first?", answer: "Denser" },
        {
          prompt: "Light of wavelength 600 nm in air enters glass, where its speed becomes two-thirds of its speed in air. What is its wavelength in glass?",
          answer: "400 nm",
          method: "Frequency is fixed, so the wavelength falls in the same ratio as the speed.",
        },
        { prompt: "In which of these does light travel fastest: glass, water or air?", answer: "Air" },
        { prompt: "A wave travels at 300 m/s with a frequency of 150 Hz. What is its wavelength?", answer: "2 m", method: "\\(\\lambda = 300 \\div 150\\)" },
      ],
      pyqExampleId: "4769acf7-96ff-4516-8d6e-ed7e1dc0e449",
      traps: [
        {
          title: "Frequency never changes",
          body: "In every table of speed, frequency and wavelength, the frequency cell is 'no change'. Any option that makes it increase or decrease is wrong.",
        },
        {
          title: "Speed and wavelength move together",
          body: "They rise together and fall together. An option where speed increases but wavelength decreases is wrong.",
        },
        {
          title: "Do not compare what the data skip",
          body: "If light slows from A to B and speeds up from B to C, you know only that A and C are both rarer than B. Whether A or C is denser cannot be said.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2snpph-sound",
      name: "Sound: vibrations and how it travels",
      intuition:
        "Every sound starts with something shaking back and forth: a string, a skin or a column of air. The shaking is passed on by the material around it, so where there is no material, there is no sound.",
      definition:
        "- Sound is produced by **vibrating** objects. In each musical instrument a particular part vibrates.\n" +
        "- Sound **needs a medium**. It travels through solids, liquids and gases but **not through a vacuum**: a bell ringing in a jar grows fainter as the air is pumped out.\n" +
        "- Sound travels **fastest in solids**, slower in liquids and **slowest in gases**. In a question that gives only the densities of three media, the paper takes the densest as the fastest.\n" +
        "- **Frequency** is the number of vibrations each second, measured in **hertz (Hz)**. It decides the **pitch** (shrillness). **Amplitude** decides the **loudness**.\n" +
        "- Humans hear sounds from about **20 Hz to 20,000 Hz**.\n" +
        "- Sound **reflects** from hard surfaces. The ceilings of cinema and concert halls are **curved** so that the reflected sound spreads and reaches every part of the hall.",
      table: {
        columns: ["Part that vibrates", "Instruments"],
        rows: [
          {
            cells: ["Stretched string", "Sitar, guitar, ektara, violin, veena"],
            pyqExampleId: "4bc95162-caf7-4235-8874-177b707dc288",
            noteAmber: "Paper II, January 2024: guitar (string), tabla (membrane), shehnai (air column), in that order.",
          },
          { cells: ["Stretched membrane", "Tabla, dholak, drum"] },
          { cells: ["Air column", "Flute, shehnai, bugle"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "An electric bell rings inside a sealed glass jar. A pump slowly takes the air out of the jar. What happens to the sound heard outside, and why?",
        steps: [
          "Sound travels from the bell to the glass and out to us through the air in the jar.",
          "As the air is removed, less medium is left to carry the vibrations.",
        ],
        answer: "The sound grows fainter, because sound needs a medium and cannot travel through a vacuum",
      },
      practiceSet: [
        { prompt: "What is the unit of frequency?", answer: "Hertz (Hz)" },
        { prompt: "Which property of a sound decides how loud it is?", answer: "Its amplitude" },
        { prompt: "Which part vibrates in a dholak?", answer: "The stretched membrane" },
        { prompt: "Does sound travel faster in steel or in air?", answer: "In steel" },
      ],
      pyqExampleId: "3bfaf3ba-3bf7-4a3a-b74b-139ca9ad706b",
      traps: [
        {
          title: "Match the part, not the name",
          body: "Check each instrument against string, membrane or air column. Two string instruments (violin and piano) in one option, or a dholak in the string slot, breaks the order.",
        },
        {
          title: "Pitch is frequency, loudness is amplitude",
          body: "A shrill sound has a high frequency; a loud sound has a large amplitude. Do not swap them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2snpph-heat",
      name: "Heat, temperature and how heat moves",
      intuition:
        "Heat flows from hot to cold in three ways: passed along by touching, carried by moving liquid or air, or sent across as rays. Stop all three and you keep tea hot.",
      definition:
        "- **Conduction**: heat passes from the hotter part to the colder part of a body, or between bodies **in contact**, without the material moving. It is fastest in **solids** (metals are good conductors). Liquids and **gases also conduct**, but **poorly**; wood, plastic and air are poor conductors (insulators).\n" +
        "- **Convection**: in **liquids and gases** the heated part becomes lighter and **rises**, and colder material moves in to take its place.\n" +
        "- **Radiation**: heat reaches us from the Sun **without any medium**. **Dark surfaces absorb** radiation more, and they also **give it out** faster; white or shiny surfaces reflect most of it.\n" +
        "- **Thermos flask**: the **vacuum** between its double walls stops loss by **conduction and convection**; the **silvered** walls cut loss by radiation.\n" +
        "- **Solar cooker**: the **glass sheet** lets sunlight in but traps the heat inside (the **greenhouse effect**); the black coating absorbs heat and the mirror reflects extra sunlight into the box.\n" +
        "- While ice **melts** at 0 °C, its **temperature stays the same** until all of it has melted: the heat goes into changing its state.\n" +
        "- Normal human body temperature is **37 °C (98.6 °F)**. A clinical thermometer reads from 35 °C to 42 °C.",
      formula: {
        label: "Celsius to Fahrenheit",
        latex: "F = \\frac{9}{5} \\times C + 32",
        symbols: [
          { symbol: "F", meaning: "temperature in degrees Fahrenheit" },
          { symbol: "C", meaning: "temperature in degrees Celsius" },
        ],
      },
      authoredExample: {
        prompt:
          "On a hot afternoon a weather report gives the temperature as 40 °C. A visitor's thermometer is marked only in °F. What will it read? And what is 212 °F on the Celsius scale?",
        steps: [
          "\\(F = \\frac{9}{5} \\times 40 + 32 = 72 + 32 = 104\\). The thermometer reads 104 °F.",
          "For the reverse, \\(C = (F-32) \\times \\frac{5}{9} = (212-32) \\times \\frac{5}{9} = 180 \\times \\frac{5}{9} = 100\\).",
          "212 °F is 100 °C, the boiling point of water at sea level.",
        ],
        answer: "104 °F; 212 °F is 100 °C",
      },
      selfCheckExample: {
        prompt: "A child's temperature is 95 °F. What is this in °C, and is it above or below normal body temperature?",
        steps: [
          "\\(C = (95-32) \\times \\frac{5}{9} = 63 \\times \\frac{5}{9} = 35\\).",
          "Normal body temperature is 37 °C, so 35 °C is below normal.",
        ],
        answer: "35 °C, below normal",
      },
      practiceSet: [
        { prompt: "What is 25 °C in °F?", answer: "77 °F", method: "\\(\\frac{9}{5} \\times 25 + 32 = 45 + 32\\)" },
        { prompt: "What is 50 °F in °C?", answer: "10 °C", method: "\\((50-32) \\times \\frac{5}{9} = 18 \\times \\frac{5}{9}\\)" },
        { prompt: "By which mode does heat from the Sun reach the Earth?", answer: "Radiation" },
        { prompt: "Why are cooking pans made of metal but given wooden or plastic handles?", answer: "Metal conducts heat well to the food; wood and plastic are poor conductors, so the handle stays cool." },
      ],
      pyqExampleId: "329c97b4-56f4-4dc3-bbb1-32eb4145b8f4",
      traps: [
        {
          title: "Gases do conduct, only poorly",
          body: "'Conduction does not take place in gases' is false. Gases are poor conductors, which is why trapped air keeps us warm.",
        },
        {
          title: "Vacuum stops two modes, not three",
          body: "The vacuum in a thermos flask stops conduction and convection, because both need a medium. Radiation is cut by the silvered walls.",
        },
        {
          title: "Black gains fast and loses fast",
          body: "A black container heats faster in the Sun and also cools faster in the shade. A white one is slower both ways.",
        },
        {
          title: "Melting ice does not warm up",
          body: "Its temperature stays at 0 °C while it melts, however much heat is given.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2snpph-pressure",
      name: "Pressure, winds and weather",
      intuition:
        "Water presses harder the deeper you go, and air presses on everything from above. Where warm air rises, the pressure drops and air rushes in: that is wind, and over a warm sea it can grow into a cyclone.",
      definition:
        "- **Liquids exert pressure** on the bottom and the walls of their container. The pressure **increases with depth**, so water from a lower hole comes out with greater force, and the wall of a dam is made thicker at the bottom.\n" +
        "- **Air exerts pressure** (atmospheric pressure) in all directions. It holds a rubber sucker to a wall, and it stops water flowing out of a **sealed** bottle through a small hole.\n" +
        "- Atmospheric pressure **falls with height**, and so does the **boiling point** of water. On high mountains water boils below 100 °C and food cooks slowly; a **pressure cooker** raises the pressure and the boiling point.\n" +
        "- A liquid pushes **upward** on an object in it: the **buoyant force**. An object floats if it is less dense than the liquid. A **fully submerged** object displaces liquid equal to **its own volume**, whatever its weight.\n" +
        "- **Warm air rises**, leaving **low pressure**. **Air moves from high to low pressure**: this is wind. Winds are set up by the **uneven heating** of the Earth: the equator more than the poles, land more than water.\n" +
        "- A **cyclone** forms over warm seas: warm, moist air rises, a low-pressure centre forms, and the surrounding air rushes in and rises in turn.\n" +
        "- **Evaporation** is faster at a higher temperature, with more wind, at lower humidity and over a larger surface.\n" +
        "- The Earth **rotates from west to east**, so the stars and the Sun appear to move across the sky from east to west.",
      table: {
        columns: ["Situation", "What happens", "Why"],
        rows: [
          {
            cells: ["Holes at different heights in a bottle of water", "The lowest hole gives the strongest jet", "Liquid pressure increases with depth"],
            pyqExampleId: "c28ca0c1-d89a-4f6a-b788-394972acdf46",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Hole near the bottom of a tightly capped bottle", "Water does not flow out", "Outside air pressure is greater than the pressure inside"],
            pyqExampleId: "cc24f02f-7496-4605-9d93-9f49763b41c5",
            noteAmber: "Paper II, 15 December 2024.",
          },
          {
            cells: ["Two balls of equal volume, different densities, sunk in water", "Both displace the same amount of water", "A fully submerged object displaces its own volume"],
            pyqExampleId: "cc8e0840-a219-4b77-957e-f842c3e030f8",
            noteAmber: "Paper II, 1 March 2026: the heavier ball does not displace more water.",
          },
          {
            cells: ["Warm sea, rising moist air", "A cyclone builds up", "Rising warm air leaves low pressure"],
            pyqExampleId: "02c018de-f704-4807-a1d1-30244f4a0108",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Hot, windy, dry month", "Fastest evaporation", "High temperature, high wind speed, low humidity"],
            pyqExampleId: "9110e750-b60b-416d-9227-2b24f214af41",
            noteAmber: "Paper II, 15 December 2024.",
          },
          {
            cells: ["Stars at night", "They seem to move from east to west", "The Earth rotates from west to east"],
            pyqExampleId: "0a10ac19-30b6-4808-bb35-37fc82d9db44",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "On a sunny afternoon at the seaside, the sand becomes much hotter than the sea water. In which direction will the breeze blow near the ground, and why?",
        steps: [
          "Land heats faster than water, so the air over the sand becomes warm, rises and leaves low pressure.",
          "The air over the sea is cooler, so the pressure there is higher.",
          "Air moves from high to low pressure: from the sea towards the land.",
        ],
        answer: "From the sea towards the land",
      },
      practiceSet: [
        { prompt: "Why does a rubber sucker pressed on a smooth wall stay stuck?", answer: "The air pressure outside pushes it against the wall." },
        { prompt: "Why is the wall of a dam made thicker at the bottom?", answer: "Water pressure is greatest at the bottom, because pressure increases with depth." },
        { prompt: "Air always moves from a region of ____ pressure to a region of ____ pressure.", answer: "High; low" },
        { prompt: "Name two things that make wet clothes dry faster.", answer: "Any two of: a higher temperature, more wind, lower humidity, spreading them out." },
      ],
      pyqExampleId: "1b03f65d-4d61-4d2a-9d76-b494481ee3d6",
      traps: [
        {
          title: "Rising warm air means LOW pressure",
          body: "Over a cyclone warm air rises and the pressure falls. 'Warm air rises and high pressure is created' is wrong.",
        },
        {
          title: "Boiling point falls on hills",
          body: "Lower air pressure lowers the boiling point; it does not raise it. That is why a pressure cooker is needed at high altitude.",
        },
        {
          title: "Volume, not weight, decides the water displaced",
          body: "Once both are fully under water, a heavier ball of the same volume displaces exactly as much water as a lighter one.",
        },
        {
          title: "Winds come from uneven heating",
          body: "The distance between the Earth and the Sun and the Earth's gravity do not drive the winds. Uneven heating of land, oceans and latitudes does.",
        },
      ],
    },
  ],
};
