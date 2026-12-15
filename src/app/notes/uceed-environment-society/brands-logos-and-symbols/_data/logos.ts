import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_BL_LOGOS_NOTE: SubtopicNote = {
  subtopicName: "Logos, Symbols and Pictograms",
  title: "Logos, Symbols and Pictograms",
  oneLineDefinition:
    "Recognising warning symbols, picking the true version of a famous logo from close copies, and knowing the designers and pictogram sets UCEED names.",
  whyItMatters:
    "This page has 9 questions, from 2015 to 2026, 6 of them MODERATE. Five ask which of four drawings is the real logo, three ask about designers, letterforms or Olympic pictograms, and one asks what four warning symbols mean.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucebl-hazard-symbols",
      name: "Hazard and warning symbols",
      intuition:
        "Warning symbols are designed to be read in an instant by anyone, whatever language they speak. Each has a fixed shape and usually a fixed colour, so learning the shape is enough to name it.",
      definition:
        "- **Radiation trefoil:** three blades around a small central circle, traditionally magenta or black on yellow. It marks **radioactive** material.\n" +
        "- **Biohazard:** three interlocking open crescents around a small circle. It marks **biological** danger, such as infectious waste.\n" +
        "- **Skull and crossbones:** marks a **toxic** (poisonous) substance.\n" +
        "- **Flame:** a **flammable** substance. **Flame over a circle:** an **oxidiser**. **Test tubes pouring on a hand:** **corrosive**.\n" +
        "- **Exploding bomb:** an **explosive**. **Exclamation mark in a triangle:** a general warning.",
      table: {
        columns: ["Symbol", "Meaning"],
        rows: [
          { cells: ["Three blades round a dot", "Radioactive"] },
          { cells: ["Three interlocking crescents", "Biohazard"] },
          { cells: ["Skull and crossbones", "Toxic"] },
          { cells: ["Flame", "Flammable"] },
          { cells: ["Liquid eating into a hand and a surface", "Corrosive"] },
        ],
      },
      selfCheckExample: {
        prompt: "A lab bin for used syringes carries a sign of three interlocking crescents. What does the sign warn of?",
        steps: ["Three interlocking crescents round a small circle is the biohazard symbol."],
        answer: "Biological danger: infectious material",
      },
      practiceSet: [
        { prompt: "Which symbol marks a poisonous substance?", answer: "The skull and crossbones" },
        { prompt: "What does a flame drawn over a circle mark?", answer: "An oxidiser" },
        { prompt: "Which hazard does the three-bladed trefoil mark?", answer: "Radioactive material" },
      ],
      pyqExampleId: "72490643-6359-4281-8904-7cb99d3534a0",
      traps: [
        {
          title: "Trefoil is not a fan",
          body: "The three-bladed trefoil is the radiation sign. Options that call it computing, energy or a fan are written to catch a guess.",
        },
        {
          title: "Biohazard is not radiation",
          body: "Both signs have three parts round a centre. The biohazard parts are curved open crescents; the radiation parts are solid blades.",
        },
        {
          title: "Skull means toxic",
          body: "The skull and crossbones marks poison, not death, war or danger in general.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ucebl-true-logo",
      name: "Picking the true logo from close copies",
      intuition:
        "The four options are usually the same logo with one detail changed: flipped, a curve straightened, a letter swapped, text moved. You do not need to draw the logo from memory, only to remember the few details that make it what it is.",
      definition:
        "- **Check direction first.** Many copies are mirror images. Ask which way the logo faces or leans: the bite in **Apple's** apple is on the **right**, and its leaf tips up and to the right.\n" +
        "- **Check the text next.** Where does the name sit, above or below, lined up left or right? **India Post** puts the Hindi name above its red block, lined up with the left edge, and India Post below, lined up with the right edge.\n" +
        "- **Check the letterforms.** A wordmark is a drawn piece of lettering, so serifs, swashes and the ends of strokes matter. **Amul** is a heavy script whose capital A curls down below the line.\n" +
        "- **Then the fine details:** a gap, an overlap, which strand of a knot passes over which.\n" +
        "- Strike out an option as soon as one detail is wrong; the last one standing is the answer.",
      authoredExample: {
        prompt:
          "Four drawings of a bitten apple are shown: (A) bite on the left, leaf leaning right; (B) bite on the right, leaf leaning left; (C) bite on the left, leaf leaning left; (D) bite on the right, leaf tip pointing up and to the right. Which is Apple's logo?",
        steps: [
          "Direction of the bite: Apple's bite is on the right. Strike out A and C.",
          "Leaf: it tips up and to the right. B leans the wrong way; strike it out.",
          "Only D is left.",
        ],
        answer: "D",
      },
      selfCheckExample: {
        prompt: "Two versions of a logo differ only in whether the name sits above or below the symbol. Which check from this page settles it?",
        steps: ["The position of the text is the second check: where the name sits and which edge it lines up with."],
        answer: "The text placement check",
      },
      practiceSet: [
        { prompt: "On which side of the apple is the bite in Apple's logo?", answer: "On the right" },
        { prompt: "In the India Post logo, which edge of the red block does the Hindi name line up with?", answer: "The left edge" },
        { prompt: "An option shows a logo exactly as you remember it but facing the other way. Can it be correct?", answer: "No: a mirror image is a different logo" },
      ],
      pyqExampleId: "16fc1b97-3edc-45c4-9e16-0345eb680e5c",
      traps: [
        {
          title: "Familiar is not exact",
          body: "Every option looks familiar because each copies the real logo. Look for the one detail that is changed, not for the one that feels right.",
        },
        {
          title: "Mirror images",
          body: "Flipping a logo left to right is the commonest change. Fix which way the real one faces before comparing anything else.",
        },
        {
          title: "Text alignment counts",
          body: "Moving the name from one edge to the other, or from above to below, makes a wrong logo even when the symbol is perfect.",
        },
        {
          title: "Over and under",
          body: "In a woven or knotted mark, which strand passes over which is part of the design. A copy that reverses one crossing is wrong.",
        },
        {
          title: "Strokes and serifs",
          body: "In a wordmark, a plain serif or a straight foot where the real logo has a curl or a point is enough to rule the option out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucebl-designers-letterforms",
      name: "Designers, letterforms and Olympic pictograms",
      intuition:
        "UCEED expects a design student to know the people and systems behind familiar marks: who designed India's well-known logos, how a famous wordmark draws its letters, and how each Olympic Games drew its sports.",
      definition:
        "- **Indian logo designers** whose names UCEED uses: **Sudarshan Dheer**, a pioneer of Indian corporate identity; **R K Joshi**, calligrapher and typographer known for his Devanagari letterforms; **Benoy Sarkar**; **Yeshwant Chaudhary**; **Vikas Satwalekar** of NID.\n" +
        "- **Letterforms in logos:** a wordmark's letters are drawn for that brand, so one letter can identify it: whether it is upright or tilted, round or wide, plain or with an accent.\n" +
        "- **Olympic pictograms:** **Tokyo 1964** made the first full set of sport pictograms; **Munich 1972**, by **Otl Aicher**, used a strict grid of straight and diagonal lines; **Beijing 2008** drew its sports as white figures with brush-like strokes on a black seal, after ancient Chinese **seal script**.",
      table: {
        columns: ["Games", "Pictogram style"],
        rows: [
          { cells: ["Tokyo 1964", "First complete set of sport pictograms"] },
          { cells: ["Munich 1972", "Otl Aicher's geometric grid of straight and 45 degree lines"] },
          { cells: ["Beijing 2008", "White figures in brush strokes on a black seal, after seal script"] },
        ],
      },
      selfCheckExample: {
        prompt: "A set of sport pictograms is built only from straight lines and 45 degree angles on a grid. Which Games and which designer does that style point to?",
        steps: ["A strict geometric grid of straight and diagonal lines is the Munich 1972 system."],
        answer: "Munich 1972, Otl Aicher",
      },
      practiceSet: [
        { prompt: "Which Olympic Games first used a complete set of sport pictograms?", answer: "Tokyo 1964" },
        { prompt: "Which ancient form of Chinese writing inspired the Beijing 2008 pictograms?", answer: "Seal script" },
        { prompt: "R K Joshi is best known for what kind of design work?", answer: "Calligraphy and Devanagari typography" },
      ],
      pyqExampleId: "48afb317-17aa-4746-b8cd-dd93f67324bd",
      traps: [
        {
          title: "Style, not sport",
          body: "In a pictogram question every option shows a sport; what decides the answer is the drawing style that matches the logo of the Games.",
        },
        {
          title: "One letter is enough",
          body: "A brand's letter e or a is drawn for that brand alone. Compare its slant, width and any mark above it, not just its shape.",
        },
        {
          title: "Multiple-select designer questions",
          body: "When several options name designers, an option is right only if every name in it is right. One wrong name makes the whole option wrong.",
        },
        {
          title: "Typographer, not painter",
          body: "R K Joshi's fame is in calligraphy and type design, not painting or architecture.",
        },
      ],
    },
  ],
};
