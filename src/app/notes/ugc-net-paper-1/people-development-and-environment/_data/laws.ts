import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_PD_LAWS_NOTE: SubtopicNote = {
  subtopicName: "Environmental laws and agreements",
  title: "Environmental laws and agreements",
  oneLineDefinition:
    "The climate treaties (UNFCCC, Kyoto, Doha, Paris), the ozone treaties, the summits and declarations from Stockholm to Sendai, and India's environmental Acts, each with its year and purpose.",
  whyItMatters:
    "17 questions, from fifteen of the 20 shifts. Nine are on the climate treaties, the International Solar Alliance and India's climate action plan; four on the summits and declarations from Stockholm to Sendai; three on the Montreal Protocol and ozone-depleting substances; one on the order of India's pollution Acts. Match each agreement to its year and its single main aim, and most of these fall at once.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnpdla-climate",
      name: "The climate treaties and India's climate plan",
      intuition:
        "Read the chain in order: a framework at Rio, binding cuts for rich countries at Kyoto, an extension at Doha, and a temperature goal for every country at Paris.",
      definition:
        "- The **UNFCCC** (United Nations Framework Convention on Climate Change) was opened for signature at the **Rio Earth Summit, 1992**, and came into force in 1994. Its parties meet every year as the **Conference of the Parties (COP)**.\n" +
        "- The **Kyoto Protocol** (1997, in force 2005) set **binding emission cuts for developed (Annex I) countries only**: on average about **5.2% below 1990 levels** in the first commitment period, **2008 to 2012**. It covered six gases: carbon dioxide, methane, nitrous oxide, HFCs, PFCs and sulphur hexafluoride. India and China, as developing countries, had no binding targets. The United States signed but never ratified it.\n" +
        "- The **Doha Amendment** (2012) amended the Kyoto Protocol: a **second commitment period, 2013 to 2020**, and **nitrogen trifluoride (NF₃)** added as a seventh gas.\n" +
        "- The **Paris Agreement** (COP21, 2015) aims to hold the rise in global temperature **well below 2 °C** above pre-industrial levels and to pursue **1.5 °C**. Every country sets its own nationally determined contribution.\n" +
        "- The **International Solar Alliance** was launched by India and France at the same Paris conference.\n" +
        "- India's **National Action Plan on Climate Change** (2008) has **eight missions**: Solar; Enhanced Energy Efficiency; Sustainable Habitat; Water; Sustaining the Himalayan Ecosystem; Green India; Sustainable Agriculture; Strategic Knowledge for Climate Change. The National Green Hydrogen Mission (2023) is separate.",
      table: {
        columns: ["Agreement", "Year", "Main point"],
        rows: [
          {
            cells: ["UNFCCC", "1992", "Framework convention opened at the Rio Earth Summit"],
            pyqExampleId: "faa15575-7caa-40e3-8475-1b253906b3ec",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Kyoto Protocol", "1997", "Binding cuts for developed countries, about 5.2% below 1990 in 2008 to 2012"],
            pyqExampleId: "04ae5ef2-e4be-4299-b97c-d4430d436974",
            noteAmber: "4 September 2024, Shift 2: the target is on emissions, not concentration.",
          },
          {
            cells: ["Doha Amendment", "2012", "Second Kyoto period, 2013 to 2020; NF₃ added"],
            pyqExampleId: "a9b3e499-7c57-45ab-9fb8-314f5b0a7346",
            noteAmber: "30 August 2024, Shift 1: Doha amended Kyoto.",
          },
          { cells: ["Paris Agreement", "2015", "Well below 2 °C, pursuing 1.5 °C"] },
          {
            cells: ["International Solar Alliance", "2015", "Launched at COP21 by India and France for sunshine countries between the tropics"],
            pyqExampleId: "fa1215d3-2e3e-4c22-a8b7-b6050ab6fb09",
            noteAmber: "3 September 2024, Shift 1.",
          },
          {
            cells: ["National Action Plan on Climate Change", "2008", "Eight national missions"],
            pyqExampleId: "60c8fcd6-3390-4f92-84f6-1bc9275f4d0e",
            noteAmber: "23 August 2024, Shift 2: the Green Hydrogen Mission is not one of the eight.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which of these countries had a binding emission target in the Kyoto Protocol's first commitment period: Japan, Brazil, Germany, India?",
        steps: [
          "Binding targets were set only for developed (Annex I) countries.",
          "Japan and Germany are developed countries, so they had targets.",
          "Brazil and India are developing countries, so they had none.",
        ],
        answer: "Japan and Germany",
      },
      practiceSet: [
        { prompt: "How many greenhouse gases did the Kyoto Protocol cover at first?", answer: "Six" },
        { prompt: "Name the NAPCC mission concerned with mountains.", answer: "The National Mission for Sustaining the Himalayan Ecosystem" },
        { prompt: "At which Conference of the Parties was the Paris Agreement adopted?", answer: "COP21, in 2015" },
        { prompt: "In which year did the Kyoto Protocol come into force?", answer: "2005" },
      ],
      pyqExampleId: "00cab176-984e-478d-9b3e-14d3206726d1",
      traps: [
        {
          title: "Only Paris has a temperature goal",
          body: "Kyoto set percentage cuts in emissions; the Montreal Protocol and its Kigali Amendment deal with ozone-depleting gases and HFCs. The well-below-2 °C goal belongs to the Paris Agreement.",
        },
        {
          title: "Doha amended Kyoto",
          body: "The Montreal Protocol has its own amendments (London, Copenhagen, Kigali and others). Doha extended the Kyoto Protocol to a second period.",
        },
        {
          title: "Emissions, not concentration",
          body: "Kyoto's 5.2% figure is a cut in emissions below 1990 levels. A country cannot set the concentration of a gas in the whole atmosphere.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdla-ozone",
      name: "The ozone treaties and ozone-depleting substances",
      intuition:
        "The ozone story has one framework, one protocol and a string of amendments, the latest of which reaches beyond ozone to the climate.",
      definition:
        "- The **Vienna Convention** (1985) set the framework for protecting the ozone layer.\n" +
        "- The **Montreal Protocol** (1987) phases out **ozone-depleting substances**: CFCs, halons, carbon tetrachloride and others, and then HCFCs. It has been amended at London, Copenhagen, Beijing and elsewhere.\n" +
        "- The **Kigali Amendment** (2016) adds a **phase-down of HFCs**. HFCs do not harm the ozone layer, but they are strong greenhouse gases.\n" +
        "- **Class I** substances (CFCs, halons, carbon tetrachloride) have a far higher ozone-depleting potential than **Class II**, which are the **HCFCs**. Class I is chiefly fully halogenated compounds, with no hydrogen left; HCFCs contain hydrogen and break down sooner.\n" +
        "- Under the accelerated schedule agreed in 2007, **HCFCs** are to be phased out by **2030**; developing countries may keep a small share for servicing until 2040.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Vienna Convention, 1985", "Framework for protecting the ozone layer"] },
          { cells: ["Montreal Protocol, 1987", "Phases out ozone-depleting substances"] },
          { cells: ["Kigali Amendment, 2016", "Phase-down of HFCs"] },
          {
            cells: ["Class I substances", "CFCs, halons, carbon tetrachloride: high ozone-depleting potential"],
            pyqExampleId: "f8c9dc1e-f575-48c5-9c95-af9330695086",
            noteAmber: "30 August 2024, Shift 1: CFCs are Class I, HCFC-21 is Class II.",
          },
          { cells: ["Class II substances", "HCFCs: lower ozone-depleting potential"] },
          { cells: ["HCFC phase-out", "By 2030 under the 2007 schedule"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sort into Class I and Class II ozone-depleting substances: CFC-12, HCFC-22, halon-1301, carbon tetrachloride.",
        steps: [
          "CFCs and halons are fully halogenated, high-potential substances: CFC-12 and halon-1301 are Class I.",
          "Carbon tetrachloride is also Class I.",
          "HCFC-22 contains hydrogen and has a lower potential: Class II.",
        ],
        answer: "Class I: CFC-12, halon-1301, carbon tetrachloride. Class II: HCFC-22",
      },
      practiceSet: [
        { prompt: "Which amendment to the Montreal Protocol phases down HFCs?", answer: "The Kigali Amendment, 2016" },
        { prompt: "Which 1985 convention set the framework for protecting the ozone layer?", answer: "The Vienna Convention" },
        { prompt: "Why are HFCs being cut, when they do not deplete ozone?", answer: "They are strong greenhouse gases." },
        { prompt: "Which class has the higher ozone-depleting potential?", answer: "Class I" },
      ],
      pyqExampleId: "6030f3aa-9421-4e51-b861-1b7fc4aee8fd",
      traps: [
        {
          title: "Montreal is about ozone, Kyoto about climate",
          body: "The Montreal Protocol protects the stratospheric ozone layer. Greenhouse gas cuts belong to the UNFCCC, Kyoto and Paris, even though Kigali brought HFCs into the Montreal Protocol.",
        },
        {
          title: "CFCs are Class I",
          body: "All CFCs are Class I. The Class II list is the HCFCs, so a statement putting CFCs in Class II is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdla-summits",
      name: "Summits and declarations from Stockholm to Sendai",
      intuition:
        "Each meeting has one word to remember it by: Stockholm the start, Brundtland the definition, Rio the conventions, Beijing women, Monterrey money, Sendai disasters.",
      definition:
        "- **Stockholm, 1972:** the UN Conference on the Human Environment, the first UN meeting on the environment. It led to the **UN Environment Programme (UNEP)**, and 5 June became World Environment Day.\n" +
        "- **Brundtland Report, 1987:** titled **'Our Common Future'**. It defined sustainable development as development that meets the needs of the present without compromising the ability of future generations to meet their own needs.\n" +
        "- **Rio Earth Summit, 1992** (UN Conference on Environment and Development): the UNFCCC and the **Convention on Biological Diversity** were opened for signature; Agenda 21 and the Rio Declaration were adopted.\n" +
        "- The **CBD** came into force in December 1993. Almost every country is a party; the **United States** signed but never ratified it. Its protocols are **Cartagena** (biosafety) and **Nagoya** (access to genetic resources and sharing their benefits).\n" +
        "- **Beijing Declaration, 1995:** equality between women and men. **Monterrey Consensus, 2002:** financing for development. **Johannesburg, 2002:** the World Summit on Sustainable Development. **Rio+20, 2012:** 'The Future We Want'.\n" +
        "- **Sendai Framework, 2015 to 2030:** disaster risk reduction.",
      table: {
        columns: ["Meeting or document", "Year", "Known for"],
        rows: [
          { cells: ["Stockholm Conference", "1972", "First UN conference on the human environment; led to UNEP"] },
          {
            cells: ["Brundtland Report", "1987", "'Our Common Future'; the definition of sustainable development"],
            pyqExampleId: "687e82d4-d862-47c0-af26-39e33f58d577",
            noteAmber: "23 August 2024, Shift 1: Sendai with disasters, Monterrey with finance, Beijing with women.",
          },
          {
            cells: ["Rio Earth Summit", "1992", "UNFCCC and CBD opened; Agenda 21"],
            pyqExampleId: "b502c63f-fc16-4471-9ab1-1fa8f63b163a",
            noteAmber: "22 August 2024, Shift 1: Rio with biodiversity, Montreal with ozone, Kyoto with warming.",
          },
          {
            cells: ["Convention on Biological Diversity", "1992", "In force 1993; the United States never ratified it"],
            pyqExampleId: "337d7a70-5e21-45a6-93f2-26989273b07e",
            noteAmber: "28 August 2024, Shift 2.",
          },
          { cells: ["Beijing Declaration", "1995", "Equality between women and men"] },
          { cells: ["Monterrey Consensus", "2002", "Financing for development"] },
          { cells: ["Johannesburg Summit", "2002", "World Summit on Sustainable Development"] },
          { cells: ["Rio+20", "2012", "'The Future We Want'"] },
          { cells: ["Sendai Framework", "2015", "Disaster risk reduction, 2015 to 2030"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Match each to its subject: Cartagena Protocol, Nagoya Protocol, Agenda 21. Subjects: an action plan for sustainable development adopted at Rio; the safe handling of living modified organisms; access to genetic resources and the sharing of their benefits.",
        steps: [
          "The Cartagena Protocol under the CBD deals with biosafety: living modified organisms.",
          "The Nagoya Protocol, also under the CBD, deals with access to genetic resources and benefit sharing.",
          "Agenda 21 is the action plan adopted at the 1992 Rio Earth Summit.",
        ],
        answer: "Cartagena: biosafety. Nagoya: access and benefit sharing. Agenda 21: the Rio action plan",
      },
      practiceSet: [
        { prompt: "Which 1972 conference led to the creation of UNEP?", answer: "The Stockholm Conference on the Human Environment" },
        { prompt: "How did the Brundtland Report define sustainable development?", answer: "Development that meets the needs of the present without compromising the ability of future generations to meet their own needs." },
        { prompt: "Where was the World Summit on Sustainable Development held in 2002?", answer: "Johannesburg" },
        { prompt: "When did the Convention on Biological Diversity come into force?", answer: "December 1993" },
      ],
      pyqExampleId: "406c0561-6762-49b9-a1a1-4092bcf473c7",
      traps: [
        {
          title: "Stockholm is not the Earth Summit",
          body: "Stockholm (1972) was the Conference on the Human Environment. The Earth Summit was Rio, 1992, where the CBD and the UNFCCC were opened for signature.",
        },
        {
          title: "Opened at Rio, not at a COP",
          body: "The CBD's first Conference of the Parties met only in 1994, after the convention came into force. The convention itself was opened at the Earth Summit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdla-acts",
      name: "India's environmental Acts",
      intuition:
        "India legislated in the order the problems were noticed: wildlife first, then water, forests and air, then an umbrella Act after Bhopal.",
      definition:
        "- **Wildlife (Protection) Act, 1972.**\n" +
        "- **Water (Prevention and Control of Pollution) Act, 1974**: it set up the central and state pollution control boards.\n" +
        "- **Forest (Conservation) Act, 1980.**\n" +
        "- **Air (Prevention and Control of Pollution) Act, 1981.**\n" +
        "- **Environment (Protection) Act, 1986**: an umbrella Act passed after the Bhopal gas tragedy of 1984.\n" +
        "- **Biological Diversity Act, 2002.**\n" +
        "- **National Green Tribunal Act, 2010**: a special court for environmental cases.\n" +
        "- The Constitution: **Article 48A** directs the State to protect the environment, and **Article 51A(g)** makes it a citizen's duty. Both were added by the 42nd Amendment in 1976.",
      table: {
        columns: ["Act", "Year", "Remember"],
        rows: [
          { cells: ["Wildlife (Protection) Act", "1972", "The first of the set"] },
          { cells: ["Water (Prevention and Control of Pollution) Act", "1974", "Set up the pollution control boards"] },
          { cells: ["Forest (Conservation) Act", "1980", "Limits use of forest land"] },
          { cells: ["Air (Prevention and Control of Pollution) Act", "1981", "Water came first, then air"] },
          { cells: ["Environment (Protection) Act", "1986", "Umbrella Act after Bhopal"] },
          { cells: ["Biological Diversity Act", "2002", "Follows the CBD"] },
          { cells: ["National Green Tribunal Act", "2010", "Environmental court"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put these in the order they were enacted: National Green Tribunal Act, Forest (Conservation) Act, Biological Diversity Act, Wildlife (Protection) Act.",
        steps: [
          "Wildlife (Protection) Act: 1972. Forest (Conservation) Act: 1980.",
          "Biological Diversity Act: 2002. National Green Tribunal Act: 2010.",
        ],
        answer: "Wildlife, Forest, Biological Diversity, National Green Tribunal",
      },
      practiceSet: [
        { prompt: "Which Act set up the pollution control boards?", answer: "The Water (Prevention and Control of Pollution) Act, 1974" },
        { prompt: "Which disaster led to the Environment (Protection) Act?", answer: "The Bhopal gas tragedy of 1984" },
        { prompt: "Which Article of the Constitution directs the State to protect the environment?", answer: "Article 48A" },
        { prompt: "In which year was the National Green Tribunal Act passed?", answer: "2010" },
      ],
      pyqExampleId: "6d0d32a3-fc5a-4078-b301-21c74989d84d",
      traps: [
        {
          title: "Water before air",
          body: "The Water Act came in 1974 and the Air Act in 1981, though air pollution often comes to mind first. The Environment (Protection) Act of 1986 came last of the three.",
        },
      ],
    },
  ],
};
