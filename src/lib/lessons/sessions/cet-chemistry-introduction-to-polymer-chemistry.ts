import { box, circle, figure, line, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";
import type { Shape } from "../types";

const r = String.raw;

type At = [number, number];

/** An arrow from one point to another. */
const arrow = (from: At, to: At, step?: number): Shape[] => {
  const turn = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const back = (by: number): At => [to[0] - 14 * Math.cos(turn + by), to[1] - 14 * Math.sin(turn + by)];
  return [line(from, to, { step }), line(back(0.5), to, { step }), line(back(-0.5), to, { step })];
};
/** A chain of units along a line. */
const beads = (x: number, y: number, count: number, gap: number, look: { fill?: number; step?: number } = {}): Shape[] => [
  line([x, y], [x + gap * (count - 1), y], { step: look.step }),
  ...Array.from({ length: count }, (_, i) => circle(x + gap * i, y, 9, { fill: look.fill ?? 0, step: look.step })),
];
/** Words in boxes, joined by arrows from top to bottom. */
const flow = (alt: string, ...boxes: string[]) =>
  figure(
    alt,
    boxes.length * 76 - 16,
    boxes.flatMap((text, i) => {
      const y = i * 76 + 4;
      return [
        box(60, y, 440, 44, { fill: i % 3, step: i + 1 }),
        words(280, y + 22, text, { step: i + 1 }),
        ...(i ? arrow([280, y - 28], [280, y - 2], i + 1) : []),
      ];
    }),
  );
/** Rows of "this gives that". */
const pairsAt = (left0: number, alt: string, rows: [string, string][]) =>
  figure(
    alt,
    rows.length * 58,
    rows.flatMap(([left, right], i) => {
      const y = i * 58 + 29;
      return [
        box(6, y - 22, left0, 44, { fill: 0, step: i + 1 }),
        words(6 + left0 / 2, y, left, { step: i + 1 }),
        ...arrow([left0 + 14, y], [left0 + 64, y], i + 1),
        box(left0 + 72, y - 22, 482 - left0, 44, { fill: 1, step: i + 1 }),
        words(313 + left0 / 2, y, right, { step: i + 1 }),
      ];
    }),
  );
const pairs = (alt: string, ...rows: [string, string][]) => pairsAt(240, alt, rows);
/** The same, with room for two monomers on the left. */
const widePairs = (alt: string, ...rows: [string, string][]) => pairsAt(320, alt, rows);
/** The repeat unit of an addition polymer: what hangs on the second carbon. */
const unit = (hangs: string, name: string, first = "CH₂", second = "CH") =>
  figure(
    `The repeat unit of ${name}: ${first} joined to ${second}${hangs ? ` carrying ${hangs}` : ""}.`,
    190,
    line([100, 60], [170, 60]),
    words(210, 60, first),
    line([240, 60], [300, 60]),
    words(340, 60, second),
    line([370, 60], [460, 60]),
    line([145, 30], [130, 30]),
    line([130, 30], [130, 90]),
    line([130, 90], [145, 90]),
    line([405, 30], [420, 30]),
    line([420, 30], [420, 90]),
    line([405, 90], [420, 90]),
    words(436, 96, "n"),
    hangs ? [line([340, 76], [340, 112], { ink: 1, step: 1 }), words(340, 130, hangs, { bold: true, step: 1 })] : [],
    words(280, 170, name, { step: 2 }),
  );
/** Two monomers meet, join and push a water molecule out. */
const joins = (alt: string, left: string, right: string, link: string, out = "H₂O") =>
  figure(
    alt,
    214,
    box(10, 14, 220, 48, { fill: 0, step: 1 }),
    words(120, 38, left, { step: 1 }),
    words(280, 38, "+", { step: 2 }),
    box(330, 14, 220, 48, { fill: 1, step: 2 }),
    words(440, 38, right, { step: 2 }),
    arrow([280, 70], [280, 106], 3),
    box(90, 112, 380, 48, { fill: 2, step: 3 }),
    words(280, 136, link, { bold: true, step: 3 }),
    out ? [circle(505, 176, 30, { ink: 0, step: 4 }), words(505, 176, out, { step: 4 })] : [],
  );
/** Straight, branched and tied chains. */
const shapesOfChains = () =>
  figure(
    "Three kinds of chain: a straight chain, a chain with side branches, and chains tied to each other in a net.",
    262,
    words(10, 36, "linear", { side: "start", step: 1 }),
    beads(190, 36, 12, 30, { step: 1 }),
    words(10, 122, "branched", { side: "start", step: 2 }),
    beads(190, 122, 12, 30, { step: 2 }),
    [
      line([280, 122], [304, 88], { step: 2 }),
      circle(304, 88, 9, { fill: 0, step: 2 }),
      line([400, 122], [424, 156], { step: 2 }),
      circle(424, 156, 9, { fill: 0, step: 2 }),
    ],
    words(10, 216, "cross-linked", { side: "start", step: 3 }),
    beads(190, 194, 12, 30, { step: 3 }),
    beads(190, 244, 12, 30, { step: 3 }),
    [220, 340, 460].map((x) => line([x, 194], [x, 244], { ink: 1, step: 3 })),
  );
/** Pairs of chains and how strongly each pair holds together. */
const holds = () =>
  figure(
    "Two chains each. Elastomer: very few weak links. Thermoplastic: more links. Fibre: many strong links, hydrogen bonds or dipole forces. Thermosetting: covalent cross-links.",
    320,
    ([
      ["elastomer", 1],
      ["thermoplastic", 3],
      ["fibre", 9],
      ["thermosetting", 4],
    ] as [string, number][]).flatMap(([name, n], i) => {
      const y = i * 80 + 22;
      const step = i + 1;
      return [
        words(10, y + 18, name, { side: "start", step }),
        ...beads(210, y, 11, 33, { step }),
        ...beads(210, y + 40, 11, 33, { step }),
        ...Array.from({ length: n }, (_, k) => {
          const x = 210 + (330 * (k + 1)) / (n + 1);
          return line([x, y + 9], [x, y + 31], { dashed: i < 3, ink: i === 3 ? 1 : 0, step });
        }),
      ];
    }),
  );
/** Units in a row, each named by a letter. */
const rows = (alt: string, ...list: [string, string[]][]) =>
  figure(
    alt,
    list.length * 72,
    list.flatMap(([name, letters], i) => {
      const y = i * 72 + 36;
      const kinds = [...new Set(letters)];
      return [
        words(10, y, name, { side: "start", step: i + 1 }),
        ...letters.slice(1).map((_, k) => line([242 + k * 54, y], [252 + k * 54, y], { step: i + 1 })),
        ...letters.flatMap((l, k) => [circle(220 + k * 54, y, 22, { fill: kinds.indexOf(l), step: i + 1 }), words(220 + k * 54, y, l, { step: i + 1 })]),
      ];
    }),
  );
/** A bond from the rim of one atom to the rim of the next. */
const edges = (a: At, b: At, r: number): [At, At] => {
  const by = r / Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [dx, dy] = [(b[0] - a[0]) * by, (b[1] - a[1]) * by];
  return [[a[0] + dx, a[1] + dy], [b[0] - dx, b[1] - dy]];
};
/** A ring of seven atoms opens into a chain. */
const opens = () => {
  const names = ["CO", "NH", "CH₂", "CH₂", "CH₂", "CH₂", "CH₂"];
  const ring = names.map((_, i): At => {
    const a = (2 * Math.PI * i) / 7 - Math.PI / 2;
    return [280 + 78 * Math.cos(a), 110 + 78 * Math.sin(a)];
  });
  return figure(
    "Caprolactam, a ring of seven atoms with one amide group, opens into a straight chain of nylon 6.",
    300,
    names.flatMap((n, i) => [
      // The bond between CO and NH is the one that breaks.
      line(...edges(ring[i], ring[(i + 1) % 7], 26), { step: 1, dashed: i === 0, ink: i === 0 ? 1 : undefined }),
      circle(ring[i][0], ring[i][1], 26, { fill: i < 2 ? 1 : 0, step: 1 }),
      words(ring[i][0], ring[i][1], n, { step: 1 }),
    ]),
    arrow([280, 218], [280, 246], 2),
    words(280, 272, "−[NH−(CH₂)₅−CO]ₙ−", { bold: true, step: 2 }),
  );
};
/** Two rubber chains, then tied by sulphur bridges. */
const vulcanise = () => {
  const zig = (y: number): Shape[] =>
    Array.from({ length: 12 }, (_, i) => line([40 + i * 40, y + (i % 2 ? 14 : 0)], [80 + i * 40, y + (i % 2 ? 0 : 14)], { step: 1 }));
  return figure(
    "Two rubber chains. Sulphur bridges then tie one chain to the other.",
    190,
    zig(30),
    zig(140),
    [120, 280, 440].flatMap((x, i) => [
      line([x, 30], [x, 72], { ink: 1, step: i + 2 }),
      line([x, 112], [x, 154], { ink: 1, step: i + 2 }),
      circle(x, 92, 20, { fill: 2, step: i + 2 }),
      words(x, 92, "S", { step: i + 2 }),
    ]),
  );
};

/** MHT-CET Introduction to Polymer Chemistry. From /notes/mht-cet-chemistry and the past papers. */
export const CET_CHEMISTRY_INTRODUCTION_TO_POLYMER_CHEMISTRY = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Introduction to Polymer Chemistry", slug: "cet-chemistry-introduction-to-polymer-chemistry" },
  [
    {
      title: "Sorting polymers",
      goal: "Sort a polymer by its source, its chain, the forces between chains and its monomers.",
      recall: [
        ask("Many parts", "Polythene is a very long chain of one small unit. Which molecule is that unit made from?", r`Ethene, $\text{CH}_2\text{=CH}_2$. The small molecule is called the monomer.`, undefined, after(rows("Many ethene units joined in one chain.", ["polythene", ["E", "E", "E", "E", "E", "E"]]))),
      ],
      basic: [
        ask("Where from?", "Cotton, nylon and cellulose acetate. Which is from nature, which is made in a factory, which is in between?", "Cotton natural, nylon synthetic, cellulose acetate semisynthetic."),
        idea("By source", undefined, ["Natural: rubber, cellulose, starch, proteins, wool, silk. Linen is from the flax plant.", "Semisynthetic: a natural polymer changed by chemicals. Cellulose nitrate, cellulose acetate, rayon.", "Synthetic (from small molecules): nylon, dacron, PVC.", "Viscose rayon: cellulose, then NaOH, then CS₂, then acid."], flow("Natural cellulose treated with chemicals becomes the semisynthetic fibre rayon.", "Cellulose (natural)", "treat with chemicals", "Rayon (semisynthetic)")),
        q("cd6e64a0-825b-4284-aa65-84d22cbd8d16", { faster: "Rayons and cellulose compounds all start from natural cellulose. Teflon does not." }),
        q("b6181384-5edb-4585-9f9b-652850cda76d", after(flow("Cellulose, then sodium hydroxide, then carbon disulphide, then acid, giving viscose fibre.", "Cellulose + NaOH", "+ CS₂ : xanthate solution", "fine holes into acid : fibre")), { trap: "The xanthate forms only after the alkali step. The first step is just cellulose with NaOH." }),
      ],
      build: [
        ask("Which chain?", "Can a chain with many side branches pack closely?", "No. Branches keep chains apart, so the density is low.", undefined, after(shapesOfChains())),
        idea("By chain structure", undefined, ["Linear: HDPE, PVC, nylon, polyesters.", "Branched: LDPE, glycogen.", "Cross-linked: bakelite, melamine, urea-formaldehyde resins, vulcanised rubber."], shapesOfChains()),
        q("f237429a-f149-49b9-b81c-848e0d85512d", { faster: "LDPE is the branched one. HDPE and PVC are linear, melamine is a net." }),
      ],
      exam: [
        idea("By forces between chains", undefined, ["Elastomer, weakest: rubbers, Buna-S, Buna-N, neoprene.", "Thermoplastic: polythene, PVC, polystyrene, Teflon. Soften and remould.", "Fibre, strong H-bonds or dipole forces: nylons, terylene, PAN.", "Thermosetting: bakelite, urea-formaldehyde, melamine."], holds()),
        q("f769b0f6-3b11-4152-9bc6-4822babc3951", { trap: "“Vulcanized” rubber is cross-linked, but it still stretches back: it is an elastomer, not a fibre.", faster: "Fibres are the nylons, the polyesters and PAN." }),
        q("da13cd63-0343-4a7e-ab12-f5a2584319e2", after(flow("Rubber has coiled chains. A pull straightens them and they coil back when let go.", "at rest: coiled chains", "pull: chains straighten", "let go: they coil back")), { faster: "Every rubber, natural or made, is an elastomer." }),
        q("80be05fa-7380-4424-881b-c66d27750fd4", after(flow("A thermoplastic softens on heating, takes the shape of a mould and hardens on cooling, again and again.", "heat: it softens", "pour into a mould", "cool: hard, and can be heated again"))),
        idea("Homopolymer or copolymer", undefined, ["Homopolymer: one kind of monomer. PVC, PAN, polystyrene, nylon 6.", "Copolymer: two kinds. Buna-S, Buna-N, dacron, PHBV, bakelite.", "Nylon 6,6 also has two monomers."], rows("A homopolymer repeats one unit. A copolymer has two units.", ["one monomer", ["A", "A", "A", "A", "A", "A"]], ["two monomers", ["A", "B", "A", "B", "A", "B"]])),
        q("074e2ad0-61b3-456a-b12a-d0aa264f67ea", { trap: "The one name urea formaldehyde resin hides two monomers: urea and methanal." }),
        challenge("bdb6d928-81a1-48b4-afb1-200fd84e6d33", { trap: "Orlon is PAN, a homopolymer. Neoprene and Teflon are homopolymers too." }),
      ],
      close: [
        wrong("Bakelite and rubber", "A cross-linked polymer is always hard and cannot stretch.", "Vulcanised rubber has a few cross-links and is still an elastomer. Bakelite has very many and is rigid.", vulcanise()),
        recap("Source: natural, semisynthetic, synthetic.", "Chain: linear, branched (LDPE), cross-linked.", "Forces: elastomer, thermoplastic, fibre, thermosetting.", "One monomer: homopolymer. Two: copolymer."),
        ...homework("9ceadb4b-b38d-4693-8cd0-9d5a5a885035", "391d3d54-94e2-4127-802e-c0b29cb81e23", "135adc86-364f-4c3b-b334-19797082aee3", "b546e8b5-1609-4179-811c-ad43d5c72a96", "e6a028a5-50cd-4736-a567-d9b244a644a4", "066c2199-dc02-4cd0-963f-9a8dcedaa28f"),
      ],
    },
    {
      title: "Addition polymers and rubbers",
      goal: "Match addition polymers and rubbers to their monomers, making and uses.",
      recall: [
        ask("Open the bond", r`What happens to the double bond of $\text{CH}_2\text{=CH}_2$ when it forms polythene?`, "It opens to a single bond, and each carbon joins a neighbour.", undefined, after(unit("", "polythene", "CH₂", "CH₂"))),
      ],
      basic: [
        ask("Find the unit", r`Vinyl chloride is $\text{CH}_2\text{=CHCl}$. What is the repeat unit of PVC?`, r`$-\text{CH}_2\text{-CHCl}-$. Nothing is lost.`, undefined, after(unit("Cl", "PVC"))),
        idea("Addition polymerisation", r`n\,\text{CF}_2\text{=CF}_2 \xrightarrow{\text{peroxide}} -(\text{CF}_2\text{-CF}_2)_n-`, ["Monomer has a C=C bond.", "Free radicals start it: peroxide or oxygen.", "No small molecule is lost.", "Also called chain growth."], pairs("Monomer to addition polymer.", ["CF₂=CF₂", "Teflon"], ["CH₂=CH−CN", "PAN (orlon)"], ["CH₂=CH−C₆H₅", "thermocol"])),
        q("a959ff16-3adc-41e4-8ac9-32addcd7b1de", { faster: "Acrylo-nitrile: the nitrile is the −CN group." }),
        q("cba7758c-91c8-46f0-89a1-9ed9c253e330", { trap: "Nylon 6 has one monomer, but it has no C=C bond. Addition needs that bond." }),
        q("09d26f91-9c96-492a-baa4-b97c86db516e", { faster: "Read the group that hangs: −H is polythene, −CN is PAN, −Cl is PVC, four F is Teflon." }, after(unit("Cl", "PVC: pipes, tiles, raincoats"))),
      ],
      build: [
        ask("Two polythenes", "The same monomer gives a soft bag and a hard bucket. How can that be?", "The chains differ: one is branched, one is linear.", undefined, after(shapesOfChains())),
        idea("LDPE and HDPE", undefined, ["LDPE: 1000 to 2000 atm, peroxide or O₂, branched. Bags, films, cable insulation.", "HDPE: 6 to 7 atm, Ziegler-Natta catalyst, linear. Buckets, toys, bottles, pipes.", "The Ziegler-Natta catalyst is triethyl aluminium with titanium tetrachloride."], pairs("High pressure gives low density. Low pressure gives high density.", ["high pressure", "low density"], ["low pressure", "high density"])),
        idea("Household plastics", undefined, ["PVC: water pipes, floor tiles, raincoats.", "PS: disposable cups and plates. PP: drinking straws, microwave trays.", "PET: bottles for cooking oil and drinks.", "HDPE: shampoo bottles, toys. LDPE: bags, irrigation pipes."], pairs("Each household plastic and one article.", ["PS", "cups, plates"], ["PP", "straws"], ["PET", "oil bottles"], ["HDPE", "shampoo bottle"])),
        q("3424e5c6-06b8-4808-81dc-c14c4fcdcfeb", { trap: "If high density sounds like high pressure, statement B looks true and you miss it.", faster: "When a polythene statement gives a pressure, test it first: low density goes with high pressure." }),
      ],
      exam: [
        idea("The rubbers", undefined, ["Natural rubber: isoprene, cis C=C, linear.", "Neoprene: chloroprene alone. Hoses for petrol.", "Buna-S: butadiene + styrene. Buna-N: butadiene + acrylonitrile.", "Uses: Buna-N for shoe soles and belts. Teflon (not a rubber) for oil seals and non-stick pans."], widePairs("Each rubber and its monomers.", ["isoprene", "natural rubber"], ["chloroprene", "neoprene"], ["butadiene + styrene", "Buna-S"], ["butadiene + acrylonitrile", "Buna-N"])),
        q("376ead5e-ae87-4d4d-9df4-c445293e9ba0", { faster: "S is for styrene, N is for nitrile." }),
        idea("Vulcanisation", undefined, ["Heat rubber with sulphur and an accelerator, zinc butyl xanthate.", "Sulphur bridges cross-link the chains.", "Strength and elasticity improve."], vulcanise()),
        q("a1110922-297f-44ac-977e-f3cb24a74825", after(flow("Soft, sticky rubber heated with sulphur becomes cross-linked rubber with higher tensile strength.", "raw rubber: soft and sticky", "heat with sulphur", "higher tensile strength"))),
        q("de7d3e78-68bb-445c-b62b-edd072a21df2", { trap: "Neoprene has one monomer, chloroprene, so it is not a copolymer. MgO in the line does not change that." }),
        challenge("507d1e79-d0e0-409b-86cb-24d21cb7c58c", { faster: "Butadiene with styrene is Buna-S. Natural rubber is from isoprene." }),
      ],
      close: [
        wrong("Pressure and density", "Low pressure gives low density polythene.", "High pressure gives LDPE. Low pressure with Ziegler-Natta gives HDPE.", shapesOfChains()),
        recap("Addition: C=C opens, nothing lost.", "PVC pipes, PAN wool, Teflon non-stick.", "LDPE branched, HDPE linear.", "Vulcanisation: sulphur cross-links."),
        ...homework("1c343df4-393a-449d-9e3a-69d638b735ad", "631914be-5095-49cc-90cb-fd0055c80ea7", "5727c173-f0c9-4380-ad7d-0ae5f5c041e1", "2832a5c2-5888-4e76-816d-f3116d66170c", "d1091bca-212c-4f27-8c75-787789d8c3bf", "775ca43b-8e79-405f-8e22-f3db40697d42"),
      ],
    },
    {
      title: "Condensation polymers",
      goal: "Find the monomers, the link, the making and the use of condensation polymers.",
      recall: [
        ask("Acid meets alcohol", "An acid and an alcohol react. Which link forms, and what leaves?", r`An ester link, $-\text{COO}-$. Water leaves.`, undefined, after(joins("An acid and an alcohol join into an ester and lose water.", "−COOH", "HO−", "−COO−  ester"))),
      ],
      basic: [
        ask("Acid meets amine", r`What forms from $-\text{COOH}$ and $-\text{NH}_2$?`, r`An amide link, $-\text{CO-NH}-$, and water.`, undefined, after(joins("An acid and an amine join into an amide and lose water.", "−COOH", "H₂N−", "−CO−NH−  amide"))),
        idea("Nylons are polyamides", undefined, ["Nylon 6,6: adipic acid + hexamethylenediamine. First they form nylon salt.", "Nylon 6: caprolactam alone, its ring opens.", "Nylon 2-nylon 6: glycine + ε-amino caproic acid. Biodegradable."], joins("Adipic acid and hexamethylenediamine give nylon 6,6 and water.", "adipic acid (6 C)", "diamine (6 C)", "nylon 6,6")),
        q("444024bd-f2b4-424c-9f8e-4d966f5b3246", { trap: "Terephthalic acid with ethylene glycol is dacron. With nylon, the acid is adipic." }),
        q("1174100d-8000-4477-8831-9ea6d129c553", after(opens())),
        q("8b29d7f5-3579-40a5-9c7b-6ea794a51dca", { trap: "Nylon 6 is for tyre cords. Bristles and sutures are nylon 6,6." }),
      ],
      build: [
        idea("Polyesters", undefined, ["Dacron (terylene): ethylene glycol + terephthalic acid (1,4).", "Glyptal: ethylene glycol + phthalic acid (1,2). Paints.", "PHBV: 3-hydroxybutanoic + 3-hydroxypentanoic acid. Biodegradable."], pairs("Ethylene glycol with each acid.", ["1,4 acid", "dacron"], ["1,2 acid", "glyptal"])),
        q("c09fea7a-4bd1-4caf-8c5b-c9c817b1c3f7", { faster: "Only one option is a diol with a diacid." }),
        q("94de5132-1c54-4f41-b02a-dad9b36fbc85", { faster: "Glyptal is a polyester, so look for a diol with a diacid. Only one option has both." }),
        idea("Formaldehyde resins", undefined, ["Bakelite and novolac: phenol + methanal.", "Urea-formaldehyde: urea + methanal. It has −CO−NH−.", "Melamine-formaldehyde: unbreakable dinner plates."], pairs("Methanal with each partner.", ["phenol", "bakelite"], ["urea", "UF resin"], ["melamine", "dinner ware"])),
        q("1a56fc52-5d0c-4007-bead-4ff6802ed5d2", after(joins("Urea and methanal give urea formaldehyde resin.", "urea", "methanal", "−[NH−CO−NH−CH₂]ₙ−"))),
      ],
      exam: [
        idea("Read the link", undefined, ["−CO−NH−: nylons, urea-formaldehyde, polyacrylamide.", "−COO−: dacron, glyptal, PHBV, perspex, polycarbonate.", "Neither: polythene, PVC, Teflon, thermocol, PAN.", "PAN has N, but only as −CN."], pairs("Nitrogen does not always mean amide.", ["PAN: −C≡N", "not an amide"], ["nylon: CO−NH", "amide"])),
        q("f48dd00c-c739-49f5-9cea-8a88e3efbed8", { trap: "Buna-N has nitrogen as −CN, with no C=O beside it." }),
        q("3479d08e-20fd-4035-a69b-2a9fdb6ebbd7", { faster: "Novolac is from phenol and methanal: a resin, not an ester." }),
        q("7f3f1258-520d-4061-b026-07149fa4ed8a", { faster: "Two biodegradable names to keep: PHBV and nylon 2-nylon 6." }),
        challenge("66259cbc-eec1-4c89-9d89-d18e4143ba86", { faster: "Start with glyptal, paints, and perspex, LCD screen. Only one option has both." }),
      ],
      close: [
        wrong("Nylon 6 is addition", "Caprolactam loses nothing, so nylon 6 is an addition polymer.", "It has no C=C. Its ring opens, and it is grouped with condensation polymers.", opens()),
        recap("Nylons: amide. Dacron, glyptal, PHBV: ester.", "Dacron 1,4 acid; glyptal 1,2 acid.", "Bakelite and urea resin: methanal, thermosetting.", "Nylon 6 tyre cords; nylon 6,6 bristles, sutures."),
        ...homework("c377a01b-1439-4c89-b3f6-2bc1eca77739", "e30563b6-1790-4f44-b533-50ac246cc92b", "d7932897-13c9-47c4-88c0-ecbf5d779a7c", "6165402e-2df2-4a3e-8528-450377456820", "c2567137-b19d-44c2-a854-7b483d96d914", "55c93e7f-ae21-4157-837f-9dd52c0d7e6c"),
      ],
    },
  ]
);
