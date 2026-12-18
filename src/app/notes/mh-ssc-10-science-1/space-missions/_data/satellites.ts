import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_SM_SATELLITES_NOTE: SubtopicNote = {
  subtopicName: "Artificial Satellites and Their Orbits",
  title: "Artificial Satellites, Their Orbits, Critical Velocity and Escape Velocity",
  oneLineDefinition:
    "An artificial satellite is a manmade object revolving around the earth or another planet in a fixed orbit; its function decides its orbit (low, medium or high earth orbit), and it stays there because it is given the critical velocity √(GM/(R+h)).",
  whyItMatters:
    "21 questions, nine of them from board papers. The board asked the orbit of the Hubble telescope as a correlation (2019), what an artificial satellite is with two types (2020), the first artificial satellite (2020), the height of a medium earth orbit (2023) and of a high earth orbit (2025), a table and a chart of satellite types, functions, Indian series and launchers (both 2025), and twice in 2026 why geostationary satellites are not useful for studying the polar regions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-sm-types",
      name: "Artificial satellites and their types",
      intuition:
        "Every satellite is sent up to do one job: carry phone and TV signals, watch the weather, tell you where you are, or watch the land. The job decides the type, the Indian series and the launcher.",
      definition:
        "- **Natural satellite:** an astronomical object orbiting the earth or any other planet. The moon is the earth's only natural satellite.\n" +
        "- **Artificial satellite:** a manmade object that revolves around the earth or any other planet in a fixed orbit.\n" +
        "- The first artificial satellite, **Sputnik**, was sent to space by the **Soviet Union in 1957**. Today more than a thousand satellites orbit the earth.\n" +
        "- Satellites work on **solar energy**: solar photovoltaic panels are attached on both sides like wings. Instruments in them receive signals from the earth and transmit signals to it.\n" +
        "- Satellites are classified by their **function** (table below). A military satellite collects information for security.",
      table: {
        columns: ["Type of satellite", "Function", "Indian series and launcher"],
        rows: [
          {
            cells: ["Weather satellite", "Study and prediction of weather", "INSAT and GSAT; GSLV"],
            pyqExampleId: "43e15648-f760-46f6-8847-8e7fcb0277de",
            noteAmber: "Board 2025 asked a table of type, function, series and launcher; another 2025 chart asked the same with IRNSS, weather and earth observation.",
          },
          {
            cells: ["Communication satellite", "Establish communication between different locations in the world using specific waves", "INSAT and GSAT; GSLV"],
            pyqExampleId: "d087adfb-83ad-42a3-a8cf-7e0d94b2e0e2",
            noteAmber: "Board 2020 asked what an artificial satellite is, with two types and their functions.",
          },
          { cells: ["Broadcast satellite", "Telecasting of television programmes", "INSAT and GSAT; GSLV"] },
          { cells: ["Navigational satellite", "Fix the location of any place on the earth's surface by its precise latitude and longitude", "IRNSS; PSLV"] },
          { cells: ["Earth observation satellite", "Study forests, deserts, oceans and polar ice; explore and manage natural resources; guide during floods and earthquakes", "IRS; PSLV"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the type of satellite, its Indian series and its launcher for the job of studying forests and managing natural resources.",
        steps: [
          "Studying forests, oceans and natural resources is the function of an earth observation satellite.",
          "India's series for it is IRS, launched by PSLV.",
        ],
        answer: "Earth observation satellite; IRS; PSLV",
      },
      practiceSet: [
        { prompt: "Which country sent the first artificial satellite, and in which year?", answer: "The Soviet Union, in 1957 (Sputnik)" },
        { prompt: "Why are solar panels fixed on both sides of a satellite?", answer: "Satellites work on solar energy" },
        { prompt: "Name the Indian satellite series used to fix the location of any place on the earth.", answer: "IRNSS" },
      ],
      pyqExampleId: "43e15648-f760-46f6-8847-8e7fcb0277de",
      traps: [
        {
          title: "Pairing a series with the wrong launcher",
          body: "IRNSS and IRS go up on PSLV; INSAT and GSAT go up on GSLV. Learn them as pairs, because the board table asks the launcher too.",
        },
        {
          title: "Calling the moon artificial or the earth's many satellites natural",
          body: "The moon is the earth's only natural satellite. Everything else orbiting the earth that people built is artificial.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-sm-orbits",
      name: "Low, medium and high earth orbits",
      intuition:
        "The higher the orbit, the longer one round takes. At about 35780 km a round takes a day, the same as the earth's spin, so the satellite seems to hang over one spot.",
      definition:
        "- A satellite's **function** decides the **height** of its orbit, whether the orbit is **circular or elliptical**, and whether it is parallel to the equator or at an angle to it.\n" +
        "- **High earth orbit** (35780 km or more): a satellite at 35780 km takes about 24 hours per revolution. If its orbit is parallel to the equator it appears stationary with respect to the earth (like two vehicles moving side by side at the same speed). These are **geosynchronous** (geostationary) satellites. They watch one part of the earth continuously, so they are used for meteorology and for carrying telephone, television and radio signals.\n" +
        "- **Medium earth orbit** (2000 km to 35780 km): satellites take 2 to 24 hours per revolution. Some move in circular orbits about 20,200 km high: global positioning satellites.\n" +
        "- **Give reason: geostationary satellites are not useful for studying the polar regions.** They orbit above the equator, so they do not pass over the poles. For this, **elliptical medium earth orbits passing over the polar regions**, called **polar orbits**, are used.\n" +
        "- **Low earth orbit** (180 km to 2000 km): satellites for scientific experiments and atmospheric studies; about 90 minutes per revolution. The International Space Station and the Hubble telescope are in low earth orbits.",
      table: {
        columns: ["Orbit", "Height above the earth's surface", "Time for one revolution", "Used for"],
        rows: [
          {
            cells: ["Low earth orbit", "180 km to 2000 km", "About 90 minutes", "Scientific experiments, atmospheric studies, International Space Station, Hubble telescope"],
            pyqExampleId: "b700394d-6505-4e40-bf68-ebd75c3fac48",
            noteAmber: "Board 2019 asked the orbit of the Hubble telescope from its height of 569 km.",
          },
          {
            cells: ["Medium earth orbit", "2000 km to 35780 km", "2 to 24 hours", "Polar orbits over the poles; global positioning satellites at about 20,200 km"],
            pyqExampleId: "b1fbf7bb-ae0d-42ba-9ee4-bc534508f110",
            noteAmber: "Board 2023 asked which of four heights lies in a medium earth orbit.",
          },
          {
            cells: ["High earth orbit", "35780 km or more", "About 24 hours at 35780 km", "Geostationary satellites: weather, telephone, television, radio"],
            pyqExampleId: "a172e194-018d-402a-99df-5a0843d0441c",
            noteAmber: "Board 2025 asked the height of a high earth orbit.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A satellite revolves 1200 km above the earth's surface. Name its orbit and one use of such an orbit.",
        steps: [
          "1200 km lies between 180 km and 2000 km.",
          "So it is a low earth orbit, used for scientific experiments and atmospheric studies.",
        ],
        answer: "Low earth orbit; scientific experiments or atmospheric studies",
      },
      practiceSet: [
        { prompt: "What are polar orbits?", answer: "Elliptical medium earth orbits passing over the polar regions" },
        { prompt: "Why do geostationary satellites appear stationary from the earth?", answer: "They take about 24 hours per revolution in an orbit parallel to the equator, the same time the earth takes to rotate" },
        { prompt: "In which orbit do global positioning satellites revolve?", answer: "Medium earth orbit, in circular orbits about 20,200 km high" },
      ],
      pyqExampleId: "e622e17e-06ab-4793-a853-e723147f385b",
      traps: [
        {
          title: "The wrong replacement orbit",
          body: "For the polar regions the book uses polar orbits: elliptical MEDIUM earth orbits passing over the poles. Do not write low earth orbit here.",
        },
        {
          title: "Mixing up the boundary heights",
          body: "The three numbers are 180 km, 2000 km and 35780 km. Low is 180 to 2000, medium 2000 to 35780, high from 35780 up.",
        },
        {
          title: "A reason without the equator",
          body: "Saying 'they are too far away' misses the point. The reason is that they orbit above the equator, so they never pass over the poles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-sm-critical",
      name: "Critical velocity and the time for one revolution",
      intuition:
        "A satellite stays up because the earth's pull is exactly what is needed to bend its path into a circle. Higher up the pull is weaker, so a slower speed is enough.",
      definition:
        "- The launcher takes the satellite to the height of its orbit; then the satellite is given a specific velocity, the **critical velocity** \\(v_c\\), **tangential** to the orbit, and it starts revolving.\n" +
        "- The centripetal force \\(\\dfrac{mv_c^2}{R+h}\\) is provided by gravity \\(\\dfrac{GMm}{(R+h)^2}\\). Equating them: \\(v_c = \\sqrt{\\dfrac{GM}{R+h}}\\).\n" +
        "- \\(v_c\\) **does not depend on the mass of the satellite**.\n" +
        "- As the **height increases, the critical velocity decreases**.\n" +
        "- Time for one revolution: distance \\(2\\pi r\\) divided by speed, \\(T = \\dfrac{2\\pi (R+h)}{v_c}\\).\n" +
        "- Book values: \\(G = 6.67 \\times 10^{-11}\\) N m²/kg², mass of the earth \\(M = 6 \\times 10^{24}\\) kg, radius \\(R = 6400\\) km \\(= 6.4 \\times 10^{6}\\) m.",
      formula: {
        label: "Critical velocity and period",
        latex: "v_c = \\sqrt{\\dfrac{GM}{R+h}} \\qquad T = \\dfrac{2\\pi (R+h)}{v_c}",
        symbols: [
          { symbol: "\\(M\\)", meaning: "mass of the earth" },
          { symbol: "\\(R\\)", meaning: "radius of the earth" },
          { symbol: "\\(h\\)", meaning: "height of the satellite above the earth's surface" },
          { symbol: "\\(R+h\\)", meaning: "radius of the orbit, from the centre of the earth" },
        ],
      },
      authoredExample: {
        prompt: "A satellite revolves 1600 km above the earth's surface. Find its critical velocity and the time it takes for one revolution. (\\(G = 6.67 \\times 10^{-11}\\) N m²/kg², \\(M = 6 \\times 10^{24}\\) kg, \\(R = 6400\\) km, \\(\\pi = 3.14\\))",
        steps: [
          "Given: \\(R + h = 6400 + 1600 = 8000\\) km \\(= 8 \\times 10^{6}\\) m.",
          "Formula: \\(v_c = \\sqrt{\\dfrac{GM}{R+h}}\\).",
          "Substitution: \\(v_c = \\sqrt{\\dfrac{6.67 \\times 10^{-11} \\times 6 \\times 10^{24}}{8 \\times 10^{6}}} = \\sqrt{5.0025 \\times 10^{7}} \\approx 7073\\) m/s \\(\\approx 7.07\\) km/s.",
          "Period: \\(T = \\dfrac{2\\pi (R+h)}{v_c} = \\dfrac{2 \\times 3.14 \\times 8000}{7.07} = \\dfrac{50240}{7.07} \\approx 7106\\) s.",
          "\\(7106\\) s is about 118 minutes, nearly 2 hours (km with km/s gives seconds).",
        ],
        answer: "About 7.07 km/s; about 7106 s (nearly 2 hours)",
      },
      selfCheckExample: {
        prompt: "The radius of satellite B's orbit is 4 times that of satellite A's. How does B's critical velocity compare with A's?",
        steps: [
          "\\(v_c = \\sqrt{\\dfrac{GM}{r}}\\), so \\(v_c \\propto \\dfrac{1}{\\sqrt{r}}\\).",
          "\\(\\sqrt{4} = 2\\), so B's velocity is half of A's.",
        ],
        answer: "B moves at half the critical velocity of A",
      },
      practiceSet: [
        { prompt: "A satellite is 1000 km above the earth (radius 6400 km). What is the radius of its orbit?", answer: "7400 km" },
        { prompt: "Does the critical velocity of a satellite depend on its mass?", answer: "No" },
        { prompt: "True or false: a satellite in a higher orbit has a greater critical velocity.", answer: "False; the critical velocity decreases as the height increases" },
      ],
      pyqExampleId: "e999b785-5f18-456f-a256-cdb8b8bf1cc3",
      traps: [
        {
          title: "Using the height as the radius",
          body: "In both formulae the distance is \\(R + h\\), measured from the centre of the earth. Add the earth's radius first.",
        },
        {
          title: "Mixed units",
          body: "Put \\(R + h\\) in metres for \\(v_c\\) (G is in SI units). For T, km with km/s or m with m/s; the answer comes in seconds, so divide by 3600 for hours.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-sm-escape",
      name: "Escape velocity for missions away from the earth",
      intuition:
        "To leave the earth for good, a spacecraft must start fast enough that the earth's pull can never stop it and bring it back. For the earth that speed is about 11.2 km/s.",
      definition:
        "- A spacecraft going to outer space must escape the earth's gravitational force, so its **initial velocity must be greater than the escape velocity** of the earth.\n" +
        "- \\(v_{esc} = \\sqrt{\\dfrac{2GM}{R}}\\), where M and R are the mass and radius of the planet.\n" +
        "- For the earth: \\(v_{esc} = 11.18\\) km/s, so a spacecraft must have a minimum velocity of **11.2 km/s**.\n" +
        "- Escape velocity depends on the mass and radius of the planet, not on the spacecraft. A smaller body such as the moon has a smaller escape velocity.",
      formula: {
        label: "Escape velocity",
        latex: "v_{esc} = \\sqrt{\\dfrac{2GM}{R}}",
        symbols: [
          { symbol: "\\(M\\)", meaning: "mass of the planet" },
          { symbol: "\\(R\\)", meaning: "radius of the planet" },
          { symbol: "\\(G\\)", meaning: "gravitational constant" },
        ],
      },
      authoredExample: {
        prompt: "Find the escape velocity of the earth. (\\(G = 6.67 \\times 10^{-11}\\) N m²/kg², \\(M = 6 \\times 10^{24}\\) kg, \\(R = 6.4 \\times 10^{6}\\) m)",
        steps: [
          "Formula: \\(v_{esc} = \\sqrt{\\dfrac{2GM}{R}}\\).",
          "Substitution: \\(v_{esc} = \\sqrt{\\dfrac{2 \\times 6.67 \\times 10^{-11} \\times 6 \\times 10^{24}}{6.4 \\times 10^{6}}} = \\sqrt{1.2506 \\times 10^{8}}\\).",
          "\\(v_{esc} \\approx 11.18 \\times 10^{3}\\) m/s \\(= 11.18\\) km/s.",
        ],
        answer: "11.18 km/s, about 11.2 km/s",
      },
      selfCheckExample: {
        prompt: "A planet has the same radius as the earth but 9 times its mass. What is its escape velocity? (Earth: 11.2 km/s)",
        steps: [
          "With R the same, \\(v_{esc} \\propto \\sqrt{M}\\).",
          "\\(\\sqrt{9} = 3\\), so \\(v_{esc} = 3 \\times 11.2 = 33.6\\) km/s.",
        ],
        answer: "33.6 km/s",
      },
      practiceSet: [
        { prompt: "A planet has the earth's mass but 4 times its radius. Find its escape velocity (earth: 11.2 km/s).", answer: "5.6 km/s" },
        { prompt: "What minimum velocity must a spacecraft have to leave the earth for outer space?", answer: "11.2 km/s" },
        { prompt: "True or false: the escape velocity on the moon is less than that on the earth.", answer: "True; the moon is much smaller and lighter than the earth" },
      ],
      pyqExampleId: "2e40877a-0b5c-4c53-9a60-d9fe09955fbd",
      traps: [
        {
          title: "Less than the escape velocity",
          body: "To go away from the earth's field the velocity must be GREATER than the escape velocity. Any slower and the spacecraft falls back.",
        },
        {
          title: "Changing mass and radius together",
          body: "Work out the factor under the square root first: mass times a number, divided by radius times a number. Then take the square root of that factor.",
        },
      ],
    },
  ],
};
