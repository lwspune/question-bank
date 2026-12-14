import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_MN_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Occurrence and Extraction of Metals",
  title: "Occurrence, Extraction and Refining of Metals",
  oneLineDefinition:
    "How a metal is extracted depends on its place in the reactivity series: metals low in the series by heating alone, metals in the middle by roasting or calcination and then reduction, and metals high in the series by electrolysis; impure metals are then refined by electrolysis.",
  whyItMatters:
    "55 questions, forty-eight of them from the board papers, the most of any page in this chapter. Roasting and calcination with their equations, getting mercury or copper by heating the ore alone, why carbon cannot reduce the oxides of sodium, calcium and magnesium, and the electrolytic refining of copper all came up in every year from 2023 to 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsmn-occurrence",
      name: "Ores, minerals and gangue",
      intuition:
        "Gold can be picked out of the ground as gold, because it hardly reacts with anything. Sodium is never found as sodium, because it reacts with almost everything. Where a metal sits in the reactivity series decides how it is found and how hard it is to get out.",
      definition:
        "- **Minerals** are the elements or compounds that occur naturally in the earth's crust.\n" +
        "- **Ores** are minerals that contain a very high percentage of a particular metal, from which the metal can be extracted profitably.\n" +
        "- **Gangue** is the impurity, such as soil and sand, that an ore contains when mined. It is removed first.\n" +
        "- Metals at the **bottom** of the series (gold, silver, platinum, copper) are found **free**; copper and silver are also found combined, as sulphide or oxide ores.\n" +
        "- Metals in the **middle** (zinc, iron, lead) occur mainly as **oxides, sulphides or carbonates**. Metals at the **top** (K, Na, Ca, Mg, Al) are **never found free**.",
      table: {
        columns: ["Place in the series", "Metals", "Found as", "Extracted by"],
        rows: [
          { cells: ["High", "K, Na, Ca, Mg, Al", "Compounds only", "Electrolysis of molten compounds"] },
          {
            cells: ["Middle", "Zn, Fe, Pb, Cu", "Oxides, sulphides, carbonates", "Roasting or calcination, then reduction"],
            noteAmber: "Board 2024: sulphide ores are roasted and carbonate ores calcined, not the other way round.",
            pyqExampleId: "8cbf1c6c-7f05-405b-82a3-b495448d20b1",
          },
          {
            cells: ["Low", "Ag, Au, Pt (Cu, Ag also combined)", "Free state", "Heating alone, or found free"],
            pyqExampleId: "b6fc4099-88c3-4c29-8858-86c06529f639",
          },
        ],
      },
      practiceSet: [
        { prompt: "Define ore, mineral and gangue.", answer: "Mineral: a naturally occurring element or compound; ore: a mineral from which a metal is extracted profitably; gangue: the impurities in a mined ore" },
        { prompt: "Name two metals found in nature in the free state.", answer: "Gold and platinum (or silver)" },
        { prompt: "Why are sodium, potassium, calcium and magnesium never found free?", answer: "They are highly reactive and exist only as compounds" },
      ],
      pyqExampleId: "6bdce484-8a29-436c-8020-2df5aae86141",
      traps: [
        {
          title: "Calling every mineral an ore",
          body: "All ores are minerals, but a mineral is an ore only if the metal can be extracted from it profitably.",
        },
        {
          title: "Naming gold as found both free and combined",
          body: "Gold and platinum are found only free. Copper and silver are the pair found in both states (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-roasting",
      name: "Roasting, calcination and reduction with carbon",
      intuition:
        "It is easier to get a metal out of its oxide than out of its sulphide or carbonate, so the first job is to turn the ore into an oxide. Sulphide ores are heated in plenty of air; carbonate ores are heated with little air. Then carbon takes the oxygen away.",
      definition:
        "- **Roasting:** a **sulphide ore** is heated strongly in the **presence of excess air**, giving the oxide: \\(2\\text{ZnS} + 3\\text{O}_2 \\rightarrow 2\\text{ZnO} + 2\\text{SO}_2\\).\n" +
        "- **Calcination:** a **carbonate ore** is heated strongly in **limited air**, giving the oxide: \\(\\text{ZnCO}_3 \\rightarrow \\text{ZnO} + \\text{CO}_2\\).\n" +
        "- **Reduction:** the oxide is heated with a reducing agent such as **carbon**: \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).\n" +
        "- Reduction with carbon is the **most common** method for metals in the middle of the series.\n" +
        "- Why convert to the oxide first: it is **easier to obtain a metal from its oxide** than from its sulphide or carbonate.",
      formula: {
        label: "Roasting zinc blende",
        latex: "2\\text{ZnS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\text{Heat}} 2\\text{ZnO}(s) + 2\\text{SO}_2(g)",
      },
      authoredExample: {
        prompt: "Differentiate between roasting and calcination with an equation for each, and show how zinc is obtained from the oxide.",
        steps: [
          "Roasting: a sulphide ore heated strongly in excess air. \\(2\\text{ZnS} + 3\\text{O}_2 \\rightarrow 2\\text{ZnO} + 2\\text{SO}_2\\).",
          "Calcination: a carbonate ore heated strongly in limited air. \\(\\text{ZnCO}_3 \\rightarrow \\text{ZnO} + \\text{CO}_2\\).",
          "Roasting gives sulphur dioxide; calcination gives carbon dioxide.",
          "Reduction: \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).",
        ],
        answer: "Roasting: sulphide, excess air, SO₂; calcination: carbonate, limited air, CO₂",
      },
      practiceSet: [
        { prompt: "What happens to zinc carbonate when it is heated strongly in limited air?", answer: "It is calcined to zinc oxide and carbon dioxide: ZnCO₃ → ZnO + CO₂" },
        { prompt: "What chemical process is used to obtain a metal from its oxide?", answer: "Reduction" },
        { prompt: "Why are carbonate and sulphide ores converted into oxides?", answer: "It is easier to obtain a metal from its oxide" },
      ],
      pyqExampleId: "9cc2e6b1-f2db-40e9-b516-055ded1fc625",
      traps: [
        {
          title: "Swapping roasting and calcination",
          body: "Roasting is for sulphide ores, in excess air. Calcination is for carbonate ores, in limited air.",
        },
        {
          title: "Unbalanced roasting equation",
          body: "Zinc sulphide needs 2ZnS + 3O₂ → 2ZnO + 2SO₂. Count the oxygen: 6 on each side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-low-reactive",
      name: "Metals low in the series: heating alone",
      intuition:
        "Mercury and copper hold on to their oxygen so weakly that the ore can do the work itself. Heat cinnabar in air and it becomes mercury oxide; heat a little more and the oxide falls apart into mercury.",
      definition:
        "- Metals low in the reactivity series are obtained **by heating their ores alone**.\n" +
        "- **Mercury** from **cinnabar (HgS)**: roasting gives the oxide, which on further heating gives the metal.\n" +
        "- **Copper** from **copper glance (Cu₂S)**: part of the ore is roasted to Cu₂O, which then reacts with the rest of the Cu₂S to give copper.",
      formula: {
        label: "Mercury from cinnabar",
        latex: "2\\text{HgS} + 3\\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{HgO} + 2\\text{SO}_2;\\quad 2\\text{HgO} \\xrightarrow{\\text{Heat}} 2\\text{Hg} + \\text{O}_2",
      },
      authoredExample: {
        prompt: "How is copper obtained from its sulphide ore Cu₂S? Write the equations.",
        steps: [
          "The ore is heated in air: \\(2\\text{Cu}_2\\text{S} + 3\\text{O}_2 \\rightarrow 2\\text{Cu}_2\\text{O} + 2\\text{SO}_2\\).",
          "The copper(I) oxide formed reacts with the remaining sulphide: \\(2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\rightarrow 6\\text{Cu} + \\text{SO}_2\\).",
        ],
        answer: "Roast part of the Cu₂S to Cu₂O, then 2Cu₂O + Cu₂S → 6Cu + SO₂",
      },
      practiceSet: [
        { prompt: "Name an ore of mercury and the form in which mercury is present in it.", answer: "Cinnabar, mercury(II) sulphide, HgS" },
        { prompt: "Which method is used to obtain mercury from cinnabar?", answer: "Heating alone: roasting, then heating the oxide" },
        { prompt: "Copper turns green in moist air. Name the gas and the green coating.", answer: "Carbon dioxide (with moisture); basic copper carbonate" },
      ],
      pyqExampleId: "154a3ab3-9a16-489c-a049-c2bfac23c9f0",
      traps: [
        {
          title: "Using carbon for mercury",
          body: "Mercury and copper are low in the series; heat alone reduces their oxides. Carbon is the method for zinc, iron and lead.",
        },
        {
          title: "Copper from Cu₂O and Cu₂S: the count",
          body: "2Cu₂O + Cu₂S gives 6Cu, not 3Cu: six copper atoms on the left, six on the right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-thermit",
      name: "Displacement in extraction: the thermit reaction",
      intuition:
        "Aluminium is more reactive than iron, so it can strip the oxygen off iron oxide. The reaction gives out so much heat that the iron comes out molten, hot enough to weld broken railway tracks.",
      definition:
        "- Highly reactive metals such as **sodium, calcium and aluminium** can be used as **reducing agents**, because they displace metals of lower reactivity from their compounds.\n" +
        "- **Thermit reaction:** iron(III) oxide with aluminium is **highly exothermic**; the iron is formed in the **molten state**.\n" +
        "- It is used to **join railway tracks** and cracked machine parts.\n" +
        "- Manganese dioxide with aluminium works the same way: \\(3\\text{MnO}_2 + 4\\text{Al} \\rightarrow 3\\text{Mn} + 2\\text{Al}_2\\text{O}_3 + \\text{Heat}\\).",
      formula: {
        label: "Thermit reaction",
        latex: "\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\rightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Heat}",
      },
      authoredExample: {
        prompt: "Name the reaction between iron(III) oxide and aluminium, write its equation, say why it is a displacement reaction and give one use.",
        steps: [
          "It is the thermit reaction.",
          "\\(\\text{Fe}_2\\text{O}_3 + 2\\text{Al} \\rightarrow 2\\text{Fe} + \\text{Al}_2\\text{O}_3 + \\text{Heat}\\).",
          "More reactive aluminium displaces less reactive iron from its oxide.",
          "Use: joining railway tracks or cracked machine parts, since the iron is formed molten.",
        ],
        answer: "Thermit reaction: Fe₂O₃ + 2Al → 2Fe + Al₂O₃; used to weld railway tracks",
      },
      practiceSet: [
        { prompt: "Why is aluminium powder used in thermit welding?", answer: "Heated with iron(III) oxide, it gives molten iron" },
        { prompt: "Name the compound X whose reaction with aluminium is used to join railway tracks.", answer: "Iron(III) oxide, Fe₂O₃" },
        { prompt: "Write a reaction in which aluminium reduces a metal oxide other than iron oxide.", answer: "3MnO₂ + 4Al → 3Mn + 2Al₂O₃ + heat" },
      ],
      pyqExampleId: "1ad7091d-25f5-468d-b40c-111e24f3158d",
      traps: [
        {
          title: "Saying aluminium reacts with iron",
          body: "Aluminium reacts with iron(III) oxide, not iron. The point is that the iron comes out molten (board 2025).",
        },
        {
          title: "Getting the products backwards",
          body: "The products are iron and aluminium oxide. Aluminium takes the oxygen because it is the more reactive metal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-electrolytic-reduction",
      name: "Metals high in the series: electrolytic reduction",
      intuition:
        "Sodium, calcium and magnesium hold on to oxygen more tightly than carbon does, so carbon cannot pull the oxygen away. Instead their molten chlorides are split by electricity: the metal collects at the cathode.",
      definition:
        "- Metals high in the series (K, Na, Ca, Mg, Al) have **more affinity for oxygen than carbon**, so **carbon cannot reduce their oxides**.\n" +
        "- They are obtained by **electrolytic reduction**: sodium, magnesium and calcium from their **molten chlorides**; aluminium from its **oxide**.\n" +
        "- The metal is deposited at the **cathode** (negative electrode) and chlorine is liberated at the **anode**.",
      formula: {
        label: "Electrolysis of molten sodium chloride",
        latex: "\\text{Cathode: } \\text{Na}^+ + e^- \\rightarrow \\text{Na};\\quad \\text{Anode: } 2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-",
      },
      authoredExample: {
        prompt: "Why can carbon not be used to obtain sodium from sodium oxide? State the reactions at the electrodes in the method used instead.",
        steps: [
          "Sodium has more affinity for oxygen than carbon has, so carbon cannot remove the oxygen.",
          "Sodium is obtained by electrolysis of molten sodium chloride.",
          "At the cathode: \\(\\text{Na}^+ + e^- \\rightarrow \\text{Na}\\).",
          "At the anode: \\(2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-\\).",
        ],
        answer: "Electrolytic reduction of molten NaCl: sodium at the cathode, chlorine at the anode",
      },
      practiceSet: [
        { prompt: "Name the process of reduction used for a metal that reacts vigorously with both air and water.", answer: "Electrolytic reduction" },
        { prompt: "Which metals are obtained from their molten chlorides by electrolysis: gold and silver, calcium and magnesium, aluminium and silver, or sodium and iron?", answer: "Calcium and magnesium" },
        { prompt: "Why can carbon not be used to obtain aluminium from its oxide?", answer: "Aluminium has more affinity for oxygen than carbon" },
      ],
      pyqExampleId: "07947b3b-4b60-4d5a-aa19-4388dbaf99f3",
      traps: [
        {
          title: "Electrolysis of molten oxides",
          body: "Sodium, calcium and magnesium are obtained from their molten chlorides, not oxides (board 2023: that Assertion is false).",
        },
        {
          title: "Saying carbon reduces sodium oxide",
          body: "It cannot; the board 2024 Assertion said it could, and it is false while the Reason (more affinity for oxygen) is true.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-refining",
      name: "Electrolytic refining",
      intuition:
        "Hang a lump of impure copper and a thin sheet of pure copper in copper sulphate solution and pass a current. Copper leaves the impure lump and settles on the pure sheet, while the rubbish drops to the bottom as anode mud.",
      definition:
        "- **Electrolytic refining** is the most widely used method for refining impure metals such as copper, zinc, tin, nickel, silver and gold.\n" +
        "- **Anode:** a thick block of the **impure metal**. **Cathode:** a thin strip of the **pure metal**. **Electrolyte:** a solution of a salt of the metal (for copper, **acidified copper sulphate**).\n" +
        "- On passing current, **pure metal from the anode dissolves** into the electrolyte, and an equal amount of **pure metal is deposited on the cathode**.\n" +
        "- **Soluble impurities** go into solution; **insoluble impurities** settle at the bottom of the anode as **anode mud**.",
      formula: {
        label: "At the electrodes (copper)",
        latex: "\\text{Anode: } \\text{Cu} \\rightarrow \\text{Cu}^{2+} + 2e^-;\\quad \\text{Cathode: } \\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}",
      },
      authoredExample: {
        prompt: "In the electrolytic refining of a metal M, what would you take as the anode, the cathode and the electrolyte? What is anode mud?",
        steps: [
          "Anode: a block of impure M.",
          "Cathode: a thin strip of pure M.",
          "Electrolyte: a solution of a salt of M (acidified copper sulphate for copper).",
          "Anode mud: the insoluble impurities that settle below the anode.",
        ],
        answer: "Anode impure M, cathode pure M, electrolyte a soluble salt of M",
      },
      practiceSet: [
        { prompt: "During the electrolytic refining of copper, name the anode, the cathode and the electrolyte.", answer: "Impure copper, pure copper, acidified copper sulphate solution" },
        { prompt: "Name the solution used in refining copper and give its formula.", answer: "Acidified copper sulphate, CuSO₄" },
        { prompt: "What happens at the cathode during refining?", answer: "Pure copper from the solution is deposited" },
      ],
      pyqExampleId: "a50cf62e-a762-4a12-829a-e75edfbdac96",
      traps: [
        {
          title: "Swapping the electrodes",
          body: "Impure metal is the anode (it dissolves); pure metal is the cathode (it grows). A distractor puts pure copper at the anode.",
        },
        {
          title: "Saying the impurities dissolve",
          body: "Only the metal (and soluble impurities) dissolves from the anode; insoluble impurities fall as anode mud (board 2023).",
        },
      ],
    },
  ],
};
