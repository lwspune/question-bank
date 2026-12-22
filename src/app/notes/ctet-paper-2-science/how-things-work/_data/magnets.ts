import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_HT_MAGNETS_NOTE: SubtopicNote = {
  subtopicName: "Magnets",
  title: "Magnets, electromagnets and electromagnetic induction",
  oneLineDefinition:
    "A magnet attracts iron, nickel and cobalt and has a north and a south pole; a coil carrying a current becomes an electromagnet, stronger with more current, more turns and a soft iron core; and a changing magnetic field through a coil makes a current flow in it.",
  whyItMatters:
    "2 questions, both from Paper II, from the 7 February and 1 March 2026 sittings. One asks which change makes an electromagnet stronger; the other asks what a galvanometer in one circuit shows when the key of a nearby circuit is put in and then taken out. Both rest on the idea that an electric current and magnetism go together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2shtma-electromagnet",
      name: "Magnets and electromagnets",
      intuition:
        "A magnet pulls on iron and points north when it is free to turn. Wind a wire round an iron nail and send a current through it, and the nail becomes a magnet that you can switch on and off.",
      definition:
        "- A magnet attracts **magnetic materials**: **iron, nickel and cobalt**. Wood, plastic, glass, copper and **aluminium** are **non-magnetic**.\n" +
        "- Every magnet has **two poles**, north and south, where its attraction is strongest. **Like poles repel**, **unlike poles attract**. Breaking a magnet gives two smaller magnets, each with both poles.\n" +
        "- A magnet that is **freely suspended** comes to rest in the **north and south direction**. A **compass** uses this to find directions.\n" +
        "- A magnet loses its magnetism when it is **heated, hammered or dropped** again and again. Bar magnets are stored in pairs with their unlike poles on the same side, kept apart by a piece of wood, with keepers of soft iron across the ends.\n" +
        "- A wire carrying a current **deflects a compass needle** placed near it: a current produces a **magnetic effect**.\n" +
        "- A coil of **insulated wire** wound round a piece of **soft iron**, such as an iron nail, becomes a magnet while a current flows through it: an **electromagnet**. It **loses its magnetism** when the current is switched off.\n" +
        "- An electromagnet becomes **stronger** with a **larger current**, **more turns** of the coil and a **soft iron core**. Uses: cranes that lift iron scrap, the **electric bell**, and doctors' tiny electromagnets that take small pieces of iron out of the eye.",
      table: {
        columns: ["Change", "Effect on the electromagnet", "Reason"],
        rows: [
          { cells: ["Increase the current (more cells)", "Stronger", "A larger current makes a stronger magnetic field"] },
          { cells: ["More turns of the coil", "Stronger", "Each turn adds to the magnetic field"] },
          { cells: ["Soft iron core in place of air", "Much stronger", "Soft iron is a magnetic material and becomes a strong magnet itself"] },
          { cells: ["Fewer turns, or a plastic or aluminium core", "Weaker, or no gain", "Fewer turns give a weaker field; plastic and aluminium are not magnetic"] },
          { cells: ["Switch the current off", "No longer a magnet", "An electromagnet is a temporary magnet"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Rani winds 30 turns of insulated wire round an iron nail and joins the ends to one cell. The nail lifts a few pins. Name two changes that will let it lift more pins.",
        steps: [
          "The strength of an electromagnet rises with the current, so use more cells.",
          "It also rises with the number of turns, so wind more turns round the nail.",
        ],
        answer: "Use more cells (more current) and wind more turns of wire",
      },
      practiceSet: [
        { prompt: "Which of these are attracted by a magnet: iron, aluminium, nickel, copper, cobalt?", answer: "Iron, nickel and cobalt" },
        { prompt: "Two north poles are brought close together. Do they attract or repel?", answer: "They repel." },
        { prompt: "What happens to an electromagnet when the current is switched off?", answer: "It loses its magnetism." },
        { prompt: "In which direction does a freely suspended bar magnet come to rest?", answer: "Along the north and south direction" },
      ],
      pyqExampleId: "bc40fc0e-bcba-4d9e-bd77-71da1303c87d",
      traps: [
        {
          title: "Aluminium and copper are not magnetic",
          body: "Shiny metals are not all magnetic. Only iron, nickel and cobalt (and their alloys such as steel) are; an aluminium or plastic core adds nothing to an electromagnet.",
        },
        {
          title: "Fewer turns weaken it",
          body: "More current and more turns make an electromagnet stronger. Decreasing the turns or the current makes it weaker.",
        },
        {
          title: "An electromagnet is temporary",
          body: "It is a magnet only while the current flows. Switch the current off and the soft iron core loses its magnetism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2shtma-induction",
      name: "Electromagnetic induction: a changing field makes a current",
      intuition:
        "A coil notices only change. While the magnetic field through it is growing or shrinking, a current flows in the coil; when the field stays the same, nothing happens, however strong it is.",
      definition:
        "- A **galvanometer** detects a small current. Its needle swings one way or the other way, depending on the **direction** of the current.\n" +
        "- When the **magnetic field through a coil changes**, a current is produced (**induced**) in the coil. This is **electromagnetic induction**.\n" +
        "- The field can be changed by **moving a magnet** into or out of the coil, or by **switching on or off** the current in a second coil placed near it.\n" +
        "- A field that is **increasing** and one that is **decreasing** give currents in **opposite directions**, so the needle swings opposite ways.\n" +
        "- A **steady** field, even a strong one, induces **no current**. So each swing lasts only while the change lasts and then dies out.\n" +
        "- A **faster** change gives a **larger** deflection. An **electric generator** turns motion into electricity by this effect.",
      table: {
        columns: ["What is done", "What the galvanometer shows", "Why"],
        rows: [
          { cells: ["Key of the nearby circuit put in", "A brief swing one way", "The current and its field are growing"] },
          { cells: ["Key kept in, current steady", "No deflection", "The field is not changing"] },
          { cells: ["Key taken out", "A brief swing the other way", "The field is falling"] },
          { cells: ["Magnet pushed into the coil", "A swing one way", "The field through the coil is growing"] },
          { cells: ["Magnet held still inside the coil", "No deflection", "No change in the field"] },
          { cells: ["Magnet pulled out of the coil", "A swing the other way", "The field through the coil is falling"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A coil is joined to a galvanometer. A bar magnet is held still inside the coil for a minute and then pulled out quickly. What does the galvanometer show during the minute, and when the magnet is pulled out?",
        steps: [
          "While the magnet is still, the field through the coil does not change, so no current is induced.",
          "Pulling the magnet out changes the field quickly, so a current flows for a moment.",
        ],
        answer: "No deflection during the minute; a brief deflection as the magnet is pulled out",
      },
      practiceSet: [
        { prompt: "Which instrument detects a small current and shows its direction?", answer: "A galvanometer" },
        { prompt: "What is the effect called in which a changing magnetic field produces a current in a coil?", answer: "Electromagnetic induction" },
        { prompt: "A magnet is pushed into a coil more quickly than before. What happens to the deflection of the galvanometer?", answer: "It becomes larger." },
        { prompt: "Which device produces electricity from motion using this effect?", answer: "An electric generator" },
      ],
      pyqExampleId: "4ad52130-ecbd-4ae6-8ceb-57278e3620e4",
      traps: [
        {
          title: "No change, no current",
          body: "A steady current in the nearby circuit, or a magnet held still, gives no deflection. Only a changing field induces a current.",
        },
        {
          title: "Switching off also induces",
          body: "Taking the key out is a change too, so the needle swings again, this time the opposite way. 'No effect when the key is removed' is wrong.",
        },
        {
          title: "Opposite changes, opposite swings",
          body: "A growing field and a falling field swing the needle in opposite directions, not the same direction.",
        },
      ],
    },
  ],
};
