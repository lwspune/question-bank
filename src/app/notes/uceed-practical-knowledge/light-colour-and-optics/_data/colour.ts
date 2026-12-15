import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_LC_COLOUR_NOTE: SubtopicNote = {
  subtopicName: "Colour Mixing and Colour Codes",
  title: "Colour Mixing and Colour Codes",
  oneLineDefinition:
    "How colours mix on a screen, in print and in paint, how RGB and hex codes name a colour, and what coloured light does to the colours you see.",
  whyItMatters:
    "This page has 12 questions, from 2015 to 2026, 10 of them MODERATE. Most mistakes come from mixing up the three systems: light adds, ink and paint subtract.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucklc-digital-print",
      name: "RGB, hex codes and CMYK",
      intuition:
        "A screen makes colour by adding light: red, green and blue at different strengths. A printer makes colour by laying inks that each absorb some light: cyan, magenta, yellow, and black for depth.",
      definition:
        "- **RGB:** each of red, green, blue runs 0 to 255. All 255 is white, all 0 is black, all three equal is a grey.\n" +
        "- **RGB mixes:** red + green = yellow, green + blue = cyan, blue + red = magenta. Full red with some green is orange.\n" +
        "- **Hex code:** six digits, two each for red, green and blue, from 00 (0) to FF (255). FF0000 is red, 00FF00 green, 0000FF blue, FFFFFF white.\n" +
        "- **CMYK:** magenta + yellow = red, cyan + yellow = green, cyan + magenta = blue; K (black) darkens. A 50% tint of an ink is a paler version of it.\n" +
        "- **Shades and tints:** a darker shade lowers all three RGB values by the same fraction, keeping the hue; a step between two colours in a strip lies halfway in each value.",
      table: {
        columns: ["System", "Primaries", "All primaries together"],
        rows: [
          { cells: ["Light (RGB, screens)", "Red, green, blue", "White"] },
          { cells: ["Print (CMYK)", "Cyan, magenta, yellow (+ black)", "Near black"] },
          { cells: ["Paint (traditional)", "Red, yellow, blue", "Dark brown or grey"] },
        ],
      },
      selfCheckExample: {
        prompt: "What colour is hex 00FFFF?",
        steps: ["Red 00 is none; green FF and blue FF are full.", "Green and blue light together make cyan."],
        answer: "Cyan",
      },
      practiceSet: [
        { prompt: "What does RGB (255, 255, 0) show?", answer: "Yellow" },
        { prompt: "Which two inks make red in CMYK?", answer: "Magenta and yellow" },
        { prompt: "What do equal R, G and B values give?", answer: "A grey (or white or black at the ends)" },
      ],
      pyqExampleId: "a849c551-d9ee-4a20-b482-2b0062a4da14",
      traps: [
        {
          title: "Light adds, ink subtracts",
          body: "Red and green light make yellow on a screen; red and green paint make a muddy brown. Check which system the question is in.",
        },
        {
          title: "Hex is base 16",
          body: "Each pair runs 00 to FF, that is 0 to 255. A pair near FF is bright, near 00 is dark.",
        },
        {
          title: "Darker keeps the hue",
          body: "Darkening a colour lowers all three values together. Changing only one value changes the hue.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucklc-pigment-light",
      name: "Paint, coloured light and the eye",
      intuition:
        "A painted surface looks coloured because it reflects its own colour and absorbs the rest. Change the light and the surface can only reflect what the light contains, so colours vanish or turn dark.",
      definition:
        "- **Pigment wheel:** primaries red, yellow, blue; secondaries orange (red + yellow), green (yellow + blue), violet (blue + red). All three primaries together give a dark brown.\n" +
        "- **Coloured light on surfaces:** a white surface takes the colour of the light; a surface of that same colour also looks that colour, so it blends with white; a surface of another colour has nothing to reflect and looks dark.\n" +
        "- **Code puzzles:** when colours are renamed, translate every name back to its real colour before mixing.\n" +
        "- **Heat:** matt black absorbs most light and heats fastest; shiny surfaces reflect it and stay cool.\n" +
        "- **The eye:** rods give night vision and are almost blind to red, so red light keeps the eyes adapted to the dark.",
      table: {
        columns: ["Surface", "Under red light", "Under green light"],
        rows: [
          { cells: ["White", "Red", "Green"] },
          { cells: ["Red", "Red (blends with white)", "Dark"] },
          { cells: ["Green", "Dark", "Green (blends with white)"] },
          { cells: ["Black", "Black", "Black"] },
        ],
      },
      selfCheckExample: {
        prompt: "A white card has a green star and a black dot. Under pure green light, which shape can you still pick out?",
        steps: ["The white card and the green star both reflect green, so the star blends in.", "Black reflects nothing under any light, so the dot stays dark."],
        answer: "Only the black dot",
      },
      practiceSet: [
        { prompt: "What do blue and yellow paint make?", answer: "Green" },
        { prompt: "Which beaker of water heats fastest in sun: matt black or shiny tin?", answer: "Matt black" },
        { prompt: "Why do pilots use red light at night?", answer: "Rods are almost blind to red, so night vision is kept" },
      ],
      pyqExampleId: "6d39b472-c198-4ddd-82fb-4888109f4bad",
      traps: [
        {
          title: "Same colour vanishes",
          body: "Under coloured light, a shape of that colour on a white wall disappears, while shapes of other colours look dark.",
        },
        {
          title: "Translate the code first",
          body: "In renamed-colour puzzles, mixing the names instead of the real colours gives a wrong answer.",
        },
        {
          title: "Paint primaries",
          body: "For paint the traditional primaries are red, yellow and blue; cyan, magenta and yellow belong to print.",
        },
      ],
    },
  ],
};
