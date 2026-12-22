import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_SE_NONCONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Non-conventional Sources of Energy",
  title: "Non-conventional Sources: Solar, Nuclear and Geothermal Energy",
  oneLineDefinition:
    "Non-conventional (alternative) sources are newer ways of getting energy: solar cells and solar cookers, energy from the sea, heat from inside the earth, and nuclear energy from splitting heavy nuclei such as uranium.",
  whyItMatters:
    "6 questions: three from 2024, one from 2025 and two from 2026. The MCQs ask what is needed for nuclear energy (2024), the device that turns sunlight straight into electricity (2024), the state of the Kalpakkam nuclear plant (2025) and the material of a solar cell (2026). The written answers ask the source of the sun's energy (2024) and what geothermal energy is (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsse-solar",
      name: "Solar cells and solar cookers",
      intuition:
        "A calculator with a small dark strip above its keys never needs a battery change. That strip is a solar cell: light falls on it and it gives electricity at once, with no fuel, no smoke and no moving part.",
      definition:
        "- **Solar cell:** a device that converts **solar energy directly into electricity**. It is made of a **semiconductor**, mostly **silicon**.\n" +
        "- Many solar cells joined together make a **solar panel**. Solar panels power **artificial satellites**, traffic signals, calculators and lights in remote villages.\n" +
        "- **Merits:** no moving parts, little upkeep, no pollution, and they work in places far from power lines.\n" +
        "- **Demerits:** the special silicon is **costly**, and a cell gives power only while light falls on it.\n" +
        "- **Solar cooker:** a box painted **black** inside (black absorbs more heat), covered with a **glass sheet** (which traps the heat inside) and fitted with a **plane mirror** that reflects extra sunlight into the box.\n" +
        "- A dry cell, a Daniell cell and an Eveready cell all get their energy from **chemicals**, not from sunlight.",
      table: {
        columns: ["Device", "Energy taken in", "Energy given out"],
        rows: [
          { cells: ["Solar cell", "Light from the sun", "Electrical energy"] },
          { cells: ["Solar cooker", "Light and heat from the sun", "Heat for cooking"] },
          { cells: ["Dry cell", "Chemical energy", "Electrical energy"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the inside of a solar cooker painted black?", answer: "Black surfaces absorb more heat" },
        { prompt: "What is the job of the glass sheet on a solar cooker?", answer: "It lets sunlight in and traps the heat inside the box" },
        { prompt: "Name one place where solar panels are used.", answer: "Any one of: artificial satellites, traffic signals, calculators, street lights in villages" },
      ],
      pyqExampleId: "5e8ed470-9f23-4921-8b8e-e2b1f19433f4",
      traps: [
        {
          title: "A dry cell called a solar device",
          body: "A dry cell, a Daniell cell and an Eveready cell turn chemical energy into electricity. Only a solar cell turns sunlight straight into electricity.",
        },
        {
          title: "Uranium for a solar cell",
          body: "Uranium and plutonium are nuclear fuels. A solar cell is made of silicon, a semiconductor.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsse-nuclear",
      name: "Nuclear energy: fission, fusion and India's power plants",
      intuition:
        "A tiny amount of mass hides a huge amount of energy. When the nucleus of a heavy atom such as uranium splits, or when light nuclei such as hydrogen join, a little mass goes missing and comes out as heat and light.",
      definition:
        "- **Nuclear fission:** the nucleus of a **heavy atom** (uranium-235, plutonium) is hit by a **slow neutron** and splits into **lighter nuclei**, giving off a very large amount of energy. Nuclear power plants work on fission.\n" +
        "- In a nuclear power plant the heat from fission **boils water into steam**, and the steam turns a **turbine** to run a generator.\n" +
        "- **Nuclear fusion:** **light nuclei join** to make a heavier one, for example **hydrogen** nuclei fusing into **helium**. Fusion goes on in the **sun** and other stars at very high temperature and pressure.\n" +
        "- In both, a little **mass is lost** and turns into energy by Einstein's relation \\(E = mc^2\\), where \\(c\\) is the speed of light.\n" +
        "- **India's nuclear power plants:** Tarapur (Maharashtra), Rana Pratap Sagar (Rajasthan), **Kalpakkam (Tamil Nadu)**, Narora (Uttar Pradesh), Kakrapar (Gujarat) and Kaiga (Karnataka).\n" +
        "- **Drawbacks:** storing and getting rid of the used fuel is hard, because it stays **radioactive** and harmful for a long time; an accident can leak radiation; and the plants are costly to build.",
      table: {
        columns: ["Point", "Fission", "Fusion"],
        rows: [
          { cells: ["What happens", "A heavy nucleus splits", "Light nuclei join"] },
          { cells: ["Example", "Uranium-235 hit by a neutron", "Hydrogen nuclei forming helium"] },
          { cells: ["Where it is used or found", "Nuclear power plants", "The sun and the stars"] },
        ],
      },
      practiceSet: [
        { prompt: "In which state is the Tarapur nuclear power plant?", answer: "Maharashtra" },
        { prompt: "Which kind of nuclear reaction is used in a nuclear power plant?", answer: "Nuclear fission" },
        { prompt: "Give one drawback of nuclear power.", answer: "Any one of: the used fuel stays radioactive and is hard to store safely, an accident can leak radiation, the plants are costly" },
      ],
      pyqExampleId: "2bff43f5-ef7d-4038-88f2-7c82899b52d1",
      traps: [
        {
          title: "Fission and fusion swapped",
          body: "Splitting a heavy nucleus is fission (power plants). Joining light nuclei is fusion (the sun). \"The sun gets its energy from fission\" is wrong.",
        },
        {
          title: "Helium chosen as the nuclear fuel",
          body: "Helium is what fusion in the sun makes, not the fuel of a power plant. A nuclear power plant needs a heavy element such as uranium.",
        },
        {
          title: "Kalpakkam placed in Karnataka",
          body: "Kalpakkam is near Chennai in Tamil Nadu. Karnataka's nuclear plant is Kaiga.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsse-geothermal",
      name: "Geothermal energy and energy from the sea",
      intuition:
        "Deep under some places the rocks are so hot that the water around them turns to steam. Bring that steam up through a pipe and it can spin a turbine, just as steam from coal does, but with no fuel burnt.",
      definition:
        "- **Geothermal energy** is **heat energy from inside the earth**.\n" +
        "- At some places, called **hot spots**, molten rock pushed up from deep below heats the **ground water**. The water turns to **steam**, which is trapped in the rocks or comes out as **hot springs**.\n" +
        "- The steam is piped up to turn a **turbine** and make electricity. Such plants run in **New Zealand** and the **United States**.\n" +
        "- **Merit:** cheap to run once built. **Demerit:** only a few places in the world have usable hot spots.\n" +
        "- **Tidal energy:** a dam is built across a narrow opening to the sea; the rise and fall of the tide turns a turbine.\n" +
        "- **Wave energy:** the strong waves near a coast can turn turbines.\n" +
        "- **Ocean thermal energy:** the water at the surface of the sea is warmer than deep water; a difference of **20 °C or more** can be used to run a plant.",
      table: {
        columns: ["Source", "Where the energy comes from"],
        rows: [
          { cells: ["Geothermal", "Hot rocks inside the earth heating ground water"] },
          { cells: ["Tidal", "The rise and fall of the sea level (tides)"] },
          { cells: ["Wave", "The motion of large waves near the coast"] },
          { cells: ["Ocean thermal", "The warm surface water and cold deep water of the sea"] },
        ],
      },
      practiceSet: [
        { prompt: "What are hot springs?", answer: "Places where ground water heated by hot rocks deep inside the earth comes out at the surface" },
        { prompt: "What is built across a narrow opening to the sea to use tidal energy?", answer: "A dam" },
        { prompt: "Give one limitation of geothermal energy.", answer: "Only a few places in the world have hot spots that can be used" },
      ],
      pyqExampleId: "f44852ee-76e6-4acd-8329-908eeef4ee68",
      traps: [
        {
          title: "Geothermal taken as heat from the sun",
          body: "Geothermal energy is heat from inside the EARTH. \"Geo\" means earth and \"thermal\" means heat. Sunlight is solar energy.",
        },
        {
          title: "A definition with no example of use",
          body: "After \"heat energy from inside the earth\", add how it is used: steam from hot rocks is piped up to turn a turbine and make electricity.",
        },
      ],
    },
  ],
};
