import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_MN_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and its Prevention",
  title: "Corrosion, its Prevention and Alloys",
  oneLineDefinition:
    "Corrosion is the slow attack of air, moisture and gases on a metal's surface; it is stopped by keeping air and water away, by a zinc coat, or by making an alloy.",
  whyItMatters:
    "3 questions. In 2024 the paper asked how silver and copper lose their shine and how galvanising protects iron, paired with why aluminium oxide is amphoteric. In 2025 it asked two ways to prevent rusting, and in 2026 an MCQ asked what makes pure iron hard and strong.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsmn-tarnish",
      name: "How metals lose their shine",
      intuition:
        "A silver anklet turns black, a copper pot turns green and an iron gate turns brown and flaky. Each metal is being slowly eaten by something in the air, and each gets its own coloured coat.",
      definition:
        "- **Corrosion:** a metal is slowly attacked by substances around it, such as moisture, oxygen and gases in the air.\n" +
        "- **Silver** turns black: it reacts with **sulphur** in the air and forms **silver sulphide**.\n" +
        "- **Copper** gets a green coat: it reacts with **moist carbon dioxide** and forms **basic copper carbonate**.\n" +
        "- **Iron** gets a brown flaky coat called **rust**. Iron rusts only when **both air and water** are present.\n" +
        "- **Galvanising:** iron or steel is coated with a thin layer of **zinc**. The zinc keeps air and water out, and the iron stays protected **even if the coat breaks**, because zinc is more reactive and corrodes first.",
      table: {
        columns: ["Metal", "Coat formed", "Caused by"],
        rows: [
          { cells: ["Silver", "Black silver sulphide", "Sulphur in the air"], pyqExampleId: "7fc975ee-8b6c-41a8-855e-2637e245bf1f", noteAmber: "Asked with copper and galvanising in 2024" },
          { cells: ["Copper", "Green basic copper carbonate", "Moist carbon dioxide in the air"] },
          { cells: ["Iron", "Brown flaky rust", "Air and water together"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the green substance formed on copper vessels left in moist air.", answer: "Basic copper carbonate" },
        { prompt: "Iron nails are kept in boiled water covered with a layer of oil. Do they rust? Why?", answer: "No. Boiling removes the dissolved air and the oil stops more air dissolving, so only water reaches the nails" },
        { prompt: "Which metal is used to coat iron in galvanising?", answer: "Zinc" },
      ],
      pyqExampleId: "7fc975ee-8b6c-41a8-855e-2637e245bf1f",
      traps: [
        {
          title: "Silver oxide for silver",
          body: "Silver does not turn black with oxygen. The black coat is silver SULPHIDE, from sulphur in the air.",
        },
        {
          title: "Galvanising explained half",
          body: "Saying \"zinc covers the iron\" earns part. Add the second point: if the zinc coat cracks, the iron still does not rust, because the more reactive zinc corrodes first.",
        },
        {
          title: "Rust from water alone",
          body: "Iron needs air AND water to rust. In dry air, or in boiled water sealed with oil, it does not rust.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsmn-rust-guard",
      name: "Ways to prevent rusting",
      intuition:
        "Rust needs air and water to touch iron. Almost every method of prevention simply puts something in the way: paint, oil, a coat of another metal, or a change in the iron itself.",
      definition:
        "- Rusting of iron is prevented by **painting, oiling, greasing, galvanising, chrome plating, anodising** or **making alloys**.\n" +
        "- **Anodising** is used for **aluminium**: the article is made the anode in dilute sulphuric acid, and a thicker protective oxide layer forms on it. It can be dyed.\n" +
        "- **Stainless steel** (iron with nickel and chromium) is hard and does not rust.",
      table: {
        columns: ["Method", "How it protects", "Where it is used"],
        rows: [
          { cells: ["Painting", "Paint film keeps air and water off", "Iron gates, grills, bridges"] },
          { cells: ["Oiling or greasing", "Oil layer keeps moisture out", "Machine parts, tools"] },
          { cells: ["Galvanising", "Zinc coat; zinc corrodes first even if the coat breaks", "Iron sheets, buckets, pipes"] },
          { cells: ["Chrome plating", "Thin chromium layer on the surface", "Taps, bicycle handles"] },
          { cells: ["Alloying", "Changes the metal so that it resists rust", "Stainless steel utensils"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the metal that is anodised to thicken its oxide layer.", answer: "Aluminium" },
        { prompt: "Which method of rust prevention suits the moving parts of a machine?", answer: "Oiling or greasing" },
        { prompt: "Name the three elements in stainless steel.", answer: "Iron, nickel and chromium" },
      ],
      pyqExampleId: "eabcafcf-e23d-49f7-9bf4-88c0ce1ecce0",
      traps: [
        {
          title: "Anodising iron",
          body: "Anodising thickens the oxide layer of ALUMINIUM. It is not a way to protect iron in a board answer about rusting.",
        },
        {
          title: "Listing names with no detail",
          body: "\"Mention two measures\" is answered with two named methods; add a few words on each (painting keeps air and water away) so the answer reads as more than a list.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsmn-alloys",
      name: "Alloys",
      intuition:
        "Pure iron is soft and stretches when hot, and pure gold bends in the hand. Melt in a little of another element and the metal changes: iron becomes hard steel, gold becomes strong enough for ornaments.",
      definition:
        "- **Alloy:** a homogeneous mixture of two or more metals, or of a metal and a non-metal. It is made by melting the main metal and dissolving the others in it in definite proportions.\n" +
        "- **Steel:** pure iron with a small amount of **carbon (about 0.05%)** becomes hard and strong.\n" +
        "- **Amalgam:** an alloy in which one metal is **mercury**.\n" +
        "- An alloy conducts electricity less well and melts at a lower temperature than its pure metals.\n" +
        "- **24 carat gold** is pure and too soft for jewellery; **22 carat gold** is 22 parts gold with 2 parts copper or silver.",
      table: {
        columns: ["Alloy", "Made of", "Property or use"],
        rows: [
          { cells: ["Steel", "Iron with a little carbon", "Hard and strong"] },
          { cells: ["Stainless steel", "Iron, nickel and chromium", "Hard and does not rust"] },
          { cells: ["Brass", "Copper and zinc", "Poorer conductor than copper"] },
          { cells: ["Bronze", "Copper and tin", "Poorer conductor than copper"] },
          { cells: ["Solder", "Lead and tin", "Low melting point; joins electrical wires"] },
        ],
      },
      practiceSet: [
        { prompt: "What is an alloy called when one of its metals is mercury?", answer: "An amalgam" },
        { prompt: "Why is 24 carat gold not used for making ornaments?", answer: "It is pure gold and too soft" },
        { prompt: "Name the alloy of copper and tin.", answer: "Bronze" },
      ],
      pyqExampleId: "3474ae77-8f16-4c11-9f7e-73e843645c44",
      traps: [
        {
          title: "Anodising to harden iron",
          body: "An MCQ may offer anodising as a way to harden iron. Anodising is for aluminium; iron is hardened by adding carbon.",
        },
        {
          title: "Brass and bronze mixed up",
          body: "Brass is copper with ZINC; bronze is copper with TIN. Both conduct electricity less well than pure copper, which is why wires are made of pure copper.",
        },
        {
          title: "Alloy called a compound",
          body: "An alloy is a MIXTURE, not a compound: the elements are dissolved in each other, not joined in a fixed formula.",
        },
      ],
    },
  ],
};
