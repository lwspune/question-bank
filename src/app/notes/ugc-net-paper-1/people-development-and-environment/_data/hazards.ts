import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_PD_HAZARDS_NOTE: SubtopicNote = {
  subtopicName: "Natural hazards and disasters",
  title: "Natural hazards and disasters",
  oneLineDefinition:
    "Earthquakes and tsunamis (how they are measured and the waves they send out), and the major environmental disasters in the order they happened.",
  whyItMatters:
    "5 questions, one each from five shifts. Two are on earthquakes (the scale that measures damage, and which seismic waves exist), one asks what kind of wave a tsunami is, one puts five disasters from the Los Angeles smog to Fukushima in order, and one ranks Indian states by climate vulnerability.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnpdhz-earthquakes",
      name: "Earthquakes, seismic waves and tsunamis",
      intuition:
        "Two numbers describe an earthquake: how much energy it released at the source, and how much damage it did where you stand. They are measured on different scales.",
      definition:
        "- An earthquake starts at the **focus** (hypocentre) underground; the point on the surface directly above it is the **epicentre**.\n" +
        "- **Magnitude** is the energy released, on the **Richter** scale (now mostly the moment magnitude scale). **Intensity** is the shaking and damage seen at a place, on the **Mercalli** (Modified Mercalli) scale.\n" +
        "- **Body waves:** **P waves** (primary) are longitudinal, the fastest, and pass through solids and liquids; **S waves** (secondary) are transverse and pass through solids only.\n" +
        "- **Surface waves:** **Love** and **Rayleigh** waves are the slowest and do the most damage. There is no 'Q wave'.\n" +
        "- A **tsunami** is a series of sea waves set off by an undersea earthquake, landslide or volcanic eruption. It travels fast in the deep ocean and rises tall in shallow water. The water moves in orbits, up and down and also back and forth, so a tsunami has features of both **transverse** and **longitudinal** waves.",
      table: {
        columns: ["Term", "Meaning", "Remember"],
        rows: [
          { cells: ["Magnitude", "Energy released at the source", "Richter scale"] },
          { cells: ["Intensity", "Shaking and damage at a place", "Mercalli scale"] },
          { cells: ["P wave", "Primary, longitudinal, fastest", "Through solids and liquids"] },
          { cells: ["S wave", "Secondary, transverse", "Through solids only"] },
          { cells: ["Love and Rayleigh waves", "Surface waves", "Slowest, most damaging"] },
          { cells: ["Tsunami", "Sea waves from an undersea disturbance", "Orbital water motion"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A seismograph far from an earthquake records its waves. Which kind arrives first, and which kind of body wave cannot cross the Earth's liquid outer core?",
        steps: [
          "P waves are the fastest seismic waves, so they arrive first.",
          "S waves are transverse and travel only through solids, so they cannot cross the liquid outer core.",
        ],
        answer: "P waves arrive first; S waves cannot cross the outer core",
      },
      practiceSet: [
        { prompt: "Which scale measures the energy an earthquake releases?", answer: "The Richter (magnitude) scale" },
        { prompt: "Name the two kinds of surface wave.", answer: "Love waves and Rayleigh waves" },
        { prompt: "What is the point on the surface directly above an earthquake's focus called?", answer: "The epicentre" },
        { prompt: "Name a cause of a tsunami other than an earthquake.", answer: "An undersea landslide or a volcanic eruption" },
      ],
      pyqExampleId: "fb66e95f-7b8d-4598-93b6-fe811685c517",
      traps: [
        {
          title: "Energy or damage",
          body: "Richter and magnitude scales measure energy. Damage and destruction at a place are measured as intensity, on the Mercalli scale.",
        },
        {
          title: "There is no Q wave",
          body: "The seismic waves are P, S, Love and Rayleigh. A letter that sits next to P in the alphabet is not a wave.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdhz-disasters",
      name: "Major environmental disasters in order",
      intuition:
        "Hang each disaster on its decade: smog in the 1940s and 1950s, nuclear and chemical accidents in the late 1970s and 1980s, Fukushima in 2011.",
      definition:
        "- **Los Angeles smog** (first severe episode 1943) was **photochemical** smog: vehicle exhaust acted on by sunlight.\n" +
        "- The **London smog** of December **1952** was **sulphurous** (classical) smog: coal smoke mixed with winter fog. It killed thousands.\n" +
        "- **Three Mile Island** (USA, 1979) was a partial meltdown at a nuclear plant.\n" +
        "- The **Bhopal gas tragedy** (December **1984**) was a leak of **methyl isocyanate** from a pesticide plant.\n" +
        "- **Chernobyl** (April **1986**, Ukraine, then in the USSR) was a reactor explosion.\n" +
        "- **Fukushima** (March **2011**, Japan): an earthquake and tsunami disabled a nuclear plant.\n" +
        "- In India, the **Disaster Management Act, 2005** set up the National Disaster Management Authority.\n" +
        "- In a ranking question about states, fix the ends you know and check which option fits them. The Department of Science and Technology's climate vulnerability assessment placed **Jharkhand** at the top.",
      table: {
        columns: ["Event", "Year", "What happened"],
        rows: [
          { cells: ["Los Angeles smog", "1943", "Photochemical smog from vehicle exhaust"] },
          { cells: ["London smog", "1952", "Coal smoke and winter fog"] },
          { cells: ["Three Mile Island", "1979", "Nuclear accident in the USA"] },
          { cells: ["Bhopal gas tragedy", "1984", "Methyl isocyanate leak from a pesticide plant"] },
          { cells: ["Chernobyl", "1986", "Reactor explosion in Ukraine, then in the USSR"] },
          { cells: ["Fukushima", "2011", "Earthquake and tsunami disabled a nuclear plant in Japan"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "One smog forms on cold winter mornings from coal smoke, fog and sulphur dioxide. Another forms on sunny afternoons from vehicle exhaust, with ozone and PAN. Name each type and the city that gave it its classic example.",
        steps: [
          "Coal smoke with fog and sulphur dioxide is sulphurous, or classical, smog: the London smog of 1952.",
          "Exhaust acted on by sunlight, giving ozone and PAN, is photochemical smog: the Los Angeles smog.",
        ],
        answer: "Sulphurous smog (London); photochemical smog (Los Angeles)",
      },
      practiceSet: [
        { prompt: "Which gas leaked in the Bhopal disaster?", answer: "Methyl isocyanate" },
        { prompt: "In which year did the Chernobyl disaster happen?", answer: "1986" },
        { prompt: "What disabled the Fukushima nuclear plant in 2011?", answer: "An earthquake and the tsunami it caused" },
        { prompt: "Which Act set up India's National Disaster Management Authority?", answer: "The Disaster Management Act, 2005" },
      ],
      pyqExampleId: "4a64b3af-e4f2-4fd2-87d5-675227aad85e",
      traps: [
        {
          title: "Bhopal came before Chernobyl",
          body: "The two are only sixteen months apart: Bhopal in December 1984, Chernobyl in April 1986. Options often swap them.",
        },
        {
          title: "Los Angeles smog is older than London's",
          body: "London's 1952 smog is the more famous, but the first severe Los Angeles smog came in 1943. Put California first.",
        },
      ],
    },
  ],
};
