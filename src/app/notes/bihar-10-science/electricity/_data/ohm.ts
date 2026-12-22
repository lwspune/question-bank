import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EL_OHM_NOTE: SubtopicNote = {
  subtopicName: "Ohm's Law",
  title: "Ohm's Law: V = IR",
  oneLineDefinition:
    "At a constant temperature the current through a conductor is directly proportional to the potential difference across it, so V/I stays constant and equals its resistance.",
  whyItMatters:
    "3 questions, all from 2024. The written answer asked which quantity stays constant in Ohm's law and why. Two MCQs asked the current a 1200-ohm bulb draws on 220 V, and the correct relation between the ampere, the volt and the ohm.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsel-v-over-i-constant",
      name: "Ohm's law and the constant ratio V/I",
      intuition:
        "Push harder and more flows. Double the potential difference across a wire and the current doubles too, as long as the wire does not heat up. The fixed ratio between the two is the wire's resistance.",
      definition:
        "- **Ohm's law:** the potential difference V across a metallic wire is **directly proportional** to the current I through it, provided its **temperature remains the same**.\n" +
        "- \\(V \\propto I\\), so \\(\\dfrac{V}{I} = R\\), a constant for the wire at a given temperature. This constant is its **resistance**.\n" +
        "- The **V-I graph** for such a wire is a **straight line through the origin**.\n" +
        "- Rearranged: \\(I = \\dfrac{V}{R}\\) and \\(R = \\dfrac{V}{I}\\).\n" +
        "- For \"which quantity remains constant\", answer: the ratio V/I, which is the resistance R, as long as the temperature does not change.",
      formula: {
        label: "Ohm's law",
        latex: "V = I\\,R",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "The element of an electric iron has a resistance of 55 Ω. Find the current it draws from a 220 V supply.",
        steps: [
          "Given: \\(R = 55\\ \\Omega\\), \\(V = 220\\) V.",
          "Formula: \\(I = \\dfrac{V}{R}\\).",
          "Substitution: \\(I = \\dfrac{220}{55}\\).",
          "\\(I = 4\\) A.",
        ],
        answer: "4 ampere",
      },
      selfCheckExample: {
        prompt: "A resistor carries 0.4 A when 12 V is applied across it. Find its resistance, and the current when the potential difference is raised to 18 V at the same temperature.",
        steps: [
          "\\(R = \\dfrac{V}{I} = \\dfrac{12}{0.4} = 30\\ \\Omega\\).",
          "R stays the same, so at 18 V: \\(I = \\dfrac{18}{30} = 0.6\\) A.",
        ],
        answer: "30 Ω; 0.6 A",
      },
      practiceSet: [
        { prompt: "What is the shape of the V-I graph for a wire that obeys Ohm's law?", answer: "A straight line through the origin" },
        { prompt: "The potential difference across a resistor is made three times. What happens to the current, at constant temperature?", answer: "It becomes three times" },
        { prompt: "A 20 Ω resistor carries 0.5 A. Find the potential difference across it.", answer: "V = IR = 20 × 0.5 = 10 V" },
      ],
      pyqExampleId: "f3b47aa5-7d9b-4e84-b89b-eba53e31b477",
      traps: [
        {
          title: "Leaving out the temperature condition",
          body: "Ohm's law holds only when the temperature stays the same. A statement without this condition loses the mark.",
        },
        {
          title: "Saying the current stays constant",
          body: "Current and potential difference both change. What stays constant is their ratio V/I, the resistance.",
        },
        {
          title: "Not rounding to the options",
          body: "Ohm's law answers are often not whole numbers: 12 V across 70 Ω gives about 0.17 A. Work to two decimal places, then pick the nearest option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsel-unit-links",
      name: "How the volt, ampere and ohm are linked",
      intuition:
        "Each unit relation is just Ohm's law written with units in place of letters. Rearrange V = IR first, then put in the unit names.",
      definition:
        "- From \\(V = IR\\): volt = ampere × ohm.\n" +
        "- From \\(I = \\dfrac{V}{R}\\): ampere = volt ÷ ohm.\n" +
        "- From \\(R = \\dfrac{V}{I}\\): ohm = volt ÷ ampere.\n" +
        "- **One ohm** is the resistance of a conductor that carries 1 A when 1 V is applied across it.",
      table: {
        columns: ["Quantity", "Unit", "Unit in terms of the other two"],
        rows: [
          { cells: ["Potential difference", "Volt (V)", "Ampere × ohm"] },
          { cells: ["Current", "Ampere (A)", "Volt ÷ ohm"] },
          { cells: ["Resistance", "Ohm (Ω)", "Volt ÷ ampere"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the ohm in terms of the volt and the ampere.", answer: "1 ohm = 1 volt ÷ 1 ampere" },
        { prompt: "Which is right: volt = ampere × ohm, or volt = ampere ÷ ohm?", answer: "Volt = ampere × ohm" },
      ],
      pyqExampleId: "ce2b5a59-d860-4a30-905c-23510f199a9a",
      traps: [
        {
          title: "Turning the fraction upside down",
          body: "Ampere = volt ÷ ohm, not ohm ÷ volt. Check by putting numbers into I = V/R: 10 V across 5 Ω gives 2 A.",
        },
        {
          title: "Volt written as ohm ÷ ampere",
          body: "Volt = ampere × ohm, a product. \"Ohm ÷ ampere\" and \"ampere ÷ ohm\" are both wrong for the volt.",
        },
      ],
    },
  ],
};
