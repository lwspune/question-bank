import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PO_AIR_NOTE: SubtopicNote = {
  subtopicName: "Air, Pollution and Water",
  title: "Air, Pollution and Water",
  oneLineDefinition:
    "Air is mostly nitrogen and oxygen; burning fuels adds gases that cause acid rain, harm the ozone layer and warm the Earth; and clean water is kept clean and saved by treating and harvesting it.",
  whyItMatters:
    "All eight questions of the chapter are on this page: 6 EASY and 2 MODERATE. Three ask what air is and what it is made of, four are on air pollution (acid rain, the gas that replaced CFCs, greenhouse gases and global warming), and one on rainwater harvesting.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9poai-composition",
      name: "What air is made of",
      intuition:
        "Blow into a balloon and it swells: the air you blew in takes up room. Air cannot be seen, but it is a real mixture of gases, and it is everywhere, even dissolved in water and trapped between grains of soil.",
      definition:
        "- Air is a **mixture of gases**: about **78% nitrogen**, about **21% oxygen**, and about **1%** of other gases (argon, carbon dioxide, water vapour).\n" +
        "- **Nitrogen** has the **highest share** in air. **Carbon dioxide** is only a tiny part (well under 1%).\n" +
        "- Air **occupies space** and has weight. We **cannot see** air, but we **can feel** it as wind.\n" +
        "- Air is present in **water and soil**. Fish and other aquatic animals breathe the **oxygen dissolved** in water.",
      table: {
        columns: ["Gas", "Share of air"],
        rows: [
          { cells: ["Nitrogen", "about 78%"] },
          { cells: ["Oxygen", "about 21%"] },
          { cells: ["Argon", "a little under 1%"] },
          { cells: ["Carbon dioxide", "a tiny part, well under 1%"] },
        ],
      },
      selfCheckExample: {
        prompt: "Roughly what percentage of air is nitrogen?",
        steps: ["Nitrogen is the largest part of air, close to four parts in every five."],
        answer: "About 78%",
      },
      practiceSet: [
        { prompt: "About what percentage of air is oxygen?", answer: "About 21%" },
        { prompt: "Which is a bigger part of air: argon or carbon dioxide?", answer: "Argon" },
        { prompt: "Is air a single gas or a mixture of gases?", answer: "A mixture of gases" },
        { prompt: "What do we feel when air moves?", answer: "Wind" },
      ],
      pyqExampleId: "f051bb03-086d-4878-a10d-c3a10290696e",
      traps: [
        {
          title: "Nitrogen, not oxygen, is the biggest part",
          body: "We breathe oxygen, but nitrogen makes up about 78% of air, nearly four times as much as oxygen.",
        },
        {
          title: "Air does take up space",
          body: "Air cannot be seen, but it fills a balloon, a tyre or an empty glass. Saying air does not occupy space is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9poai-pollution",
      name: "Air pollution and global warming",
      intuition:
        "A glass house for plants stays warm inside because its glass lets sunlight in but does not let the heat out easily. Some gases in air act like that glass around the whole Earth. More of them means a warmer Earth, and that is global warming.",
      definition:
        "- **Carbon monoxide** comes from fuels that burn incompletely, as in vehicles. It is poisonous.\n" +
        "- **Sulphur dioxide and nitrogen dioxide**, from burning coal, petrol and diesel, dissolve in rain to form acids. This is **acid rain**. It damages buildings: the marble of the **Taj Mahal** is turning yellow.\n" +
        "- **CFCs** (chlorofluorocarbons), used in refrigerators, air conditioners and aerosol sprays, damage the **ozone layer**. They are being replaced by **HCFCs**, which harm it far less.\n" +
        "- **Greenhouse gases** trap the Sun's heat: **carbon dioxide, methane, nitrous oxide** and water vapour. More of them causes **global warming**.\n" +
        "- Global warming melts glaciers and **raises the sea level**, and brings more severe **storms** and **droughts**. It does **not** cause earthquakes, which come from movements inside the Earth.",
      table: {
        columns: ["Pollutant", "Comes from", "Harm"],
        rows: [
          { cells: ["Carbon monoxide", "vehicles, incomplete burning", "poisonous to breathe"] },
          { cells: ["Sulphur dioxide, nitrogen dioxide", "burning coal, petrol, diesel", "acid rain"] },
          { cells: ["CFCs", "refrigerators, air conditioners, sprays", "damage the ozone layer"] },
          { cells: ["Carbon dioxide, methane, nitrous oxide", "burning fuels, paddy fields, cattle", "global warming"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which layer of the atmosphere do CFCs damage?",
        steps: ["CFCs break down ozone, the layer that blocks harmful ultraviolet rays."],
        answer: "The ozone layer",
      },
      practiceSet: [
        { prompt: "Name the two gases mainly responsible for acid rain.", answer: "Sulphur dioxide and nitrogen dioxide" },
        { prompt: "Which gases have been brought in to replace CFCs?", answer: "HCFCs" },
        { prompt: "Name two greenhouse gases.", answer: "Carbon dioxide and methane (or nitrous oxide)" },
        { prompt: "Why does global warming raise the sea level?", answer: "It melts glaciers and ice" },
      ],
      pyqExampleId: "0b946eda-a2fb-4a08-966b-4afb009ed427",
      traps: [
        {
          title: "Carbon dioxide does not cause acid rain",
          body: "Acid rain comes from sulphur dioxide and nitrogen dioxide. Carbon dioxide is mainly a greenhouse gas.",
        },
        {
          title: "Earthquakes are not from global warming",
          body: "A warmer Earth means higher seas, worse storms and droughts. Earthquakes come from the moving plates under the ground.",
        },
        {
          title: "Ozone damage and warming are different",
          body: "CFCs thin the ozone layer, which lets in more ultraviolet rays. Global warming is caused mainly by greenhouse gases such as carbon dioxide and methane.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9poai-water",
      name: "Clean water and saving it",
      intuition:
        "A river near a city can carry sewage, factory waste and farm chemicals, and its water then makes people sick. Water fit to drink must be cleaned first. And rain that falls on a roof can be caught and stored instead of running away into the drain.",
      definition:
        "- Water is polluted by **sewage**, **factory waste**, and **pesticides and fertilisers** washed off farms.\n" +
        "- The **Ganga Action Plan** (1985) was started to clean the river Ganga.\n" +
        "- Water fit to drink is **potable water**. It can be made safe by **filtering**, **boiling**, or adding **chlorine** tablets.\n" +
        "- **Rainwater harvesting:** collecting **rainwater**, for example from rooftops, in **storage tanks** or pits, or letting it soak into the ground to refill groundwater.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Potable water", "water fit for drinking"] },
          { cells: ["Chlorination", "adding chlorine to kill germs in water"] },
          { cells: ["Rainwater harvesting", "collecting and storing rainwater for later use"] },
          { cells: ["Ganga Action Plan", "plan started in 1985 to clean the Ganga"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is water that is fit for drinking called?",
        steps: ["Water safe to drink is called potable water."],
        answer: "Potable water",
      },
      practiceSet: [
        { prompt: "Name a chemical added to water to kill germs.", answer: "Chlorine" },
        { prompt: "Name two things that pollute river water.", answer: "Sewage and factory waste (or farm chemicals)" },
        { prompt: "In which year was the Ganga Action Plan started?", answer: "1985" },
        { prompt: "Give one simple way to make water safe to drink at home.", answer: "Boil it (or filter it, or add chlorine tablets)" },
      ],
      pyqExampleId: "e722b87d-2fb8-4660-9302-412a872c62f1",
      traps: [
        {
          title: "Harvesting means rainwater",
          body: "Water harvesting is catching and storing rain where it falls, on roofs or in pits, so that it can be used later or soak into the ground.",
        },
        {
          title: "Clear water may not be safe",
          body: "Water can look clear and still carry germs. Boiling or chlorine kills them; looking clean is not enough.",
        },
      ],
    },
  ],
};
