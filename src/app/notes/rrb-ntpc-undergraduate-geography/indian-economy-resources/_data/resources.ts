import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIE_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Minerals and Energy",
  title: "Minerals and Energy",
  oneLineDefinition:
    "Where India's coal, lignite and iron ore lie, which energy sources run out and which renew themselves, and where the big solar, hydel and thermal plants stand.",
  whyItMatters:
    "Ten questions in the bank, from nine different shifts, and seven of them are EASY. Almost every one is a place paired with what it holds: a valley with its mineral, a town with its mine, a plant with its state or its river.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugiere-minerals",
      name: "Minerals and where they lie",
      intuition:
        "Minerals follow the rocks. The old Gondwana rocks of the Damodar and Mahanadi valleys hold coal; the ancient plateau rocks of Jharkhand, Odisha, Chhattisgarh and Karnataka hold iron ore. Learn the place and its mineral as one pair.",
      definition:
        "- **Coal**: India's best coal lies in the **Gondwana** fields of the **Damodar valley** (Jharkhand and West Bengal): Jharia, Bokaro, Raniganj, Giridih and Karanpura.\n" +
        "- **Lignite** (brown coal, lower grade): **Tamil Nadu** holds about four-fifths of it, at **Neyveli**. Rajasthan and Gujarat have the rest.\n" +
        "- **Iron ore**: **Kudremukh** in the Western Ghats of **Karnataka** (magnetite), **Bailadila** in Chhattisgarh (haematite), and in Maharashtra the Vidarbha districts of **Chandrapur** and Bhandara.\n" +
        "- Other pairs: **Khetri** (Rajasthan) copper; **Balaghat** (Madhya Pradesh) manganese; **Koraput** (Odisha) bauxite; **Digboi** (Assam) petroleum.",
      table: {
        columns: ["Place", "State", "Mineral"],
        rows: [
          { cells: ["Damodar valley (Jharia, Raniganj, Bokaro)", "Jharkhand and West Bengal", "Coal"], pyqExampleId: "0b207bb3-1bad-4e06-a410-6ec847028c92" },
          { cells: ["Neyveli", "Tamil Nadu", "Lignite"], pyqExampleId: "c913817d-9f83-4ff3-965e-7611ac4e9cea" },
          { cells: ["Kudremukh", "Karnataka", "Iron ore"], pyqExampleId: "7c8f02ba-4326-4c08-b40e-22901591aafd" },
          { cells: ["Bailadila", "Chhattisgarh", "Iron ore"] },
          { cells: ["Chandrapur", "Maharashtra", "Iron ore"] },
          { cells: ["Khetri", "Rajasthan", "Copper"] },
          { cells: ["Balaghat", "Madhya Pradesh", "Manganese"] },
          { cells: ["Koraput", "Odisha", "Bauxite"] },
          { cells: ["Digboi", "Assam", "Petroleum"] },
        ],
      },
      pyqExampleId: "1b0fb459-4ed2-4251-bfc8-2f827ce15030",
      selfCheckExample: {
        prompt: "An option list reads: Khetri, Neyveli, Bailadila, Digboi. Which of these places is known for iron ore?",
        steps: [
          "Khetri is copper and Digboi is petroleum.",
          "Neyveli is lignite, a kind of coal.",
          "Bailadila in Chhattisgarh is iron ore.",
        ],
        answer: "Bailadila",
      },
      practiceSet: [
        { prompt: "Which state holds the largest share of India's lignite?", answer: "Tamil Nadu (Neyveli)" },
        { prompt: "Which mineral is Khetri in Rajasthan known for?", answer: "Copper" },
        { prompt: "Raniganj and Jharia lie in which river valley?", answer: "The Damodar valley" },
        { prompt: "In which state is the Bailadila iron ore range?", answer: "Chhattisgarh" },
        { prompt: "Which mineral is mined at Koraput in Odisha?", answer: "Bauxite" },
      ],
      traps: [
        {
          title: "Lignite is a Tamil Nadu answer, not Jharkhand",
          body: "Jharkhand leads in **hard coal**, but **lignite** (brown coal) lies mostly in **Tamil Nadu**, at Neyveli.",
        },
        {
          title: "Kudremukh is iron, not manganese",
          body: "**Kudremukh** in Karnataka is an **iron ore** name. Manganese is the Balaghat and Nagpur answer; copper is Khetri.",
        },
        {
          title: "The Damodar valley means coal",
          body: "The Damodar valley is India's **coal** store. It is not an iron ore or limestone valley, even though steel plants grew up near it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiere-renewable",
      name: "Renewable or not",
      intuition:
        "Ask one question of any energy source: will nature make more of it in our lifetime? Sunlight, wind and moving water come back every day. Coal, oil and gas took millions of years to form, so once burnt they are gone.",
      definition:
        "- **Non-renewable (exhaustible)**: **coal, petroleum and natural gas**, the fossil fuels. Their stock is fixed, and burning them gives out carbon dioxide, sulphur dioxide and ash, so they also **pollute**.\n" +
        "- **Renewable**: **solar, wind, hydel (moving water), tidal, geothermal, biomass and biogas**. Nature tops them up, and most of them pollute little.\n" +
        "- **Speed move:** in a list of four, the one fossil fuel is the non-renewable answer, and the three that come from the sun, wind, water or living matter are the renewables.",
      table: {
        columns: ["Source", "Renewable?", "Why"],
        rows: [
          { cells: ["Coal", "No", "A fossil fuel; finite and polluting"], pyqExampleId: "7d84953f-0d13-4832-968c-a6a238d06de1" },
          { cells: ["Petroleum", "No", "A fossil fuel formed over millions of years"], pyqExampleId: "b615725b-56d6-46c0-ba87-105a27d24b17" },
          { cells: ["Natural gas", "No", "A fossil fuel"] },
          { cells: ["Solar and wind", "Yes", "Sunlight and wind return every day"] },
          { cells: ["Hydel and tidal", "Yes", "Moving water is renewed by rain and the tides"] },
          { cells: ["Biomass and biogas", "Yes", "Made from plant and animal waste that keeps coming"] },
        ],
      },
      pyqExampleId: "b615725b-56d6-46c0-ba87-105a27d24b17",
      selfCheckExample: {
        prompt: "From geothermal energy, natural gas, tidal energy and biogas, pick the exhaustible one.",
        steps: [
          "Geothermal heat, the tides and biogas are all topped up by nature.",
          "Natural gas is a fossil fuel with a fixed stock.",
        ],
        answer: "Natural gas",
      },
      practiceSet: [
        { prompt: "Is biogas a renewable or a non-renewable source of energy?", answer: "Renewable" },
        { prompt: "Name the three fossil fuels.", answer: "Coal, petroleum and natural gas" },
        { prompt: "Why is coal called exhaustible?", answer: "Its stock is fixed; once burnt it cannot be replaced" },
        { prompt: "Is tidal energy renewable?", answer: "Yes" },
      ],
      traps: [
        {
          title: "Biomass is renewable",
          body: "**Biomass** and **biogas** come from plant and animal waste, which keeps coming. They are **renewable**, unlike petroleum.",
        },
        {
          title: "Exhaustible and polluting points to a fossil fuel",
          body: "When a stem asks for a source that is both **exhaustible** and **polluting**, the answer is a fossil fuel such as **coal**. Wind, solar and biogas fail on both counts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiere-plants",
      name: "Power plants and their places",
      intuition:
        "A plant sits where its fuel is. Solar parks go to the sunny, empty Thar; hydel dams go on rivers that drop fast from the mountains; coal plants sit on the coalfields. Name the fuel and the place usually follows.",
      definition:
        "- **Bhadla Solar Park**: Jodhpur district, **Rajasthan**, in the Thar desert.\n" +
        "- **Himalayan river dams**: **Tehri** (Uttarakhand) on the **Bhagirathi**; **Bhakra** (Himachal Pradesh) on the **Sutlej**.\n" +
        "- **Peninsular river dams**: **Srisailam** on the **Krishna**; **Krishnarajasagar** (Karnataka) and **Mettur** (Tamil Nadu) on the **Kaveri**.\n" +
        "- **Coal (thermal)**: **Vindhyachal** Super Thermal Power Station of NTPC, in the Singrauli coalfield of **Madhya Pradesh**.\n" +
        "- **Nuclear**: **Tarapur** (Maharashtra), India's first, and **Kudankulam** (Tamil Nadu).",
      table: {
        columns: ["Plant", "State", "Kind", "River or setting"],
        rows: [
          { cells: ["Bhadla", "Rajasthan", "Solar", "Thar desert, Jodhpur district"], pyqExampleId: "5660fb53-3fca-41d2-9ae5-9d7a7c2aec1c" },
          { cells: ["Tehri", "Uttarakhand", "Hydel", "Bhagirathi (Himalayan)"], pyqExampleId: "b75e8370-6843-4591-98f5-bb85466fc305" },
          { cells: ["Bhakra", "Himachal Pradesh", "Hydel", "Sutlej (Himalayan)"] },
          { cells: ["Srisailam", "Andhra Pradesh and Telangana", "Hydel", "Krishna (peninsular)"] },
          { cells: ["Mettur", "Tamil Nadu", "Hydel", "Kaveri (peninsular)"] },
          { cells: ["Vindhyachal", "Madhya Pradesh", "Coal (thermal)", "Singrauli coalfield"], pyqExampleId: "de7d49d1-809a-4eca-beb1-856d983c9aaf" },
          { cells: ["Tarapur", "Maharashtra", "Nuclear", "India's first nuclear plant"] },
        ],
      },
      pyqExampleId: "b75e8370-6843-4591-98f5-bb85466fc305",
      selfCheckExample: {
        prompt: "What kind of power plant would you expect in each place: the open Thar desert near Jodhpur, the Singrauli coalfield, and the Sutlej gorge in Himachal Pradesh?",
        steps: [
          "Strong sun and empty land in the Thar suit a solar park (Bhadla).",
          "A coalfield feeds a coal-fired thermal plant (Vindhyachal).",
          "A fast Himalayan river in a gorge suits a hydel dam (Bhakra).",
        ],
        answer: "Solar, coal (thermal) and hydel",
      },
      practiceSet: [
        { prompt: "In which state is the Bhadla Solar Park?", answer: "Rajasthan" },
        { prompt: "On which river is the Bhakra dam built?", answer: "The Sutlej" },
        { prompt: "On which river does the Mettur dam stand?", answer: "The Kaveri" },
        { prompt: "In which state is the Vindhyachal Super Thermal Power Station?", answer: "Madhya Pradesh" },
        { prompt: "Which was India's first nuclear power plant?", answer: "Tarapur, in Maharashtra" },
      ],
      traps: [
        {
          title: "Vindhyachal is in Madhya Pradesh",
          body: "The name sounds like a Vindhya hill station, and Chhattisgarh is next door, but the **Vindhyachal** plant stands in **Singrauli, Madhya Pradesh**.",
        },
        {
          title: "Bhadla is Rajasthan, not Gujarat",
          body: "Gujarat has big solar parks too, but **Bhadla** is in the **Thar desert of Rajasthan**.",
        },
      ],
    },
  ],
};
