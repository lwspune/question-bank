import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_MENSURATION_NOTE: SubtopicNote = {
  subtopicName: "Mensuration, Counting, Sets and Clocks",
  title: "Mensuration, Counting, Sets and Clocks",
  oneLineDefinition:
    "Use the area and volume formulas MPSC asks for, read heights from right triangles, count pairs and fill a two-set Venn diagram, and correct a watch that runs fast.",
  whyItMatters:
    "Sixteen questions in the bank: six on area and volume, two on heights, six count pairs or fill a Venn diagram, and two are about watches.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatme-area",
      name: "Area, perimeter and volume",
      intuition:
        "Know the few formulas, keep the units the same, and remember that melting and recasting keeps the volume the same.",
      definition:
        "- **Circle:** area πr², circumference 2πr. Take π as 22/7 when the radius is a multiple of 7.\n" +
        "- **Ring (a path around a circle):** area = π(R² − r²), with R the outer radius.\n" +
        "- **Sphere:** volume (4/3)πr³. **Cylinder:** πr²h. **Cone:** (1/3)πr²h.\n" +
        "- **Recasting:** number of new solids = volume of the old ÷ volume of one new solid.\n" +
        "- **Tiles:** number = floor area ÷ area of one tile, both in the same unit.\n" +
        "- **Rectilinear shape** (all corners right angles, like an L or a staircase): its perimeter equals that of the rectangle that encloses it. If a side has a notch, like a U, add twice the depth of the notch.",
      authoredExample: {
        prompt: "A garden 50 m by 30 m has a path 5 m wide all around it, outside. What is the area of the path?",
        steps: [
          "Outer rectangle: (50 + 10) by (30 + 10) = 60 by 40 = 2,400 m².",
          "Garden: 50 × 30 = 1,500 m².",
          "Path = 2,400 − 1,500 = 900 m².",
        ],
        answer: "900 m²",
      },
      selfCheckExample: {
        prompt: "A metal cube of side 12 cm is melted and cast into cubes of side 3 cm. How many small cubes are made?",
        steps: ["Volume of the big cube = 12³ = 1,728 cm³.", "Each small cube = 27 cm³.", "1,728 ÷ 27 = 64."],
        answer: "64",
      },
      practiceSet: [
        { prompt: "A circle's area is 154 cm². What is its circumference?", answer: "44 cm", method: "r² = 49, r = 7." },
        { prompt: "A circle has the same area as two circles of radius 6 cm and 8 cm together. Find its radius.", answer: "10 cm", method: "36 + 64 = 100." },
      ],
      pyqExampleId: "ed831f25-d8f6-43ef-84f1-01539ae8f53e",
      traps: [
        {
          title: "Metres and centimetres",
          body: "A floor in metres and a tile in centimetres must be put in one unit. 1 m² is 10,000 cm², not 100.",
        },
        {
          title: "Using the diameter as the radius",
          body: "Questions often give the diameter. Halve it before squaring, or the area comes out four times too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatme-heights",
      name: "Heights and distances",
      intuition:
        "A pole, its shadow and the line of sight make a right triangle. Two angles, 30° and 60°, cover nearly every question, with tan 30° = 1/√3 and tan 60° = √3.",
      definition:
        "1. Draw the right triangle: height up, distance along the ground.\n" +
        "2. **tan(angle) = height ÷ ground distance.**\n" +
        "3. **Two poles on either side of a road:** write each distance in terms of the common height and set their sum equal to the road's width.\n" +
        "- **A broken tree:** the standing part, the ground and the fallen part form a right triangle; the fallen part plus the standing part is the whole height. Use Pythagoras.",
      authoredExample: {
        prompt: "From a point 30 m from the foot of a tower, the top is seen at 60°. How tall is the tower?",
        steps: ["tan 60° = height ÷ 30.", "√3 = height ÷ 30.", "Height = 30√3 m."],
        answer: "30√3 m",
      },
      selfCheckExample: {
        prompt: "A 16 m pole breaks and its top touches the ground 8 m from the foot. At what height did it break?",
        steps: ["Standing part x, fallen part 16 − x.", "(16 − x)² = x² + 64, so 256 − 32x = 64.", "x = 6 m."],
        answer: "6 m",
      },
      practiceSet: [
        { prompt: "A ladder makes 60° with the ground and its foot is 4 m from the wall. How long is the ladder?", answer: "8 m", method: "cos 60° = 4 ÷ length." },
      ],
      pyqExampleId: "86ed044a-8055-444e-b483-3f55fb749e45",
      traps: [
        {
          title: "tan the wrong way up",
          body: "tan is the side opposite the angle over the side next to it. At the observer's point, that is height over ground distance.",
        },
        {
          title: "The fallen part as the full height",
          body: "The fallen piece is only the part above the break. Its length is the tree's height minus the standing part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatme-count",
      name: "Counting pairs, and two sets in a Venn diagram",
      intuition:
        "Every handshake, match or line joins two of the n things, and each pair is counted once. Two overlapping groups are counted by adding them and taking out the overlap once.",
      definition:
        "1. **Pairs from n:** n × (n − 1) ÷ 2. This counts handshakes, one-to-one matches, and lines through n points with no three in a line.\n" +
        "2. **Two sets:** in A or B = A + B − both.\n" +
        "3. **In neither:** total − (A + B − both).\n" +
        "- Fill a Venn diagram (वेन आकृती) from the middle out: 'both' first, then each 'only', then 'neither'.",
      authoredExample: {
        prompt: "In a group of 60 people, 35 like cricket, 30 like football and 10 like neither. How many like both?",
        steps: [
          "People who like at least one: 60 − 10 = 50.",
          "35 + 30 − both = 50.",
          "Both = 15.",
        ],
        answer: "15",
      },
      selfCheckExample: {
        prompt: "In a league each team plays every other team once, and 45 matches are played. How many teams are there?",
        steps: ["n (n − 1) ÷ 2 = 45, so n (n − 1) = 90.", "10 × 9 = 90, so n = 10."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "How many straight lines join 12 points, no three in a line?", answer: "66", method: "12 × 11 ÷ 2." },
        { prompt: "Of 50 students, 28 take Hindi and 20 take Sanskrit; 6 take both. What percent take neither?", answer: "16%", method: "50 − 42 = 8." },
      ],
      pyqExampleId: "eea76aac-bbb5-44df-812d-c58b7b332e76",
      traps: [
        {
          title: "Counting each pair twice",
          body: "n × (n − 1) counts A-with-B and B-with-A separately. Halve it for handshakes and matches.",
        },
        {
          title: "Adding the two groups",
          body: "Tea drinkers plus coffee drinkers counts the people who drink both twice. Take the overlap off once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatme-clocks",
      name: "A watch that gains time",
      intuition:
        "A fast watch runs a little more than one minute for every real minute. Turn what it shows back into real time by that ratio.",
      definition:
        "1. Write the gain as a ratio: a watch gaining g seconds in m minutes shows (60m + g) seconds for every 60m real seconds.\n" +
        "2. **Real time passed = time the watch shows passed × 60m ÷ (60m + g).**\n" +
        "3. Add the real time passed to the moment it was set right.\n" +
        "- A watch that loses time works the same way with (60m − g).",
      authoredExample: {
        prompt: "A watch gains 4 minutes every hour. It is set right at 6 a.m. When it shows 2:32 p.m., what is the real time?",
        steps: [
          "It shows 64 minutes for every 60 real minutes.",
          "It has shown 8 hours 32 minutes = 512 minutes. Real time passed = 512 × 60 ÷ 64 = 480 minutes.",
          "That is 8 hours after 6 a.m.",
        ],
        answer: "2 p.m.",
      },
      selfCheckExample: {
        prompt: "A clock gains 3 minutes in every 60. It is set right at noon. What does it show at 4 p.m. real time?",
        steps: ["In 4 real hours it gains 4 × 3 = 12 minutes.", "It shows 4:12 p.m."],
        answer: "4:12 p.m.",
      },
      practiceSet: [
        { prompt: "A watch loses 1 minute every hour. Set right at 8 a.m., what does it show at 8 p.m.?", answer: "7:48 p.m.", method: "12 hours × 1 minute." },
      ],
      pyqExampleId: "5b69fd16-79bd-476c-a26e-44c573adef9c",
      traps: [
        {
          title: "Subtracting the gain from the shown time",
          body: "The gain builds up over real time, not over the time the watch shows. Scale by the ratio rather than taking off a flat amount.",
        },
        {
          title: "Starting from midnight",
          body: "Measure from the moment the watch was set right, not from 12 o'clock.",
        },
      ],
    },
  ],
};
