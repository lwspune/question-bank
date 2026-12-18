import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_MT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Metals and Non-metals",
  title: "Physical and Chemical Properties of Metals and Nonmetals",
  oneLineDefinition:
    "Metals are lustrous, hard, ductile, malleable, sonorous and good conductors with high melting points, and they react with oxygen, water and acids; nonmetals are the opposite, with a few named exceptions such as graphite, diamond, iodine and bromine.",
  whyItMatters:
    "11 questions, eight of them from board papers. The board asked which of sodium and sulphur is a metal and its reaction with oxygen (2019), graphite as a conductor (2023, 2025), why copper or aluminium wire carries electric power (2023, 2025), why sodium is kept in kerosene and why tungsten is used in a bulb (2024), copper with concentrated nitric acid (2025) and the metals cut with a knife and sonority (2025). The textbook adds aqua regia and matching substances with properties.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-mt-physical",
      name: "Physical properties and their exceptions",
      intuition:
        "Most metals look shiny, ring when struck and let heat and electricity through; most nonmetals do not. The board loves the few that break the rule, so learn the exceptions by name.",
      definition:
        "- **Metals** are mainly solid, possess **lustre**, are **ductile** and **malleable**, are good conductors of heat and electricity, are generally **hard** and have high melting and boiling points.\n" +
        "- A sound produced when certain metals are struck is called **sonority**; such metals are **sonorous**.\n" +
        "- Metallic lustre decreases on exposure to atmospheric oxygen, moisture and some reactive gases.\n" +
        "- **Nonmetals** are solids or gases, have no lustre, are not hard, have low melting and boiling points, and are bad conductors of heat and electricity.\n" +
        "- Good conductors of heat are usually good conductors of electricity. **Diamond** is the exception: a bad conductor of electricity but a good conductor of heat.",
      table: {
        columns: ["Property", "Metals (exceptions)", "Nonmetals (exceptions)"],
        rows: [
          { cells: ["State", "Solid (mercury and gallium are liquid at room temperature)", "Solid or gas (bromine is liquid)"] },
          { cells: ["Lustre", "Lustrous", "No lustre (iodine crystals are shiny)"] },
          {
            cells: ["Hardness", "Hard (lithium, sodium and potassium are soft and can be cut with a knife)", "Not hard (diamond is the hardest natural substance)"],
            pyqExampleId: "df98937f-c103-449b-ad21-f8e8a980622c",
          },
          { cells: ["Melting and boiling points", "High; tungsten has the highest melting point, 3422 °C (sodium, potassium, mercury and gallium are low)", "Low"] },
          {
            cells: ["Electrical conduction", "Good conductors", "Bad conductors (graphite, an allotrope of carbon, conducts electricity)"],
            noteAmber: "Board 2023 asked it as an MCQ (graphite, not bromine, iodine or sulphur), and board 2025 asked it again.",
            pyqExampleId: "70371930-df91-438f-8e69-7ada81d88604",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the nonmetal that is the hardest natural substance and the nonmetal that is a liquid at room temperature.",
        steps: [
          "Nonmetals are generally not hard; the exception is diamond.",
          "Nonmetals are solids or gases; the exception is bromine.",
        ],
        answer: "Diamond is the hardest; bromine is the liquid",
      },
      practiceSet: [
        { prompt: "Name the two metals that are liquid at room temperature.", answer: "Mercury and gallium" },
        { prompt: "Which nonmetal has shiny crystals?", answer: "Iodine" },
        { prompt: "Which substance conducts heat well but not electricity?", answer: "Diamond" },
        { prompt: "Why does the lustre of a metal decrease over time?", answer: "Exposure to atmospheric oxygen, moisture and some reactive gases" },
      ],
      pyqExampleId: "df98937f-c103-449b-ad21-f8e8a980622c",
      traps: [
        {
          title: "All nonmetals are bad conductors",
          body: "Graphite, a form of carbon, is a good conductor of electricity. It is the board's favourite exception.",
        },
        {
          title: "All metals are hard",
          body: "Lithium, sodium and potassium are so soft that a knife cuts them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-mt-propreason",
      name: "Reasons built on physical properties",
      intuition:
        "Every 'why is this metal used here' question has the same answer shape: name the use, name the property that suits it, and join them.",
      definition:
        "- **Reason layout:** the use (fact), the property of the metal (principle), and why that property suits the use (conclusion).\n" +
        "- **Copper or aluminium wire for power lines:** metals are good conductors of electricity, and these are ductile, so they can be drawn into long wires that carry current with little loss.\n" +
        "- **Tungsten coil in a bulb:** the coil gets very hot when current flows; tungsten has the **highest melting point, 3422 °C**, so it glows without melting.",
      table: {
        columns: ["Use", "Property that suits it", "Conclusion"],
        rows: [
          {
            cells: ["Copper or aluminium wire for electric power transmission", "Good conductors of electricity; ductile", "Long wires carry current with little loss"],
            noteAmber: "Board 2023 and 2025 asked this reason.",
            pyqExampleId: "ee570098-407a-4b96-a3ac-10a7f502f1bb",
          },
          {
            cells: ["Tungsten coil in an electric bulb", "Highest melting point of all metals, 3422 °C", "The white-hot coil does not melt"],
            pyqExampleId: "f6523f43-f0d5-45c9-a092-3a2be64e13ed",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Sodium can be cut with a knife but an iron nail cannot. Give the reason.",
        steps: [
          "Metals are generally hard.",
          "Sodium, an alkali metal of group 1, is an exception: it is very soft.",
        ],
        answer: "Sodium is a very soft metal, while iron is hard",
      },
      practiceSet: [
        { prompt: "Which property allows a metal to be drawn into wires?", answer: "Ductility" },
        { prompt: "Which metal has the highest melting point?", answer: "Tungsten (3422 °C)" },
        { prompt: "Which property makes metals sonorous?", answer: "They produce a sound when struck (sonority)" },
      ],
      pyqExampleId: "ee570098-407a-4b96-a3ac-10a7f502f1bb",
      traps: [
        {
          title: "Naming the property but not the use",
          body: "'Copper is a good conductor' alone is half the reason. Finish it: so a long transmission wire carries current with little loss.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-mt-metalreact",
      name: "Chemical properties of metals",
      intuition:
        "Metals lose electrons easily and become positive ions, which is why they are called electropositive. So they combine with oxygen, push hydrogen out of water and acids, and the most active of them do it at room temperature.",
      definition:
        "- **With oxygen:** metal oxides form on heating in air. Sodium combines with oxygen even at room temperature: \\(4\\text{Na} + \\text{O}_2 \\rightarrow 2\\text{Na}_2\\text{O}\\). On exposure to air sodium readily catches fire, so it is **kept in kerosene**.\n" +
        "- Some metal oxides dissolve in water to form alkalis: \\(\\text{Na}_2\\text{O} + \\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH}\\).\n" +
        "- **With water:** sodium and potassium react rapidly and vigorously, liberating hydrogen: \\(2\\text{Na} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2 + \\text{heat}\\). Calcium reacts slowly; hydrogen bubbles stick to it and it floats. Aluminium, iron and zinc react only with **steam**, forming oxides.\n" +
        "- **With dilute acids:** salts and hydrogen form, for example \\(\\text{Mg} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\). Order of reactivity: Mg, then Al, then Zn, then Fe.\n" +
        "- **With nitric acid:** nitrate salts form, with an oxide of nitrogen that depends on the concentration: NO₂ with concentrated acid, NO with dilute acid.\n" +
        "- **Aqua regia:** a highly corrosive, fuming liquid, freshly made by mixing concentrated hydrochloric acid and concentrated nitric acid in the ratio **3 : 1**. It dissolves noble metals like gold and platinum.",
      formula: {
        label: "Metal with a dilute acid",
        latex: "\\text{Metal} + \\text{dilute acid} \\rightarrow \\text{salt} + \\text{H}_2",
      },
      authoredExample: {
        prompt: "Magnesium ribbon is burnt in air and the white ash is dissolved in water. Write both balanced equations.",
        steps: [
          "Burning: \\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\). Check: 2 Mg and 2 O on each side.",
          "The oxide dissolves to form an alkali: \\(\\text{MgO} + \\text{H}_2\\text{O} \\rightarrow \\text{Mg(OH)}_2\\).",
        ],
        answer: "\\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\); \\(\\text{MgO} + \\text{H}_2\\text{O} \\rightarrow \\text{Mg(OH)}_2\\), magnesium hydroxide",
      },
      selfCheckExample: {
        prompt: "Write the balanced equation for the reaction of iron with steam.",
        steps: [
          "Iron does not react with cold or hot water, only with steam, giving an oxide and hydrogen.",
          "\\(3\\text{Fe} + 4\\text{H}_2\\text{O} \\rightarrow \\text{Fe}_3\\text{O}_4 + 4\\text{H}_2\\): 3 Fe, 8 H and 4 O on each side.",
        ],
        answer: "\\(3\\text{Fe} + 4\\text{H}_2\\text{O}(g) \\rightarrow \\text{Fe}_3\\text{O}_4 + 4\\text{H}_2\\)",
      },
      practiceSet: [
        { prompt: "Which three metals react with steam but not with cold or hot water?", answer: "Aluminium, iron and zinc" },
        { prompt: "How is aqua regia prepared?", answer: "By mixing concentrated hydrochloric acid and concentrated nitric acid in the ratio 3 : 1" },
        { prompt: "Why does calcium float on water while reacting with it?", answer: "Bubbles of hydrogen gas collect on its surface" },
        { prompt: "Which gas forms when copper reacts with dilute nitric acid?", answer: "Nitric oxide (NO)" },
      ],
      pyqExampleId: "53407d1c-3885-44ae-a13b-a9f3a83f46b8",
      traps: [
        {
          title: "The same nitrogen oxide for every nitric acid",
          body: "Concentrated nitric acid gives reddish-brown nitrogen dioxide (NO₂); dilute nitric acid gives nitric oxide (NO). Read which acid the question names.",
        },
        {
          title: "Sodium kept in water",
          body: "Sodium reacts violently with water and catches fire in air. It is kept in kerosene, which keeps both away.",
        },
      ],
    },
  ],
};
