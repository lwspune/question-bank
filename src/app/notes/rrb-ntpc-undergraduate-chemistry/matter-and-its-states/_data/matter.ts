import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_MI_MATTER_NOTE: SubtopicNote = {
  subtopicName: "States of Matter and Mixtures",
  title: "States of Matter and Mixtures",
  oneLineDefinition:
    "Matter is a solid, a liquid or a gas depending on how strongly its particles hold each other, and a mixture keeps its parts unchanged so they can be separated again.",
  whyItMatters:
    "Seven questions in the bank, six EASY and one MODERATE, one each from seven of the 32 shifts (one in May, six in June). Each tests one fact: which state has which property, which gas law links which two quantities, what kind of mixture forms, a mass percent, or which method separates a mixture.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrumima-states",
      name: "Solid, liquid and gas: how the particles behave",
      intuition:
        "Every state is a balance between the pull of particles on each other and how fast they move. Strong pull and little motion give a solid; weak pull and fast motion give a gas. A liquid sits in between.",
      definition:
        "- **Solid:** particles packed close and held by strong forces. Fixed shape, fixed volume, almost no compression.\n" +
        "- **Liquid:** particles close but able to slide past each other. Fixed volume, takes the shape of its container.\n" +
        "- **Gas:** particles far apart with very weak forces between them. No fixed shape or volume, easy to compress, fills any container.\n" +
        "- **Diffusion** (particles spreading into each other) is fastest in gases, slower in liquids, slowest in solids, and speeds up when hot.\n" +
        "- **Changes of state:** melting (solid to liquid), boiling and evaporation (liquid to gas), condensation (gas to liquid), freezing (liquid to solid), and **sublimation** (solid straight to gas, as with camphor, naphthalene, iodine, ammonium chloride and dry ice).\n" +
        "- While a solid melts or a liquid boils, the temperature stays fixed: the heat taken in (latent heat) goes into loosening the particles, not into warming them.\n" +
        "- **Evaporation** happens at the surface at any temperature below the boiling point and cools what is left behind, which is why sweat cools the skin.\n" +
        "- **Weak forces mean a gas at room temperature.** Noble gases are single atoms held only by very weak van der Waals forces, so all of them are gases. Halogens are two-atom molecules whose forces grow down the group: fluorine and chlorine are gases, bromine a liquid, iodine a solid.\n" +
        "- Two more states: **plasma** (a very hot gas of charged particles, in the Sun and in neon signs) and the **Bose-Einstein condensate** (a gas cooled almost to absolute zero).",
      table: {
        columns: ["Property", "Solid", "Liquid", "Gas"],
        rows: [
          { cells: ["Shape", "Fixed", "Takes the container's shape", "Fills the whole container"] },
          { cells: ["Volume", "Fixed", "Fixed", "Not fixed"] },
          { cells: ["Space between particles", "Least", "More", "Most"] },
          { cells: ["Force between particles", "Strongest", "Weaker", "Negligible"] },
          { cells: ["Compressibility", "Almost none", "Very little", "High"] },
          { cells: ["Rate of diffusion", "Slowest", "Faster", "Fastest"] },
          { cells: ["Example", "Ice, iron, salt", "Water, mercury, bromine", "Oxygen, steam, neon"] },
        ],
        caption: "Read any 'characteristic of a state' question against this table: rigidity belongs to solids, fixed volume without fixed shape to liquids, compressibility to gases.",
      },
      selfCheckExample: {
        prompt: "Why can air in a syringe be pushed into a smaller space when the nozzle is closed, while water in the same syringe cannot?",
        steps: [
          "Air is a gas: its particles are far apart with almost no force between them.",
          "Pushing the plunger only moves the gas particles closer, so the volume shrinks.",
          "Water is a liquid: its particles are already close together, so there is no empty space to squeeze out.",
        ],
        answer: "A gas has large gaps between its particles and can be compressed; a liquid has almost none.",
      },
      practiceSet: [
        { prompt: "Name the halogen that is a liquid at room temperature.", answer: "Bromine" },
        { prompt: "What is the change of a solid straight into a gas, without first melting, called?", answer: "Sublimation" },
        { prompt: "In which state of matter are the forces between particles strongest?", answer: "Solid" },
        { prompt: "In which state does diffusion happen fastest?", answer: "Gas" },
        { prompt: "Why does the temperature of boiling water stay the same until all of it has turned to steam?", answer: "The heat taken in (latent heat) is used to separate the particles, not to raise the temperature." },
        { prompt: "Why are all the noble gases gases at room temperature?", answer: "Their single atoms attract each other only by very weak van der Waals forces." },
      ],
      pyqExampleId: "9c71c265-57f4-44b8-872a-e529f23c0a0e",
      traps: [
        {
          title: "Definite volume but no definite shape is a liquid",
          body: "A gas has neither a definite shape nor a definite volume. 'Definite volume, no definite shape' describes a liquid, and 'rigid, fixed shape' describes a solid.",
        },
        {
          title: "Noble gases are gases because of weak forces, not big atoms",
          body: "Noble gas atoms are unreactive and form no bonds, so the only pull between them is a very weak van der Waals force. That weak force, not atomic size or reactivity, keeps them as gases.",
        },
        {
          title: "Evaporation is not boiling",
          body: "Evaporation takes place only at the surface and at any temperature below the boiling point. Boiling happens through the whole liquid at one fixed temperature.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrumima-gaslaws",
      name: "The gas laws: which two quantities each law links",
      intuition:
        "A fixed amount of gas has three things you can change: pressure, volume and temperature. Each gas law holds one of them fixed and tells you how the other two move together.",
      definition:
        "- **Boyle's law:** at constant temperature, pressure and volume are inversely proportional. Double the pressure and the volume halves.\n" +
        "- **Charles's law:** at constant pressure, volume is directly proportional to temperature in kelvin. A balloon swells in the sun.\n" +
        "- **Gay-Lussac's law:** at constant volume, pressure is directly proportional to temperature in kelvin. A sealed tyre's pressure rises on a hot road.\n" +
        "- **Avogadro's law:** at the same temperature and pressure, equal volumes of all gases hold the same number of molecules, so volume is proportional to the number of moles.\n" +
        "- Temperature in Charles's and Gay-Lussac's laws must be in kelvin: add 273 to the Celsius reading.",
      formula: {
        label: "The four gas laws",
        latex:
          "P_1V_1 = P_2V_2 \\qquad \\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\qquad \\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\qquad V \\propto n \\qquad T(\\text{K}) = t(^\\circ\\text{C}) + 273",
        symbols: [
          { symbol: "\\(P\\)", meaning: "pressure of the gas" },
          { symbol: "\\(V\\)", meaning: "volume of the gas" },
          { symbol: "\\(T\\)", meaning: "temperature in kelvin" },
          { symbol: "\\(n\\)", meaning: "number of moles of gas" },
        ],
      },
      authoredExample: {
        prompt: "A gas fills 6 L at a pressure of 3 atm. At the same temperature the pressure is raised to 9 atm. What is the new volume?",
        steps: [
          "Temperature is fixed and pressure and volume change, so this is Boyle's law: \\(P_1V_1 = P_2V_2\\).",
          "\\(3 \\times 6 = 9 \\times V_2\\), so \\(V_2 = \\frac{18}{9} = 2\\) L.",
          "Check: the pressure became three times larger, so the volume became a third. That fits an inverse law.",
        ],
        answer: "2 L",
      },
      selfCheckExample: {
        prompt: "A gas takes up 500 mL at 300 K. At constant pressure it is heated to 450 K. What is its new volume?",
        steps: [
          "Pressure is fixed, volume and temperature change: Charles's law, \\(\\frac{V_1}{T_1} = \\frac{V_2}{T_2}\\).",
          "\\(V_2 = 500 \\times \\frac{450}{300} = 750\\) mL.",
        ],
        answer: "750 mL",
      },
      practiceSet: [
        { prompt: "Which gas law says that at constant pressure the volume of a gas is directly proportional to its kelvin temperature?", answer: "Charles's law" },
        { prompt: "Which gas law links pressure and temperature when the volume of a gas is kept fixed?", answer: "Gay-Lussac's law" },
        { prompt: "At constant temperature, 10 L of a gas at 2 atm is compressed to 5 atm. What is its new volume?", answer: "4 L, since \\(2 \\times 10 = 5 \\times V_2\\)" },
        { prompt: "Which law says equal volumes of all gases at the same temperature and pressure contain the same number of molecules?", answer: "Avogadro's law" },
        { prompt: "Write 27 °C in kelvin.", answer: "300 K" },
      ],
      pyqExampleId: "be58964d-26ce-48c0-8a6f-e5b669325cc0",
      tricks: [
        {
          title: "Name the quantity held fixed, then pick the law",
          body: "Temperature fixed: Boyle. Pressure fixed: Charles. Volume fixed: Gay-Lussac. Temperature and pressure both fixed, amount changing: Avogadro. Reading the fixed quantity in the stem settles the option in seconds.",
        },
      ],
      traps: [
        {
          title: "Boyle's law is inverse, the others are direct",
          body: "Under Boyle's law a larger pressure gives a smaller volume. Charles's and Gay-Lussac's laws are direct: a hotter gas has a larger volume or a larger pressure.",
        },
        {
          title: "Celsius in a ratio law",
          body: "Doubling a gas from 20 °C to 40 °C does not double its volume. Convert to kelvin first: 293 K to 313 K is only a small rise.",
        },
        {
          title: "Charles and Gay-Lussac swapped",
          body: "Charles's law is about volume and temperature; Gay-Lussac's law is about pressure and temperature. Both are offered side by side, so check which quantity the stem keeps fixed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrumima-solutions",
      name: "Mixtures, solutions and mass percent",
      intuition:
        "In a compound the parts have reacted and joined in a fixed ratio; in a mixture they are only mingled and keep their own properties. A solution is the evenly mixed kind, and its strength is the share of the whole that is solute.",
      definition:
        "- **Element:** one kind of atom (iron, oxygen). **Compound:** elements joined chemically in a fixed ratio, with new properties (water, salt).\n" +
        "- **Mixture:** substances mixed in any ratio, each keeping its own properties, separable by physical methods.\n" +
        "- **Homogeneous mixture:** the same all through, one phase. Salt or sugar in water, ethyl alcohol in water, air, alloys such as brass.\n" +
        "- **Heterogeneous mixture:** parts you can tell apart, more than one phase. Sand in water, oil on water, iron filings in sulphur.\n" +
        "- A **solution** is a homogeneous mixture of a **solute** (the smaller part) dissolved in a **solvent** (the larger part, often water).\n" +
        "- **True solution, colloid, suspension** differ in particle size. A true solution's particles are under about 1 nm, pass through filter paper and never settle. A **colloid**'s are about 1 to 1000 nm: they look evenly mixed, do not settle, and scatter a beam of light (the **Tyndall effect**). Milk, fog, smoke and starch solution are colloids. A **suspension**'s particles are bigger still, visible, and settle on standing (muddy water, chalk in water).\n" +
        "- **Mass percent** compares the solute with the whole solution, solute plus solvent. **Volume percent** does the same with volumes.",
      formula: {
        label: "Concentration of a solution",
        latex:
          "\\text{Mass percent} = \\frac{\\text{mass of solute}}{\\text{mass of solute} + \\text{mass of solvent}} \\times 100 \\qquad \\text{Volume percent} = \\frac{\\text{volume of solute}}{\\text{volume of solution}} \\times 100",
      },
      authoredExample: {
        prompt: "12 g of sugar is dissolved in 228 g of water. Find the mass percent of sugar in the solution.",
        steps: [
          "Mass of solution \\(= 12 + 228 = 240\\) g.",
          "Mass percent \\(= \\frac{12}{240} \\times 100 = 5\\%\\).",
        ],
        answer: "5%",
      },
      selfCheckExample: {
        prompt: "30 g of urea is dissolved in 170 g of water. What is the mass percent of urea?",
        steps: [
          "Mass of solution \\(= 30 + 170 = 200\\) g.",
          "Mass percent \\(= \\frac{30}{200} \\times 100 = 15\\%\\).",
        ],
        answer: "15%",
      },
      practiceSet: [
        { prompt: "8 g of salt is dissolved in 92 g of water. What is the mass percent of salt?", answer: "8%" },
        { prompt: "How many grams of salt are needed to make 400 g of a 3% (by mass) salt solution?", answer: "12 g of salt (with 388 g of water)" },
        { prompt: "A 200 mL solution contains 30 mL of alcohol. What is its volume percent of alcohol?", answer: "15%" },
        { prompt: "Is brass a compound, a homogeneous mixture or a heterogeneous mixture?", answer: "A homogeneous mixture (an alloy of copper and zinc)" },
        { prompt: "What is the scattering of a beam of light by the particles of a colloid called?", answer: "The Tyndall effect" },
        { prompt: "Muddy water left standing slowly clears as the mud settles. Is muddy water a true solution, a colloid or a suspension?", answer: "A suspension" },
      ],
      pyqExampleId: "041fbfe6-3a67-4679-97d1-7de95528e77c",
      traps: [
        {
          title: "Dividing by the solvent instead of the solution",
          body: "For 12 g of sugar in 228 g of water, \\(\\frac{12}{228} \\times 100\\) gives about 5.3%, a wrong option. The bottom of the fraction is the whole solution, 240 g, which gives exactly 5%.",
        },
        {
          title: "A solution is not a compound",
          body: "Alcohol dissolved in water or salt dissolved in water forms no new substance: the parts keep their properties and can be separated again. It is a homogeneous mixture, not a compound or an element.",
        },
        {
          title: "Milk is a colloid, not a true solution",
          body: "Milk looks evenly mixed, but its fat and protein particles are large enough to scatter light. It is a colloid; a true solution such as salt water shows no Tyndall effect.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrumima-separation",
      name: "Separating a mixture: which method for which job",
      intuition:
        "Every separation method uses one difference between the parts: size, boiling point, solubility, density, magnetism or how fast they travel on paper. Find the difference and the method follows.",
      definition:
        "- **Crystallization** beats plain evaporation for a pure solid: impurities stay behind in the leftover liquid, and solids such as sugar that char on strong heating are not destroyed.\n" +
        "- **Simple distillation** separates liquids whose boiling points are far apart, or a liquid from a dissolved solid. **Fractional distillation** is for liquids whose boiling points are close (less than about 25 K apart).\n" +
        "- **Sublimation** pulls out the part that turns straight into a gas, such as ammonium chloride from common salt.\n" +
        "- **Coagulation** makes the tiny particles of a colloid clump together so they separate out. Lemon juice curdles milk into paneer; alum settles the fine mud in water before it is filtered.\n" +
        "- **Speed move:** name the property the two parts differ in, then strike every option that works on a different property.",
      table: {
        columns: ["Method", "Separates", "Uses the difference in", "Example"],
        rows: [
          { cells: ["Filtration", "An insoluble solid from a liquid", "Particle size", "Sand from water, tea leaves from tea"] },
          { cells: ["Evaporation", "A dissolved solid from its liquid", "Boiling point (the liquid is lost)", "Salt from sea water"] },
          {
            cells: ["Crystallization", "A pure solid from a concentrated solution", "Solubility", "Sugar from cane syrup, pure copper sulphate, alum"],
            pyqExampleId: "7468a499-d84a-4bda-9ff0-1bf013473b14",
          },
          { cells: ["Distillation", "A liquid from a dissolved solid, or two liquids far apart in boiling point", "Boiling point", "Pure water from salt water, acetone from water"] },
          { cells: ["Fractional distillation", "Liquids with close boiling points", "Boiling point", "Gases of liquid air, fractions of crude oil"] },
          { cells: ["Sublimation", "A subliming solid from one that does not sublime", "Sublimation", "Ammonium chloride from salt, camphor, iodine"] },
          { cells: ["Chromatography", "The coloured parts of a dye or ink", "How far each part travels on paper", "Colours in black ink, pigments in a leaf"] },
          { cells: ["Centrifugation", "Fine solid particles from a liquid by fast spinning", "Density", "Cream from milk, butter from curd, blood tests"] },
          { cells: ["Separating funnel", "Two liquids that do not mix", "Density", "Oil from water"] },
          { cells: ["Magnetic separation", "A magnetic solid from a non-magnetic one", "Magnetism", "Iron filings from sulphur powder"] },
          {
            cells: ["Coagulation", "Colloid particles from the liquid they are spread in", "Charge on the particles", "Paneer from milk, mud from water with alum"],
            pyqExampleId: "008fb2f4-5bed-43af-bb34-e3d37584e9b4",
          },
        ],
        caption: "Filtration, crystallization, distillation and chromatography are the four usually offered together: each works on a different property.",
      },
      selfCheckExample: {
        prompt: "A mixture holds common salt and ammonium chloride. Which method separates them, and why does it work?",
        steps: [
          "Ammonium chloride sublimes on heating: it turns straight into vapour; common salt does not.",
          "Heat the mixture under an inverted funnel. The vapour sets back to solid on the cool funnel and the salt stays in the dish.",
        ],
        answer: "Sublimation",
      },
      practiceSet: [
        { prompt: "Which method separates cream from milk?", answer: "Centrifugation" },
        { prompt: "Which method separates the coloured parts of black ink?", answer: "Chromatography" },
        { prompt: "Which method separates oil from water?", answer: "A separating funnel" },
        { prompt: "Which method separates the gases of air from liquid air?", answer: "Fractional distillation" },
        { prompt: "Which method separates iron filings from sulphur powder?", answer: "Magnetic separation" },
        { prompt: "Which method gets pure drinking water out of salt water?", answer: "Distillation" },
        { prompt: "Why is crystallization preferred to evaporation for getting pure sugar from syrup?", answer: "Impurities stay in the leftover liquid, and sugar would char if the syrup were heated to dryness." },
      ],
      pyqExampleId: "7468a499-d84a-4bda-9ff0-1bf013473b14",
      traps: [
        {
          title: "Crystallization is not filtration",
          body: "Filtration only removes a solid that never dissolved. Growing pure solid crystals out of a concentrated solution, as with sugar from syrup, is crystallization.",
        },
        {
          title: "Paneer from milk is coagulation, not sedimentation",
          body: "Lemon juice makes the protein particles of milk clump into a mass. That clumping of colloid particles is coagulation; sedimentation is the slow settling of bigger particles that were never a colloid.",
        },
        {
          title: "Close boiling points need fractional distillation",
          body: "Simple distillation works only when the boiling points are far apart. Liquids within about 25 K of each other, such as the gases of liquid air, need fractional distillation.",
        },
      ],
    },
  ],
};
