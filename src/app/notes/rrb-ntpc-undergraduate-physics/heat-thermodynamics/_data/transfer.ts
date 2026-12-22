import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_FHT_TRANSFER_NOTE: SubtopicNote = {
  subtopicName: "Heat Transfer and Anomalous Expansion",
  title: "Heat Transfer and Anomalous Expansion",
  oneLineDefinition:
    "The three ways heat moves (conduction through a solid, convection in a moving fluid, radiation across empty space), why a dark surface takes in more heat, and how water grows bigger as it cools from 4 °C to 0 °C.",
  whyItMatters:
    "Five questions in the bank, each from a different shift and all EASY: four ask which mode of heat transfer is at work, and one asks what happens to water cooled below 4 °C. Each is a single pairing, so learn the clue word that names each mode.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrufhttr-modes",
      name: "Conduction, convection and radiation",
      visualizationSlug: "ht-heat-transfer-modes",
      intuition:
        "Heat always flows from a hotter body to a colder one, and it has only three roads. In a solid the particles pass it to their neighbours while staying in place. In a liquid or gas the warm part itself moves and carries the heat with it. And heat can also travel as a wave of light that needs no matter at all, which is how sunlight reaches us.",
      definition:
        "The three modes:\n" +
        "- **Conduction**: heat passes from particle to particle through a material, while the material stays where it is. It is the main mode in **solids**. Metals conduct best (their free electrons carry the energy); wood, plastic, cloth and air conduct poorly.\n" +
        "- **Convection**: a fluid (a **liquid or a gas**) is heated, expands, becomes **less dense and rises**; cooler, denser fluid sinks to take its place. The heat travels **with the moving fluid**, in a loop called a convection current.\n" +
        "- **Radiation**: heat travels as **electromagnetic waves** (mainly infrared) at the speed of light. It needs **no medium**, so it is the only mode that crosses a **vacuum**.\n\n" +
        "**Insulation** is not a fourth mode: it is the slowing or stopping of heat flow by a poor conductor (a woollen blanket, a thermocol box, trapped air).",
      table: {
        columns: ["Everyday case", "Mode of heat transfer"],
        rows: [
          { cells: ["A steel spoon left in hot tea warms up to the handle", "Conduction"], pyqExampleId: "4a41c2f4-d3f2-4a8e-b3ff-85213f0afe0d" },
          { cells: ["The handle of a frying pan on a stove gets hot", "Conduction"] },
          { cells: ["Warm air rising above a heated road or a heater", "Convection"], pyqExampleId: "b5b8128a-1ac6-4964-ba9c-be32b7889ed6" },
          { cells: ["Sea breeze by day, land breeze by night", "Convection"] },
          { cells: ["Water at the bottom of a pan heats the whole pan of water", "Convection"] },
          { cells: ["The Sun warming the Earth through space", "Radiation"], pyqExampleId: "197df911-3f98-4821-8434-c6759971c731" },
          { cells: ["Feeling the warmth of a bonfire from a few metres away", "Radiation"] },
        ],
      },
      pyqExampleId: "197df911-3f98-4821-8434-c6759971c731",
      selfCheckExample: {
        prompt:
          "In a room, an electric heater is placed near the floor and an air conditioner is fitted near the ceiling. Which mode of heat transfer explains both choices?",
        steps: [
          "Air warmed by the heater becomes lighter and rises, so the warmth spreads up through the room.",
          "Air cooled by the air conditioner becomes denser and sinks, so the cool air spreads down.",
          "Heat carried by the moving air itself is convection.",
        ],
        answer: "Convection.",
      },
      practiceSet: [
        { prompt: "Which mode of heat transfer needs no medium at all?", answer: "Radiation" },
        { prompt: "In which mode of heat transfer does the heated material itself move?", answer: "Convection" },
        { prompt: "Which mode of heat transfer is the main one in a solid metal rod?", answer: "Conduction" },
        { prompt: "Is insulation a mode of heat transfer?", answer: "No; it is the slowing of heat flow" },
      ],
      tricks: [
        {
          title: "Find the clue word in the stem",
          body: "A solid object or two things touching points to **conduction**. A liquid or gas that rises, sinks or circulates points to **convection**. Empty space, a vacuum or heat felt from a distance points to **radiation**. Strike out **insulation** first: it is never a mode.",
        },
      ],
      traps: [
        {
          title: "Insulation is a decoy",
          body: "RRB puts **insulation** among the options of a mode question. It is not a way heat moves; it is the blocking of heat flow. The three modes are conduction, convection and radiation only.",
        },
        {
          title: "Space has no air for convection",
          body: "The gap between the Sun and the Earth is nearly a **vacuum**. Conduction and convection both need matter, so sunlight can reach us only by **radiation**.",
        },
        {
          title: "Rising warm air is convection, not radiation",
          body: "A hot road heats the air touching it, but the warm air **rising** and carrying the heat upward is **convection**. Radiation would reach you even with no air moving.",
        },
        {
          title: "Conduction moves heat, not particles",
          body: "In **conduction** the particles only vibrate and pass energy along; they do not travel. When the material itself flows, the mode is **convection**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufhttr-surfaces",
      name: "Dark and shiny surfaces",
      intuition:
        "When radiant heat falls on a surface, some is taken in and the rest is bounced back. A dark, dull surface takes in most of it; a white or shiny one throws most of it back. That is why clothes and pots are chosen by colour.",
      definition:
        "The rule:\n" +
        "- **Dark and dull (matt) surfaces** are good **absorbers** of radiant heat, and also good **emitters**: they give heat off quickly too.\n" +
        "- **White, light-coloured and shiny surfaces** are good **reflectors**, so they are poor absorbers and poor emitters.\n" +
        "- A good absorber is always a good emitter, and a good reflector is always a poor absorber.\n\n" +
        "So dark clothes are worn in winter to take in the Sun's heat, white clothes in summer to reflect it, and the bottom of a cooking pot is often blackened to take in more heat from the flame.",
      table: {
        columns: ["Surface", "Absorbs radiant heat", "Common use"],
        rows: [
          { cells: ["Dark-coloured, dull", "Most", "Dark clothes in winter"], pyqExampleId: "11c69c10-1cb9-4c12-b433-9233e8e2df2b" },
          { cells: ["Black base of a pot", "Most", "Takes in heat from the flame faster"] },
          { cells: ["White or light-coloured", "Least", "Cotton clothes in summer"] },
          { cells: ["Shiny, polished metal", "Least", "Silvered wall of a vacuum flask, a polished teapot"] },
        ],
      },
      pyqExampleId: "11c69c10-1cb9-4c12-b433-9233e8e2df2b",
      selfCheckExample: {
        prompt:
          "Two identical bottles of water are left in the Sun, one painted black and one painted white. Which bottle's water gets warmer, and why?",
        steps: [
          "Sunlight carries heat by radiation.",
          "A black surface absorbs most of the radiation falling on it; a white surface reflects most of it.",
        ],
        answer: "The black bottle, because a dark surface absorbs more radiant heat.",
      },
      practiceSet: [
        { prompt: "Which colour of clothing is better for staying cool in summer, white or black?", answer: "White" },
        { prompt: "Is a shiny surface a good absorber or a good reflector of radiant heat?", answer: "A good reflector" },
        { prompt: "Is a good absorber of radiant heat also a good emitter of it?", answer: "Yes" },
      ],
      traps: [
        {
          title: "Shiny and white are on the same side",
          body: "A **shiny** surface, a **white** surface and a **light-coloured** surface all reflect radiant heat. Only the **dark, dull** surface absorbs the most, so three of the four options usually fall together.",
        },
        {
          title: "A good absorber also loses heat fast",
          body: "A dark surface **emits** heat as well as it absorbs it. That is why a teapot is kept shiny: a polished surface gives off less heat, so the tea stays hot longer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufhttr-water",
      name: "Anomalous expansion of water",
      visualizationSlug: "ht-anomalous-water-expansion",
      intuition:
        "Almost everything shrinks as it cools. Water does too, but only until 4 °C. Cool it further, towards 0 °C, and it starts to swell again. This odd behaviour is called anomalous expansion, and it decides how a pond freezes.",
      definition:
        "The facts:\n" +
        "- Water has its **smallest volume and greatest density at 4 °C** (about 1 gram per cubic centimetre).\n" +
        "- Cooling from **4 °C to 0 °C**: volume **increases**, density **decreases**.\n" +
        "- Heating from **0 °C to 4 °C**: volume **decreases**, density **increases**. Above 4 °C water expands normally on heating.\n" +
        "- On freezing at 0 °C it expands again, so **ice** (about 0.92 gram per cubic centimetre) is lighter than water and **floats**.\n\n" +
        "Results: a lake **freezes from the top down**, and the water at the bottom stays near 4 °C, so fish survive the winter. Water pipes can **burst** in very cold weather because the water inside swells as it cools and freezes.\n\n" +
        "Speed move: density = mass ÷ volume, and cooling does not change the mass. So volume and density always move in **opposite** directions; any option where they rise together, fall together, or where one changes and the other stays the same, is wrong.",
      table: {
        columns: ["Change", "Volume", "Density"],
        rows: [
          { cells: ["Cooled from 4 °C to 0 °C", "Increases", "Decreases"], pyqExampleId: "1be78e01-06e2-4d0c-8e56-67602b42e7ce" },
          { cells: ["Heated from 0 °C to 4 °C", "Decreases", "Increases"] },
          { cells: ["Heated from 4 °C to 30 °C", "Increases", "Decreases"] },
          { cells: ["Water freezes into ice at 0 °C", "Increases", "Decreases"] },
        ],
      },
      pyqExampleId: "1be78e01-06e2-4d0c-8e56-67602b42e7ce",
      selfCheckExample: {
        prompt:
          "In winter the air over a pond is at minus 10 °C and the top of the pond is frozen. Roughly what is the temperature of the water at the very bottom of the pond?",
        steps: [
          "Water is densest at 4 °C, so water at 4 °C sinks to the bottom.",
          "Colder water, being lighter, stays near the top and freezes there, and the ice layer keeps the bottom from cooling further.",
        ],
        answer: "About 4 °C.",
      },
      practiceSet: [
        { prompt: "At what temperature is the density of water the greatest?", answer: "4 °C" },
        { prompt: "What happens to the volume of water heated from 0 °C to 4 °C?", answer: "It decreases" },
        { prompt: "Why does ice float on water?", answer: "Ice is less dense than water" },
        { prompt: "Does a lake freeze from the top or from the bottom?", answer: "From the top" },
      ],
      traps: [
        {
          title: "The turning point is 4 °C, not 0 °C",
          body: "Water is densest at **4 °C**. Its freezing point is 0 °C, but the reversal in its expansion happens at **4 °C**.",
        },
        {
          title: "Cooling below 4 °C makes water bigger",
          body: "For most liquids cooling means shrinking. Water cooled from **4 °C to 0 °C** does the opposite: its volume **increases** and its density **decreases**.",
        },
        {
          title: "Volume and density cannot move together",
          body: "With the mass fixed, density = mass ÷ volume. If the volume goes up, the density must go down. An option saying both increase, both decrease, or one changes while the other stays the same is impossible.",
        },
        {
          title: "The bottom of a frozen lake is not at 0 °C",
          body: "Only the top layer freezes at **0 °C**. The densest water, at about **4 °C**, sinks and stays at the bottom, which is how fish survive.",
        },
      ],
    },
  ],
};
