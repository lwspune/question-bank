import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_MN_REACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "The Reactivity Series",
  title: "The Reactivity Series",
  oneLineDefinition:
    "The list of metals from most to least reactive, and the two things it predicts: which metals displace hydrogen from acids, and which displace another metal from its salt.",
  whyItMatters:
    "8 questions, six of them from 2026. Four MCQs ask which metal does or does not displace hydrogen from an acid, and one which metal-and-salt pair reacts. The written questions are a note on the reactivity series (2026), the series with two daily-life uses (2025), and why sodium and potassium are kept under kerosene (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsmn-series",
      name: "The reactivity series",
      intuition:
        "Line up the metals by how eagerly they react, the way a class is lined up by height. Once the line is fixed, you can predict a reaction without doing it: a metal can push out anything below it, never anything above it.",
      definition:
        "- **Reactivity series:** metals arranged in order of decreasing reactivity.\n" +
        "- K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Hg > Ag > Au.\n" +
        "- Metals at the top react so readily that they are never found free in nature; gold and silver at the bottom are found free.\n" +
        "- Sodium and potassium are kept under kerosene, because they catch fire in air.",
      table: {
        columns: ["Part of the series", "Metals", "What it means"],
        rows: [
          { cells: ["Top", "K, Na, Ca, Mg, Al", "Most reactive; react with water or steam; never found free"] },
          { cells: ["Middle", "Zn, Fe, Pb", "Moderately reactive; displace hydrogen from dilute acids"] },
          { cells: ["Below hydrogen", "Cu, Hg, Ag, Au", "Do not displace hydrogen from dilute acids"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can copper sulphate solution not be stored in an iron vessel?", answer: "Iron is more reactive than copper; it displaces copper and the vessel is eaten away" },
        { prompt: "Why are gold and silver found free in nature?", answer: "They are at the bottom of the reactivity series and hardly react" },
        { prompt: "Write the reactivity series from potassium to gold.", answer: "K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Hg, Ag, Au" },
      ],
      pyqExampleId: "6bc186dd-2554-46f8-9984-346871e5af4d",
      traps: [
        {
          title: "Writing the series in the wrong order",
          body: "The series runs from MOST reactive (K) to least (Au). Writing it the other way round, or putting Zn below Fe, loses the mark.",
        },
        {
          title: "Leaving out hydrogen",
          body: "Hydrogen is not a metal, but it sits in the series between Pb and Cu. A note on the series should show it, because it decides which metals give hydrogen with acids.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsmn-displacing",
      name: "Displacing hydrogen and other metals",
      intuition:
        "The series answers two common MCQs at a glance. Does this metal give hydrogen with an acid? Only if it is above hydrogen. Will this metal push that metal out of its salt? Only if it is higher in the series.",
      definition:
        "- A metal **above hydrogen** displaces hydrogen from dilute acids: Mg, Al, Zn, Fe do; Cu, Hg, Ag, Au, Pt do not.\n" +
        "- A metal displaces another metal from its salt solution only if it is **more reactive** (higher in the series).\n" +
        "- Nitric acid is a strong oxidising agent, so hydrogen is usually not given off when a metal reacts with it.",
      formula: {
        label: "A metal higher in the series displaces one lower",
        latex: "\\text{Metal A} + \\text{salt of B} \\rightarrow \\text{salt of A} + \\text{Metal B}\\quad(\\text{A above B})",
      },
      authoredExample: {
        prompt: "Which of these will react: (a) zinc with copper sulphate solution, (b) copper with zinc sulphate solution, (c) iron with dilute hydrochloric acid, (d) silver with dilute hydrochloric acid?",
        steps: [
          "(a) Zinc is above copper, so it displaces copper: \\(\\text{Zn} + \\text{CuSO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{Cu}\\). Reacts.",
          "(b) Copper is below zinc, so no reaction.",
          "(c) Iron is above hydrogen: \\(\\text{Fe} + 2\\text{HCl} \\rightarrow \\text{FeCl}_2 + \\text{H}_2\\). Reacts.",
          "(d) Silver is below hydrogen, so no reaction.",
        ],
        answer: "(a) and (c) react; (b) and (d) do not",
      },
      practiceSet: [
        { prompt: "Will lead displace copper from copper chloride solution? Why?", answer: "Yes. Lead is above copper in the reactivity series" },
        { prompt: "Name two metals that do not give hydrogen with dilute hydrochloric acid.", answer: "Copper and silver (also mercury, gold or platinum)" },
        { prompt: "Will aluminium react with zinc sulphate solution?", answer: "Yes. Aluminium is above zinc, so it displaces zinc" },
      ],
      pyqExampleId: "59124868-24a3-4e42-9c1c-52f9fe487b88",
      traps: [
        {
          title: "Picking the more reactive metal in the SALT",
          body: "The free metal must be the more reactive one. Copper with NaCl solution does nothing, because sodium, the metal in the salt, is the more reactive.",
        },
        {
          title: "Platinum and gold as \"metals, so they react\"",
          body: "Pt and Au sit below hydrogen. In \"which metal displaces hydrogen\" MCQs they are always wrong options.",
        },
      ],
    },
  ],
};
