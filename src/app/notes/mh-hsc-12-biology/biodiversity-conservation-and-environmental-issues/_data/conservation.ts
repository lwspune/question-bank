import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Biodiversity",
  title: "Conservation of Biodiversity: Reasons, In Situ and Ex Situ",
  oneLineDefinition:
    "Why we conserve biodiversity (narrowly utilitarian, broadly utilitarian and ethical reasons), how (in situ in protected habitats and sacred groves, ex situ in zoos, seed banks and cryopreservation), and the Biological Diversity Act 2002.",
  whyItMatters:
    "The 2026 board paper asked a note on in situ conservation. The exercise asks the odd one out among ex situ methods, two modern techniques for endangered species, and the role of Indian traditions with the utilitarian reasons.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-why-conserve",
      name: "Reasons for conservation",
      intuition:
        "We save biodiversity for what it gives us directly (food, medicine), for what it does for us quietly (oxygen, pollination), and because other living things have as much right to the Earth as we do.",
      definition:
        "**Conservation of biodiversity** is the protection, upliftment and scientific management of biodiversity to keep it at its optimum level and to draw sustainable benefits from it.\n\n" +
        "Three kinds of reasons:\n" +
        "- **Narrowly utilitarian:** direct material benefits. Food, clothes, shelter, industrial products (resins, tannins, perfume base), ornaments, and medicines: biodiversity shares **25% of the global medicine market**, and about **25,000 species** are used by tribals as traditional medicine. **Bioprospecting** is the systematic search for new chemicals, genes and organisms of value.\n" +
        "- **Broadly utilitarian:** services nature gives free. Oxygen (the **Amazon** makes about **20%** of the Earth's oxygen), pollination and seed dispersal by animals, and recreation.\n" +
        "- **Ethical:** all living beings have an equal right to survive, whatever their known or possible economic use.",
      table: {
        columns: ["Reason", "Example"],
        rows: [
          { cells: ["Narrowly utilitarian", "Medicines, resins, tannins, bioprospecting"] },
          { cells: ["Broadly utilitarian", "Oxygen from the Amazon; pollination"] },
          { cells: ["Ethical", "Every species has a right to survive"] },
        ],
      },
      pyqExampleId: "79461c9c-aa87-447c-ad51-b81ecd7d4036",
      selfCheckExample: {
        prompt: "Pollination of crops by bees: which kind of reason for conservation does this illustrate?",
        steps: ["It is not a product we harvest but a service nature provides free."],
        answer: "A broadly utilitarian reason.",
      },
      practiceSet: [
        { prompt: "What is bioprospecting?", answer: "The systematic search for new sources of chemical compounds, genes, organisms and other valuable products from nature" },
        { prompt: "What share of the Earth's oxygen does the Amazon forest produce?", answer: "About 20%" },
        { prompt: "What is the ethical reason for conservation?", answer: "All living beings have an equal right to survive, irrespective of their economic use" },
      ],
      traps: [
        {
          title: "Narrowly is direct, broadly is a service",
          body: "**Narrowly** utilitarian means products we take (food, medicine). **Broadly** utilitarian means services we receive (oxygen, pollination).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbc-in-ex-situ",
      name: "In situ and ex situ conservation",
      intuition:
        "Protect the home and the residents are protected too: that is in situ. When a species is too close to the edge for that, take it into safe keeping elsewhere, in a zoo, a seed bank or a freezer: that is ex situ.",
      definition:
        "**In situ conservation** (conservation \"at home\") protects an organism by protecting its natural habitat. It is the **most appropriate** method.\n" +
        "- Example: declaring **Kanha forest** a tiger reserve.\n" +
        "- About **34 biodiversity hotspots** exist worldwide. **India has four:** the **Western Ghats**, the **Indo-Burma region**, **Sundaland** and the **Eastern Himalayas**. Protecting the hotspots could cut extinctions by almost **30%**.\n" +
        "- India has **14 biosphere reserves, 90 national parks and 448 wildlife sanctuaries**; Maharashtra has 5 national parks and 11 sanctuaries.\n" +
        "- Traditional crop varieties kept in farming: the **Pawra tribals** of Satpuda protect corn with differently coloured kernels.\n" +
        "- **Sacred groves:** forests protected in the name of a deity, where not a branch may be cut: Khasi and Jaintia hills (Meghalaya), the Western Ghats of Maharashtra and Karnataka, the Aravalli hills (Rajasthan), and Bastar, Chanda and Sarguja (Madhya Pradesh).\n\n" +
        "**Ex situ conservation** protects a critically endangered species **away from its natural habitat**.\n" +
        "- Wildlife safari parks, **zoological parks** and **botanical gardens**; captive breeding (the **crocodile bank of Chennai**).\n" +
        "- **Seed banks** for wild varieties of food grains and vegetables (Rahibai Popere runs one for 54 crops).\n" +
        "- Modern techniques: **tissue culture**, **in vitro fertilization** of eggs, and **cryopreservation** of gametes at **−196 °C**.\n\n" +
        "The **Biological Diversity Act 2002**, passed in line with the **CBD (1992)**, sets up three tiers: the **National Biodiversity Authority** (NBA), **State Biodiversity Boards** and **Biodiversity Management Committees**. Anyone using a biological resource must first seek NBA permission.",
      table: {
        columns: ["Basis", "In situ", "Ex situ"],
        rows: [
          { cells: ["Where", "In the natural habitat", "Away from the natural habitat"] },
          {
            cells: ["Examples", "National parks, sanctuaries, biosphere reserves, sacred groves", "Zoos, botanical gardens, seed banks, cryopreservation"],
            pyqExampleId: "a6c119af-9296-4daa-86e4-150f5919ff43",
          },
          { cells: ["Used for", "Whole habitats and their species", "Critically endangered species"] },
        ],
      },
      pyqExampleId: "450d3bba-a865-4fb4-b41f-051e99785617",
      selfCheckExample: {
        prompt: "Pick the odd one out on the basis of ex situ conservation: zoological park, tissue culture, sacred groves, cryopreservation.",
        steps: [
          "Zoos, tissue culture and cryopreservation keep organisms away from their habitat.",
          "A sacred grove protects species in their own forest.",
        ],
        answer: "Sacred groves (in situ).",
      },
      practiceSet: [
        { prompt: "Name the four biodiversity hotspots in India.", answer: "Western Ghats, Indo-Burma region, Sundaland, Eastern Himalayas" },
        { prompt: "Name two modern techniques to protect endangered species.", answer: "Any two of: tissue culture, in vitro fertilization, cryopreservation of gametes at −196 °C" },
        { prompt: "What are sacred groves?", answer: "Stretches of forest protected in the name of a deity, where tribals do not allow even a branch to be cut" },
        { prompt: "Name the three tiers set up under the BD Act 2002.", answer: "National Biodiversity Authority, State Biodiversity Boards, Biodiversity Management Committees" },
      ],
      traps: [
        {
          title: "Sacred groves are in situ",
          body: "Sacred groves protect species in their own habitat, so they are **in situ**, though they are a cultural practice rather than a government reserve.",
        },
        {
          title: "Cryopreservation needs the temperature",
          body: "Write cryopreservation as preservation of gametes at **−196 °C** (liquid nitrogen); \"keeping in a freezer\" earns little.",
        },
      ],
    },
  ],
};
