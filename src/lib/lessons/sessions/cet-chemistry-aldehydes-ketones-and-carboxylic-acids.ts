import { circle, columns, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

const box = (x: number, y: number, w: number, h: number, look: { fill?: number; step?: number; ink?: number; dashed?: boolean } = {}): Shape =>
  poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], look);
const arrow = (from: Point, to: Point, look: { step?: number; ink?: number } = {}): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const head = (turn: number): Point => [to[0] - 14 * Math.cos(a + turn), to[1] - 14 * Math.sin(a + turn)];
  return [line(from, to, look), line(head(0.5), to, look), line(head(-0.5), to, look)];
};

/** Reactions one under another: [start, reagent over the arrow, product], each row opening in turn. */
function flow(alt: string, ...rows: [string, string, string][]): FigurePicture {
  return figure(
    alt,
    rows.length * 82 + 8,
    rows.flatMap(([from, over, to], i) => {
      const y = i * 82 + 46;
      const look = { step: i };
      return [
        box(6, y - 24, 184, 48, { fill: 0, ...look }),
        words(98, y, from, look),
        ...arrow([196, y], [362, y], { ink: 0, ...look }),
        words(279, y - 24, over, look),
        box(368, y - 24, 186, 48, { fill: 1, ...look }),
        words(461, y, to, look),
      ];
    })
  );
}

/** Families side by side: a heading and what belongs under it. */
function families(alt: string, ...cols: [string, string[]][]): FigurePicture {
  const w = 552 / cols.length;
  const deep = Math.max(...cols.map(([, list]) => list.length));
  return figure(
    alt,
    66 + deep * 38,
    cols.flatMap(([name, list], i) => {
      const x = 4 + i * w;
      const look = { step: i };
      return [
        box(x + 4, 6, w - 8, 44, { fill: i, ...look }),
        words(x + w / 2, 28, name, { bold: true, ...look }),
        ...list.map((item, j) => words(x + w / 2, 76 + j * 38, item, look)),
      ];
    })
  );
}

/** A benzene ring: groups by place (1 at the top, then clockwise), with the numbering shown if asked. */
function ring(alt: string, groups: Record<number, string>, numbered = false, benzene = true): FigurePicture {
  const at = (place: number, radius: number): Point => {
    const a = ((place - 1) * Math.PI) / 3;
    return [280 + radius * Math.sin(a), 160 - radius * Math.cos(a)];
  };
  const places = [1, 2, 3, 4, 5, 6];
  return figure(
    alt,
    320,
    places.map((p) => line(at(p, 82), at(p + 1, 82))),
    benzene ? [circle(280, 160, 46)] : [],
    Object.entries(groups).flatMap(([p, name]) => {
      const place = Number(p);
      const [x, y] = at(place, 124);
      const side = place === 1 || place === 4 ? "middle" : place < 4 ? "start" : "end";
      const bond = name === "O" ? [-6, 6].map((dx) => line([280 + dx, 78], [280 + dx, 52], { ink: 1 })) : [line(at(place, 82), at(place, 108), { ink: 0 })];
      return [...bond, words(x, y, name, { side, bold: true })];
    }),
    numbered ? places.map((p) => words(...at(p, benzene ? 64 : 60), `${p}`, { step: 1 })) : []
  );
}

/** A carbon chain left to right; `bonds` are the joins between neighbours, numbers go underneath. */
function chain(alt: string, atoms: string[], bonds: number[], numbers: string[] = [], says = ""): FigurePicture {
  const gap = 552 / atoms.length;
  const x = (i: number) => 4 + gap * i + gap / 2;
  const half = (i: number) => Math.min(atoms[i].length * 7 + 3, gap / 2 - 6);
  return figure(
    alt,
    says ? 180 : 130,
    atoms.map((a, i) => words(x(i), 50, a, { bold: true })),
    bonds.flatMap((b, i) => {
      const from = x(i) + half(i);
      const to = x(i + 1) - half(i + 1);
      return b === 2 ? [line([from, 45], [to, 45], { ink: 1 }), line([from, 56], [to, 56], { ink: 1 })] : [line([from, 50], [to, 50])];
    }),
    numbers.map((n, i) => words(x(i), 100, n, { step: 1 })),
    says ? [words(280, 150, says, { step: 2 })] : []
  );
}

/** C=O with its two groups and the charges; a nucleophile comes to the carbon if one is named. */
function carbonyl(left: string, right: string, attacker = ""): FigurePicture {
  return figure(
    `a carbonyl group between ${left} and ${right}, the carbon slightly positive, ${attacker ? `${attacker} coming to it` : "with no attacker"}`,
    270,
    [
      words(280, 40, "O  δ−", { bold: true }),
      line([272, 66], [272, 122], { ink: 1 }),
      line([288, 66], [288, 122], { ink: 1 }),
      words(280, 148, "C", { bold: true }),
      words(320, 132, "δ+", { side: "start" }),
      line([262, 162], [196, 204]),
      line([298, 162], [364, 204]),
      words(180, 222, left, { side: "end", bold: true }),
      words(380, 222, right, { side: "start", bold: true }),
      ...(attacker ? [words(70, 120, attacker, { bold: true, step: 1 }), ...arrow([116, 128], [248, 146], { ink: 0, step: 1 })] : []),
    ]
  );
}

/** Values as bars across, to one scale: [name, value, what it says]. */
function levels(alt: string, most: number, rows: [string, number, string][]): FigurePicture {
  return figure(
    alt,
    rows.length * 50 + 10,
    rows.flatMap(([name, value, says], i) => {
      const y = i * 50 + 30;
      const w = (250 * value) / most;
      return [words(200, y, name, { side: "end", step: i }), box(212, y - 15, w, 30, { fill: i % 3, step: i }), words(222 + w, y, says, { side: "start", step: i })];
    })
  );
}

