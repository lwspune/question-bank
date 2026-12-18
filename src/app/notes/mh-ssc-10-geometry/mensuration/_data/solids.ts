import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_ME_SOLIDS_NOTE: SubtopicNote = {
  subtopicName: "Surface Area and Volume of Solids",
  title: "Surface Area and Volume of Solids",
  oneLineDefinition:
    "Each solid has its own formulas for surface area and volume: cuboid and cube, cylinder and cone, sphere and hemisphere; when a solid is melted and recast, its volume does not change.",
  whyItMatters:
    "55 questions, thirty-three of them from board papers. The board asked for a cube's volume as a one-mark MCQ in 2020, 2024, 2025 and 2026, a sphere's surface area in 2016, 2019, 2023, 2024 and 2025, and a cone's slant height or volume in 2019 and every year from 2023 to 2025. A 3 or 4 mark problem on melting or filling came in 2016, 2019, 2020 and every year from 2023 to 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgme-cube-cuboid",
      name: "Cuboid and cube",
      intuition:
        "A cuboid has three measures: length, breadth and height. A cube is a cuboid with all three equal, so one measure, its side, fixes everything about it.",
      definition:
        "- **Cuboid** (length \\(l\\), breadth \\(b\\), height \\(h\\)): lateral surface area \\(= 2h(l + b)\\), total surface area \\(= 2(lb + bh + hl)\\), volume \\(= lbh\\).\n" +
        "- **Cube** (side \\(l\\)): lateral surface area \\(= 4l^2\\), total surface area \\(= 6l^2\\), volume \\(= l^3\\).\n" +
        "- Given the **volume of a cube**, take the cube root to get the side, then use the side.\n" +
        "- An area is in square units (sq.cm), a volume in cubic units (\\(\\text{cm}^3\\)).\n" +
        "- \\(1\\ \\text{m}^3 = 1000\\) litre and \\(1000\\ \\text{cm}^3 = 1\\) litre.",
      formula: {
        label: "Cube of side l",
        latex: "V = l^3, \\qquad \\text{total surface area} = 6l^2",
        symbols: [
          { symbol: "\\(l\\)", meaning: "side of the cube" },
          { symbol: "\\(V\\)", meaning: "volume" },
        ],
      },
      authoredExample: {
        prompt:
          "An oil can is a cuboid 25 cm long, 20 cm broad and 30 cm high. How many litres of oil can it hold? (\\(1\\) litre \\(= 1000\\ \\text{cm}^3\\))",
        steps: [
          "Volume of the cuboid \\(= l \\times b \\times h\\).",
          "\\(= 25 \\times 20 \\times 30\\)",
          "\\(= 15000\\ \\text{cm}^3\\)",
          "\\(= \\dfrac{15000}{1000} = 15\\) litre",
        ],
        answer: "15 litre",
      },
      selfCheckExample: {
        prompt: "Find the total surface area of a cuboid 12 cm long, 5 cm broad and 4 cm high.",
        steps: [
          "Total surface area \\(= 2(lb + bh + hl)\\).",
          "\\(= 2(12 \\times 5 + 5 \\times 4 + 4 \\times 12)\\)",
          "\\(= 2(60 + 20 + 48) = 2 \\times 128\\)",
          "\\(= 256\\) sq.cm",
        ],
        answer: "256 sq.cm",
      },
      practiceSet: [
        { prompt: "Find the volume of a cube of side 6 cm.", answer: "\\(216\\ \\text{cm}^3\\)" },
        { prompt: "Find the lateral surface area of a cube of side 4 m.", answer: "\\(4 \\times 4^2 = 64\\ \\text{m}^2\\)" },
        { prompt: "Find the side of a cube whose volume is \\(1000\\ \\text{cm}^3\\).", answer: "10 cm" },
        { prompt: "Find the volume of a cuboid 9 cm by 4 cm by 2 cm.", answer: "\\(72\\ \\text{cm}^3\\)" },
      ],
      pyqExampleId: "91dd8469-8710-49e0-8ff7-8092e9bbea52",
      traps: [
        {
          title: "Losing a zero in a long product",
          body: "\\(50 \\times 18 \\times 10 = 9000\\), not 900. Multiply in steps and count the zeros (board 2017 asked for this cuboid's volume).",
        },
        {
          title: "Not reading the unit in the options",
          body: "A cube of volume \\(1\\ \\text{m}^3\\) has side 1 m, which is 100 cm. Check whether the options are in m or cm before choosing (textbook Problem set 7).",
        },
        {
          title: "Euler's formula is not in the present book",
          body: "The 2016 and 2018 papers asked for \\(V\\) when \\(E = 30\\) and \\(F = 12\\), using Euler's formula \\(F + V = E + 2\\) for a solid with flat faces, which gives \\(V = 20\\). That came from the old syllabus. The present Balbharati chapter does not teach it, so give it little time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-cylinder-cone",
      name: "Cylinder and cone",
      intuition:
        "A cylinder is a circle carried straight up through a height. A cone on the same base and with the same height holds one third as much. The cone's slant height is the longest side of a right triangle made by the radius and the perpendicular height.",
      definition:
        "- **Cylinder** (radius \\(r\\), height \\(h\\)): curved surface area \\(= 2\\pi rh\\), total surface area \\(= 2\\pi r(r + h)\\), volume \\(= \\pi r^2 h\\).\n" +
        "- **Cone** (radius \\(r\\), perpendicular height \\(h\\), slant height \\(l\\)): \\(l = \\sqrt{r^2 + h^2}\\), curved surface area \\(= \\pi rl\\), total surface area \\(= \\pi r(r + l)\\), volume \\(= \\dfrac{1}{3}\\pi r^2 h\\).\n" +
        "- The **perpendicular height** joins the vertex to the centre of the base. The **slant height** joins the vertex to a point on the edge of the base.\n" +
        "- A solid cone has two surfaces: one curved surface and one flat circular base.\n" +
        "- Use the value of \\(\\pi\\) the question gives, \\(\\dfrac{22}{7}\\) or 3.14.",
      formula: {
        label: "Cone",
        latex: "l = \\sqrt{r^2 + h^2}, \\qquad \\text{curved surface area} = \\pi r l, \\qquad V = \\dfrac{1}{3}\\pi r^2 h",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the base" },
          { symbol: "\\(h\\)", meaning: "perpendicular height" },
          { symbol: "\\(l\\)", meaning: "slant height" },
        ],
      },
      authoredExample: {
        prompt:
          "A cylinder has radius 14 cm and height 10 cm. Find its curved surface area and its volume. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Curved surface area \\(= 2\\pi rh = 2 \\times \\dfrac{22}{7} \\times 14 \\times 10\\)",
          "\\(= 2 \\times 22 \\times 2 \\times 10 = 880\\) sq.cm",
          "Volume \\(= \\pi r^2 h = \\dfrac{22}{7} \\times 14 \\times 14 \\times 10\\)",
          "\\(= 22 \\times 2 \\times 14 \\times 10 = 6160\\ \\text{cm}^3\\)",
        ],
        answer: "880 sq.cm and 6160 cm³",
      },
      selfCheckExample: {
        prompt:
          "A cone has radius 12 cm and slant height 13 cm. Find its perpendicular height and its curved surface area. \\((\\pi = 3.14)\\)",
        steps: [
          "\\(l^2 = r^2 + h^2\\), so \\(h^2 = 13^2 - 12^2 = 169 - 144 = 25\\) and \\(h = 5\\) cm.",
          "Curved surface area \\(= \\pi rl = 3.14 \\times 12 \\times 13\\)",
          "\\(= 489.84\\) sq.cm",
        ],
        answer: "Height 5 cm; curved surface area 489.84 sq.cm",
      },
      practiceSet: [
        { prompt: "Find the slant height of a cone with radius 8 cm and perpendicular height 6 cm.", answer: "\\(\\sqrt{64 + 36} = 10\\) cm" },
        { prompt: "Find the volume of a cone with radius 3 cm and height 14 cm. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "\\(\\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 9 \\times 14 = 132\\ \\text{cm}^3\\)" },
        { prompt: "Find the total surface area of a cylinder with radius 10 cm and height 20 cm. \\((\\pi = 3.14)\\)", answer: "\\(2 \\times 3.14 \\times 10 \\times 30 = 1884\\) sq.cm" },
        { prompt: "How many surfaces does a solid cylinder have?", answer: "Three: one curved surface and two flat circular faces" },
      ],
      pyqExampleId: "290e135e-a643-4a59-966d-e04e6f83c05a",
      traps: [
        {
          title: "Slant height in the volume formula",
          body: "The volume of a cone uses the perpendicular height \\(h\\). The slant height \\(l\\) goes only into the curved surface area. If only \\(l\\) is given, find \\(h\\) from \\(h^2 = l^2 - r^2\\) first (board 2025).",
        },
        {
          title: "A roller levels its curved surface",
          body: "In one rotation a roller covers its curved surface area \\(2\\pi rh\\), not its total surface area. Multiply by the number of rotations, and change cm to m before using a rate per sq.m (textbook Problem set 7).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-sphere",
      name: "Sphere and hemisphere",
      intuition:
        "A sphere is fixed by its radius alone. The book shows its volume with a beaker: a ball pushed into a cylindrical beaker of the same radius raises the water from one third of the height 2r to the full 2r.",
      definition:
        "- **Sphere** (radius \\(r\\)): surface area \\(= 4\\pi r^2\\), volume \\(= \\dfrac{4}{3}\\pi r^3\\).\n" +
        "- **Hemisphere**: curved surface area \\(= 2\\pi r^2\\), total surface area of a solid hemisphere \\(= 3\\pi r^2\\), volume \\(= \\dfrac{2}{3}\\pi r^3\\).\n" +
        "- The beaker activity: the water up to height \\(2r\\) is \\(2\\pi r^3\\), the water already there was \\(\\dfrac{2}{3}\\pi r^3\\), so the ball's volume is \\(2\\pi r^3 - \\dfrac{2}{3}\\pi r^3 = \\dfrac{4}{3}\\pi r^3\\).\n" +
        "- If a **diameter** is given, halve it to get \\(r\\) first.\n" +
        "- A **hollow sphere**: outer radius \\(R\\), inner radius \\(r = R\\) minus the thickness; volume of metal \\(= \\dfrac{4}{3}\\pi(R^3 - r^3)\\).",
      formula: {
        label: "Sphere",
        latex: "\\text{surface area} = 4\\pi r^2, \\qquad V = \\dfrac{4}{3}\\pi r^3",
      },
      authoredExample: {
        prompt:
          "A solid hemisphere has radius 21 cm. Find its total surface area and its volume. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Total surface area \\(= 3\\pi r^2 = 3 \\times \\dfrac{22}{7} \\times 21 \\times 21\\)",
          "\\(= 3 \\times 22 \\times 3 \\times 21 = 4158\\) sq.cm",
          "Volume \\(= \\dfrac{2}{3}\\pi r^3 = \\dfrac{2}{3} \\times \\dfrac{22}{7} \\times 21 \\times 21 \\times 21\\)",
          "\\(= 2 \\times 22 \\times 21 \\times 21 = 19404\\ \\text{cm}^3\\)",
        ],
        answer: "4158 sq.cm and 19404 cm³",
      },
      selfCheckExample: {
        prompt: "The surface area of a sphere is 1256 sq.cm. Find its radius. \\((\\pi = 3.14)\\)",
        steps: [
          "\\(4\\pi r^2 = 1256\\)",
          "\\(4 \\times 3.14 \\times r^2 = 1256\\), so \\(12.56\\,r^2 = 1256\\)",
          "\\(r^2 = 100\\), so \\(r = 10\\) cm",
        ],
        answer: "10 cm",
      },
      practiceSet: [
        { prompt: "Find the surface area of a sphere of radius 3 cm. \\((\\pi = 3.14)\\)", answer: "\\(4 \\times 3.14 \\times 9 = 113.04\\) sq.cm" },
        { prompt: "Find the volume of a sphere of diameter 12 cm. \\((\\pi = 3.14)\\)", answer: "\\(r = 6\\): \\(\\dfrac{4}{3} \\times 3.14 \\times 216 = 904.32\\ \\text{cm}^3\\)" },
        { prompt: "Find the curved surface area of a hemisphere of radius 10 cm. \\((\\pi = 3.14)\\)", answer: "\\(2 \\times 3.14 \\times 100 = 628\\) sq.cm" },
        { prompt: "A sphere just fits inside a cylinder, touching its top, bottom and curved surface. Find the ratio of the volume of the cylinder to the volume of the sphere.", answer: "\\(\\pi r^2 (2r) : \\dfrac{4}{3}\\pi r^3 = 3 : 2\\)" },
      ],
      pyqExampleId: "5c4254c7-a4ce-4c39-a5cf-f8405bb07c3f",
      traps: [
        {
          title: "Using the diameter as the radius",
          body: "When a question gives the diameter, \\(r\\) is half of it: a beach ball of diameter 42 cm has \\(r = 21\\) cm (textbook Practice set 7.1). Using the diameter makes the surface area four times too big.",
        },
        {
          title: "Hemisphere: curved or total",
          body: "A solid hemisphere on its own has total surface area \\(3\\pi r^2\\): the curved part \\(2\\pi r^2\\) plus the flat circle \\(\\pi r^2\\). Joined to another solid, only the curved \\(2\\pi r^2\\) shows.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-recast",
      name: "Melting, recasting and filling",
      intuition:
        "When a solid is melted and made into new shapes, or a liquid is poured from one vessel into another, nothing is lost. The volume stays the same, so the number of pieces is the big volume divided by one small volume.",
      definition:
        "- Melting and recasting does **not change the volume**.\n" +
        "- **Number of new solids** \\(n = \\dfrac{\\text{volume of the solid melted}}{\\text{volume of one new solid}}\\).\n" +
        "- A **coin** or a **wire** is a cylinder: its thickness or its length is the height.\n" +
        "- A **ball dropped into water** raises the level: the volume of the risen water equals the volume of the ball.\n" +
        "- Water flowing through a pipe in one minute fills a cylinder of the pipe's radius whose length is the distance the water flows in that minute.\n" +
        "- Change every length to **one unit** first (2 mm \\(= 0.2\\) cm), and cancel \\(\\pi\\) when it is on both sides.",
      formula: {
        label: "Number of new solids",
        latex: "n = \\dfrac{\\text{volume of the solid melted}}{\\text{volume of one new solid}}",
      },
      authoredExample: {
        prompt:
          "A solid metal cylinder of radius 6 cm and height 15 cm is melted and made into spheres of radius 3 cm. How many spheres are made?",
        steps: [
          "Volume of the cylinder \\(= \\pi r^2 h = \\pi \\times 6 \\times 6 \\times 15 = 540\\pi\\ \\text{cm}^3\\)",
          "Volume of one sphere \\(= \\dfrac{4}{3}\\pi r^3 = \\dfrac{4}{3}\\pi \\times 27 = 36\\pi\\ \\text{cm}^3\\)",
          "Number of spheres \\(= \\dfrac{540\\pi}{36\\pi} = 15\\)",
        ],
        answer: "15 spheres",
      },
      selfCheckExample: {
        prompt:
          "A cuboid of metal 22 cm by 14 cm by 10 cm is melted and drawn into a wire of radius 1 cm. Find the length of the wire. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Volume of the cuboid \\(= 22 \\times 14 \\times 10 = 3080\\ \\text{cm}^3\\)",
          "The wire is a cylinder: \\(\\pi \\times 1^2 \\times L = 3080\\)",
          "\\(L = \\dfrac{3080 \\times 7}{22} = 980\\) cm",
        ],
        answer: "980 cm",
      },
      practiceSet: [
        { prompt: "How many coins of radius 1 cm and thickness 0.5 cm can be made by melting a metal cylinder of radius 5 cm and height 10 cm?", answer: "\\(\\dfrac{\\pi \\times 25 \\times 10}{\\pi \\times 1 \\times 0.5} = 500\\)" },
        { prompt: "A cone of height 9 cm is melted and cast into a cylinder with the same radius. Find the height of the cylinder.", answer: "\\(\\dfrac{1}{3}\\pi r^2 \\times 9 = \\pi r^2 H\\), so \\(H = 3\\) cm" },
        { prompt: "A ball of radius 6 cm is dropped into a cylinder of radius 8 cm that holds some water. By how much does the water rise?", answer: "\\(\\pi \\times 64 \\times x = \\dfrac{4}{3}\\pi \\times 216 = 288\\pi\\), so \\(x = 4.5\\) cm" },
      ],
      pyqExampleId: "2de0e910-e5ed-418e-8ee5-6b6337f981d3",
      traps: [
        {
          title: "Units not matched",
          body: "Coins 2 mm thick and 2 cm across: write the thickness as 0.2 cm before using \\(\\pi r^2 h\\), or the count is wrong by a factor of 10 (board 2020).",
        },
        {
          title: "Rounding a count up",
          body: "A count of whole coins cannot be more than the division gives: with \\(\\pi = 3.14\\), \\(1760 \\div 0.628\\) is about 2802.5, so 2802 coins are made (board 2020).",
        },
        {
          title: "Multiplying out before cancelling",
          body: "Write both volumes with \\(\\pi\\) and cancel it, and cancel common factors before multiplying; the division is then short (board 2019 and 2025 sphere-into-cylinders questions).",
        },
      ],
    },
  ],
};
