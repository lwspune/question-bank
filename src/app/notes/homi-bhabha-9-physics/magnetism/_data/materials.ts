import type { SubtopicNote } from "@/app/notes/_types";

export const HB9_MG_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Magnets and Magnetic Materials",
  title: "Magnets and Magnetic Materials",
  oneLineDefinition:
    "Only a few substances, chiefly iron, cobalt and nickel, are attracted by a magnet; every magnet has a north and a south pole near its ends, and it can turn a nearby piece of iron into a magnet.",
  whyItMatters:
    "Five questions in the bank, one EASY and four MODERATE: which substances are non-magnetic, which group of metals cannot make a magnet, which mixtures a magnet cannot separate, how strong the magnetism is at the centre of a bar magnet, and what two nails hanging from one pole do. Each turns on knowing which metals are magnetic and how poles behave.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hb9mgma-substances",
      name: "Magnetic and non-magnetic substances",
      intuition:
        "Hold a magnet over a heap of mixed coins, pins and foil. Only some things jump to it. The ones that jump are made of iron, cobalt or nickel, or of an alloy that contains them. Everything else, however shiny, stays where it is.",
      definition:
        "- **Magnetic substances** are attracted by a magnet: **iron, cobalt and nickel**, and alloys made from them such as **steel**.\n" +
        "- **Non-magnetic substances** are not attracted: copper, aluminium, silver, gold, magnesium, titanium, brass, bronze, and also wood, glass and plastic.\n" +
        "- Strong permanent magnets are made from magnetic alloys: **alnico** (aluminium, nickel, cobalt, with iron) and **ticonal** (titanium, cobalt, nickel, aluminium, with iron).\n" +
        "- A magnet can **separate a mixture** only when one part is magnetic and the other is not. If both parts are magnetic, or both are non-magnetic, it cannot.",
      table: {
        columns: ["Substance", "Attracted by a magnet?", "Note"],
        rows: [
          { cells: ["Iron, cobalt, nickel", "Yes", "The three magnetic metals"] },
          { cells: ["Steel", "Yes", "An alloy of iron, used for permanent magnets"] },
          { cells: ["Alnico, ticonal", "Yes", "Alloys used for strong permanent magnets"] },
          { cells: ["Copper, aluminium, silver, gold", "No", "Common non-magnetic metals"] },
          { cells: ["Magnesium, titanium", "No", "Not attracted by a magnet"] },
          {
            cells: ["Brass, bronze", "No", "Alloys of copper with zinc or tin"],
            noteAmber: "An alloy is magnetic only if it contains enough iron, cobalt or nickel.",
          },
        ],
        caption: "A mixture is separated by a magnet only when exactly one of its parts is in the Yes rows.",
      },
      selfCheckExample: {
        prompt: "Which of these mixtures can be separated with a magnet: iron filings and sulphur powder, or copper turnings and aluminium powder?",
        steps: [
          "In the first mixture, iron is magnetic and sulphur is not, so the magnet pulls out only the iron.",
          "In the second, neither copper nor aluminium is magnetic, so the magnet picks up nothing.",
        ],
        answer: "Only iron filings and sulphur powder",
      },
      practiceSet: [
        { prompt: "Name the three metals that are attracted by a magnet.", answer: "Iron, cobalt and nickel" },
        { prompt: "Is a brass key attracted by a magnet?", answer: "No: brass is an alloy of copper and zinc, both non-magnetic" },
        { prompt: "Which metals make up the alloy alnico?", answer: "Aluminium, nickel and cobalt, with iron" },
        { prompt: "Can a magnet separate a mixture of steel pins and nickel beads?", answer: "No: both are attracted by the magnet" },
      ],
      pyqExampleId: "714abb03-c833-4ce5-9524-314a19117e86",
      traps: [
        {
          title: "Thinking every metal is magnetic",
          body: "Only iron, cobalt, nickel and their alloys are attracted. Copper, aluminium, silver, gold, magnesium and titanium are metals, but a magnet does not pull them.",
        },
        {
          title: "Forgetting that nickel and cobalt are magnetic",
          body: "Iron is not the only magnetic metal. Nickel and cobalt are attracted too, so a mixture of cobalt and nickel cannot be separated by a magnet.",
        },
        {
          title: "Thinking a magnet separates any mixture with a metal in it",
          body: "A magnet separates a mixture only when one part is magnetic and the other is not. Copper with silver, or cobalt with iron, stays mixed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hb9mgma-poles",
      name: "Poles of a magnet and induced magnetism",
      intuition:
        "Dip a bar magnet in iron filings and lift it out. Thick tufts cling to the two ends and almost nothing sticks to the middle. The ends are the poles, where the magnet is strongest. Touch an iron nail to one pole and the nail can now pick up a pin: the magnet has made the nail a magnet too.",
      definition:
        "- Every magnet has a **north pole** and a **south pole**. A freely hung magnet comes to rest pointing **north and south**.\n" +
        "- The magnetism is **strongest at the poles**, near the two ends, and **almost zero at the centre** of a bar magnet.\n" +
        "- **Like poles repel, unlike poles attract.** Repulsion is the sure test that something is a magnet.\n" +
        "- Breaking a magnet gives two smaller magnets, **each with its own north and south pole**: a single pole never exists alone.\n" +
        "- **Induced magnetism:** a piece of iron near or touching a magnet becomes a magnet. The end touching a **north pole** becomes a **south pole**, so its far end becomes a north pole.",
      table: {
        columns: ["Situation", "What happens", "Why"],
        rows: [
          { cells: ["Iron filings on a bar magnet", "They gather at both ends", "The poles are the strongest parts"] },
          { cells: ["North pole near a north pole", "They push apart", "Like poles repel"] },
          { cells: ["North pole near a south pole", "They pull together", "Unlike poles attract"] },
          { cells: ["Bar magnet broken in two", "Two magnets, each with N and S", "A pole never exists alone"] },
          {
            cells: ["Two iron nails hanging from one pole", "Their free ends spread apart", "Both free ends become the same pole and repel"],
            noteAmber: "The nails are magnets only while they touch the magnet.",
          },
        ],
        caption: "Attraction alone does not prove a magnet: a magnet attracts plain iron too. Only repulsion does.",
      },
      selfCheckExample: {
        prompt: "An iron pin hangs from the south pole of a magnet. Which pole forms at the pin's end touching the magnet, and which at its free end?",
        steps: [
          "A magnet induces the opposite pole at the end of the iron that touches it.",
          "The end touching the south pole becomes a north pole, so the far end becomes a south pole.",
        ],
        answer: "A north pole at the end touching the magnet, a south pole at the free end",
      },
      practiceSet: [
        { prompt: "Where on a bar magnet do the most iron filings collect?", answer: "At its two ends, the poles" },
        { prompt: "What do you get when a bar magnet is cut into two pieces across its middle?", answer: "Two smaller magnets, each with a north and a south pole" },
        { prompt: "Which test proves that a metal rod is a magnet: attraction or repulsion of a known magnet?", answer: "Repulsion: plain iron is also attracted, but only a magnet is repelled" },
        { prompt: "In which direction does a freely suspended bar magnet come to rest?", answer: "Along the north-south direction" },
      ],
      pyqExampleId: "b665006b-3e71-4832-820e-8f193c4d610d",
      traps: [
        {
          title: "Thinking the middle of a magnet is strongest",
          body: "The magnetism of a bar magnet is concentrated at its poles near the ends. At the centre it is practically zero.",
        },
        {
          title: "Using attraction to prove something is a magnet",
          body: "A magnet attracts any piece of iron, magnetised or not. Only repulsion by a known pole shows that the object is itself a magnet.",
        },
        {
          title: "Expecting one pole after breaking a magnet",
          body: "Each broken piece is a complete magnet with a north and a south pole. A magnet with only one pole has never been made.",
        },
      ],
    },
  ],
};
