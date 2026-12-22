import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MM_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Properties of Materials",
  title: "Magnetic Properties of Materials",
  oneLineDefinition:
    "Materials are diamagnetic (χ negative, weakly repelled), paramagnetic (χ small and positive, weakly attracted) or ferromagnetic (χ large and positive, strongly attracted); a superconductor is a perfect diamagnet, and hard ferromagnets make permanent magnets.",
  whyItMatters:
    "6 questions, all from Rajasthan Board papers: what diamagnetic substances are (2020), picking two paramagnetic materials from a list, two properties a permanent magnet needs and an MCQ on the Curie temperature of iron (all 2023), a blank on the susceptibility of a paramagnet (2025), and an MCQ on what a superconductor shows (2026). Every one is a one-line answer, so the class names, the sign of χ and the examples must be exact.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmm-sign-of-chi",
      name: "Susceptibility decides the class",
      intuition:
        "Susceptibility is one number that says how a material answers a field. A minus sign means it pushes back a little. A small plus means it helps a little. A huge plus means it helps enormously. Learn that one number for each class and most one-mark parts are done.",
      definition:
        "- **Diamagnetic:** \\(-1 \\le \\chi < 0\\), so \\(0 \\le \\mu_r < 1\\) and \\(\\mu < \\mu_0\\).\n" +
        "- **Paramagnetic:** \\(0 < \\chi < \\varepsilon\\), ε a small number (about \\(10^{-5}\\)), so μᵣ is just above 1 and \\(\\mu > \\mu_0\\).\n" +
        "- **Ferromagnetic:** \\(\\chi \\gg 1\\), so \\(\\mu_r \\gg 1\\) (over 1000) and \\(\\mu \\gg \\mu_0\\).\n" +
        "- **Superconductor:** a metal cooled to a very low temperature, with \\(\\chi = -1\\) and \\(\\mu_r = 0\\). It expels the field from inside completely: **perfect diamagnetism**, called the **Meissner effect**. It is also a perfect conductor.\n" +
        "- Use \\(\\mu_r = 1 + \\chi\\) to go from one number to the other.",
      formula: {
        label: "Relative permeability and susceptibility",
        latex: "\\mu_r = 1 + \\chi, \\qquad \\mu = \\mu_0\\mu_r",
        symbols: [
          { symbol: "\\(\\chi\\)", meaning: "magnetic susceptibility" },
          { symbol: "\\(\\mu_r\\)", meaning: "relative permeability" },
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space, 4π × 10⁻⁷ T m per A" },
        ],
      },
      authoredExample: {
        prompt:
          "Samples X, Y and Z have susceptibilities −2.0 × 10⁻⁵, +2.3 × 10⁻⁵ and 4999. Find the relative permeability of each, name its class, and find the permeability of Z.",
        steps: [
          "X: \\(\\mu_r = 1 - 0.000020 = 0.99998\\), below 1: diamagnetic.",
          "Y: \\(\\mu_r = 1 + 0.000023 = 1.000023\\), just above 1: paramagnetic.",
          "Z: \\(\\mu_r = 1 + 4999 = 5000\\), far above 1: ferromagnetic.",
          "Z: \\(\\mu = \\mu_0\\mu_r = 4\\pi \\times 10^{-7} \\times 5000 = 6.28 \\times 10^{-3}\\) T m A⁻¹.",
        ],
        answer: "X 0.99998, diamagnetic; Y 1.000023, paramagnetic; Z 5000, ferromagnetic, μ = 6.28 × 10⁻³ T m A⁻¹",
      },
      selfCheckExample: {
        prompt: "A material has relative permeability 0.99991. Find its susceptibility and name its class.",
        steps: ["\\(\\chi = \\mu_r - 1 = 0.99991 - 1 = -9 \\times 10^{-5}\\).", "χ is negative, so the material is diamagnetic."],
        answer: "χ = −9 × 10⁻⁵; diamagnetic",
      },
      practiceSet: [
        { prompt: "What is the relative permeability of a superconductor?", answer: "Zero." },
        { prompt: "Is the permeability of a diamagnetic material more or less than μ₀?", answer: "Less." },
        { prompt: "What is the Meissner effect?", answer: "The complete expulsion of a magnetic field from inside a superconductor, which is perfect diamagnetism." },
      ],
      pyqExampleId: "f679aa38-1f80-4333-b0c5-56314b7213bf",
      traps: [
        {
          title: "Picking superconductor as a ferromagnet",
          body: "A superconductor pushes the field OUT, so it is a perfect DIAMAGNET (χ = −1). It is never ferromagnetic or paramagnetic.",
        },
        {
          title: "Putting the minus sign on μᵣ",
          body: "Only χ is negative for a diamagnet. Since \\(\\mu_r = 1 + \\chi\\) and \\(\\chi \\ge -1\\), μᵣ lies between 0 and 1, never below 0.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpmm-three-kinds",
      name: "How the three classes behave, with examples",
      intuition:
        "Hold a strong magnet near three small rods hung on threads. One rod turns away a little, one turns towards it a little, and one swings hard towards it. The atoms inside explain the three behaviours, and the names follow.",
      definition:
        "- **Diamagnetic substances** are weakly magnetised OPPOSITE to the applied field. They move from the stronger to the weaker part of a non-uniform field. Their atoms have no net magnetic moment; the field changes the speed of orbiting electrons and leaves a small moment against the field. Diamagnetism is present in all substances but is masked where a stronger effect exists.\n" +
        "- **Paramagnetic substances** are weakly magnetised ALONG the field and move from the weaker to the stronger part. Each atom has a permanent moment, but thermal motion scatters them; a strong field at a low temperature lines them up. Lowering the temperature raises M.\n" +
        "- **Ferromagnetic substances** are strongly magnetised along the field. Their atomic moments line up by themselves in regions called **domains**; a field turns and grows the domains. At a high enough temperature a ferromagnet becomes paramagnetic.\n" +
        "- In a choose-from-a-list question, read every name: bismuth, copper and lead are diamagnetic even though copper chloride is paramagnetic.",
      table: {
        columns: ["Point", "Diamagnetic", "Paramagnetic", "Ferromagnetic"],
        rows: [
          {
            cells: ["Magnetised", "Weakly, opposite to the field", "Weakly, along the field", "Strongly, along the field"],
            noteAmber: "Board 2020 asked what diamagnetic substances are.",
          },
          { cells: ["In a non-uniform field", "Moves to the weaker part", "Moves to the stronger part", "Moves strongly to the stronger part"] },
          { cells: ["Field inside the sample", "Slightly less than outside", "Slightly more than outside", "Very much more than outside"] },
          { cells: ["Sign of χ", "Negative, small", "Positive, small", "Positive, very large"] },
          {
            cells: ["Examples", "Bismuth, copper, lead, silicon, water, sodium chloride", "Aluminium, sodium, calcium, oxygen, copper chloride", "Iron, cobalt, nickel, gadolinium"],
            noteAmber: "Board 2023 asked for two paramagnetic materials out of a list of five.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Water is placed near the pole of a strong magnet. Is it attracted or repelled?", answer: "Weakly repelled: water is diamagnetic." },
        { prompt: "A paramagnetic salt is kept in a fixed field and its temperature is lowered. Does its magnetisation go up or down?", answer: "Up: with less thermal jostling, more of the atomic moments stay lined up with the field." },
        { prompt: "What is a domain in a ferromagnetic material?", answer: "A small region in which all the atomic magnetic moments point the same way." },
      ],
      pyqExampleId: "48519dc7-8222-487d-aed0-321368c5910b",
      traps: [
        {
          title: "Copper taken for paramagnetic",
          body: "Copper metal is diamagnetic. Copper chloride is paramagnetic. Sodium and aluminium are paramagnetic metals.",
        },
        {
          title: "Defining diamagnetic as non-magnetic",
          body: "A diamagnet does respond: it is weakly repelled and magnetised opposite to the field. Say so in the definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpmm-hard-soft",
      name: "Permanent magnets, electromagnets and the Curie temperature",
      intuition:
        "A permanent magnet has to keep its magnetism for years and resist being knocked out of it. An electromagnet core has to do the opposite: magnetise at once and let go at once. So the two jobs want opposite kinds of ferromagnet.",
      definition:
        "- **Hard ferromagnets** keep their magnetisation after the field is removed. Alnico (iron, aluminium, nickel, cobalt and copper) and lodestone are examples. They make **permanent magnets**, such as compass needles.\n" +
        "- **Soft ferromagnets** lose the magnetisation when the field goes. Soft iron is the example; it suits electromagnet cores.\n" +
        "- A ferromagnet becomes **paramagnetic above a certain temperature**, because heat breaks up the domains. That temperature is the **Curie temperature**; for iron it is 1043 K (770 °C).\n" +
        "- The older books described this with a hysteresis loop. **Retentivity** is the magnetisation left when the field is brought to zero; **coercivity** is the reverse field needed to remove it.\n" +
        "- The present NCERT book teaches hard and soft ferromagnets but no longer teaches retentivity, coercivity or the Curie temperature table. Rajasthan Board asked them in 2023, so learn these few lines and spend little time beyond them.",
      table: {
        columns: ["Property", "Permanent magnet (steel, alnico)", "Electromagnet core (soft iron)"],
        rows: [
          {
            cells: ["Retentivity", "High: keeps its magnetism", "Low: loses it when the current stops"],
            noteAmber: "Board 2023 asked for two characteristics of a material for a permanent magnet.",
          },
          { cells: ["Coercivity", "High: hard to demagnetise", "Low: easy to demagnetise"] },
          { cells: ["Permeability", "Need not be high", "High: strongly magnetised by a small current"] },
          { cells: ["Hysteresis loop", "Wide", "Thin, so little energy is lost each cycle"] },
          {
            cells: ["Curie temperatures (older book)", "Iron 1043 K, cobalt 1394 K", "Nickel 631 K, gadolinium 317 K"],
            noteAmber: "Board 2023 asked the Curie temperature of iron as an MCQ.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name two hard ferromagnetic materials.", answer: "Alnico and lodestone (steel too)." },
        { prompt: "What happens to iron when it is heated above 1043 K?", answer: "It stops being ferromagnetic and becomes paramagnetic." },
        { prompt: "Why is soft iron chosen for the core of an electromagnet?", answer: "It is strongly magnetised by a small current and loses the magnetism when the current is switched off." },
      ],
      pyqExampleId: "8018347b-586a-4ffd-896e-a2f0d27b94c3",
      traps: [
        {
          title: "High permeability as a permanent-magnet property",
          body: "A permanent magnet needs high RETENTIVITY and high COERCIVITY. High permeability with low retentivity is what an electromagnet core needs.",
        },
        {
          title: "Curie temperature in the wrong unit",
          body: "Iron's Curie temperature is 1043 K, which is 770 °C. An option of 770 K or 1043 °C is wrong; check the unit as well as the number.",
        },
      ],
    },
  ],
};