/** Two molecules of acid held by two hydrogen bonds. */
function pair(): FigurePicture {
  return figure(
    "two molecules of a carboxylic acid joined by two hydrogen bonds",
    200,
    [
      words(70, 100, "R − C", { bold: true }),
      words(150, 45, "O", { bold: true }),
      words(150, 155, "O − H", { bold: true }),
      line([102, 84], [138, 56]),
      line([110, 92], [146, 64]),
      line([102, 116], [128, 144]),
      words(490, 100, "C − R", { bold: true }),
      words(410, 45, "H − O", { bold: true }),
      words(410, 155, "O", { bold: true }),
      line([458, 84], [432, 56]),
      line([458, 116], [422, 144]),
      line([450, 108], [414, 136]),
      line([170, 45], [372, 45], { dashed: true, ink: 0, step: 1 }),
      line([190, 155], [390, 155], { dashed: true, ink: 0, step: 1 }),
      words(280, 100, "H bonds", { step: 1 }),
    ]
  );
}

/** The carbon next to C=O, with or without hydrogen, and where each road leads. */
function alphaFork(): FigurePicture {
  return figure(
    "an aldehyde with an alpha hydrogen goes to aldol, one without goes to Cannizzaro",
    230,
    [
      box(170, 8, 220, 48, { fill: 2 }),
      words(280, 32, "H on α carbon?", { bold: true }),
      ...arrow([220, 60], [130, 118], { ink: 0, step: 1 }),
      words(130, 90, "yes", { side: "end", step: 1 }),
      box(20, 124, 220, 90, { fill: 0, step: 1 }),
      words(130, 152, "Aldol", { bold: true, step: 1 }),
      words(130, 188, "dilute NaOH", { step: 1 }),
      ...arrow([340, 60], [430, 118], { ink: 1, step: 2 }),
      words(430, 90, "no", { side: "start", step: 2 }),
      box(320, 124, 220, 90, { fill: 1, step: 2 }),
      words(430, 152, "Cannizzaro", { bold: true, step: 2 }),
      words(430, 188, "conc. NaOH", { step: 2 }),
    ]
  );
}

/** Test tubes with what is seen in each: [name of the test, what you see, how full the colour is]. */
function tubes(alt: string, ...list: [string, string, number][]): FigurePicture {
  const w = 552 / list.length;
  return figure(
    alt,
    250,
    list.flatMap(([name, seen, shade], i) => {
      const x = 4 + w * i + w / 2;
      const look = { step: i };
      return [
        words(x, 24, name, { bold: true, ...look }),
        box(x - 30, 100, 60, 90, { fill: shade, ...look }),
        line([x - 30, 50], [x - 30, 190], look),
        line([x + 30, 50], [x + 30, 190], look),
        words(x, 222, seen, look),
        ...(seen.endsWith("bubbles") && !seen.startsWith("no") ? [[-12, 168, 7], [8, 142, 9], [-6, 118, 6], [12, 80, 8]].map(([dx, y, size]) => circle(x + dx, y, size, { step: i + 1 })) : []),
      ];
    })
  );
}

