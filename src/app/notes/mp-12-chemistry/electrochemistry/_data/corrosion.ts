import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_EC_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion",
  title: "Corrosion: Rusting of Iron as an Electrochemical Cell",
  oneLineDefinition:
    "Corrosion slowly coats a metal with its oxide or other salts; rusting of iron happens in the presence of water and air and works like a tiny cell, with iron oxidised at one spot and oxygen reduced at another.",
  whyItMatters:
    "1 question, from the 2025 paper: the definition of corrosion. A full answer gives the definition, an example and the fact that it is an electrochemical process.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcec-rusting",
      name: "Corrosion and the rusting of iron",
      intuition:
        "A drop of water on iron, with a little carbon dioxide dissolved in it, is enough to make a small cell. One spot of the iron gives up electrons and dissolves; the electrons travel through the metal to another spot where oxygen takes them. Over time the dissolved iron turns into rust.",
      definition:
        "- **Corrosion:** the slow coating of the surface of a metal with its oxides or other salts by its surroundings (air, water). Examples: rusting of iron, tarnishing of silver, the green coating on copper and bronze.\n" +
        "- In corrosion the metal is **oxidised** by losing electrons to oxygen.\n" +
        "- **Anode spot:** \\(2\\text{Fe(s)} \\rightarrow 2\\text{Fe}^{2+} + 4e^-\\), \\(E^{\\circ} = -0.44\\) V.\n" +
        "- **Cathode spot:** \\(\\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^- \\rightarrow 2\\text{H}_2\\text{O(l)}\\), \\(E^{\\circ} = 1.23\\) V. The H⁺ comes from H₂CO₃ formed when CO₂ of the air dissolves in water.\n" +
        "- **Overall:** \\(2\\text{Fe(s)} + \\text{O}_2(g) + 4\\text{H}^+(aq) \\rightarrow 2\\text{Fe}^{2+}(aq) + 2\\text{H}_2\\text{O(l)}\\), \\(E^{\\circ}_{\\text{cell}} = 1.67\\) V.\n" +
        "- Fe²⁺ is further oxidised by air to Fe³⁺, which comes out as rust, hydrated ferric oxide \\(\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}\\).",
      table: {
        columns: ["Way to prevent corrosion", "How it works"],
        rows: [
          { cells: ["Paint, or chemicals such as bisphenol", "Keeps air and water off the surface"] },
          { cells: ["Coating with another metal (Sn, Zn)", "The coating is inert or reacts to save the object"] },
          { cells: ["Sacrificial electrode (Mg, Zn)", "The more reactive metal corrodes itself and saves the iron"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two things that must be present for iron to rust.", answer: "Water and air (oxygen)" },
        { prompt: "What is the chemical formula of rust?", answer: "\\(\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}\\), hydrated ferric oxide" },
        { prompt: "Why does a block of magnesium joined to an iron pipe protect the pipe?", answer: "Magnesium is oxidised more easily, so it corrodes instead of the iron" },
        { prompt: "Give one example of corrosion other than rusting.", answer: "Tarnishing of silver, or the green coating on copper and bronze" },
      ],
      pyqExampleId: "2b7ad145-fd70-4cf1-9343-cbb610b46c35",
      traps: [
        {
          title: "Calling corrosion a reduction",
          body: "In corrosion the METAL is oxidised (Fe to Fe²⁺); it is oxygen that is reduced. Say \"oxidation of the metal\" in a definition.",
        },
        {
          title: "Writing rust as plain Fe₂O₃",
          body: "Rust is HYDRATED ferric oxide, \\(\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}\\). Leaving out the water of hydration loses the mark for the formula.",
        },
      ],
    },
  ],
};
