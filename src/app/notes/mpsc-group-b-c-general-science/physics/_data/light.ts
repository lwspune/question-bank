import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PH_LIGHT_NOTE: SubtopicNote = {
  subtopicName: "Light, the Eye and the Sky",
  title: "Light, the Eye and the Sky",
  oneLineDefinition:
    "Reflection by mirrors, refraction and dispersion, how a rainbow forms, the near point of the eye and the lenses that correct it, and two questions on stars and planets.",
  whyItMatters:
    "Thirteen questions in the bank, three of them on the rainbow or a prism. Learn which effect makes the colours and which lens fixes which defect.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgphli-reflection-refraction",
      name: "Mirrors, refraction and the rainbow",
      intuition:
        "Light bounces off a mirror, bends as it enters a new medium, and splits into colours because each colour bends by a different amount.",
      definition:
        "- **Concave mirror**: a ray parallel to the principal axis reflects through the focus, and a ray through the focus reflects parallel to the axis.\n" +
        "- **Convex mirror** (उत्तल दर्पण): upright, smaller image and a wide view, so it is the **rear-view mirror** of a vehicle.\n" +
        "- **Refraction** (अपवर्तन): light changes direction between two media **because its speed is different in each**.\n" +
        "- **Dispersion** (अपस्करण): white light splits into its colours, as in a **prism**.\n" +
        "- A **rainbow** needs **refraction, dispersion and internal reflection** inside raindrops.\n" +
        "- Visible light runs from about **400 nm (violet) to 700 nm (red)**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Concave mirror: parallel ray, and ray through the focus", "Both rules are correct"], pyqExampleId: "5baa6eef-8d86-4044-8405-3fce80cbce38" },
          { cells: ["Rear-view mirror of a vehicle", "Convex mirror"], pyqExampleId: "374063cc-83f4-4238-a928-12dacd894a4d" },
          { cells: ["Light bends between media because", "Its speed differs in each medium"], pyqExampleId: "77dcf7e1-117b-4615-9234-02055183d0d4" },
          { cells: ["White light split by a prism", "Dispersion"], pyqExampleId: "3fccffe9-bc8f-4dc9-b4d1-155120af1d9c" },
          { cells: ["Rainbow is caused by", "Dispersion of sunlight by raindrops"], pyqExampleId: "6e403bb3-76bd-4b4d-83d1-89b36eb2eae5" },
          { cells: ["Effects inside a raindrop", "Refraction, dispersion, internal reflection"], pyqExampleId: "977e8c0d-1dd2-4019-bf97-c8961db868e8" },
          { cells: ["Wavelengths of visible light", "400 nm to 700 nm"], pyqExampleId: "cb69c4bf-7164-49da-8348-325362ee13ed" },
        ],
      },
      pyqExampleId: "977e8c0d-1dd2-4019-bf97-c8961db868e8",
      selfCheckExample: {
        prompt: "A ray strikes a concave mirror after passing through its focus. Which way does it leave?",
        steps: ["The parallel-ray rule works in reverse.", "A ray through the focus reflects parallel to the principal axis."],
        answer: "Parallel to the principal axis.",
      },
      practiceSet: [
        { prompt: "Which mirror is used as a vehicle's rear-view mirror?", answer: "Convex" },
        { prompt: "What is the splitting of white light into colours called?", answer: "Dispersion" },
      ],
      traps: [
        {
          title: "No external reflection in a rainbow",
          body: "The light reflects off the **inside** back of the drop. The option that adds **external reflection** is wrong; the answer is refraction, dispersion and internal reflection only.",
        },
        {
          title: "Dispersion, not diffraction or interference",
          body: "Options blame **diffraction** around raindrops or **interference** by dust. Colours from a prism or a raindrop are **dispersion**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphli-the-eye",
      name: "The eye and its defects",
      intuition:
        "The eye focuses by changing the shape of its lens, and a spectacle lens adds or removes the bending the eye cannot manage.",
      definition:
        "- The **least distance of distinct vision** (स्पष्ट दृष्टीचा टप्पा) of a normal eye is **25 cm**.\n" +
        "- Nearer than that the eye **cannot shorten its focal length** any further; the lens-to-retina distance is fixed.\n" +
        "- **Long sightedness** (hypermetropia) is corrected by a **convex** lens; **short sightedness** (myopia) by a **concave** lens.\n" +
        "- Power in diopters: \\(P = \\frac{1}{f}\\), with \\(f\\) in metres and negative for a concave lens.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Distance of distinct vision", "25 cm"], pyqExampleId: "09d3cf47-43cb-4c82-a3ed-6bf4c59b2532" },
          { cells: ["Why no clear sight nearer than 25 cm", "The eye cannot shorten its focal length further"], pyqExampleId: "be6746bc-302c-4715-b5d7-f02c982bb1c6" },
          { cells: ["Lens for each defect", "Long sight convex, short sight concave"], pyqExampleId: "771d0218-e431-41a3-9702-a74fcb3ff101" },
          { cells: ["Far point 2.0 m: lens power", "\\(-0.5\\) D"], pyqExampleId: "3d1fa389-f8a6-4659-bf0f-67e6aab2b1f8" },
        ],
      },
      pyqExampleId: "3d1fa389-f8a6-4659-bf0f-67e6aab2b1f8",
      selfCheckExample: {
        prompt: "A short-sighted person cannot see clearly beyond 4 m. What lens power is needed?",
        steps: ["A concave lens of focal length \\(-4\\) m is needed.", "\\(P = \\frac{1}{-4} = -0.25\\) D."],
        answer: "\\(-0.25\\) D, a concave lens.",
      },
      practiceSet: [
        { prompt: "Which lens corrects long sightedness?", answer: "Convex" },
        { prompt: "What is the least distance of distinct vision?", answer: "25 cm" },
      ],
      traps: [
        {
          title: "The retina does not move",
          body: "One option says the eye cannot bring the lens and retina closer. That distance never changes; what reaches its limit is the **focal length** of the lens.",
        },
        {
          title: "Short sight takes the minus sign",
          body: "A far point problem is short sight, so the lens is **concave** and the power is **negative**. The positive options are the convex lens for long sight.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphli-the-sky",
      name: "Stars and planets",
      intuition:
        "A near star seems to shift against far ones as the Earth goes round the Sun, and the size of that shift gives its distance.",
      definition:
        "- The distance of a star is found by the **parallax method** (खगोलीय पराशर पद्धत).\n" +
        "- **Pluto** has been a **dwarf planet** since 2006; Saturn, Uranus and Neptune are planets.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Method for the distance of a star", "Parallax"], pyqExampleId: "ce154633-ad48-49f7-ab1c-eaedf3eb0af2" },
          { cells: ["Not a planet", "Pluto"], pyqExampleId: "9510a2ed-bb5d-44be-abfa-edf15e6e6654" },
        ],
      },
      pyqExampleId: "ce154633-ad48-49f7-ab1c-eaedf3eb0af2",
      selfCheckExample: {
        prompt: "Which of these is a dwarf planet: Uranus, Neptune or Pluto?",
        steps: ["Uranus and Neptune are full planets.", "Pluto was moved to the dwarf planets in 2006."],
        answer: "Pluto.",
      },
      practiceSet: [{ prompt: "Which method gives the distance of a nearby star?", answer: "Parallax" }],
      traps: [
        {
          title: "Parallax, not parallel",
          body: "The options set **Parallel method** beside **Parallax method**. Only parallax is a method of finding distance.",
        },
        {
          title: "Pluto is the odd one",
          body: "In a which-is-not-a-planet question, the far planets Uranus and Neptune are still planets; **Pluto** is the answer.",
        },
      ],
    },
  ],
};
