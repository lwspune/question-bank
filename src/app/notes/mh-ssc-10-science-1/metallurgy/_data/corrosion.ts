import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_MT_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and Its Prevention",
  title: "Corrosion of Metals and Its Prevention",
  oneLineDefinition:
    "Moist air slowly attacks metals: iron rusts, copper turns green, silver turns black and aluminium gets an oxide layer; corrosion is prevented by keeping air away with paint, oil or grease, galvanizing, tinning, anodization, electroplating and alloying.",
  whyItMatters:
    "15 questions, twelve of them from board papers, more board items than any other page in this chapter. The board asked the rusting of iron from a figure (2020), why copper vessels are cleaned with lemon or tamarind (2023) and why silver turns black (2024), and on prevention: fill in the blank (2016), the odd one out (2019), a short note on alloying (2020), gold-plated ornaments (2022), tinning and the parts of bronze (2024), the iron door and an electroplating figure (2025) and the meaning of an alloy (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-mt-effects",
      name: "Effects of corrosion on iron, copper, silver and aluminium",
      intuition:
        "Leave an iron gate, a copper pot and a silver idol in damp air for a year and each gets its own coat: red, green and black. That slow eating away of a metal by the air is corrosion.",
      definition:
        "- **Iron** reacts with moist air and a deposit of a reddish substance, **Fe₂O₃·H₂O**, forms on it. This is **rust**. Rusting causes large financial loss.\n" +
        "- **Copper:** carbon dioxide in moist air reacts with the surface of a copper vessel, forming a greenish layer of **copper carbonate (CuCO₃)**. Copper loses its lustre; this is called **patination**. Lemon or tamarind, which are acidic, dissolve this layer and clean the vessel.\n" +
        "- **Silver** articles turn blackish because of a layer of **silver sulphide (Ag₂S)**, formed by the reaction of silver with hydrogen sulphide in the air: \\(2\\text{Ag} + \\text{H}_2\\text{S} \\rightarrow \\text{Ag}_2\\text{S} + \\text{H}_2\\).\n" +
        "- **Aluminium** is oxidised and a thin layer of **aluminium oxide** forms on it: \\(4\\text{Al} + 3\\text{O}_2 \\rightarrow 2\\text{Al}_2\\text{O}_3\\). This layer blocks further contact with oxygen and water.\n" +
        "- Pure **gold and platinum** always glitter: they are the most unreactive metals and are not affected by air and water.\n" +
        "- Board 2020 gave a figure of rusting marking an anode region, where iron is oxidised, \\(\\text{Fe} \\rightarrow \\text{Fe}^{2+} + 2e^-\\), and a cathode region, where oxygen is reduced, \\(\\text{O}_2 + 4\\text{H}^+ + 4e^- \\rightarrow 2\\text{H}_2\\text{O}\\). The present book does not explain these steps, so learn just these two lines for such a figure.",
      table: {
        columns: ["Metal", "What appears", "Substance formed"],
        rows: [
          { cells: ["Iron", "Reddish deposit (rust)", "Hydrated iron oxide, Fe₂O₃·H₂O"] },
          { cells: ["Copper", "Greenish layer (patination)", "Copper carbonate, CuCO₃"] },
          {
            cells: ["Silver", "Blackish layer", "Silver sulphide, Ag₂S, from hydrogen sulphide in air"],
            noteAmber: "Board 2024 asked this reason.",
            pyqExampleId: "81a59c5a-6475-4314-96e2-7b82fa3d975b",
          },
          {
            cells: ["Aluminium", "Thin protective layer", "Aluminium oxide, Al₂O₃"],
            pyqExampleId: "2ce7ddd0-de86-4a41-b5fb-9f318cfc43c6",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do pure gold and platinum always glitter, while silver turns blackish?",
        steps: [
          "Gold and platinum are the most unreactive metals, not affected by air and water.",
          "Silver reacts with the hydrogen sulphide in air and forms black silver sulphide.",
        ],
        answer: "Gold and platinum do not react with air; silver forms a layer of silver sulphide",
      },
      practiceSet: [
        { prompt: "Write the formula of rust as the book gives it.", answer: "Fe₂O₃·H₂O" },
        { prompt: "What is patination of copper?", answer: "Loss of lustre of copper by a greenish layer of copper carbonate formed by carbon dioxide in moist air" },
        { prompt: "Why are copper vessels that turned green cleaned with lemon or tamarind?", answer: "Lemon and tamarind are acidic and dissolve the greenish copper carbonate layer" },
      ],
      pyqExampleId: "81a59c5a-6475-4314-96e2-7b82fa3d975b",
      traps: [
        {
          title: "Silver oxide for the black layer",
          body: "The black layer on silver is silver sulphide, Ag₂S, made by hydrogen sulphide in the air, not by oxygen.",
        },
        {
          title: "A reason without the chemistry",
          body: "'Lemon cleans copper' is only the fact. Add the principle: the green layer is copper carbonate, and the acid in lemon or tamarind dissolves it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-mt-coating",
      name: "Preventing corrosion by coating the metal",
      intuition:
        "Rust needs air and water to touch the iron. Every method of prevention is a way of putting a skin between the metal and the air.",
      definition:
        "- Corrosion is stopped by keeping the metal from direct contact with air: fix a layer of some substance on the surface so moisture and oxygen cannot reach it.\n" +
        "- **Paint, oil, grease or varnish** work only for a short time. If the paint is scratched, rusting starts below it.\n" +
        "- **Galvanizing:** a thin layer of **zinc** on iron or steel (shining iron nails, pins). Zinc corrodes first, being **more electropositive** than iron. After a few rainy seasons the zinc wears away and the iron starts rusting.\n" +
        "- **Tinning ('kalhaee'):** a layer of **molten tin** is deposited on metals, done on copper and brass vessels, whose greenish layer is poisonous and spoils buttermilk or curry.\n" +
        "- **Anodization:** copper or aluminium is coated with a thin, strong layer of its own **oxide** by electrolysis, with the article as the **anode**. The oxide layer is strong and uniform, and can be made thicker for more protection.\n" +
        "- **Electroplating:** a **less reactive metal** is coated on a **more reactive metal** by electrolysis, for example silver-plated spoons and gold-plated ornaments. The article to be plated is the cathode and the plating metal the anode.",
      table: {
        columns: ["Method", "Coating", "Example"],
        rows: [
          {
            cells: ["Painting, oiling, greasing", "Paint, oil, grease or varnish", "Iron doors and windows at home (short-lived)"],
            pyqExampleId: "cd8509c8-f5eb-4235-9b22-ba36b84deb59",
          },
          { cells: ["Galvanizing", "Thin layer of zinc", "Shining iron nails and pins"] },
          {
            cells: ["Tinning", "Layer of molten tin", "Copper and brass vessels"],
            noteAmber: "Board 2024 MCQ: molten tin is deposited in tinning, not galvanizing or anodization.",
            pyqExampleId: "3a1ae7fb-0da8-4bf6-a42f-feaa46db0778",
          },
          { cells: ["Anodization", "The metal's own oxide, by electrolysis", "Copper and aluminium articles"] },
          {
            cells: ["Electroplating", "A less reactive metal, by electrolysis", "Silver-plated spoons, gold-plated ornaments"],
            pyqExampleId: "68eeeac1-7623-4fa2-a486-f828a41177c3",
          },
        ],
      },
      selfCheckExample: {
        prompt: "New galvanized iron sheets shine, but after a few rainy seasons they begin to rust. Why?",
        steps: [
          "The sheets are coated with zinc, which corrodes first as it is more electropositive than iron.",
          "Over a few rainy seasons the zinc layer goes away and the iron underneath is exposed.",
        ],
        answer: "The protective zinc layer wears away, and then the exposed iron rusts",
      },
      practiceSet: [
        { prompt: "In anodization, is the article made the anode or the cathode?", answer: "The anode" },
        { prompt: "Why is painting not a permanent protection against rust?", answer: "If the paint gets scratched, rusting starts below the paint" },
        { prompt: "Which metal is coated on iron in galvanizing?", answer: "Zinc" },
        { prompt: "In electroplating, which metal is coated on which?", answer: "A less reactive metal on a more reactive metal" },
      ],
      pyqExampleId: "3a1ae7fb-0da8-4bf6-a42f-feaa46db0778",
      traps: [
        {
          title: "Tinning and galvanizing swapped",
          body: "Galvanizing coats zinc; tinning coats molten tin. Remember 'tin in tinning'.",
        },
        {
          title: "Froth floatation among the prevention methods",
          body: "Tinning, anodization, alloying and electroplating prevent corrosion; froth floatation is a method of concentrating ores.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-mt-alloy",
      name: "Alloys and amalgams",
      intuition:
        "Mixing a metal with another metal or a nonmetal can give a material that resists rust far better than the pure metal, which is why most metal things around us are alloys.",
      definition:
        "- **Alloy:** the homogeneous mixture formed by mixing a metal with other metals or nonmetals in a certain proportion.\n" +
        "- Most metallic substances used today are alloys; the main intention is to **decrease the intensity of corrosion**.\n" +
        "- **Bronze:** 90% copper and 10% tin. Bronze statues are not affected by sun and rain.\n" +
        "- **Stainless steel:** does not stain with air or water and does not rust. It is mostly iron, with about 18% chromium and 8% nickel and very little carbon. (The textbook prints 74% iron, 18% chromium and 8% carbon; the 8% is nickel.)\n" +
        "- Various alloys are used for minting coins.\n" +
        "- **Amalgam:** an alloy in which one of the metals is **mercury**, for example sodium amalgam and zinc amalgam. Silver amalgam was earlier used by dentists; gold amalgam is used for the extraction of gold.",
      table: {
        columns: ["Alloy", "Made of", "Why it is useful"],
        rows: [
          {
            cells: ["Bronze", "Copper 90% and tin 10%", "Statues not affected by sun and rain"],
            noteAmber: "Board 2024 gave brass as copper and zinc and asked for bronze: copper and tin.",
            pyqExampleId: "319665fe-1187-4ac9-af94-f4b4700ce717",
          },
          { cells: ["Stainless steel", "Iron, chromium and nickel", "Does not stain or rust"] },
          {
            cells: ["Sodium amalgam", "Sodium and mercury", "An amalgam, as one metal is mercury"],
            pyqExampleId: "5fbd5404-ddf6-41c7-b2cc-815ed3c7fa2b",
          },
          { cells: ["Silver amalgam", "Silver and mercury", "Was used by dentists"] },
          { cells: ["Gold amalgam", "Gold and mercury", "Used for the extraction of gold"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are statues often made of bronze rather than pure copper?",
        steps: [
          "Pure copper corrodes in moist air and turns green.",
          "Bronze, an alloy of copper and tin, is not affected by sun and rain.",
        ],
        answer: "Bronze resists corrosion by sun and rain much better than copper",
      },
      practiceSet: [
        { prompt: "What is an amalgam?", answer: "An alloy in which one of the metals is mercury" },
        { prompt: "Give the main reason most metals are used as alloys.", answer: "To decrease the intensity of corrosion" },
        { prompt: "Which amalgam is used for the extraction of gold?", answer: "Gold amalgam" },
      ],
      pyqExampleId: "319665fe-1187-4ac9-af94-f4b4700ce717",
      traps: [
        {
          title: "An alloy as a compound",
          body: "An alloy is a homogeneous MIXTURE of a metal with other metals or nonmetals, not a compound.",
        },
        {
          title: "Bronze and brass mixed up",
          body: "Bronze is copper with tin; brass is copper with zinc.",
        },
      ],
    },
  ],
};
