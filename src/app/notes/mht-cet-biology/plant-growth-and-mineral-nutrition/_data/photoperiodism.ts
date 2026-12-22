import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_PHOTOPERIODISM_NOTE: SubtopicNote = {
  subtopicName: "Photoperiodism",
  title: "Photoperiodism: SDP, LDP, DNP and Phytochrome",
  oneLineDefinition:
    "How the length of day and night controls flowering: short day, long day and day neutral plants with their examples, the flash-of-light experiment and the red and far-red forms of phytochrome.",
  whyItMatters:
    "13 questions: three from 2025 and ten from 2026, the second biggest page. Five are on phytochrome (red 660 nm against far red 730 nm, where the pigment sits, Pr and Pfr by day), four on the broken dark period of short day plants such as tobacco and soybean, and four on the plant classes (which needs long days, count the day neutral plants, which season each flowers in).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-day-classes",
      name: "Short day, long day and day neutral plants",
      intuition:
        "Plants read the length of the night like a calendar. Some flower only when nights are long (winter), some only when nights are short (summer), and some ignore the calendar and flower all year. Most CET questions just ask you to put a plant in the right box.",
      definition:
        "**Photoperiodism** is the effect of the duration of light on flowering, a term used by **Garner and Allard (1920)** from work on **soybean** and the **Maryland Mammoth** tobacco. Light has quality, intensity and duration; **duration** controls flowering. (Light is also what plants need for **photosynthesis**.) The **leaf** receives the stimulus, and a chemical stimulus, **florigen**, moves through the phloem.\n\n" +
        "- **Critical photoperiod:** the day length above or below which a plant flowers.\n" +
        "- **Short day plants (SDP):** flower when day is shorter than the critical photoperiod, in **winter** and late summer. They are **long night plants** and need a long, **uninterrupted** dark period.\n" +
        "- **Long day plants (LDP):** need light **longer** than the critical photoperiod; flower in **summer**. They are **short night plants**.\n" +
        "- **Day neutral plants (DNP):** flower **throughout the year**, whatever the day length.",
      table: {
        columns: ["Class", "Flowers in", "Book examples"],
        rows: [
          { cells: ["Short day (long night)", "Winter and late summer", "Dahlia, aster, tobacco, chrysanthemum, soybean, Xanthium (cocklebur)"] },
          { cells: ["Long day (short night)", "Summer", "Pea, radish, sugar beet, cabbage, spinach, wheat, poppy"] },
          {
            cells: ["Day neutral", "Throughout the year", "Cucumber, tomato, cotton, sunflower, maize, balsam"],
            noteAmber: "26 April 2026 Shift I: in a list of fourteen plants, four (tomato, cotton, maize, balsam) are day neutral.",
            pyqExampleId: "e7ed3f6a-d47f-4b7e-9d6e-bed44b9f91af",
          },
        ],
      },
      pyqExampleId: "2e26989a-fcc0-4c5e-a930-259fca0be96d",
      selfCheckExample: {
        prompt: "How many of these are short day plants: chrysanthemum, radish, Xanthium, sunflower, soybean, cucumber, spinach?",
        steps: [
          "Short day: chrysanthemum, Xanthium, soybean.",
          "Long day: radish, spinach. Day neutral: sunflower, cucumber.",
        ],
        answer: "Three.",
      },
      practiceSet: [
        { prompt: "In which season do long day plants usually flower?", answer: "Summer" },
        { prompt: "Why are short day plants also called long night plants?", answer: "They need a long, uninterrupted dark period to flower" },
        { prompt: "Is cucumber a short day, long day or day neutral plant?", answer: "Day neutral" },
        { prompt: "Which organ of the plant receives the photoperiodic stimulus?", answer: "The leaf" },
      ],
      traps: [
        {
          title: "Wheat is long day; Xanthium and chrysanthemum are short day",
          body: "A stem asking for a plant that needs light **longer than the critical photoperiod** wants a **long day** plant. Of the usual options only **wheat** (or pea, radish, spinach) fits; chrysanthemum and Xanthium are short day, cucumber is day neutral.",
        },
        {
          title: "Cucumber and maize are not short day",
          body: "Cucumber, tomato, cotton, sunflower, maize and balsam are **day neutral**. Counting them as short day plants in a 'how many' question gives a wrong count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-dark-period",
      name: "The critical dark period and the flash of light",
      intuition:
        "What a short day plant really measures is the night. Give it a long night and it flowers; switch on a light for a moment in the middle of that night and, to the plant, the long night is gone. A long day plant is the reverse: a flash in its long night helps it flower.",
      definition:
        "- **SDP** need a **long uninterrupted dark period**. If the dark period is interrupted **even by a flash of light**, **SDP will not flower** (tobacco, soybean).\n" +
        "- **LDP** need only a short dark period, or none. When a long dark period is broken by a brief flash of light, **LDP can flower**.\n" +
        "- A red flash in the dark followed at once by far red light cancels the red flash, so an SDP still flowers.",
      table: {
        columns: ["Condition", "Short day plant (tobacco)", "Why"],
        rows: [
          { cells: ["Short light period, long unbroken dark", "Flowers", "Its critical dark period is met"] },
          {
            cells: ["Long dark broken by a flash of light", "Does not flower", "The flash breaks the dark period"],
            noteAmber: "21 April 2026 Shift I: SDP need a long uninterrupted dark period; the claim that a flash of light makes them flower is false. 9 April 2025 Shift I showed the same as a figure.",
            pyqExampleId: "5c7a7f34-2d85-42db-b8ca-e59e452c7be7",
          },
          {
            cells: ["Red flash in the dark, then far red at once", "Flowers", "Far red cancels the red flash"],
            noteAmber: "22 April 2026 Shift II: tobacco flowers in every condition except a long uninterrupted light period.",
            pyqExampleId: "811ec6cb-26de-426b-a3c2-610d2c15c220",
          },
          { cells: ["Long uninterrupted light", "Does not flower", "There is no long dark period at all"] },
        ],
      },
      pyqExampleId: "901180e1-917c-4f85-a5d1-5a6f3d9bf558",
      selfCheckExample: {
        prompt: "A grower keeps chrysanthemums under long nights, but a security lamp flicks on for one minute every midnight. Will they flower? Explain.",
        steps: [
          "Chrysanthemum is a short day plant and needs a long, uninterrupted dark period.",
          "Even a brief flash breaks that dark period.",
        ],
        answer: "No. The flash interrupts the critical dark period, so the short day plant does not flower.",
      },
      practiceSet: [
        { prompt: "What happens to a long day plant if its long night is broken by a flash of light?", answer: "It can flower" },
        { prompt: "Name two short day plants other than tobacco and soybean.", answer: "Any two of dahlia, aster, chrysanthemum and Xanthium" },
        { prompt: "Does a short day plant flower under a long uninterrupted light period?", answer: "No" },
        { prompt: "A short day plant gets a red flash at midnight and then far red light at once. Does it flower?", answer: "Yes; the far red light cancels the red flash" },
      ],
      traps: [
        {
          title: "A flash stops SDP; it does not help them",
          body: "Options such as 'will flower immediately' or 'will give more flowers' catch a student who thinks more light means more flowers. For **short day** plants a flash in the dark means **no flowering**.",
        },
        {
          title: "The flash does not ruin the plant for good",
          body: "'Cannot be made to flower again' is wrong. Give the short day plant an unbroken long night and it flowers; the flash only spoils that night.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-phytochrome",
      name: "Phytochrome: Pr and Pfr",
      intuition:
        "Phytochrome is a light switch in the leaf with two positions. Red light flips it one way, far red light flips it back. Whichever position the switch is left in at the end decides whether the plant flowers.",
      definition:
        "- **Hendricks and Borthwick (1952):** flowering of SDP is stopped if the dark period is broken by a flash of **red light (660 nm)**. If this is **immediately followed by far red light (730 nm)**, SDP **flower**. So a pigment receives the stimulus.\n" +
        "- The leaves have a light-receiving **proteinaceous pigment, phytochrome**, that induces flowering. The book calls them **biloproteins located in the cell membrane** of green cells.\n" +
        "- It exists in **two interconvertible forms**: **Pr** (red absorbing) and **Pfr** (far red absorbing). Red light (660 nm) turns Pr into Pfr; far red light (730 nm) turns Pfr back into Pr.\n" +
        "- **By day Pfr accumulates**: it **inhibits flowering in SDP** but starts it in LDP. **In the dark Pfr changes to Pr**, which promotes flowering in SDP and inhibits it in LDP.\n" +
        "- Control of form by light and phytochrome is **photomorphogenesis**.",
      table: {
        columns: ["Light or time", "Phytochrome change", "Effect on SDP"],
        rows: [
          { cells: ["Red light, 660 nm", "Pr becomes Pfr", "Flowering stopped"] },
          {
            cells: ["Far red light, 730 nm", "Pfr becomes Pr", "Flowering allowed"],
            noteAmber: "9 April 2025 Shift I: the red flash is reversed by far red light of 730 nm.",
            pyqExampleId: "ba96f051-f9ab-43bd-87ea-b228c563ec7d",
          },
          {
            cells: ["Daytime", "Pfr builds up", "Inhibited (LDP helped)"],
            noteAmber: "25 April 2026 Shift I: two interconvertible forms, and Pfr by day inhibits SDP; Pr does not build up by day.",
            pyqExampleId: "795c4307-1d0e-4a85-9890-8e542bccf9c5",
          },
          { cells: ["Dark period", "Pfr changes into Pr", "Promoted (LDP inhibited)"] },
        ],
      },
      pyqExampleId: "baf580b5-11be-4523-83bd-1ac2a9e2afe7",
      selfCheckExample: {
        prompt: "A short day plant gets, in the middle of its long night, a red flash, then far red, then red again. Will it flower?",
        steps: [
          "Each flash resets the switch; only the last one counts.",
          "The last flash is red (660 nm), which leaves phytochrome as Pfr.",
          "Pfr in the dark period inhibits flowering in short day plants.",
        ],
        answer: "No. The last flash is red, so the plant ends with Pfr and does not flower.",
      },
      practiceSet: [
        { prompt: "Which wavelength converts Pr into Pfr?", answer: "Red light, 660 nm" },
        { prompt: "Which form of phytochrome builds up during the day?", answer: "Pfr" },
        { prompt: "Where does the book place phytochrome in the cell?", answer: "In the cell membrane of green cells" },
        { prompt: "What is control of morphogenesis by light and phytochrome called?", answer: "Photomorphogenesis" },
      ],
      traps: [
        {
          title: "Far red is 730 nm; red is 660 nm",
          body: "Options mix the colour and the number ('far red of 660 nm', 'red of 730 nm'). **Red = 660 nm, far red = 730 nm.** Only 'far red light of 730 nm' reverses the red flash.",
        },
        {
          title: "Phytochrome is not in the chloroplast stroma",
          body: "An assertion placing the leaf's photoreceptor in the **stroma of the chloroplast** is **false**, even though the name phytochrome is right. The book places it in the **cell membrane**.",
        },
      ],
    },
  ],
};
