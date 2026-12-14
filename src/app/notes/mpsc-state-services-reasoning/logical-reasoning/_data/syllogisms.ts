import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LR_SYLLOGISMS_NOTE: SubtopicNote = {
  subtopicName: "Syllogisms and Venn Diagrams",
  title: "Syllogisms and Venn Diagrams",
  oneLineDefinition:
    "Test each conclusion against every Venn diagram the statements allow, and draw sets and their overlaps to see which claims are possible, certain or impossible.",
  whyItMatters:
    "Sixteen questions in the bank: twelve are syllogisms with three or four statements, and four draw or read a Venn diagram of sets.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscslrsy-syll",
      name: "Syllogisms: what must follow",
      intuition:
        "Draw the statements as circles. A conclusion follows only if it is true in every drawing that fits the statements, not just in the first one you draw.",
      definition:
        "1. **'All A are B':** circle A sits inside circle B.\n" +
        "2. **'Some A are B':** the circles overlap at least partly.\n" +
        "3. **'No A is B':** the circles do not touch.\n" +
        "4. Draw the least the statements force, then try to break each conclusion with another drawing. If you can, it does not follow.\n" +
        "- **Chains of 'all':** All A are B and all B are C give all A are C, and also some C are A.\n" +
        "- **'Some' does not pass through:** some A are B and some B are C give no link between A and C.\n" +
        "- **Converse:** 'some A are B' gives 'some B are A'; 'all A are B' gives only 'some B are A'.",
      authoredExample: {
        prompt: "All roses are flowers. Some flowers are red. Conclusions: I. Some roses are red. II. Some flowers are roses. Which follow?",
        steps: [
          "Roses sit inside flowers; red overlaps flowers somewhere.",
          "Red can overlap only the part of flowers outside the roses, so I is not certain.",
          "Roses inside flowers means some flowers are roses, so II follows.",
        ],
        answer: "Only II",
      },
      selfCheckExample: {
        prompt: "No cats are dogs. All puppies are dogs. Does 'no puppies are cats' follow?",
        steps: ["Puppies sit inside dogs.", "Dogs and cats do not touch, so puppies cannot touch cats."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Some pens are blue. Some blue things are cheap. Does 'some pens are cheap' follow?", answer: "No", method: "'Some' does not pass through the middle term." },
        { prompt: "All squares are rectangles. All rectangles are shapes. Does 'some shapes are squares' follow?", answer: "Yes", method: "Squares sit inside shapes." },
      ],
      pyqExampleId: "d1b64881-d537-4edc-a288-cdec71527c45",
      traps: [
        {
          title: "Using what is true in the world",
          body: "Take the statements as true even if they sound odd, and judge only from them. A conclusion true in real life may still not follow.",
        },
        {
          title: "Turning 'all' round",
          body: "'All A are B' does not mean 'all B are A'. It gives only 'some B are A'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrsy-venn",
      name: "Venn diagrams of sets",
      intuition:
        "A Venn diagram (वेन आकृती) shows which groups sit inside others, which overlap and which stay apart. Decide each pair's relation and the picture follows.",
      definition:
        "1. For each pair of sets, decide: one inside the other, overlapping, or apart.\n" +
        "2. Pick the figure whose circles match every pair.\n" +
        "3. **Possible, certain, impossible:** a statement is impossible if no drawing that fits the facts allows it; certain if every drawing forces it.\n" +
        "- 'Every X is a Y' puts X inside Y. 'No Z is a Y' keeps Z outside Y, and outside everything inside Y.\n" +
        "- **Counts in a diagram:** 'only coffee' is the part of the coffee circle outside every other circle.",
      authoredExample: {
        prompt: "Which figure shows Doctors, Women and Surgeons?",
        steps: [
          "Surgeons are all doctors: surgeons inside doctors.",
          "Some doctors and some surgeons are women: the women circle overlaps both.",
          "So: a small circle inside a bigger one, with a third circle cutting across both.",
        ],
        answer: "Surgeons inside Doctors, Women overlapping both",
      },
      selfCheckExample: {
        prompt: "Every element of P is in Q. No element of R is in Q. Is 'some element of R is in P' possible?",
        steps: ["P sits inside Q.", "R stays outside Q, so it stays outside P too."],
        answer: "No, it is impossible",
      },
      practiceSet: [
        { prompt: "Which relation fits Fruits, Mangoes and Vegetables?", answer: "Mangoes inside Fruits, Vegetables apart", method: "No mango is a vegetable." },
      ],
      pyqExampleId: "000341b5-be8c-4d67-b05e-2099a2c4c168",
      traps: [
        {
          title: "Possible taken as certain",
          body: "Overlapping circles say some members may share both sets. Whether a particular overlap is certain depends on what the statements force.",
        },
        {
          title: "Inside versus overlapping",
          body: "If every member of one group belongs to the other, draw it inside. Drawing an overlap wrongly suggests some members are outside.",
        },
      ],
    },
  ],
};
