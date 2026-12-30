import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_ME_NONCONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Non-conventional Sources of Energy",
  title: "Non-conventional Sources of Energy",
  oneLineDefinition:
    "Sunlight, wind, tides, biogas, the earth's heat and atomic fuel are the newer sources India is developing.",
  whyItMatters:
    "20 questions. Board papers of 2022 to 2026 asked why these sources are needed, solar energy again and again, wind, biogas, geothermal and nuclear power, a passage on saving energy and atomic plants on the map.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxme-why-renewable",
      name: "Why India needs non-conventional sources",
      intuition:
        "A family that buys all its fuel from far away is at the mercy of the price. Sun on its own roof costs nothing to import.",
      definition:
        "- Growing use has made India depend more on **coal, oil and gas**.\n" +
        "- **Rising prices and possible shortages** of oil and gas make future supply uncertain, which can hurt the economy.\n" +
        "- Burning fossil fuels causes **serious environmental problems**.\n" +
        "- India has plenty of **sunlight, water, wind and biomass**, and very large programmes to develop renewable energy.",
      formula: {
        label: "Problem and answer",
        latex: "\\text{costly, uncertain, polluting fuels} \\rightarrow \\text{renewable sources}",
      },
      authoredExample: {
        prompt: "A hill village is far from any power line and its diesel arrives only once a month. Which kind of energy source suits it, and why? (3 marks)",
        steps: [
          "A non-conventional source such as sunlight, wind or biogas, chosen by what the village has.",
          "It is made where it is used, so there is no wait for fuel from outside.",
          "It does not run out and causes far less smoke than diesel.",
        ],
        answer: "A local renewable source: it is steady in supply and clean.",
      },
      selfCheckExample: {
        prompt: "Name four natural resources India is rich in that can give renewable energy.",
        steps: ["The book lists them in one sentence."],
        answer: "Sunlight, water, wind and biomass",
      },
      practiceSet: [
        { prompt: "What is one economic risk of depending on imported fuel?", answer: "A rise in price or a shortage can slow the growth of the economy." },
        { prompt: "Is energy from waste material counted as non-conventional?", answer: "Yes" },
      ],
      pyqExampleId: "ce136b5c-744d-4e98-9646-6ccbb68c5c08",
      traps: [
        {
          title: "Only the pollution reason",
          body: "Give the supply reason as well: rising prices, shortages and dependence on fossil fuels.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-solar",
      name: "Solar energy and its future",
      intuition:
        "A panel on a hut turns daylight into current, so no wire has to be dragged across miles of fields.",
      definition:
        "- India is a **tropical country** with enormous possibilities of tapping solar energy.\n" +
        "- **Photovoltaic technology** turns sunlight directly into electricity.\n" +
        "- It is fast becoming popular in **rural and remote areas**.\n" +
        "- Big solar plants will cut rural dependence on firewood and dung cakes. That protects forests and leaves more manure for farms.\n" +
        "- Assertion-reason items use (D) for: A is false but R is true.",
      formula: {
        label: "Chain of benefits",
        latex: "\\text{sunlight} \\rightarrow \\text{power} \\rightarrow \\text{less wood and dung burnt} \\rightarrow \\text{forests and manure saved}",
      },
      authoredExample: {
        prompt: "Assertion (A): Solar power can reach villages that have no power line. Reason (R): Photovoltaic panels make electricity at the place where they are fixed. Choose the correct option.",
        steps: [
          "The assertion is true: solar power is spreading in remote areas.",
          "The reason is true: sunlight is turned into current on the spot.",
          "Making power on the spot is why no line is needed, so R explains A.",
        ],
        answer: "Both A and R are true and R is the correct explanation of A.",
      },
      selfCheckExample: {
        prompt: "What is the name of the technology that changes sunlight straight into electricity?",
        steps: ["It is named in the solar section."],
        answer: "Photovoltaic technology",
      },
      practiceSet: [
        { prompt: "Why does India's latitude suit solar power?", answer: "It is a tropical country with abundant sunshine." },
        { prompt: "How do solar plants help agriculture indirectly?", answer: "Less dung is burnt, so more is left as manure." },
      ],
      pyqExampleId: "2d819afe-d4fc-494f-b1a2-77f029b58b56",
      traps: [
        {
          title: "No mention of photovoltaic technology",
          body: "Name the technology and the rural benefit. Plain praise of sunshine earns little.",
        },
        {
          title: "Accepting a false reason",
          body: "Judge the reason on its own. India lies mostly in warm latitudes, not in a cold zone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-wind-biogas",
      name: "Wind power and biogas",
      intuition:
        "One source needs a windy stretch and tall blades. The other needs a covered pit and what the cattle leave behind.",
      definition:
        "- **Largest wind farm cluster:** Tamil Nadu, from Nagarcoil to Madurai.\n" +
        "- Other important wind farms: Andhra Pradesh, Karnataka, Gujarat, Kerala, Maharashtra, Lakshadweep. Nagarcoil and Jaisalmer use wind well.\n" +
        "- **Biogas:** from shrubs, farm waste, animal and human waste, by decomposition.\n" +
        "- Higher thermal efficiency than kerosene, dung cake and charcoal.\n" +
        "- Plants are run by municipalities, cooperatives and individuals. Cattle dung ones are **gobar gas plants**, giving energy and better manure.",
      formula: {
        label: "Biogas twin gain",
        latex: "\\text{cattle dung} \\rightarrow \\text{gas for cooking} + \\text{better manure}",
      },
      authoredExample: {
        prompt: "A company wants to set up wind turbines. Which region of India would you suggest first, and why? (2 marks)",
        steps: [
          "Southern Tamil Nadu, in the belt from Nagarcoil to Madurai.",
          "It has the largest wind farm cluster in the country, and Nagarcoil is well known for using wind well.",
        ],
        answer: "The Nagarcoil to Madurai belt of Tamil Nadu.",
      },
      selfCheckExample: {
        prompt: "Name two states, other than Tamil Nadu, with important wind farms.",
        steps: ["Pick from the book's list."],
        answer: "Gujarat and Karnataka",
      },
      practiceSet: [
        { prompt: "Which town of Rajasthan is well known for using wind energy?", answer: "Jaisalmer" },
        { prompt: "What process produces gas from organic matter?", answer: "Decomposition" },
      ],
      pyqExampleId: "4e214e17-45d8-4e20-8486-b47d516290e1",
      traps: [
        {
          title: "Biogas called a factory fuel only",
          body: "It is mainly a household fuel in rural areas. Write its village uses.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-tidal-geothermal",
      name: "Tidal and geothermal energy",
      intuition:
        "One traps the sea when it comes in and lets it out through a turbine. The other uses water that the earth has already boiled.",
      definition:
        "- **Tidal:** floodgate dams across inlets hold high tide water; at low tide it flows back through a turbine. Sites: Gulf of Khambhat, Gulf of Kuchchh (Gujarat), Sundarbans delta (West Bengal).\n" +
        "- **Geothermal:** heat and electricity from the earth's inner heat. Temperature rises with depth; where the geothermal gradient is high, groundwater gets very hot and rises as steam that drives turbines.\n" +
        "- India has several hundred hot springs. Two experimental projects: Parvati valley near Manikarn (Himachal Pradesh) and Puga Valley (Ladakh).",
      formula: {
        label: "Geothermal chain",
        latex: "\\text{hot rock} \\rightarrow \\text{hot water} \\rightarrow \\text{steam} \\rightarrow \\text{turbine}",
      },
      authoredExample: {
        prompt: "How is electricity made from tides? (3 marks)",
        steps: [
          "A dam with gates is built across an inlet.",
          "At high tide water flows in and the gate is shut to hold it.",
          "When the tide falls, the held water runs back to the sea through a pipe and turns a turbine.",
        ],
        answer: "Stored tide water drives a turbine on its way out.",
      },
      selfCheckExample: {
        prompt: "Name the two places in India with experimental geothermal projects.",
        steps: ["One is in Himachal Pradesh and one in Ladakh."],
        answer: "Parvati valley near Manikarn, and Puga Valley",
      },
      practiceSet: [
        { prompt: "Name one gulf of Gujarat suited to tidal energy.", answer: "Gulf of Khambhat (Gulf of Kuchchh also counts)" },
        { prompt: "What happens to the earth's temperature as we go deeper?", answer: "It rises steadily." },
      ],
      pyqExampleId: "c19ea005-5c1c-4f10-bb1c-689332e32a80",
      traps: [
        {
          title: "Geothermal potential without India",
          body: "After explaining how it works, mention the hot springs and the two projects.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-nuclear",
      name: "Atomic energy and its plants",
      intuition:
        "A small quantity of the right mineral gives a huge amount of heat, and the heat makes power as in any thermal station.",
      definition:
        "- Got by **altering the structure of atoms**, which releases much heat used to make electricity.\n" +
        "- Fuels: **uranium and thorium**, found in Jharkhand and the Aravalli ranges of Rajasthan.\n" +
        "- **Monazite sands of Kerala** are rich in thorium.\n" +
        "- Plants asked on the map: Narora (Uttar Pradesh), Tarapur (Maharashtra), Kalpakkam (Tamil Nadu).",
      formula: {
        label: "From mineral to power",
        latex: "\\text{uranium, thorium} \\rightarrow \\text{heat} \\rightarrow \\text{electricity}",
      },
      authoredExample: {
        prompt: "Name the state of each plant and say what it runs on: Narora, Tarapur and Kalpakkam. (3 marks)",
        steps: [
          "Narora is in Uttar Pradesh.",
          "Tarapur is in Maharashtra and Kalpakkam in Tamil Nadu.",
          "All three are atomic power plants, so their fuel comes from minerals such as uranium or thorium.",
        ],
        answer: "Uttar Pradesh, Maharashtra and Tamil Nadu; atomic fuel.",
      },
      selfCheckExample: {
        prompt: "Which state's sands are a source of thorium?",
        steps: ["The sands are called monazite sands."],
        answer: "Kerala",
      },
      practiceSet: [
        { prompt: "Name the two main atomic fuels.", answer: "Uranium and thorium" },
        { prompt: "On which side of India would you mark Kalpakkam?", answer: "On the east coast, in Tamil Nadu" },
      ],
      pyqExampleId: "d69d35a8-9dd4-452f-8302-4cbc2344da48",
      traps: [
        {
          title: "Monazite linked to the wrong mineral",
          body: "The book names thorium for the monazite sands of Kerala, even when uranium is also a choice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-source-passage",
      name: "Source-based parts on sustainable energy",
      intuition:
        "The passage hands you most of the answer. Find the line, put it in your own words and add one link of your own.",
      definition:
        "- Read the questions first, then the passage.\n" +
        "- A one-mark part needs one clear reason; a two-mark part needs two points.\n" +
        "- Key lines of this theme: every sector needs energy; consumption is rising; conservation and renewables are the twin planks; saved energy counts as produced energy.",
      formula: {
        label: "Answering a part",
        latex: "\\text{find the line} \\rightarrow \\text{own words} \\rightarrow \\text{one reason or example}",
      },
      authoredExample: {
        prompt:
          "Passage: 'A town cut its power bill by replacing old street lamps and timing its water pumps.' (a) Name the idea shown. (1 mark) (b) Why does it matter for the country? (1 mark)",
        steps: [
          "(a) The town got the same service with less power: energy conservation.",
          "(b) Limited fuels last longer and less new power has to be generated.",
        ],
        answer: "Conservation of energy, which saves fuel and supports sustainable development.",
      },
      selfCheckExample: {
        prompt: "Which two steps does your book call the twin planks of a sustainable path?",
        steps: ["One is about using less and the other about the kind of source."],
        answer: "Energy conservation and more use of renewable energy",
      },
      practiceSet: [
        { prompt: "Name one power-saving habit for the home.", answer: "Switching off appliances that are not in use" },
        { prompt: "How efficient is India's use of energy compared with other countries?", answer: "It is one of the least energy efficient." },
      ],
      pyqExampleId: "6b4b2a89-1a6c-4a6e-bb66-d1979358d412",
      traps: [
        {
          title: "Copying a whole paragraph",
          body: "Lifting the passage does not show understanding. Pick the one line that answers the part.",
        },
      ],
    },
  ],
};
