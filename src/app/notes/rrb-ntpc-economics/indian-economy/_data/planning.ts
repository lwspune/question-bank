import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XIE_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Planning and Farm Policy",
  title: "Planning and Farm Policy",
  oneLineDefinition:
    "Why India chose a mixed economy and what each early plan put first, the central schemes for farmers and villages with their years and figures, and how farm markets and new rice varieties work.",
  whyItMatters:
    "Ten questions in the bank, all from shifts of March 2026: five easy and five moderate. Most give a scheme, a plan or a crop and ask its year, its purpose or its figure, so a table learnt well settles them in a few seconds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbxiepl-plans",
      name: "The mixed economy and the early plans",
      intuition:
        "After 1947 India wanted fast growth without giving up private business. So the state built and ran the big industries itself, left farms and shops in private hands, and set targets in Five Year Plans.",
      definition:
        "The system:\n" +
        "- A **mixed economy**: the public and private sectors work side by side, and planning guides where money goes. It is neither pure socialism nor pure capitalism.\n" +
        "- The **Planning Commission** (March 1950) drew up the plans, with the Prime Minister as its chairman.\n\n" +
        "The plans to know:\n" +
        "- The **First Plan** put **agriculture and irrigation** first.\n" +
        "- The **Second Plan** followed the **Mahalanobis model**: **heavy and basic industry**, owned and run by the state. The Industrial Policy Resolution of 1956 backed it.\n" +
        "- That choice had a cost: farming got a smaller share of investment, so growth across sectors was uneven until the Green Revolution of the late 1960s.\n" +
        "- **NITI Aayog** replaced the Planning Commission on 1 January 2015; the Twelfth Plan was the last.",
      table: {
        columns: ["Item", "When", "What to remember"],
        rows: [
          { cells: ["Mixed economy", "From 1947", "Public and private sectors together"], pyqExampleId: "afa35d4a-0fd4-4f1d-b766-f5dbc9a25971" },
          { cells: ["Planning Commission", "March 1950", "Chaired by the Prime Minister"] },
          { cells: ["First Plan", "1951 to 1956", "Agriculture and irrigation first"] },
          { cells: ["Second Plan", "1956 to 1961", "Mahalanobis model, heavy industry in the public sector"] },
          { cells: ["Plan holiday", "1966 to 1969", "Three annual plans after war and drought"] },
          { cells: ["Fifth Plan", "1974 to 1979", "Garibi Hatao, the removal of poverty"] },
          { cells: ["Twelfth Plan", "2012 to 2017", "The last Five Year Plan"] },
          { cells: ["NITI Aayog", "1 January 2015", "Replaced the Planning Commission"] },
        ],
      },
      pyqExampleId: "27d8091e-4e54-4bec-af58-8b01cb38effc",
      selfCheckExample: {
        prompt: "Which Five Year Plan is linked with the slogan Garibi Hatao?",
        steps: ["Garibi Hatao means the removal of poverty.", "That aim belongs to the plan of 1974 to 1979."],
        answer: "The Fifth Five Year Plan.",
      },
      practiceSet: [
        { prompt: "Which sector did the First Five Year Plan put first?", answer: "Agriculture, with irrigation" },
        { prompt: "What were the years 1966 to 1969 called in Indian planning?", answer: "A plan holiday" },
        { prompt: "Which body replaced the Planning Commission in 2015?", answer: "NITI Aayog" },
        { prompt: "Which was the last Five Year Plan?", answer: "The Twelfth Plan, 2012 to 2017" },
      ],
      traps: [
        {
          title: "Mixed is not socialist",
          body: "The state ran heavy industry, but India did **not** choose pure socialism or a command economy. Private farms, shops and firms stayed, so the answer is a **mixed economy**.",
        },
        {
          title: "Industry came with the Second Plan",
          body: "The **First** Plan put agriculture and irrigation first. The turn to **heavy industry** came with the **Second** Plan and the Mahalanobis model.",
        },
        {
          title: "The trade-off was farm against factory",
          body: "The planners' hard choice before 1991 was **agriculture against industry**: money went to heavy industry and farming lagged. It was not mainly a choice between imports and exports or between services and manufacturing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxiepl-schemes",
      name: "Schemes for farmers and villages",
      intuition:
        "Each scheme does one job: insure a crop, pay a pension, grow food without chemicals, build a road or help fishermen. Read the full name and it usually tells you the job.",
      definition:
        "Crop insurance:\n" +
        "- **National Agricultural Insurance Scheme** (1999): run by the **Agriculture Insurance Company of India** (AIC) from 2003.\n" +
        "- **PM Fasal Bima Yojana** (2016): the farmer pays **2%** of the sum insured for kharif crops, **1.5%** for rabi crops and **5%** for annual commercial and horticultural crops. The Centre and the states pay the rest.\n\n" +
        "Other farm schemes:\n" +
        "- **Paramparagat Krishi Vikas Yojana** (2015): **organic** farming in clusters, with no agro-chemicals.\n" +
        "- **PM Kisan Maandhan Yojana** (2019): a **pension** of Rs 3,000 a month from the age of 60 for small farmers.\n" +
        "- **PM Matsya Sampada Yojana** (2020): the **fisheries** sector, for 2020-21 to 2024-25.\n\n" +
        "Villages:\n" +
        "- **PM Gram Sadak Yojana** (25 December 2000): **all-weather roads** to villages that had none.\n" +
        "- **Swarnajayanti Gram Swarozgar Yojana** (1999): **self-employment** for the rural poor.",
      table: {
        columns: ["Scheme", "Year", "Job"],
        rows: [
          { cells: ["National Agricultural Insurance Scheme", "1999", "Crop insurance, run by AIC from 2003"], pyqExampleId: "a43d9aa8-81f7-4782-a89d-e69c0060fa22" },
          { cells: ["PM Gram Sadak Yojana", "2000", "All-weather village roads"], pyqExampleId: "cb9b7f38-8844-42a9-8cd7-e5890a435ffc" },
          { cells: ["Paramparagat Krishi Vikas Yojana", "2015", "Organic farming in clusters"], pyqExampleId: "339b19a0-68e1-49c5-9b8a-5c87394f1ce7" },
          { cells: ["PM Fasal Bima Yojana", "2016", "Crop insurance at a low premium"] },
          { cells: ["PM Kisan Maandhan Yojana", "2019", "Pension from the age of 60"] },
          { cells: ["PM Matsya Sampada Yojana", "2020", "Fisheries"], pyqExampleId: "3106eb15-1c09-432b-be0d-8a6b145a31fd" },
        ],
      },
      pyqExampleId: "63bca039-dc27-4370-982c-dcabf25a92ec",
      selfCheckExample: {
        prompt: "Which scheme pays a small farmer a monthly pension after the age of 60?",
        steps: ["Insurance and organic farming are other schemes; this one is a pension.", "The farmers' pension scheme of 2019 pays Rs 3,000 a month from the age of 60."],
        answer: "PM Kisan Maandhan Yojana.",
      },
      practiceSet: [
        { prompt: "Which company has run the National Agricultural Insurance Scheme since 2003?", answer: "The Agriculture Insurance Company of India (AIC)" },
        { prompt: "What does Paramparagat Krishi Vikas Yojana promote?", answer: "Organic farming in clusters" },
        { prompt: "What share of the sum insured does a farmer pay for a kharif crop under PM Fasal Bima Yojana?", answer: "2%" },
        { prompt: "Which scheme of 2000 builds all-weather roads to villages?", answer: "PM Gram Sadak Yojana" },
      ],
      traps: [
        {
          title: "Insurance, pension and organic farming are three schemes",
          body: "**PM Fasal Bima Yojana** insures crops, **PM Kisan Maandhan Yojana** pays a pension and **Paramparagat Krishi Vikas Yojana** promotes organic farming. Options mix the three names, so match the job to the full name.",
        },
        {
          title: "The 5% rate is for commercial and horticultural crops",
          body: "Under PM Fasal Bima Yojana a farmer pays 2% for kharif and 1.5% for rabi crops. Only annual **commercial and horticultural** crops carry **5%**.",
        },
        {
          title: "Sadak is roads, Swarozgar is jobs",
          body: "**PM Gram Sadak Yojana** (2000) builds village roads. **Swarnajayanti Gram Swarozgar Yojana** (1999) gave rural self-employment. Both fight rural poverty, in different ways.",
        },
        {
          title: "Crop insurance is not FCI's or NABARD's work",
          body: "The Food Corporation of India buys and stores grain, and NABARD lends to rural banks. The insurance scheme of 1999 was run by the **Agriculture Insurance Company of India**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxiepl-markets",
      name: "Farm markets and new rice varieties",
      intuition:
        "A farmer's income depends on where the crop is sold and on what seed is sown. Markets are run by the states, and new seeds now aim at floods, drought and salt as much as at yield.",
      definition:
        "Markets:\n" +
        "- Agricultural markets are a **state subject**, so each state has its own **APMC** law: farmers sell in a regulated mandi through licensed traders.\n" +
        "- The Centre's **Model APMC Act** (2003) asked states to open these markets. States adopted it slowly and unevenly, so marketing stayed inefficient after 1991.\n" +
        "- **e-NAM** (14 April 2016) is an online platform that links mandis; its use has spread only partly.\n\n" +
        "Rice varieties:\n" +
        "- **IR8**: the high-yielding rice of the Green Revolution (1966).\n" +
        "- **Swarna-Sub1**: carries the **Sub1** gene and survives about two weeks under **flood** water.\n" +
        "- **Pusa DST Rice 1** and **DRR Dhan 100 (Kamala)**: genome-edited rice released in 2025, the first for **drought and salt**, the second for **higher yield**.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["APMC mandi", "A state-regulated market with licensed traders"] },
          { cells: ["Model APMC Act, 2003", "Adopted by the states slowly and unevenly"], pyqExampleId: "02b3ad56-c099-4920-8f96-f6c8e6a6f7a5" },
          { cells: ["e-NAM, 2016", "Online platform linking mandis"] },
          { cells: ["IR8", "Green Revolution high-yielding rice"] },
          { cells: ["Swarna-Sub1", "Survives flash floods"] },
          { cells: ["Pusa DST Rice 1", "Tolerates drought and salt"] },
          { cells: ["DRR Dhan 100 (Kamala)", "Higher yield"] },
        ],
      },
      pyqExampleId: "90b85500-7b6c-4791-a2aa-8875385df1b4",
      selfCheckExample: {
        prompt: "Which online platform, launched in 2016, links agricultural mandis across states?",
        steps: ["It is a national market that works on the internet.", "Its name is the electronic National Agriculture Market."],
        answer: "e-NAM.",
      },
      practiceSet: [
        { prompt: "Which rice variety of 1966 is linked with the Green Revolution?", answer: "IR8" },
        { prompt: "Which gene lets Swarna-Sub1 rice survive under flood water?", answer: "The Sub1 gene" },
        { prompt: "What does DST stand for in Pusa DST Rice 1?", answer: "Drought and salt tolerance" },
        { prompt: "Who makes the laws for agricultural markets in India?", answer: "The state governments" },
      ],
      traps: [
        {
          title: "Partial, not full",
          body: "After 1991 farm exports were never fully freed and e-NAM was adopted only partly. The weak point was **slow, uneven APMC reform** in the states.",
        },
        {
          title: "Flood rice, drought rice, yield rice",
          body: "**Swarna-Sub1** survives floods. **Pusa DST Rice 1** tolerates drought and salt. **Kamala** gives more grain. **IR8** is the old Green Revolution rice and is not a climate-resilient variety.",
        },
      ],
    },
  ],
};
