import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_GLOBE_NOTE: SubtopicNote = {
  subtopicName: "Globe, Latitudes and Longitudes",
  title: "Globe, Latitudes and Longitudes",
  oneLineDefinition:
    "The globe is a true model of the Earth; latitudes and longitudes drawn on it form a grid that locates any place, divides the Earth into heat zones and sets the time of day.",
  whyItMatters:
    "22 questions, all from Paper II, from all eight sittings: five from August 2023, nine from the four 2024 sittings and eight from the three 2026 sittings. The most asked idea is longitude and time (nine of them), including three hard local time sums built on Indian Standard Time. Next come the tropics, the circles and the three heat zones, often as Assertion-Reason items, and then why the globe is a true model of the Earth.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgegl-globe",
      name: "The globe and its grid",
      intuition:
        "A map is the Earth flattened out, so something always gets stretched. A globe is the Earth made small, so nothing does.",
      definition:
        "- A **globe** is a true model, a miniature form, of the Earth. It is **spherical**, like the Earth, so it shows shapes, sizes and directions without stretching them.\n" +
        "- A globe is **not fixed**: it turns on a needle fixed through it at a **tilt**, just as the Earth's axis is tilted. The two ends of the needle are the **North Pole** and the **South Pole**.\n" +
        "- **Latitudes** (parallels) run east to west, parallel to the Equator, and get shorter towards the poles. **Longitudes** (meridians) run from pole to pole; they are all of equal length and meet at the poles.\n" +
        "- Together they form a **grid**. The point where a latitude meets a longitude gives the exact location of a place. They are imaginary lines, not marks on the ground.\n" +
        "- There are **360 longitudes**, one for each degree round the Earth. So the distance between two longitudes on the Equator = the length of the Equator ÷ 360, about 111 km. It shrinks towards the poles, where the meridians meet.",
      table: {
        columns: ["Question the papers ask", "Answer"],
        rows: [
          {
            cells: ["True model of the Earth", "The globe (not a map, a satellite image or a ball of another shape)"],
            pyqExampleId: "056dc3ae-46b3-4812-89c2-8c96d6b85fd2",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Purpose of latitudes and longitudes", "To locate places on the Earth"],
            pyqExampleId: "9c22d4d6-38cb-4dbb-8728-94efc54a3359",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["True statements about a globe", "Grid lines are drawn on it, it is tilted on its axis, it is a true model; it is NOT oval"],
            pyqExampleId: "ab9352de-229a-4938-a97d-996ff8b56f2f",
            noteAmber: "Paper II, August 2023.",
          },
          { cells: ["Which lines meet at the poles", "Longitudes (meridians)"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student says, 'A world map is better than a globe because it shows every country at its true size.' Is the student right?",
        steps: [
          "A map is flat, so the round Earth has to be stretched to fit it; sizes and shapes get changed, mostly near the poles.",
          "A globe keeps the Earth's round shape, so it shows sizes and shapes correctly.",
        ],
        answer: "No. The globe, not the map, shows sizes truly; a map always distorts something",
      },
      practiceSet: [
        { prompt: "Are all longitudes of equal length?", answer: "Yes. Each runs from pole to pole." },
        { prompt: "Do latitudes get longer or shorter towards the poles?", answer: "Shorter" },
        { prompt: "What fixes the exact location of a place on a globe?", answer: "The point where its latitude and its longitude meet." },
        { prompt: "How many longitudes are there in all, counting one for each degree?", answer: "360" },
      ],
      pyqExampleId: "828d3d7b-f5a6-4bb9-9052-83cd83157ce3",
      traps: [
        {
          title: "A globe is a sphere, not oval",
          body: "'It is oval in shape' and 'it is fixed' are the false statements about a globe. It is spherical and turns on a tilted axis.",
        },
        {
          title: "Divide by 360, not 180",
          body: "The Equator is a full circle of 360 degrees of longitude, so its whole length is divided by 360. Halving or doubling the length, or using 90 or 180, is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgegl-zones",
      name: "Important latitudes and the heat zones",
      intuition:
        "Where the noon Sun stands straight overhead, the land gets the most heat. The further you go from that belt, the more slanting the rays and the colder it gets.",
      definition:
        "- The **Equator** (0°) is the imaginary line midway between the poles. It divides the Earth into two equal halves: the **Northern** and **Southern Hemispheres**.\n" +
        "- Four other important parallels: **Tropic of Cancer** 23½° N, **Tropic of Capricorn** 23½° S, **Arctic Circle** 66½° N, **Antarctic Circle** 66½° S.\n" +
        "- **Torrid Zone**, between the two Tropics: the mid-day Sun is **exactly overhead at least once a year** at every latitude here, so it gets the **most heat**.\n" +
        "- **Temperate Zones**, between the Tropic of Cancer and the Arctic Circle in the north, and between the Tropic of Capricorn and the Antarctic Circle in the south: the mid-day Sun **never shines overhead** beyond the Tropics, and temperatures are **moderate**.\n" +
        "- **Frigid Zones**, between each polar circle and its pole: the Sun does not rise much above the horizon, its rays are always slanting, and it is very cold.\n" +
        "- To understand the Torrid Zone a child needs the **globe**, **latitudes** (the Tropics are latitudes) and **insolation** (heat from the Sun). Longitudes are not needed.",
      table: {
        columns: ["Line or zone", "Where", "Key fact"],
        rows: [
          {
            cells: ["Equator", "0°", "Divides the globe into two equal halves"],
            pyqExampleId: "f5c950ba-e96e-4be7-80ac-4f0761215ff8",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Tropic of Cancer and Tropic of Capricorn", "23½° N and 23½° S", "Capricorn is in the Southern Hemisphere"],
            pyqExampleId: "b0da90ab-0233-46f0-8fd3-6ae2775705e7",
            noteAmber: "Paper II, 7 February 2026: a matching item on all four lines.",
          },
          {
            cells: ["Arctic and Antarctic Circles", "66½° N and 66½° S", "Not 23½°"],
            pyqExampleId: "65e3cc7c-ea9c-4c73-a567-2c6cd432b498",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Torrid Zone", "Between the Tropics", "Mid-day Sun overhead at least once a year: most heat"],
            pyqExampleId: "28e7085d-5676-4c04-8dec-ce9c395b3ec3",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Temperate Zones", "Tropic to polar circle, in both hemispheres", "Moderate temperature; mid-day Sun never overhead"],
            pyqExampleId: "ce03bd79-0383-4075-b9a6-37f486cf9ba6",
            noteAmber: "Paper II, 1 March 2026.",
          },
          { cells: ["Frigid Zones", "Polar circle to pole", "Slanting rays, very cold"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Chennai lies at about 13° N and Moscow at about 56° N. In which heat zone does each lie, and which gets the noon Sun overhead at some time of the year?",
        steps: [
          "13° N is between the Equator and 23½° N, so Chennai is in the Torrid Zone.",
          "56° N is between 23½° N and 66½° N, so Moscow is in the North Temperate Zone.",
          "The noon Sun is overhead only within the Torrid Zone.",
        ],
        answer: "Chennai: Torrid Zone, gets the overhead Sun. Moscow: Temperate Zone, never does",
      },
      practiceSet: [
        { prompt: "At what latitude is the Antarctic Circle?", answer: "66½° S" },
        { prompt: "Which zone lies between the Arctic Circle and the North Pole?", answer: "The North Frigid Zone" },
        { prompt: "Does the Temperate Zone lie only in the Northern Hemisphere?", answer: "No. There is one in each hemisphere." },
        { prompt: "Name the three ideas a child must know before learning about the Torrid Zone.", answer: "The globe, latitudes and insolation." },
      ],
      pyqExampleId: "a13d4a37-c996-4f09-9a0f-0a7177a09a00",
      traps: [
        {
          title: "The Temperate Zone starts at the Tropic, not the Equator",
          body: "'Between the Equator and the Arctic Circle' is wrong. The North Temperate Zone runs from the Tropic of Cancer (23½° N) to the Arctic Circle (66½° N).",
        },
        {
          title: "True but not the explanation",
          body: "An Assertion that the Temperate Zone is moderate and a Reason that the noon Sun is never overhead beyond the Tropics are both true, but the Reason is also true of the Frigid Zone, which is cold. So it does not explain the moderate temperature.",
        },
        {
          title: "Overhead Sun only between the Tropics",
          body: "An option saying the noon Sun is overhead between the Tropic of Cancer and the Arctic Circle, or that the whole Southern Hemisphere gets only slanting rays, is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2xgegl-time",
      name: "Longitude and time",
      intuition:
        "The Earth turns towards the east, so places to the east see the Sun first. Their clocks are ahead; places to the west are behind.",
      definition:
        "- The **Prime Meridian** (0°) passes through **Greenwich**, near London. Longitudes run 180° east and 180° west of it.\n" +
        "- The Earth **rotates from west to east**, through 360° in 24 hours. So it turns **15° in one hour** and **1° in 4 minutes**. A one-hour time zone covers 15° of longitude.\n" +
        "- **Local time**: when the Sun is at its highest point in the sky (mid-day) a watch at that place can be set to 12 o'clock. Such a watch shows the local time of that place, which depends on its longitude.\n" +
        "- Places **east** of a meridian are **ahead** of it in time (add); places **west** are **behind** (subtract).\n" +
        "- **Indian Standard Time (IST)** is the local time of **82½° E** (82°30′ E), the standard meridian of India. IST is 5 hours 30 minutes ahead of Greenwich time.\n" +
        "- Minutes of arc: 15′ = 0.25°, 30′ = 0.5°, 45′ = 0.75°.",
      formula: {
        label: "Time difference from longitude",
        latex: "\\text{Time difference (minutes)} = \\text{Longitude difference (degrees)} \\times 4",
      },
      authoredExample: {
        prompt:
          "A school bell rings at 10:00 a.m. IST everywhere in India. What is the local time of the bell at a place on 72°30′ E and at a place on 87°45′ E?",
        options: [
          "9:20 a.m. and 10:21 a.m.",
          "10:40 a.m. and 9:39 a.m.",
          "9:40 a.m. and 10:15 a.m.",
          "10:20 a.m. and 9:21 a.m.",
        ],
        steps: [
          "IST is the local time of 82°30′ E, that is 82.5° E.",
          "First place: 82.5 − 72.5 = 10° to the west. 10 × 4 = 40 minutes behind. 10:00 a.m. − 40 minutes = 9:20 a.m.",
          "Second place: 87°45′ = 87.75°. 87.75 − 82.5 = 5.25° to the east. 5.25 × 4 = 21 minutes ahead. 10:00 a.m. + 21 minutes = 10:21 a.m.",
          "West is behind and east is ahead, so the first time is earlier and the second later.",
        ],
        answer: "(A) 9:20 a.m. and 10:21 a.m.",
      },
      selfCheckExample: {
        prompt: "When it is 6:00 a.m. at Greenwich, what is the local time at 30° W?",
        steps: [
          "30 × 4 = 120 minutes, which is 2 hours.",
          "West of Greenwich is behind, so subtract: 6:00 a.m. − 2 hours = 4:00 a.m.",
        ],
        answer: "4:00 a.m.",
      },
      practiceSet: [
        { prompt: "It is 12 noon at Greenwich. What is the local time at 15° E?", answer: "1:00 p.m.", method: "15 × 4 = 60 minutes ahead." },
        { prompt: "It is 10:00 a.m. at Greenwich. What is the local time at 75° W?", answer: "5:00 a.m.", method: "75 × 4 = 300 minutes = 5 hours behind." },
        { prompt: "By how much is IST ahead of Greenwich time?", answer: "5 hours 30 minutes", method: "82.5 × 4 = 330 minutes." },
        { prompt: "Two places are 1° of longitude apart. What is the difference in their local times?", answer: "4 minutes" },
      ],
      pyqExampleId: "3d0a2e9b-d439-496e-a082-16ac5dd00081",
      traps: [
        {
          title: "East adds, west subtracts",
          body: "The most common slip is reversing the sign. Since the Earth turns west to east, the eastern place sees noon first, so its clock is ahead.",
        },
        {
          title: "The Earth rotates west to east",
          body: "A Reason saying the Earth rotates from east to west is false, even when the Assertion (places west of Greenwich are behind) is true.",
        },
        {
          title: "Convert the minutes of arc first",
          body: "In 91°15′ the 15′ is a quarter of a degree, not 0.15°. Turn 15′, 30′ and 45′ into 0.25, 0.5 and 0.75 before multiplying by 4.",
        },
      ],
    },
  ],
};
