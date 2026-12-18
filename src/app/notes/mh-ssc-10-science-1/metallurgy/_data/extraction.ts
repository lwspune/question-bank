import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_MT_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Extraction of Metals",
  title: "Extraction of Aluminium, Zinc and Copper",
  oneLineDefinition:
    "How a metal is freed from its ore depends on its reactivity: reactive metals like aluminium and sodium by electrolysis, moderately reactive metals like zinc by roasting or calcination and then reduction, and less reactive copper just by heating its sulphide in air.",
  whyItMatters:
    "18 questions, seven of them from board papers. The board asked the hydraulic separation method with its diagram (2019), the main ore of aluminium and its impurities (2022), and in 2026 the steps of extracting aluminium, ores and gangue, and the froth floatation figure. The textbook adds Bayer's and Hall's processes, the electrolysis of alumina with its diagram, the thermit reaction and amphoteric alumina.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1-mt-bauxite",
      name: "Concentration of bauxite: Bayer's and Hall's processes",
      intuition:
        "Alumina dissolves in an alkali but most of the dirt in bauxite does not. So soak the ore in alkali, filter off the dirt, get the aluminium back as a hydroxide and heat it to pure alumina.",
      definition:
        "- **Aluminium** (atomic number 13, configuration 2, 8, 3, valency 3) is the third most abundant element in the earth's crust, after oxygen and silicon. Being reactive, it does not occur free.\n" +
        "- Its main ore is **bauxite** (Al₂O₃·nH₂O): 30% to 70% Al₂O₃, the rest gangue of **silica (SiO₂), ferric oxide (Fe₂O₃) and titanium oxide (TiO₂)**.\n" +
        "- Extraction has two steps: **i. concentration of bauxite** by leaching (Bayer's or Hall's process), **ii. electrolytic reduction of alumina**.\n" +
        "- **Bayer's process:** ore ground in a ball mill, then heated with concentrated caustic soda at 140 to 150 °C under high pressure for 2 to 8 hours in a digester. Alumina, being **amphoteric**, forms water-soluble sodium aluminate. Iron oxide does not dissolve and is filtered off; silica dissolves as sodium silicate. Diluting and cooling to 50 °C precipitates aluminium hydroxide: \\(\\text{NaAlO}_2 + 2\\text{H}_2\\text{O} \\rightarrow \\text{NaOH} + \\text{Al(OH)}_3\\).\n" +
        "- **Hall's process:** ore leached by heating with aqueous sodium carbonate to form sodium aluminate; impurities filtered; carbon dioxide passed through the warm filtrate precipitates aluminium hydroxide.\n" +
        "- In both, the aluminium hydroxide is filtered, washed, dried and **calcined at 1000 °C** to give alumina.",
      formula: {
        label: "Bayer's process: leaching with caustic soda",
        latex: "\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O} + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 + 3\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "In Hall's process, write the equations for forming sodium aluminate, precipitating aluminium hydroxide, and turning it into alumina.",
        steps: [
          "Leaching with sodium carbonate: \\(\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O} + \\text{Na}_2\\text{CO}_3 \\rightarrow 2\\text{NaAlO}_2 + \\text{CO}_2 + 2\\text{H}_2\\text{O}\\).",
          "Carbon dioxide through the warm filtrate: \\(2\\text{NaAlO}_2 + 3\\text{H}_2\\text{O} + \\text{CO}_2 \\rightarrow 2\\text{Al(OH)}_3 + \\text{Na}_2\\text{CO}_3\\).",
          "Calcination at 1000 °C: \\(2\\text{Al(OH)}_3 \\xrightarrow{\\text{heat}} \\text{Al}_2\\text{O}_3 + 3\\text{H}_2\\text{O}\\).",
        ],
        answer: "The three equations above give pure alumina, Al₂O₃",
      },
      selfCheckExample: {
        prompt: "In Bayer's process, what happens to the iron oxide and the silica present in bauxite?",
        steps: [
          "Iron oxide does not dissolve in aqueous sodium hydroxide, so it is filtered off.",
          "Silica dissolves, forming water-soluble sodium silicate.",
        ],
        answer: "Iron oxide is removed by filtration; silica goes into solution as sodium silicate",
      },
      practiceSet: [
        { prompt: "What percentage of bauxite is Al₂O₃?", answer: "30% to 70%; the rest is gangue" },
        { prompt: "Name the oxide that reacts with both acids and bases to form salt and water.", answer: "Aluminium oxide (alumina), an amphoteric oxide" },
        { prompt: "At what temperature is aluminium hydroxide calcined to alumina?", answer: "1000 °C" },
        { prompt: "Name the three impurities in bauxite.", answer: "Silica, ferric oxide and titanium oxide" },
      ],
      pyqExampleId: "8438da38-163f-46ef-9aad-9388d2912f4b",
      traps: [
        {
          title: "Missing titanium oxide",
          body: "Bauxite carries three impurities: silica, ferric oxide and titanium oxide. Naming two loses part of the mark.",
        },
        {
          title: "Swapping the two processes",
          body: "Bayer's process uses caustic soda (NaOH) under pressure; Hall's process uses sodium carbonate and then carbon dioxide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-mt-electrolysis",
      name: "Electrolytic reduction of alumina and molten chlorides",
      intuition:
        "Aluminium holds on to oxygen too tightly for carbon to pull it away, so electricity does the job: aluminium ions take electrons at the cathode and oxide ions give theirs up at the anode.",
      definition:
        "- **Highly reactive metals** cannot be reduced by carbon; they are extracted by **electrolytic reduction**. Sodium, calcium and magnesium come from the electrolysis of their **molten chlorides**: metal at the cathode, chlorine at the anode.\n" +
        "- For sodium: cathode \\(\\text{Na}^+ + e^- \\rightarrow \\text{Na}\\) (reduction); anode \\(2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-\\) (oxidation).\n" +
        "- **Electrolysis of alumina:** a steel tank lined inside with **graphite** (the **cathode**); a set of **graphite rods** dipped in the melt (the **anode**).\n" +
        "- Alumina melts above **2000 °C**. **Cryolite (Na₃AlF₆)** and **fluorspar (CaF₂)** are added to lower the melting point to about **1000 °C**.\n" +
        "- Aluminium deposits at the cathode; being heavier than the electrolyte, molten aluminium collects at the bottom and is taken out from time to time. Oxygen is liberated at the anode.\n" +
        "- The oxygen reacts with the graphite anodes to form carbon dioxide, so the **anodes get oxidised** and have to be **changed from time to time**.",
      formula: {
        label: "Electrode reactions in the electrolysis of alumina",
        latex: "\\text{Cathode: } \\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}(l) \\qquad \\text{Anode: } 2\\text{O}^{2-} \\rightarrow \\text{O}_2 + 4e^-",
      },
      authoredExample: {
        prompt: "Write the electrode reactions for the electrolysis of molten magnesium chloride, and say which is oxidation.",
        steps: [
          "At the cathode magnesium ions gain electrons: \\(\\text{Mg}^{2+} + 2e^- \\rightarrow \\text{Mg}\\). This is reduction.",
          "At the anode chloride ions lose electrons: \\(2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-\\). This is oxidation.",
        ],
        answer: "Cathode \\(\\text{Mg}^{2+} + 2e^- \\rightarrow \\text{Mg}\\) (reduction); anode \\(2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-\\) (oxidation)",
      },
      selfCheckExample: {
        prompt: "Why are cryolite and fluorspar added to alumina before electrolysis?",
        steps: [
          "Pure alumina melts above 2000 °C, which costs a great deal of heat.",
          "The added substances lower the melting point of the mixture to about 1000 °C.",
        ],
        answer: "To lower the melting point from above 2000 °C to about 1000 °C",
      },
      practiceSet: [
        { prompt: "Which part of the steel tank acts as the cathode?", answer: "The graphite lining on its inner side" },
        { prompt: "Where does molten aluminium collect, and why?", answer: "At the bottom of the tank, because it is heavier than the electrolyte" },
        { prompt: "Name the gas liberated at the anode when molten calcium chloride is electrolysed.", answer: "Chlorine" },
      ],
      pyqExampleId: "f6bd35af-0da3-4c8a-a8d2-f27ac7dde030",
      traps: [
        {
          title: "The wrong temperatures for alumina",
          body: "Learn the book's two numbers: alumina melts above 2000 °C, and cryolite with fluorspar brings the mixture down to about 1000 °C.",
        },
        {
          title: "Cathode and anode swapped",
          body: "The graphite lining is the cathode, where aluminium forms; the graphite rods are the anode, where oxygen forms and burns them away.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-mt-moderate",
      name: "Roasting, calcination, reduction and the thermit reaction",
      intuition:
        "A metal is easier to win from its oxide than from a sulphide or carbonate. So first turn the ore into an oxide by heating, then let carbon or a more reactive metal snatch the oxygen away.",
      definition:
        "- **Moderately reactive metals** (iron, zinc, lead, copper) usually occur as **sulphides or carbonates**. It is easier to obtain a metal from its oxide.\n" +
        "- **Roasting:** a sulphide ore is strongly heated **in air** to turn it into an oxide.\n" +
        "- **Calcination:** a carbonate ore is strongly heated in a **limited supply of air** to turn it into an oxide.\n" +
        "- The oxide is then reduced with a suitable reductant such as **carbon**: \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).\n" +
        "- Reactive metals such as sodium, calcium and aluminium also reduce metal oxides, because they displace a moderately reactive metal: \\(3\\text{MnO}_2 + 4\\text{Al} \\rightarrow 3\\text{Mn} + 2\\text{Al}_2\\text{O}_3 + \\text{heat}\\).\n" +
        "- **Thermit reaction:** \\(\\text{Fe}_2\\text{O}_3 + 2\\text{Al} \\rightarrow 2\\text{Fe} + \\text{Al}_2\\text{O}_3 + \\text{heat}\\). So much heat is evolved that the iron forms in the **molten** state; it is used for welding rails.\n" +
        "- **Less reactive metals:** gold, silver and platinum occur free. Copper is found mainly as Cu₂S and is obtained just by heating it in air: \\(2\\text{Cu}_2\\text{S} + 3\\text{O}_2 \\rightarrow 2\\text{Cu}_2\\text{O} + 2\\text{SO}_2\\), then \\(2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\rightarrow 6\\text{Cu} + \\text{SO}_2\\).\n" +
        "- **Refining:** metals from these processes are not very pure; **electrolysis** is used to obtain pure metal.",
      formula: {
        label: "Roasting of zinc blende",
        latex: "2\\text{ZnS} + 3\\text{O}_2 \\rightarrow 2\\text{ZnO} + 2\\text{SO}_2",
      },
      authoredExample: {
        prompt: "Zinc is to be extracted from zinc carbonate. Name the process for each step and write the equations.",
        steps: [
          "Zinc carbonate is a carbonate ore, so it is calcined: strongly heated in a limited supply of air.",
          "\\(\\text{ZnCO}_3 \\rightarrow \\text{ZnO} + \\text{CO}_2\\).",
          "The zinc oxide is reduced with carbon: \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).",
        ],
        answer: "Calcination, then reduction with carbon: \\(\\text{ZnCO}_3 \\rightarrow \\text{ZnO} + \\text{CO}_2\\); \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\)",
      },
      selfCheckExample: {
        prompt: "How is copper obtained from its sulphide ore Cu₂S? Write the reactions.",
        steps: [
          "Copper is less reactive, so heating the ore in air is enough.",
          "\\(2\\text{Cu}_2\\text{S} + 3\\text{O}_2 \\rightarrow 2\\text{Cu}_2\\text{O} + 2\\text{SO}_2\\)",
          "\\(2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\rightarrow 6\\text{Cu} + \\text{SO}_2\\)",
        ],
        answer: "By heating Cu₂S in air, in the two steps above",
      },
      practiceSet: [
        { prompt: "What is roasting?", answer: "Strongly heating a sulphide ore in air to turn it into an oxide" },
        { prompt: "In \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\), which substance is reduced and which is oxidised?", answer: "ZnO is reduced to Zn; C is oxidised to CO" },
        { prompt: "Why is aluminium powder able to reduce manganese dioxide?", answer: "Aluminium is more reactive than manganese and displaces it from its oxide" },
        { prompt: "Which method is used to refine impure metals?", answer: "Electrolysis" },
      ],
      pyqExampleId: "90d506b3-d750-4207-b108-a89a11d92b32",
      traps: [
        {
          title: "Roasting and calcination swapped",
          body: "Roasting is for sulphide ores, in plenty of air. Calcination is for carbonate ores, in a limited supply of air.",
        },
        {
          title: "Leaving out the heat in the thermit reaction",
          body: "Write '+ heat' on the product side and say the iron is formed molten; that is why it welds rails.",
        },
      ],
    },
  ],
};