/** NDA-style chapter for MHT-CET. From /notes/mht-cet chemistry and the past questions. */
export const CET_CHEMISTRY_ALDEHYDES_KETONES_AND_CARBOXYLIC_ACIDS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Aldehydes, Ketones and Carboxylic Acids", slug: "cet-chemistry-aldehydes-ketones-and-carboxylic-acids" },
  [
    {
      title: "Names and physical properties",
      goal: "Spot the family, name the compound, and order boiling points.",
      recall: [
        ask("Which family?", r`Name the group: $-\text{CHO}$, $>\text{C=O}$, $-\text{COOH}$.`, "Aldehyde, ketone, carboxylic acid.", undefined, after(families("the three groups of this chapter", ["CHO", ["aldehyde"]], ["C=O", ["ketone"]], ["COOH", ["acid"]]))),
        ask("Count the carbons", r`How many carbons in $\text{CH}_3\text{CH}_2\text{CHO}$? Its name?`, "Three. Propanal.", "The CHO carbon is counted, and it is carbon 1.", after(chain("propanal, carbons numbered from the CHO end", ["CH₃", "CH₂", "CHO"], [1, 1], ["3", "2", "1"]))),
      ],
      basic: [
        ask("Same or different?", r`In $\text{CH}_3\text{COC}_6\text{H}_5$, are the two groups on C=O the same?`, "No, methyl and phenyl. It is a mixed ketone.", undefined, carbonyl("CH₃", "C₆H₅")),
        idea("Two ways to sort", undefined, ["Simple ketone: both groups the same. Mixed: different.", "Aromatic: C=O or CHO sits on a benzene ring.", "Aliphatic: no benzene ring joined to it."], families("simple and mixed ketones with examples", ["Simple", ["propanone", "benzophenone", "pentan-3-one"]], ["Mixed", ["butanone", "acetophenone", "pentan-2-one"]])),
        q("6865fef8-3917-4658-9607-dc85aae2d7ed", { trap: "Benzophenone and acetone are simple. One simple member spoils the pair." }),
        q("d6231e99-2e11-49b2-829d-d0e56d38e94c", after(ring("benzophenone: a benzene ring carrying a C=O that also holds a phenyl group", { 1: "C=O − C₆H₅" })), { faster: "Phenyl on C=O means aromatic. Two carbon groups mean ketone." }),
        idea("Acids by the number of COOH", undefined, ["Di: oxalic, malonic, succinic, glutaric, adipic, phthalic.", "Tri: citric.", "Valeric and caproic sound much like these, but they are mono acids."], families("acids sorted by the number of COOH groups", ["1 COOH", ["formic", "acetic", "valeric", "benzoic"]], ["2 COOH", ["oxalic", "malonic", "glutaric", "phthalic"]], ["3 COOH", ["citric"]])),
        q("0fb633a5-42fb-4b8a-a007-833debf18e86", { trap: "Valeric ends in the same sound as glutaric, but it has one COOH." }),
      ],
      build: [
        idea("Who is the parent?", r`\text{COOH} > \text{CHO} > \text{C=O} > \text{OH}`, ["The winner gives the ending and the lowest number.", "CHO under COOH is called formyl.", "OH under CHO or COOH is called hydroxy."], ring("3-hydroxybenzoic acid, COOH at place 1 and OH at place 3", { 1: "COOH", 3: "OH" }, true)),
        q("8ccbd94f-b596-4981-8a0d-f511f1f6c800", after(ring("3-hydroxy-5-methylbenzaldehyde numbered from CHO", { 1: "CHO", 3: "OH", 5: "CH₃" }, true)), { trap: "Options ending in phenol make OH the parent. CHO ranks higher.", faster: "Strike both phenol names. Both ways give 3 and 5, so hydroxy, first in the alphabet, gets 3." }),
        q("09f7c65a-4507-4a49-aaff-39c255cc5507", after(ring("5-formyl-2-methylbenzoic acid numbered from COOH", { 1: "COOH", 2: "CH₃", 5: "CHO" }, true)), { faster: "COOH is the parent: keep the two acid names. CHO is formyl, and CH₃ next to COOH is 2." }),
        q("ca87dc69-a13d-4973-b1d1-ba9bbeb3ccd5", after(chain("hexa-2,4-dienoic acid numbered from the COOH end", ["CH₃", "CH", "CH", "CH", "CH", "COOH"], [1, 2, 1, 2, 1], ["6", "5", "4", "3", "2", "1"])), { faster: "Count six carbons: only a hex name can fit. One COOH, so not dioic." }),
      ],
      exam: [
        idea("Boiling point order", r`\text{acid} > \text{alcohol} > \text{ketone} > \text{aldehyde}`, ["Compare molecules of about the same mass.", "Acids pair up by two hydrogen bonds.", "In one family, a longer chain boils higher."], pair()),
        q("6b2c03ba-993b-4505-8ccd-3fb74dc2d91b", after(columns(["acid", [[118, "118 °C"]]], ["alcohol", [[97, "97 °C"]]], ["ketone", [[56, "56 °C"]]], ["aldehyde", [[49, "49 °C"]]])), { faster: "Only one option starts with acid then alcohol." }),
        q("5aba63b6-c094-4251-bc1f-398d470561f3", after(levels("boiling points of the straight chain acids rise with length", 186, [["formic C1", 101, "101 °C"], ["acetic C2", 118, "118 °C"], ["butyric C4", 164, "164 °C"], ["valeric C5", 186, "186 °C"]])), { faster: "Same family: pick the longest chain. Valeric has 5 carbons." }),
        challenge("33ba4d35-cf05-420e-a487-f0a19d5b46ee", after(ring("the cyclohexanone ring: C=O at place 1, Cl at place 2, CH3 at place 4", { 1: "O", 2: "Cl", 4: "CH₃" }, true, false))),
      ],
      close: [
        wrong("Naming from the OH", "There is an OH on the ring, so it is a phenol.", "If CHO or COOH is there, OH is only a hydroxy prefix.", ring("salicylaldehyde: CHO is the parent, OH at place 2", { 1: "CHO", 2: "OH" }, true)),
        recap("COOH beats CHO beats C=O beats OH.", "Valeric is mono, glutaric is di, citric is tri.", "Boiling: acid, alcohol, ketone, aldehyde.", "In one family, a longer chain boils higher."),
        ...homework("0a538c81-eee0-4914-9a8e-e560f88a4816", "6fd24283-dc92-4270-bdcd-38cc15be1a68", "b834d570-16ab-4628-abe1-9a8b3d460f68", "9e329b62-692f-4ef2-925b-6c1b37db5ae2", "598ef193-e273-4797-817b-29e097a30055", "5fe2a59b-ac45-4f50-89c8-54de61dbf28b"),
      ],
    },
    {
      title: "Making aldehydes and ketones",
      goal: "Match each named reaction with its starting compound, reagent and product.",
      recall: [
        ask("Which has H?", "On the C=O carbon, what does an aldehyde have that a ketone does not?", "One H atom.", undefined, after(families("an aldehyde against a ketone", ["Aldehyde", ["R − CHO"]], ["Ketone", ["R − CO − R′"]]))),
        ask("Carbon count", r`How many carbons in $(\text{CH}_3)_2\text{CH}-\text{CN}$?`, "Four. The CN carbon counts.", undefined, after(chain("isopropyl cyanide, four carbons in all", ["(CH₃)₂", "CH", "CN"], [1, 1], ["2 C", "1 C", "1 C"]))),
      ],
      basic: [
        ask("Stop half way", r`An acid chloride $\text{RCOCl}$ is to become $\text{RCHO}$. What must replace Cl?`, "A hydrogen atom.", undefined, after(chain("an acid chloride: the Cl is replaced by H", ["R", "C(=O)", "Cl"], [1, 1], ["", "", "→ H"]))),
        idea("Rosenmund reduction", r`\text{RCOCl} \xrightarrow{\text{H}_2,\ \text{Pd-BaSO}_4} \text{RCHO} + \text{HCl}`, ["Starts from an acid chloride.", "Pd on BaSO₄ is weakened, so it stops at the aldehyde."], flow("Rosenmund reduction of an acid chloride to an aldehyde", ["RCOCl", "H₂, Pd-BaSO₄", "RCHO"])),
        q("19a63e5c-2adb-44c2-91fe-00806269b1fa", after(flow("benzoyl chloride to benzaldehyde", ["C₆H₅COCl", "H₂, Pd-BaSO₄", "C₆H₅CHO"])), { trap: "DIBAL-H also gives aldehydes, but from nitriles and esters." }),
        idea("Stephen reaction", r`\text{RCN} \xrightarrow{\text{SnCl}_2,\ \text{HCl}} \text{imine salt} \xrightarrow{\text{H}_3\text{O}^+} \text{RCHO}`, ["Starts from a nitrile.", "The carbon count stays the same."], flow("Stephen reaction in two steps", ["RCN", "SnCl₂, HCl", "RCH=NH·HCl"], ["RCH=NH·HCl", "H₃O⁺", "RCHO"])),
        q("186a8777-cb38-4b71-b2d3-286e6c95f43c", after(flow("isopropyl cyanide to 2-methylpropanal", ["(CH₃)₂CHCN", "SnCl₂, HCl", "A"], ["A", "H₃O⁺", "(CH₃)₂CHCHO"])), { trap: "Propanal has only three carbons. Isopropyl cyanide has four." }),
      ],
      build: [
        idea("DIBAL-H", r`\text{AlH}(i\text{-Bu})_2`, ["Nitrile or ester goes to aldehyde.", "It leaves C=C double bonds alone.", "Water and acid finish the job."], flow("DIBAL-H turns a nitrile or an ester into an aldehyde", ["R − CN", "DIBAL-H, H₃O⁺", "R − CHO"], ["R − COOR′", "DIBAL-H, H₃O⁺", "R − CHO"])),
        q("3e1bc9d9-0519-4172-98be-3f4df8c9ae00", after(chain("pent-3-enenitrile, numbered from the nitrile carbon", ["CH₃", "CH", "CH", "CH₂", "CN"], [1, 2, 1, 1], ["5", "4", "3", "2", "1"])), { faster: "Pent-3-enal comes from pent-3-enenitrile: same chain, same double bond." }),
        q("27375e7a-1240-400a-9d8d-2bf566761905", after(flow("an ester reduced by DIBAL-H", ["RCOOR′", "DIBAL-H, H₃O⁺", "RCHO + R′OH"])), { trap: "RCH₂OH is what a strong reducer gives. DIBAL-H stops one step early." }),
        idea("Etard reaction", undefined, [r`Toluene with chromyl chloride, $\text{CrO}_2\text{Cl}_2$, in $\text{CS}_2$.`, "A brown chromium complex forms first.", r`$\text{H}_3\text{O}^+$ on it gives benzaldehyde.`], flow("toluene to benzaldehyde by the Etard reaction", ["C₆H₅CH₃", "CrO₂Cl₂, CS₂", "complex"], ["complex", "H₃O⁺", "C₆H₅CHO"])),
        q("c826a67b-0f05-4f06-bc92-bcb66f12a66c", after(ring("the product benzaldehyde", { 1: "CHO" })), { trap: "Chromyl chloride has chlorine, so benzal chloride looks right. A is a chromium complex." }),
      ],
      exam: [
        idea("Two roads to a ketone", undefined, [r`Nitrile $+$ Grignard in dry ether, then $\text{H}_3\text{O}^+$.`, r`Acid chloride $+$ dialkyl cadmium, $\text{R}_2\text{Cd}$.`, r`$\text{R}_2\text{Cd}$ is made from $\text{RMgX}$ and $\text{CdCl}_2$.`], flow("two ways to make a ketone", ["RCN + R′MgX", "then H₃O⁺", "R − CO − R′"], ["2 RCOCl", "R′₂Cd", "2 RCOR′"])),
        q("a0d8b6a1-a2c9-4d80-8f8b-bc8182650987", after(flow("acetonitrile and methyl magnesium chloride give propanone", ["CH₃CN", "CH₃MgCl", "imine salt"], ["imine salt", "H₃O⁺", "CH₃COCH₃"])), { faster: "Join the two groups to a C=O: methyl from CN side and methyl from Mg." }),
        q("16e6c821-8959-420a-b44f-4d58832e5e21", after(flow("methyl magnesium bromide to dimethyl cadmium to propanone", ["2 CH₃MgBr", "CdCl₂", "(CH₃)₂Cd"], ["(CH₃)₂Cd", "2 CH₃COCl", "2 CH₃COCH₃"])), { trap: "Dimethyl cadmium is A. The question asks for B." }),
        challenge("66f9b427-d97e-4521-9337-6fe14dae1ef1", after(flow("excess benzoyl chloride and dimethyl cadmium give acetophenone", ["2 C₆H₅COCl", "(CH₃)₂Cd", "2 C₆H₅COCH₃"])), { trap: "Benzophenone needs phenyl on both sides. Dimethyl cadmium brings only CH₃." }),
      ],
      close: [
        wrong("Mixing the two reducers", "Acid chloride to aldehyde needs DIBAL-H.", "Acid chloride: Rosenmund. Nitrile or ester: DIBAL-H.", families("which reducer takes which compound", ["Rosenmund", ["RCOCl"]], ["Stephen", ["RCN"]], ["DIBAL-H", ["RCN", "RCOOR′"]])),
        recap("Rosenmund: H₂, Pd-BaSO₄ on an acid chloride.", "Stephen: SnCl₂, HCl on a nitrile.", "Etard: chromyl chloride on toluene.", "Ketone: RCN + RMgX, or RCOCl + R₂Cd."),
        ...homework("8133d012-09c4-4f13-9060-839405bffbdd", "054b64e1-300a-49fb-9057-437c1686c396", "da829bcb-40ec-4574-938a-d8bd38ece659", "81f42b07-ee15-4770-a16e-734318e58df1", "76a3e7eb-8b0d-4d41-88af-c365d37d5621", "1649ba9b-2aa4-483b-8706-900831804cc6"),
      ],
    },
    {
      title: "Adding to the C=O",
      goal: "Say who reacts faster, what is formed, and how C=O becomes CH₂.",
      recall: [
        ask("Which end is positive?", "In C=O, which atom carries the small positive charge?", "Carbon. Oxygen pulls the electrons.", undefined, after(carbonyl("R", "R′", "Nu⁻"))),
        ask("Push or pull", "Does an alkyl group push electrons towards the C=O carbon or pull them away?", "Pushes them towards it.", undefined, after(figure(
          "propanone: each methyl group pushes electrons along its bond towards the carbonyl carbon",
          230,
          [words(280, 30, "O", { bold: true }), line([272, 54], [272, 100], { ink: 1 }), line([288, 54], [288, 100], { ink: 1 }), words(280, 124, "C", { bold: true }), words(110, 190, "CH₃", { bold: true }), words(450, 190, "CH₃", { bold: true }), ...arrow([146, 180], [258, 136], { ink: 0, step: 1 }), ...arrow([414, 180], [302, 136], { ink: 0, step: 1 })]
        ))),
      ],
      basic: [
        ask("Who attacks?", r`$\text{CN}^-$ meets the C=O group. Which atom does it join?`, "The carbon, which is slightly positive.", undefined, after(carbonyl("CH₃", "H", "CN⁻"))),
        idea("Nucleophilic addition", r`\text{HCHO} > \text{RCHO} > \text{RCOR}'`, ["The nucleophile attacks the positive carbon.", "More alkyl groups: less positive and more crowded.", "A benzene ring on C=O also slows it."], families("alkyl groups on the C=O carbon of methanal, other aldehydes and ketones", ["HCHO", ["no alkyl", "fastest"]], ["RCHO", ["one alkyl"]], ["RCOR′", ["two alkyl", "slowest"]])),
        q("afafad89-146b-4da7-a9ac-8660c1d23562", after(levels("fewer and smaller groups mean a faster reaction", 4, [["propanal", 4, "fastest"], ["benzaldehyde", 3, ""], ["pentan-3-one", 2, ""], ["acetophenone", 1, "slowest"]])), { faster: "Drop both ketones first. Then the aldehyde without a ring wins." }),
        q("c62d68b3-7063-47ce-be77-726ce2af5c65", carbonyl("CH₃", "CH₃", "Nu⁻"), { trap: "Less steric hindrance in ketone is the wrong way round: ketones are more crowded." }),
      ],
      build: [
        idea("Ammonia derivatives", r`>\text{C=O} + \text{H}_2\text{N-Z} \rightarrow\ >\text{C=N-Z} + \text{H}_2\text{O}`, ["NH₂OH gives an oxime.", "NH₂NH₂ gives a hydrazone.", "NH₂NHCONH₂, semicarbazide, gives a semicarbazone."], families("reagent and product names", ["Reagent", ["NH₂OH", "NH₂NH₂", "NH₂NHC₆H₅", "NH₂NHCONH₂"]], ["Product", ["oxime", "hydrazone", "phenylhydrazone", "semicarbazone"]])),
        q("3f156795-7672-4a14-9296-62f4c3305920", after(flow("a ketone and semicarbazide give a semicarbazone", [">C=O", "NH₂NHCONH₂", "semicarbazone"])), { faster: "Semicarbazone needs a CONH₂ at the end. Only one option has it." }),
        q("b6516ca1-0b99-41c2-80ca-cf734ea0cc4d", after(flow("a ketone and hydrazine give a hydrazone", [">C=O", "NH₂NH₂", ">C=N−NH₂"])), { trap: "Phenyl hydrazone needs a phenyl ring, and NH₂NH₂ has none." }),
        idea("Grignard on a carbonyl", undefined, ["HCHO gives a 1° alcohol: R plus one carbon.", "Any other aldehyde gives a 2° alcohol.", "A ketone gives a 3° alcohol."], flow("the carbonyl compound decides the class of alcohol", ["HCHO", "RMgX, H₃O⁺", "1° alcohol"], ["R′CHO", "RMgX, H₃O⁺", "2° alcohol"], ["R′COR″", "RMgX, H₃O⁺", "3° alcohol"])),
        q("9d821e02-74ec-4542-8711-24ccffdce5b0", { faster: "2° alcohol means an aldehyde that is not methanal." }),
        q("c1de109a-bb55-4861-b2d1-57ef9102aa2b", after(chain("the carbon that was C=O now holds OH, two methyls and an ethyl", ["C₂H₅", "C(CH₃)₂", "OH"], [1, 1])), { faster: "The C=O carbon keeps ethyl and methyl, gains one more methyl and an OH." }),
      ],
      exam: [
        idea("C=O becomes CH₂", undefined, ["Clemmensen: Zn-Hg and conc. HCl (acid).", "Wolff-Kishner: NH₂NH₂, then KOH in glycol, heat (base).", "No carbon is lost."], flow("two reductions of C=O to CH2", [">C=O", "Zn-Hg, HCl", ">CH₂"], [">C=O", "NH₂NH₂", ">C=N−NH₂"], [">C=N−NH₂", "KOH, heat", ">CH₂ + N₂"])),
        q("ca6c472a-a6b4-46cd-9baa-a6e6a26d5e1a", after(flow("Clemmensen reduction", [">C=O", "Zn-Hg, HCl", ">CH₂"]))),
        q("7a776495-af18-4cd1-a773-e1d78b395c73", after(chain("propiophenone keeps all three side chain carbons", ["C₆H₅", "CH₂", "CH₂", "CH₃"], [1, 1, 1], ["", "was C=O", "", ""])), { trap: "Ethyl benzene loses the C=O carbon. Only the oxygen leaves." }),
        challenge("c2cbfa3d-3447-42c3-916a-1e164323a9e5", after(flow("H2 with Ni reduces both groups, LiAlH4 only the CHO", ["C=C, CHO", "H₂, Ni", "P: both"], ["C=C, CHO", "LiAlH₄", "Q: only CHO"])), { faster: "LiAlH₄ spares an isolated C=C and H₂ with Ni does not: only one option has P saturated, Q not." }),
      ],
      close: [
        wrong("Reduction loses a carbon", "Ethyl phenyl ketone gives ethylbenzene.", "C=O becomes CH₂. It gives n-propylbenzene.", ring("n-propylbenzene", { 1: "CH₂CH₂CH₃" })),
        recap("Reactivity: HCHO, then aldehydes, then ketones.", "Oxime, hydrazone, semicarbazone: match the Z group.", "Grignard: HCHO 1°, other aldehyde 2°, ketone 3°.", "Clemmensen is acidic, Wolff-Kishner is basic."),
        ...homework("40181d58-233f-405f-ad19-121abc5d627b", "091fe1a0-c774-422e-9099-371df5e30724", "3e631bc6-faef-4b30-9c13-499d35d5a13f", "4715e59a-89d2-46ee-a7a1-d106f41d6ace", "0ea992de-2b76-4ccb-9b6b-0e8217830bb9", "21ccd93d-16f2-468b-b5f2-5250d3a001dc"),
      ],
    },
    {
      title: "Tests, aldol and Cannizzaro",
      goal: "Pick the right test, and decide between aldol and Cannizzaro.",
      recall: [
        ask("Easy to oxidise?", "Which oxidises easily, an aldehyde or a ketone?", "Aldehyde. It has an H on the C=O carbon.", undefined, after(families("only the aldehyde is oxidised by mild reagents", ["Aldehyde", ["RCHO → acid"]], ["Ketone", ["no change"]]))),
        ask("Alpha hydrogens", r`The carbon next to C=O is $\alpha$. How many $\alpha$ H in $\text{CH}_3\text{CHO}$? In HCHO?`, "Three in ethanal. None in methanal.", undefined, chain("ethanal: the CH3 carbon is next to the CHO", ["CH₃", "CHO"], [1], ["α", ""])),
      ],
      basic: [
        ask("Silver from a solution", "An aldehyde is oxidised. What happens to Ag⁺ in the same tube?", "It gains electrons and becomes silver metal.", undefined, after(flow("the aldehyde is oxidised while silver ions are reduced", ["RCHO", "oxidised", "RCOO⁻"], ["Ag⁺", "reduced", "Ag"]))),
        idea("Tests for an aldehyde", undefined, ["Tollens: ammoniacal AgNO₃, warm. Silver mirror.", "Fehling: red Cu₂O (aliphatic aldehydes).", "Schiff: the magenta or pink colour comes back."], tubes("what is seen in the three aldehyde tests", ["Tollens", "Ag mirror", 2], ["Fehling", "red Cu₂O", 1], ["Schiff", "magenta", 1])),
        q("fd5594ba-089e-4b44-aa1b-44ecad2c4d7e", after(tubes("ethanal gives a silver mirror, ethanol does not", ["ethanal", "mirror", 2], ["ethanol", "none", 3])), { faster: "Of these four only the aldehyde reduces it. Pick the name ending in al." }),
        idea("Iodoform test", r`\text{CH}_3\text{CO}- \xrightarrow{\text{I}_2,\ \text{NaOH}} \text{CHI}_3 + \text{salt of one carbon less}`, ["Needs CH₃CO− or CH₃CH(OH)−, joined to H or C.", "Yellow solid, CHI₃.", "Ethanal passes, propanal fails."], flow("which compounds give the iodoform test", ["CH₃COR", "I₂, NaOH", "CHI₃ + RCOONa"])),
        q("8000fd70-bae6-407b-9ce2-980f8126aa0f", after(families("the CH3CO part decides", ["Yes", ["ethanal", "propanone", "butanone"]], ["No", ["propanal"]])), { faster: "Look for a CH₃ joined straight to the C=O. Propanal has CH₂ there." }),
      ],
      build: [
        idea("Aldol or Cannizzaro?", undefined, [r`For an aldehyde, look at the $\alpha$ carbon first.`, r`$\alpha$ H present: aldol, with dilute alkali.`, r`No $\alpha$ H (HCHO, $\text{C}_6\text{H}_5\text{CHO}$): Cannizzaro.`], alphaFork()),
        q("763d86d5-daea-4eab-acf3-3572e003adc4", after(levels("number of alpha hydrogens", 3, [["methanal", 0, "0"], ["ethanal", 3, "3"], ["propanal", 2, "2"], ["butanal", 2, "2"]])), { faster: "Only methanal has no carbon next to CHO." }),
        idea("Aldol, then water leaves", r`2\,\text{CH}_3\text{CHO} \xrightarrow{\text{OH}^-} \text{CH}_3\text{CH(OH)CH}_2\text{CHO} \xrightarrow{\Delta} \text{CH}_3\text{CH=CHCHO}`, ["The first step is addition.", "Heat removes water and makes C=C.", "Overall: nucleophilic addition, then elimination."], flow("aldol and then dehydration of ethanal", ["2 CH₃CHO", "dil. NaOH", "aldol"], ["aldol", "heat, −H₂O", "but-2-enal"])),
        q("161da994-0fd9-4b2d-8980-4dfab8eac697", after(chain("but-2-enal numbered from the CHO carbon", ["CH₃", "CH", "CH", "CHO"], [1, 2, 1], ["4", "3", "2", "1"])), { trap: "3-Hydroxybutanal is A. Heating gives B, which has no OH." }),
        q("72c41a83-5aa2-436d-904d-73e438ebeafa", after(chain("the product of two propanone molecules after water leaves", ["CH₃", "C(CH₃)", "CH", "CO", "CH₃"], [1, 2, 1, 1], ["5", "4", "3", "2", "1"])), { faster: "Water left, so there is C=C and no OH. Number so that C=O gets 2, not 4." }),
      ],
      exam: [
        idea("Cannizzaro", r`2\,\text{HCHO} \xrightarrow{\text{conc. NaOH}} \text{CH}_3\text{OH} + \text{HCOONa}`, ["One molecule is reduced, one is oxidised.", "This is disproportionation.", "In a crossed reaction with HCHO, HCHO is oxidised."], flow("Cannizzaro: one aldehyde makes both an alcohol and an acid salt", ["HCHO", "gains H", "CH₃OH"], ["HCHO", "gains O", "HCOONa"])),
        q("b56c677d-6d62-4f48-95a8-40cf40c4845d", { trap: "Self redox and disproportionation describe Cannizzaro, not aldol." }),
        q("3f6c9ace-7d91-42c4-aa66-976d7a16b228", after(flow("crossed Cannizzaro of methanal and benzaldehyde", ["HCHO", "oxidised", "HCOOH"], ["C₆H₅CHO", "reduced", "C₆H₅CH₂OH"])), { trap: "Methanol and benzoic acid is the reverse. Here methanal is the one oxidised." }),
        challenge("4067de5d-d607-47f5-b090-d70fa23f41a2", after(families("the two crossed products", ["α from propanal", ["adds to ethanal", "2-methylbut-2-enal"]], ["α from ethanal", ["adds to propanal", "pent-2-enal"]])), { trap: "But-2-enal and 2-methylpent-2-enal are the self products, not the cross ones." }),
      ],
      close: [
        wrong("Haloform for every carbonyl", "Propanal is an aldehyde, so it gives iodoform.", "It needs CH₃CO−. Propanal has CH₃CH₂CO−.", chain("propanal has a CH2 next to the CHO", ["CH₃", "CH₂", "CHO"], [1, 1], ["", "not CH₃", ""])),
        recap("Tollens, Schiff: aldehydes. Fehling: aliphatic ones.", "Iodoform: CH₃CO− or CH₃CH(OH)−.", "Aldehyde with α H: aldol. Without: Cannizzaro.", "Aldol: addition. Cannizzaro: disproportionation."),
        ...homework("5bfd3ac3-c4cb-498e-b36c-abd50cde90d4", "d9befcd6-2f3d-433d-b1c3-07661770acac", "ee0157ca-def7-442a-99de-92e1aac6c5ad", "9201ba8d-672f-46a4-ac52-2b7039a81dd0", "84677cdb-b46b-49cf-b434-80cdf5d0cc7d", "f05b0246-35ff-47bb-b39e-78754280c8f4"),
      ],
    },
    {
      title: "Carboxylic acids",
      goal: "Make acids, change them into derivatives, and compare their strength.",
      recall: [
        ask("Fizz test", r`What does an acid do with $\text{NaHCO}_3$?`, r`Brisk bubbles of $\text{CO}_2$.`, undefined, after(tubes("an acid fizzes with sodium hydrogen carbonate, an aldehyde does not", ["acid", "CO₂ bubbles", 0], ["aldehyde", "no bubbles", 3]))),
        ask("Grignard adds", r`In $\text{CH}_3\text{MgBr}$, which part attacks a positive carbon?`, r`The $\text{CH}_3$ part. It is carbon rich in electrons.`, undefined, after(chain("in methyl magnesium bromide the carbon is slightly negative", ["CH₃", "MgBr"], [1], ["δ−", "δ+"]))),
      ],
      basic: [
        ask("One more carbon", r`$\text{CH}_3\text{MgBr}$ adds to $\text{CO}_2$, then acid. How many carbons in the acid?`, "Two: ethanoic acid.", undefined, after(chain("one carbon from methyl, one from carbon dioxide", ["CH₃", "COOH"], [1], ["from CH₃MgBr", "from CO₂"]))),
        idea("Making an acid", r`\text{RMgX} \xrightarrow{\text{(i) dry ice}\ \ \text{(ii) H}_3\text{O}^+} \text{RCOOH}`, [r`$\text{CO}_2$ brings one more carbon.`, r`Alkyl benzene (H on the first side carbon), alkaline $\text{KMnO}_4$, then acid: benzoic acid.`, r`Cyclohexene with $\text{KMnO}_4$, dil. $\text{H}_2\text{SO}_4$: adipic acid.`], flow("three ways to make an acid", ["R − MgX", "CO₂, H₃O⁺", "R − COOH"], ["C₆H₅ − R", "alk. KMnO₄", "C₆H₅COOH"], ["cyclohexene", "KMnO₄, H⁺", "adipic acid"])),
        q("06fa1a03-0f5b-490c-a121-21ffb925690c", after(chain("2-methylpropanoic acid: the COOH carbon came from CO2", ["(CH₃)₂", "CH", "COOH"], [1, 1], ["", "", "from CO₂"])), { trap: "Propanoic acid forgets the carbon that CO₂ brings." }),
        q("36ed9307-366f-4648-8351-c28f517d5a30", after(flow("ethylbenzene is oxidised to benzoic acid, the whole side chain cut down to COOH", ["C₆H₅CH₂CH₃", "alk. KMnO₄", "C₆H₅COOH"])), { faster: "Any side chain on benzene with a benzylic H ends as one COOH." }),
        q("1b4e61db-d7a7-44d1-afd6-20e7f05fbd46", after(flow("the ring of cyclohexene opens into a six carbon diacid", ["cyclohexene", "KMnO₄, H⁺", "adipic acid"])), { faster: "Adipic acid has two COOH on one chain of six. Of these, only the ring gives both ends in one molecule." }),
      ],
      build: [
        idea("Derivatives and back", undefined, [r`$\text{PCl}_5$ gives acid chloride, $\text{POCl}_3$ and $\text{HCl}$.`, "Water turns an acid chloride or anhydride back to acid.", "NaOH on an ester gives the salt. Then HCl frees the acid."], flow("acid to acid chloride and back, ester to acid", ["RCOOH", "PCl₅", "RCOCl"], ["RCOCl", "H₂O", "RCOOH"], ["RCOOR′", "NaOH", "RCOONa"])),
        q("f061f30d-704d-4001-adf6-0ca23e013cc5", after(flow("benzoic acid with PCl5", ["C₆H₅COOH", "PCl₅", "C₆H₅COCl"])), { trap: "SOCl₂ also gives the chloride, but its by-products are SO₂ and HCl." }),
        q("39d2ae59-cbf6-499c-8f33-e4cde5685319", after(flow("acetic anhydride and water give two molecules of acetic acid", ["(CH₃CO)₂O", "H₂O", "2 CH₃COOH"]))),
        q("5747b570-adbd-4a5d-a6c8-0ca9296350cb", after(flow("saponification and then acid", ["C₂H₅COOCH₃", "dil. NaOH", "C₂H₅COONa"], ["C₂H₅COONa", "conc. HCl", "C₂H₅COOH"])), { trap: "Sodium propanoate is A. The acid in step two gives B." }),
      ],
      exam: [
        idea("How strong is the acid?", undefined, ["Stronger acid: larger Ka, smaller pKa.", "Halogen pulls electrons: stronger. F > Cl > Br > I.", "Alkyl group pushes electrons: weaker."], levels("pKa falls as the acid gets stronger", 5, [["F−CH₂COOH", 2.6, "pKa 2.6"], ["Cl−CH₂COOH", 2.9, "2.9"], ["HCOOH", 3.75, "3.8"], ["CH₃COOH", 4.76, "4.8"]])),
        q("71311cc4-8b53-4b13-9453-28ae903cfef3", after(levels("pKa of the four acids, the largest is the weakest", 6, [["(CH₃)₂CHCOOH", 4.84, "pKa 4.84"], ["CH₃COOH", 4.76, "4.76"], ["Cl−CH₂COOH", 2.9, "2.9"], ["Cl₃CCOOH", 0.65, "0.7"]])), { faster: "Weakest: most alkyl push and no halogen." }),
        q("b8331c4c-4249-405f-90da-737b03a239ae", after(ring("p-bromobenzoic acid: Br pulls electrons from the ring", { 1: "COOH", 4: "Br" })), { trap: "OCH₃ and NH₂ give electrons to the ring, so those acids are weaker." }),
        q("e645d2c4-30aa-4f15-8649-041173704806", after(flow("LiAlH4 reduces an acid to a primary alcohol", ["RCOOH", "LiAlH₄, H₃O⁺", "RCH₂OH"])), { trap: "H₂ with Ni or Pd does not reduce a COOH group." }),
        challenge("fd7b9c8e-1fa4-4fb0-9a9d-c140ffa532d9", after(flow("an ester is made and then split by hydrogen", ["RCOOH + R′OH", "H⁺", "RCOOR′"], ["RCOOR′", "H₂, Ni", "RCH₂OH, R′OH"]))),
      ],
      close: [
        wrong("Stopping at the salt", "Methyl propanoate with NaOH, then HCl, gives sodium propanoate.", "HCl gives the salt its H. The answer is propanoic acid.", flow("the salt turns into the acid", ["RCOONa", "HCl", "RCOOH"])),
        recap("Grignard + CO₂: one carbon more.", "PCl₅ by-products: POCl₃ and HCl.", "Halogen strengthens, alkyl weakens.", "LiAlH₄ takes COOH to CH₂OH."),
        ...homework("779ef413-29bc-46f8-a613-2709c7c9fecb", "3af53697-c7af-4074-94c2-1d5ec28fe67e", "eebe4107-b9bc-4bff-8f05-1a5c1a435696", "5567407b-96a7-4f54-8147-156d895f8f49", "a144b13c-e25f-46fc-8acb-e55ca41c7775", "851874b1-bad7-4a77-bf10-2b567f360f59"),
      ],
    },
  ]
);
