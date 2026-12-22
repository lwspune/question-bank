import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_PD_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Natural and energy resources",
  title: "Natural and energy resources",
  oneLineDefinition:
    "Renewable and non-renewable energy, biomass and biofuels, wind, solar and geothermal power, how a nuclear reactor works, and soil water and forest cover.",
  whyItMatters:
    "12 questions, each from a different shift, and ten of them moderate. Five are on fuels (what is renewable, biomass, biogas, biodiesel against petrodiesel), three on wind, solar and geothermal power, two on nuclear reactors, and two on soil water and the forest cover of states. Most are statement sets, so each fact must be exact.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnpdre-fuels",
      name: "Renewable energy, biomass and biofuels",
      intuition:
        "A resource is renewable if nature makes it again within a human lifetime. Sunlight, wind and crops come back; coal, oil and uranium do not.",
      definition:
        "- **Renewable:** solar, wind, hydroelectric, tidal and geothermal energy, biomass and fuels made from it (biodiesel, ethanol, biogas).\n" +
        "- **Non-renewable:** coal, petroleum, natural gas and **nuclear energy**, whose uranium is mined and not replaced.\n" +
        "- **Biomass** is treated as **carbon-neutral**: the carbon released on burning was taken from the air as the plants grew. It has a **lower calorific value than coal**. It can be made into solid (briquettes, charcoal), liquid (ethanol, biodiesel) and gaseous fuels (biogas, and **producer gas** by gasification). Energy crops are grown for it.\n" +
        "- **Biogas** is mainly methane with carbon dioxide, made when organic matter decays without oxygen: marsh gas, swamp gas and compost (gobar) gas are all biogas. **Producer gas** (carbon monoxide and nitrogen, from air passed over hot coke or biomass) and **flue gas** (furnace exhaust) are not.\n" +
        "- **Biodiesel against petrodiesel:** almost no sulphur, much less carbon monoxide and particulate matter, better lubrication, but slightly **more** oxides of nitrogen.",
      table: {
        columns: ["Fuel or source", "Kind", "Remember"],
        rows: [
          { cells: ["Solar, wind, hydroelectric", "Renewable", "Replenished by nature"] },
          { cells: ["Nuclear", "Non-renewable", "Uranium is mined, not replaced"] },
          {
            cells: ["Biogas", "Methane from decay without oxygen", "Marsh gas, swamp gas, compost gas"],
            pyqExampleId: "c6ebf04c-73b5-40fd-948e-ad65f2c17574",
            noteAmber: "4 September 2024, Shift 2: producer gas and flue gas are not biogas.",
          },
          { cells: ["Producer gas", "Carbon monoxide and nitrogen", "From air over hot coke or biomass"] },
          {
            cells: ["Biomass", "Carbon-neutral fuel", "Lower calorific value than coal"],
            pyqExampleId: "4d2c0b26-4f7d-4dff-ba7a-a816e6605c1d",
            noteAmber: "3 September 2024, Shift 1.",
          },
          {
            cells: ["Biodiesel", "Renewable alternative to diesel", "Less sulphur, CO and particulates; slightly more NOx"],
            pyqExampleId: "afcaebac-7f68-455f-96cf-ca6cbe2cf080",
            noteAmber: "2 September 2024, Shift 2.",
          },
          {
            cells: ["CNG", "Fossil fuel used in a new way", "A non-traditional fossil fuel"],
            pyqExampleId: "2c5890b6-95cf-4b51-a52e-f6bf1380a071",
            noteAmber: "28 August 2024, Shift 2: wind is a non-fuel source, the hydrogen fuel cell an emerging fuel.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Name the fuel each process gives, and say whether it is solid, liquid or gas: pressing dry crop waste into blocks, fermenting sugarcane juice, digesting cow dung without air, gasifying wood chips in a limited supply of air.",
        steps: [
          "Pressed crop waste gives briquettes: a solid fuel.",
          "Fermented sugarcane juice gives ethanol: a liquid fuel.",
          "Dung digested without air gives biogas, and gasified wood gives producer gas: both gaseous fuels.",
        ],
        answer: "Briquettes (solid), ethanol (liquid), biogas and producer gas (gas)",
      },
      practiceSet: [
        { prompt: "Is geothermal energy renewable?", answer: "Yes: the Earth's heat is not used up on a human time scale." },
        { prompt: "Which gas makes up most of biogas?", answer: "Methane" },
        { prompt: "Which has the higher calorific value: coal or biomass?", answer: "Coal" },
        { prompt: "Why is burning biomass called carbon-neutral?", answer: "The carbon it releases was taken from the air while the plants grew." },
      ],
      pyqExampleId: "c72e567c-4fad-4e2e-8173-82a86bf91c02",
      traps: [
        {
          title: "Nuclear is clean but not renewable",
          body: "Nuclear power emits little carbon dioxide, but its uranium is a mined mineral that is not replaced. Do not count it with solar, wind and hydro.",
        },
        {
          title: "Producer gas is not biogas",
          body: "Biogas comes from microbes breaking down organic matter without oxygen. Producer gas comes from air passed over hot fuel. Both are fuel gases, but only one is biogas.",
        },
        {
          title: "Biodiesel's one drawback",
          body: "Biodiesel is better than petrodiesel on sulphur, carbon monoxide, particulates and lubrication, but it gives slightly more oxides of nitrogen. A statement that it emits 'significantly lower NOx' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdre-renewables",
      name: "Wind, solar and geothermal power",
      intuition:
        "For each source, know the machine that makes electricity and the one catch that comes with it.",
      definition:
        "- **Wind:** almost all turbines that make electricity are **horizontal-axis** machines with **propeller-type** rotors of two or three blades. **Savonius** and **Darrieus** rotors turn on a vertical axis and are used on a small scale. **Multiblade** rotors turn slowly with high torque and suit **water pumping**.\n" +
        "- **Solar:** the **International Solar Alliance (ISA)** was launched by **India and France** at the Paris climate conference (COP21) in **2015**. Its headquarters is in **Gurugram, India**. It was formed for sunshine countries lying between the Tropic of Cancer and the Tropic of Capricorn, and now has over 100 members. Its mission: every home, no matter how far away, will have light at home.\n" +
        "- **Geothermal:** cleaner than coal but not free of harm. Plants bring **noise**, **hydrogen sulphide** (toxic, smelling of rotten eggs), **carbon dioxide**, and small amounts of sulphur dioxide and nitrogen oxides.",
      table: {
        columns: ["Item", "Fact", "Remember"],
        rows: [
          { cells: ["Propeller rotor", "Horizontal axis, two or three blades", "Used to generate electricity"] },
          { cells: ["Savonius and Darrieus rotors", "Vertical axis", "Small-scale use"] },
          { cells: ["Multiblade rotor", "Slow, high torque", "Water pumping"] },
          { cells: ["International Solar Alliance", "India and France, COP21, 2015", "Headquarters in Gurugram"] },
          {
            cells: ["ISA mission", "Every home, no matter how far away, will have light at home", "Light, not electricity"],
            pyqExampleId: "62b0113f-d1e6-4e75-bd60-98d42e7ea8f0",
            noteAmber: "4 September 2024, Shift 1.",
          },
          {
            cells: ["Geothermal hazards", "Noise, H₂S, CO₂, some SO₂ and NOx", "All four are hazards"],
            pyqExampleId: "a45d2d2a-dbce-40af-b1ea-c3e7014e313d",
            noteAmber: "28 August 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which gas from a geothermal plant smells of rotten eggs, and what pollutant does it form when it is oxidised in the air?",
        steps: [
          "The steam from underground carries hydrogen sulphide, H₂S, which has the rotten-egg smell and is toxic.",
          "When hydrogen sulphide oxidises it forms sulphur dioxide, SO₂.",
        ],
        answer: "Hydrogen sulphide, which forms sulphur dioxide",
      },
      practiceSet: [
        { prompt: "Which wind rotor suits pumping water from a well?", answer: "The multiblade rotor" },
        { prompt: "Where is the International Solar Alliance headquartered?", answer: "Gurugram, India" },
        { prompt: "Name a vertical-axis wind rotor.", answer: "Savonius or Darrieus" },
        { prompt: "Which two countries launched the International Solar Alliance?", answer: "India and France" },
      ],
      pyqExampleId: "42caa691-0bfc-4d5f-b82b-8ec44b5ad0d1",
      traps: [
        {
          title: "Light, not electricity",
          body: "The ISA's mission speaks of light at home. An option promising electricity in every home sounds right but is not its wording.",
        },
        {
          title: "The ISA is not in Geneva",
          body: "Many international bodies sit in Geneva, which makes it a tempting distractor. The ISA's headquarters is in Gurugram, Haryana.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdre-nuclear",
      name: "Nuclear reactors",
      intuition:
        "A reactor is a chain reaction kept on a leash: the moderator keeps it going by slowing neutrons, and the control rods hold it back by soaking neutrons up.",
      definition:
        "- In a thermal reactor, **uranium-235** splits when struck by a slow neutron and releases more neutrons, which keep the **chain reaction** going.\n" +
        "- The **moderator** (ordinary water, **heavy water D₂O** or graphite) slows fast neutrons so they can cause more fission. It **sustains** the chain reaction; without it, most reactors would stop.\n" +
        "- **Control rods** (boron or cadmium) absorb neutrons and so **limit** the reaction. The **coolant** carries the heat away.\n" +
        "- **Fertile** material becomes fissile by absorbing a neutron: uranium-238 becomes **plutonium-239**, and thorium-232 becomes uranium-233.\n" +
        "- A **breeder reactor** makes **more fissile material than it uses**. A fast breeder uses fast neutrons and has no moderator.\n" +
        "- India's three-stage programme runs from natural-uranium reactors, to fast breeders on plutonium, to reactors using thorium.",
      table: {
        columns: ["Part or term", "Job", "Material"],
        rows: [
          { cells: ["Fuel", "Splits and releases energy and neutrons", "Uranium-235"] },
          {
            cells: ["Moderator", "Slows neutrons and sustains the chain reaction", "Heavy water, graphite, ordinary water"],
            pyqExampleId: "e90d557b-fdd5-4ff1-a8bd-4bdb509c877f",
            noteAmber: "27 August 2024, Shift 2: limiting the reaction is not the moderator's job.",
          },
          { cells: ["Control rods", "Absorb neutrons and control the reaction", "Boron, cadmium"] },
          { cells: ["Coolant", "Carries the heat away", "Water, or liquid sodium in fast breeders"] },
          { cells: ["Fertile material", "Turns fissile on absorbing a neutron", "Uranium-238, thorium-232"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The power of a reactor starts rising too fast. Which part is pushed further in to slow it, and why would adding more moderator not help?",
        steps: [
          "Control rods absorb neutrons, so pushing them in leaves fewer neutrons to cause fission and the power falls.",
          "The moderator only slows neutrons, which makes them better at causing fission. More moderator would help the reaction, not limit it.",
        ],
        answer: "The control rods; the moderator sustains the reaction rather than limiting it",
      },
      practiceSet: [
        { prompt: "Which of these is fissile: uranium-238 or plutonium-239?", answer: "Plutonium-239. Uranium-238 is fertile." },
        { prompt: "Name two substances used as moderators.", answer: "Any two of heavy water, graphite and ordinary water." },
        { prompt: "What does thorium-232 become after absorbing a neutron in a reactor?", answer: "Uranium-233, a fissile material" },
        { prompt: "Which material is used in control rods?", answer: "Boron or cadmium" },
      ],
      pyqExampleId: "e63026ba-3ab4-40b6-9c73-831f69159b53",
      traps: [
        {
          title: "Moderators sustain, control rods limit",
          body: "Both deal with neutrons, so the two are often swapped. The moderator slows them and keeps the chain going; the control rods absorb them and hold it back.",
        },
        {
          title: "Fertile becomes fissile, not the reverse",
          body: "Uranium-238 is fertile and turns into fissile plutonium-239. A statement that U-238 is produced from Pu-239 has the roles reversed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdre-land",
      name: "Soil water and forest cover",
      intuition:
        "Soil water terms are levels in a tank: full after drainage, empty to the point where plants give up, and the shortfall in between.",
      definition:
        "- **Field capacity:** the water a soil holds after the excess has drained away. It is a property of the soil.\n" +
        "- **Wilting coefficient** (wilting point): the moisture level below which plants can no longer draw water and wilt.\n" +
        "- **Soil moisture content:** the water present at a given time.\n" +
        "- **Soil moisture deficit:** the water, from rain or irrigation, needed to refill a dry soil.\n" +
        "- **Forest cover:** the Forest Survey of India reports it state by state in the **India State of Forest Report**. By area (2021 report) the largest are **Madhya Pradesh**, then Arunachal Pradesh, Chhattisgarh, Odisha and Maharashtra. By share of its own area, **Mizoram** leads.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Field capacity", "Water a soil holds after drainage"] },
          { cells: ["Wilting coefficient", "Moisture below which plants cannot draw water"] },
          {
            cells: ["Soil moisture deficit", "Rain or irrigation needed to refill a dry soil"],
            pyqExampleId: "d88efab9-3a05-4487-88a3-9a180acdaaa0",
            noteAmber: "23 August 2024, Shift 2.",
          },
          { cells: ["Largest forest cover by area", "Madhya Pradesh, then Arunachal Pradesh, Chhattisgarh, Odisha, Maharashtra"] },
          { cells: ["Largest forest cover by share of area", "Mizoram"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "After heavy rain a field drains for two days. What is the water it still holds called? Weeks later, in dry weather, the crop wilts for good. What level has the soil fallen to?",
        steps: [
          "The water held once the excess has drained away is the field capacity.",
          "The moisture level at which plants can no longer draw water is the wilting coefficient.",
        ],
        answer: "Field capacity, then the wilting coefficient",
      },
      practiceSet: [
        { prompt: "Which state has the highest share of its area under forest?", answer: "Mizoram" },
        { prompt: "Which report gives the forest cover of each Indian state?", answer: "The India State of Forest Report, by the Forest Survey of India" },
        { prompt: "Is field capacity an amount of rain needed by the soil?", answer: "No. It is the water a soil can hold after drainage." },
        { prompt: "What is the water present in a soil at a given moment called?", answer: "Soil moisture content" },
      ],
      pyqExampleId: "d95444c4-881a-4413-a7ee-c3e7979015df",
      traps: [
        {
          title: "Area or percentage",
          body: "Madhya Pradesh has the most forest by area; Mizoram the highest share of its own land. Read whether the question asks for area or for percentage.",
        },
        {
          title: "A deficit is an amount still needed",
          body: "Field capacity and the wilting coefficient are levels of the soil. The soil moisture deficit is the water still needed to refill it.",
        },
      ],
    },
  ],
};
