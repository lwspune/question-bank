import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_MN_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Occurrence and Extraction of Metals",
  title: "Extraction of Metals",
  oneLineDefinition:
    "How a metal is got from its ore depends on where it sits in the reactivity series: heating alone at the bottom, roasting or calcination then reduction with carbon in the middle, and electrolysis at the top, followed by refining.",
  whyItMatters:
    "11 questions, nearly all long answers. Calcination and roasting with examples came in 2025 and 2026, and the carbonate route twice more: a concentrated carbonate ore (2025) and zinc from ZnCO₃ (2026). The 2026 paper also asked the steps of extraction, the methods by reactivity and, in an MCQ, how the most reactive metals are got. 2025 asked mercury from cinnabar, copper from copper sulphide, and electrolytic refining of copper with a diagram twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsmn-steps",
      name: "Steps of extraction, by reactivity",
      intuition:
        "Metals hold on to oxygen with different strength. Weak holders at the bottom of the series give up their oxygen on heating; middle metals need carbon to pull the oxygen away; the strongest holders at the top need electricity.",
      definition:
        "- **Mineral:** an element or compound found in the earth's crust. **Ore:** a mineral from which a metal can be extracted profitably. **Gangue:** the soil, sand and other impurities in an ore.\n" +
        "- **Steps:** (1) concentration of the ore (removing gangue); (2) conversion to the oxide, by roasting or calcination; (3) reduction to the metal; (4) refining of the impure metal.\n" +
        "- Metals at the top (Na, Mg, Ca, Al) hold oxygen more strongly than carbon, so carbon cannot reduce their oxides. They are got by **electrolytic reduction of their molten chlorides or oxides**: sodium collects at the cathode and chlorine at the anode.\n" +
        "- A more reactive metal can also reduce an oxide. In the **thermit reaction**, aluminium reduces iron(III) oxide with so much heat that the iron comes out molten; it is used to join railway tracks: \\(\\text{Fe}_2\\text{O}_3 + 2\\text{Al} \\rightarrow 2\\text{Fe} + \\text{Al}_2\\text{O}_3 + \\text{heat}\\).",
      table: {
        columns: ["Reactivity", "Examples", "Method"],
        rows: [
          { cells: ["Low (bottom)", "Mercury, copper", "Sulphide ore heated in air: the oxide is reduced by heat alone"] },
          { cells: ["Medium (middle)", "Zinc, iron, lead", "Roasting or calcination to the oxide, then reduction with carbon"] },
          { cells: ["High (top)", "Sodium, magnesium, calcium, aluminium", "Electrolysis of the molten chloride or oxide"] },
        ],
      },
      practiceSet: [
        { prompt: "What is gangue?", answer: "The impurities such as soil and sand in an ore" },
        { prompt: "Why can carbon not reduce sodium oxide to sodium?", answer: "Sodium holds oxygen more strongly than carbon does" },
        { prompt: "Write the thermit reaction and give one use.", answer: "Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + heat; joining railway tracks" },
      ],
      pyqExampleId: "7f85f122-6a9f-4f8b-af77-b020a545a6ec",
      traps: [
        {
          title: "Ore and mineral as the same word",
          body: "Every ore is a mineral, but a mineral is an ore only if the metal can be got from it profitably.",
        },
        {
          title: "Reducing aluminium oxide with carbon",
          body: "Aluminium is near the top of the series. Its oxide is reduced by electrolysis, not by carbon.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsmn-roast-calcine",
      name: "Roasting, calcination and reduction with carbon",
      intuition:
        "Carbon reduces oxides easily, so middle metals are first turned into oxides. A sulphide ore is heated in plenty of air (roasting); a carbonate ore is heated in little air (calcination). Then the oxide is heated with carbon.",
      definition:
        "- **Roasting:** heating a sulphide ore strongly in **excess air**, so it changes to the oxide and sulphur dioxide is given off.\n" +
        "- **Calcination:** heating a carbonate ore strongly in **limited air**, so it changes to the oxide and carbon dioxide is given off.\n" +
        "- **Reduction:** the oxide is heated with carbon (coke): \\(\\text{ZnO}(s) + \\text{C}(s) \\rightarrow \\text{Zn}(s) + \\text{CO}(g)\\).",
      formula: {
        label: "Roasting and calcination of zinc ores",
        latex: "2\\text{ZnS} + 3\\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{ZnO} + 2\\text{SO}_2;\\quad \\text{ZnCO}_3 \\xrightarrow{\\text{Heat}} \\text{ZnO} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "Galena is lead sulphide, PbS. Write the steps, with equations, for getting lead from it.",
        steps: [
          "It is a sulphide ore, so it is roasted in excess air: \\(2\\text{PbS} + 3\\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{PbO} + 2\\text{SO}_2\\).",
          "Check: Pb 2 = 2; S 2 = 2; O 6 = 2 + 4.",
          "The oxide is reduced with carbon: \\(\\text{PbO} + \\text{C} \\rightarrow \\text{Pb} + \\text{CO}\\).",
        ],
        answer: "Roasting: 2PbS + 3O₂ → 2PbO + 2SO₂; reduction: PbO + C → Pb + CO",
      },
      practiceSet: [
        { prompt: "Which gas is given off in roasting, and which in calcination?", answer: "Sulphur dioxide in roasting; carbon dioxide in calcination" },
        { prompt: "Is the air supply plenty or little in calcination?", answer: "Little (limited) air, or none" },
        { prompt: "Name the reducing agent used for zinc oxide.", answer: "Carbon (coke)" },
      ],
      pyqExampleId: "4fc748d5-ab77-47cf-ad2c-02d19786a82e",
      traps: [
        {
          title: "Swapping the two names",
          body: "Roasting is for SULPHIDE ores in EXCESS air; calcination is for CARBONATE ores in LIMITED air. Tie each word to its ore type.",
        },
        {
          title: "Unbalanced roasting equation",
          body: "2ZnS + 3O₂ → 2ZnO + 2SO₂. Count oxygen: 6 on the left, 2 + 4 on the right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsmn-heating-alone",
      name: "Metals low in the series: heating alone",
      intuition:
        "Mercury and copper hold oxygen so loosely that heat alone breaks the oxide. Their sulphide ores are heated in air to make some oxide, and more heating gives the metal.",
      definition:
        "- **Mercury from cinnabar (HgS):** roasting gives mercuric oxide, which decomposes on further heating: \\(2\\text{HgS} + 3\\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{HgO} + 2\\text{SO}_2\\); \\(2\\text{HgO} \\xrightarrow{\\text{Heat}} 2\\text{Hg} + \\text{O}_2\\).\n" +
        "- **Copper from Cu₂S:** heating in air turns part of it into copper(I) oxide, which then reacts with the rest of the sulphide to give copper.",
      formula: {
        label: "Copper from copper(I) sulphide",
        latex: "2\\text{Cu}_2\\text{S} + 3\\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{Cu}_2\\text{O} + 2\\text{SO}_2;\\quad 2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\xrightarrow{\\text{Heat}} 6\\text{Cu} + \\text{SO}_2",
      },
      authoredExample: {
        prompt: "Check that 2Cu₂O + Cu₂S → 6Cu + SO₂ is balanced, and say what is reduced.",
        steps: [
          "Cu: 4 + 2 = 6 on the left, 6 on the right.",
          "O: 2 on the left (in 2Cu₂O), 2 on the right (in SO₂). S: 1 = 1.",
          "Copper(I) oxide loses its oxygen and copper ions in Cu₂S become copper metal, so the copper compounds are reduced.",
        ],
        answer: "Balanced (Cu 6, O 2, S 1); the copper compounds are reduced to copper",
      },
      practiceSet: [
        { prompt: "Name the ore of mercury and give its formula.", answer: "Cinnabar, HgS" },
        { prompt: "Why can mercury be got from its oxide by heating alone?", answer: "It is low in the reactivity series, so its oxide breaks up on heating" },
        { prompt: "Write the equation for heating mercuric oxide.", answer: "2HgO → 2Hg + O₂" },
      ],
      pyqExampleId: "f8f270cf-21ce-4e13-8960-67cacea32933",
      traps: [
        {
          title: "Using carbon for mercury",
          body: "Mercury and copper oxides need no carbon: heat alone reduces them. Adding a carbon step for cinnabar is wrong.",
        },
        {
          title: "Forgetting the ore's name",
          body: "\"Name and formula of an ore of mercury\" carries a mark for \"cinnabar\" and one for HgS before any equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsmn-refining",
      name: "Electrolytic refining",
      intuition:
        "The metal from reduction still holds impurities. In electrolytic refining, current carries pure metal from an impure block to a thin pure strip, one ion at a time, and the rubbish falls to the bottom.",
      definition:
        "- Used for copper, zinc, tin, nickel, silver and gold.\n" +
        "- **Anode:** a thick block of the impure metal. **Cathode:** a thin strip of the pure metal. **Electrolyte:** a solution of a salt of the metal (for copper, acidified copper sulphate).\n" +
        "- On passing current, metal from the anode dissolves into the electrolyte and an equal amount of pure metal from the electrolyte is deposited on the cathode.\n" +
        "- Soluble impurities go into the solution; insoluble impurities settle below the anode as **anode mud**.\n" +
        "- The diagram, which carries marks, shows a tank with the impure anode joined to the positive terminal, the pure cathode joined to the negative terminal, the electrolyte, and the anode mud at the bottom.",
      formula: {
        label: "At the electrodes (copper)",
        latex: "\\text{Anode: } \\text{Cu} \\rightarrow \\text{Cu}^{2+} + 2e^-;\\quad \\text{Cathode: } \\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}",
      },
      authoredExample: {
        prompt: "In the electrolytic refining of silver, name the anode, the cathode and the electrolyte, and say where the pure silver collects.",
        steps: [
          "Anode: a block of impure silver, joined to the positive terminal.",
          "Cathode: a thin strip of pure silver, joined to the negative terminal.",
          "Electrolyte: a solution of a silver salt, such as silver nitrate.",
          "Silver dissolves from the anode and pure silver is deposited on the cathode.",
        ],
        answer: "Anode impure Ag, cathode pure Ag, electrolyte a silver salt solution; pure silver collects on the cathode",
      },
      practiceSet: [
        { prompt: "What is anode mud?", answer: "The insoluble impurities that settle at the bottom below the anode" },
        { prompt: "Which electrode is made of the impure metal?", answer: "The anode" },
        { prompt: "Name the electrolyte used to refine copper.", answer: "Acidified copper sulphate solution" },
      ],
      pyqExampleId: "2848962d-6f81-4c41-a6c6-94413d581dd4",
      traps: [
        {
          title: "Swapping anode and cathode",
          body: "IMPURE metal is the anode (positive); PURE metal collects on the cathode (negative). Label the diagram this way round.",
        },
        {
          title: "No diagram",
          body: "\"Explain with a diagram\" gives marks for a labelled diagram. Draw the tank, both electrodes with their terminals, the electrolyte and the anode mud.",
        },
      ],
    },
  ],
};
