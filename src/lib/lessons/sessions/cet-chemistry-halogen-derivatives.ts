import { propertyBars, reactionBranch, reactionChain } from "../chemistryFigures";
import { figure, line, poly, words } from "../figures";
import { benzene, condensed as chain, ring, scheme, tetrahedral } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** The shared drawing, with plain hyphens in its description. */
const condensed = (...mols: Parameters<typeof chain>) => {
  const p = chain(...mols);
  return { ...p, alt: p.alt.replace(/[\u2013\u2014]/g, "-") };
};

/** One reaction a row: [what goes in, what is on the arrow, what comes out]. */
const roads = (alt: string, ...rows: [string, string, string][]) =>
  figure(
    alt,
    rows.length * 74 + 6,
    rows.flatMap(([from, via, to], i): Shape[] => {
      const y = 44 + i * 74;
      const s = i + 1;
      return [
        words(82, y, from, { bold: true, step: s }),
        line([170, y], [368, y], { ink: 0, step: s }),
        poly([[368, y], [354, y - 7], [354, y + 7]], { fill: 0, step: s }),
        words(266, y - 22, via, { step: s }),
        words(466, y, to, { bold: true, step: s }),
      ];
    }),
  );

/** Rows of plain words, one step each; `mark` rows are bold. */
const list = (alt: string, rows: [string, string][], mark: number[] = []) =>
  figure(
    alt,
    rows.length * 48 + 8,
    rows.flatMap(([name, says], i): Shape[] => {
      const y = 28 + i * 48;
      return [
        words(230, y, name, { side: "end", bold: true, step: i + 1 }),
        line([252, y], [282, y], { ink: mark.includes(i) ? 1 : 0, step: i + 1 }),
        words(304, y, says, { side: "start", step: i + 1, bold: mark.includes(i) }),
      ];
    }),
  );

/** SN2 in three pictures: attack from behind, both bonds half made, the umbrella turned inside out. */
const sn2 = () => {
  const out: Shape[] = [];
  const dash = { dashed: true, step: 2 };
  // before
  out.push(words(30, 90, "OH⁻", { bold: true, step: 1 }), line([58, 90], [88, 90], { ink: 1, step: 1 }), poly([[88, 90], [76, 84], [76, 96]], { fill: 1, step: 1 }));
  out.push(words(112, 90, "C", { step: 1 }), line([126, 90], [146, 90], { step: 1 }), words(166, 90, "Br", { step: 1 }));
  out.push(line([104, 78], [90, 50], { step: 1 }), words(86, 36, "H", { step: 1 }), line([104, 102], [90, 130], { step: 1 }), words(86, 144, "H", { step: 1 }));
  out.push(line([115, 77], [122, 50], { step: 1 }), words(125, 36, "H", { step: 1 }));
  // middle
  out.push(words(236, 90, "HO", { bold: true, step: 2 }), line([256, 90], [282, 90], dash), words(296, 90, "C", { step: 2 }), line([310, 90], [336, 90], dash), words(356, 90, "Br", { step: 2 }));
  out.push(line([296, 76], [296, 50], { step: 2 }), words(296, 36, "H", { step: 2 }), line([290, 103], [278, 130], { step: 2 }), words(274, 144, "H", { step: 2 }));
  out.push(line([303, 103], [315, 130], { step: 2 }), words(319, 144, "H", { step: 2 }));
  // after
  out.push(words(424, 90, "HO", { bold: true, step: 3 }), line([446, 90], [466, 90], { step: 3 }), words(480, 90, "C", { step: 3 }), words(532, 90, "Br⁻", { step: 3 }));
  out.push(line([488, 78], [502, 50], { step: 3 }), words(506, 36, "H", { step: 3 }), line([488, 102], [502, 130], { step: 3 }), words(506, 144, "H", { step: 3 }));
  out.push(line([477, 77], [470, 50], { step: 3 }), words(467, 36, "H", { step: 3 }));
  out.push(words(100, 185, "attack", { step: 1 }), words(296, 185, "five around C", { step: 2 }), words(476, 185, "turned over", { step: 3 }));
  return figure("SN2: OH⁻ attacks from the side away from Br, a state with five groups round C, then the other three groups turn over.", 204, out);
};

/** SN1: a flat carbocation, open on both faces. */
const sn1 = () => {
  const out: Shape[] = [words(70, 110, "R₃C-Br", { bold: true, step: 1 }), line([132, 110], [200, 110], { ink: 0, step: 1 }), poly([[200, 110], [186, 103], [186, 117]], { fill: 0, step: 1 }), words(166, 88, "slow", { step: 1 })];
  out.push(poly([[240, 140], [420, 140], [470, 80], [290, 80]], { step: 2 }), words(355, 110, "C⁺", { bold: true, step: 2 }), words(516, 150, "+ Br⁻", { step: 2 }));
  out.push(line([355, 28], [355, 84], { ink: 1, step: 3 }), poly([[355, 86], [348, 72], [362, 72]], { fill: 1, step: 3 }), words(372, 40, "OH⁻ on top", { side: "start", step: 3 }));
  out.push(line([355, 196], [355, 134], { ink: 1, step: 3 }), poly([[355, 132], [348, 146], [362, 146]], { fill: 1, step: 3 }), words(372, 188, "or below", { side: "start", step: 3 }));
  return figure("SN1: the C-Br bond breaks slowly, leaving a flat carbocation that OH⁻ can attack from either face.", 212, out);
};

/** DDT: two chlorobenzene rings and a CCl₃ group on one CH. */
const ddt = () => {
  const hexagon = (cx: number, cy: number, step: number): Shape[] => {
    const at = Array.from({ length: 6 }, (_, i): [number, number] => [cx + 46 * Math.cos((i * Math.PI) / 3), cy - 46 * Math.sin((i * Math.PI) / 3)]);
    const inner = Array.from({ length: 6 }, (_, i): [number, number] => [cx + 34 * Math.cos((i * Math.PI) / 3), cy - 34 * Math.sin((i * Math.PI) / 3)]);
    return [...at.map((p, i) => line(p, at[(i + 1) % 6], { step })), ...[0, 2, 4].map((i) => line(inner[i], inner[i + 1], { step }))];
  };
  return figure("DDT: one CH carries a CCl₃ group and two benzene rings, each with Cl at the far end.", 196, [
    words(280, 110, "CH", { bold: true, step: 1 }),
    words(280, 36, "CCl₃", { bold: true, step: 1 }),
    line([280, 94], [280, 54], { step: 1 }),
    ...hexagon(164, 110, 2),
    line([210, 110], [258, 110], { step: 2 }),
    line([118, 110], [90, 110], { step: 2 }),
    words(64, 110, "Cl", { bold: true, step: 2 }),
    ...hexagon(396, 110, 3),
    line([302, 110], [350, 110], { step: 3 }),
    line([442, 110], [470, 110], { step: 3 }),
    words(494, 110, "Cl", { bold: true, step: 3 }),
    words(280, 178, "para Cl on both rings", { step: 3 }),
  ]);
};

const allyl = { atoms: ["CH₂", "CH", "CH₂", "X"], bonds: [2, 1, 1] };

/** MHT-CET Halogen Derivatives of Alkanes. From /notes/mht-cet-chemistry and the past papers. */
export const CET_CHEMISTRY_HALOGEN_DERIVATIVES = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Halogen Derivatives of Alkanes", slug: "cet-chemistry-halogen-derivatives" },
  [
    {
      title: "Kinds, chirality and boiling points",
      goal: "Name the kind of halide, spot a chiral carbon, and rank boiling points.",
      recall: [
        ask("Which carbons are flat?", r`In $\text{CH}_2{=}\text{CH}{-}\text{CH}_3$, which carbons are $sp^2$?`, r`The two of the double bond. The $\text{CH}_3$ carbon is $sp^3$.`, undefined, condensed({ atoms: ["CH₂", "CH", "CH₃"], bonds: [2, 1] })),
        ask("Four bonds of carbon", r`What is the shape round an $sp^3$ carbon?`, "Tetrahedral.", undefined, after(tetrahedral({ groups: ["H", "H", "H", "H"] }))),
      ],
      basic: [
        ask("Where does X sit?", r`In $\text{CH}_3{-}\text{CH}{=}\text{CH}{-}\text{X}$, is X on a double bond carbon?`, r`Yes, on an $sp^2$ carbon.`, undefined, condensed({ atoms: ["CH₃", "CH", "CH", "X"], bonds: [1, 2, 1] })),
        idea("Name it by the carbon that holds X", undefined, [r`$sp^3$ carbon: alkyl. Next to C=C: allylic.`, r`$sp^3$ carbon next to a benzene ring: benzylic.`, r`On C=C: vinylic. On the ring: aryl. Both $sp^2$.`, r`On a triple bond carbon ($sp$): haloalkyne.`], condensed({ ...allyl, mark: [3], name: "allylic" }, { atoms: ["CH₃", "CH", "CH", "X"], bonds: [1, 2, 1], mark: [3], name: "vinylic" })),
        q("26d6c585-f2bb-45d2-97b9-cee5a9893026", after(condensed({ ...allyl, mark: [3] })), { trap: r`$\text{CH}_3\text{CH}{=}\text{CHX}$ has a double bond too, but X sits on it: vinylic.` }),
        q("e3ece87d-41a3-4c93-848b-1fd94d73c239", after(condensed({ atoms: ["CH₃", "CH", "CH", "X"], bonds: [1, 2, 1], mark: [3], name: "a haloalkene" })), { trap: "A haloarene also has X on an sp² carbon, but that carbon is in a ring: aryl." }),
        q("3bc9f039-e577-476b-8b28-d787d433afbf", after(benzene({ groups: { 1: "CH₂Br" }, name: "benzylic" }, { groups: { 1: "Br" }, name: "aryl" })), { trap: "Bromobenzene has a ring and Br, but Br is on the ring. Benzylic needs a carbon in between." }),
      ],
      build: [
        ask("All different?", r`In $\text{CH}_3\text{CHBr}\,\text{CH}_2\text{CH}_3$, which carbon holds four different groups?`, r`C2: H, Br, $\text{CH}_3$ and $\text{C}_2\text{H}_5$.`, undefined, after(condensed({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "Br" }, numbers: true, mark: [2] }))),
        idea("Chiral carbon", undefined, ["Four different groups on one carbon: chiral.", "Its mirror image does not fit on it.", "Such a molecule turns plane polarised light.", "Two groups alike: not chiral."], tetrahedral({ groups: ["CH₃", "H", "Br", "C₂H₅"], mirror: true })),
        q("813687a5-29a1-4dca-b6b2-844208b83182", after(condensed({ atoms: ["CH₃", "CH", "CH", "CH₂", "CH₂", "X"], bonds: [1, 2, 1, 1, 1], mark: [5], name: "two carbons from C=C" })), { faster: "Find the C holding X and look one step back. Only one option has no C=C there." }),
        q("245b0d98-1049-4069-bfe5-78db0b1eb8c8", after(condensed({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "Br" }, mark: [2], name: "sec-butyl bromide" })), { faster: "In sec-butyl the Br carbon holds H, Br, CH₃ and C₂H₅: four different." }),
        q("a1ac5478-1521-42d2-8611-1a138a99cc1f", after(condensed({ atoms: ["CH₃", "CH", "CH", "CH₃"], down: { 2: "I" }, up: { 3: "CH₃" }, mark: [2], name: "2-iodo-3-methylbutane" })), { faster: "Check the carbon with I. In the other three it has two like groups, and no other carbon there is chiral." }),
      ],
      exam: [
        ask("Bigger pull", r`$\text{CH}_3\text{Cl}$ or $\text{CH}_3\text{I}$: which has more electrons?`, r`$\text{CH}_3\text{I}$. So its molecules pull each other more.`),
        idea("Boiling points", r`\text{b.p.:}\ \text{RI} > \text{RBr} > \text{RCl} > \text{RF}`, ["Bigger halogen, higher boiling point.", "More Cl or Br atoms, higher boiling point.", "Branching lowers it.", "Bond strength is the other way: C-F is strongest."], propertyBars("boiling point, °C", [["CH₃F", -78], ["CH₃Cl", -24], ["CH₃Br", 4], ["CH₃I", 42]])),
        q("de75ff5b-5b98-4b85-b6d6-bbf6377cc5f7", after(propertyBars("boiling point, °C", [["CH₃Cl", -24], ["CH₃Br", 4], ["CH₂Br₂", 97], ["CHBr₃", 149]])), { trap: "Fluoromethane boils lower still, but it is not in this list." }),
        q("957213b7-5519-41f4-b67f-544e3d1e09a0", after(propertyBars("boiling point, °C", [["CHBr₃", 149], ["CH₂Br₂", 97], ["CH₃Br", 4], ["CH₃Cl", -24]])), { faster: "Decreasing order must start with CHBr₃, the heaviest. Only one option does." }),
        challenge("97fa9ffc-6386-495b-ac81-9f2983090928", after(condensed({ atoms: ["CH₃", "CH", "CH", "CH", "CH₂", "CH₃"], down: { 2: "Cl", 4: "CH₃" }, up: { 3: "CH₃" }, numbers: true, mark: [2, 3, 4] })), { trap: "Do not stop at the Cl carbon. C3 and C4 also hold four different groups." }),
      ],
      close: [
        wrong("Calling any nearby X allylic", r`$\text{CH}_3\text{CH}{=}\text{CH}{-}\text{CH}_2\text{CH}_2\text{X}$ is allylic.`, r`No. Allylic X is on the carbon right next to C=C. Here there is one more carbon.`, condensed({ atoms: ["CH₃", "CH", "CH", "CH₂", "CH₂", "X"], bonds: [1, 2, 1, 1, 1], mark: [4] })),
        recap("Allylic and benzylic: one carbon away, sp³.", "Vinylic and aryl: on the sp² carbon.", "Chiral: four different groups.", "b.p.: RI > RBr > RCl > RF."),
        ...homework("44ea5d6a-1eda-49b9-946f-0ecc4597d56a", "eb58281c-9b63-4e63-98b8-fe84f61c8553", "78e1967c-501b-4337-8f59-c1e3d9038490", "b38624c9-e7cb-437b-85f6-fa6fd029f412", "3d7619b2-1d41-43e7-899a-afbcd4d11cad", "99269fbd-3695-4f09-9a8c-2d74dc7c8e8a"),
      ],
    },
    {
      title: "Making and coupling alkyl halides",
      goal: "Make R-X from alcohols and alkenes, swap one halogen for another, and join with sodium.",
      recall: [
        ask("Which group changes?", r`To turn $\text{C}_2\text{H}_5\text{OH}$ into $\text{C}_2\text{H}_5\text{Cl}$, which group must leave?`, r`OH. Cl takes its place.`, undefined, condensed({ atoms: ["CH₃", "CH₂", "OH"] })),
        ask("Markovnikov", "HBr adds to propene. Which carbon takes the H?", "The one that already has more H. Br goes to the middle carbon.", undefined, after(condensed({ atoms: ["CH₃", "CH", "CH₃"], down: { 2: "Br" }, mark: [2] }))),
      ],
      basic: [
        ask("Two gases", r`$\text{R-OH} + \text{SOCl}_2$ gives R-Cl and two gases. Name them.`, r`$\text{SO}_2$ and HCl. Both leave, so R-Cl is clean.`),
        idea("From an alcohol", r`\text{R-OH} \rightarrow \text{R-X}`, [r`HX. HCl with 1° and 2° needs anhydrous $\text{ZnCl}_2$.`, r`$\text{PCl}_3$ gives $\text{H}_3\text{PO}_3$. $\text{PCl}_5$ gives $\text{POCl}_3$ and HCl.`, r`$\text{SOCl}_2$ gives $\text{SO}_2$ and HCl.`, "From an alkene: add HX by Markovnikov. HBr with peroxide goes the other way."], reactionBranch("R-OH", ["HCl", "ZnCl₂", "R-Cl"], ["PCl₅", "", "R-Cl"], ["SOCl₂", "", "R-Cl"])),
        q("d0e2958f-783f-401e-9248-703658007e84", after(roads("PCl₅ with an alcohol gives R-Cl, HCl and POCl₃.", ["R-OH", "PCl₅", "R-Cl"])), { faster: "POCl₃ in the products means the reagent had five Cl round P." }),
        q("c23cdd14-5cfd-4bbd-be7a-f2985aaa369c", after(reactionChain("propene", ["B₂H₆", "H₂O₂, OH⁻", "propan-1-ol"], ["PCl₅", "", "1-chloro\npropane"])), { trap: "Hydroboration puts OH on the end carbon, so not 2-chloropropane." }),
        q("28160466-9d55-4000-ab00-58305f571d63", after(ring({ size: 6, subs: { 1: ["CH₃", "Br"] }, name: "1-bromo-1-methylcyclohexane" })), { faster: "Only drawing (c) is an alkene. The others are benzene rings, which do not add HBr." }),
      ],
      build: [
        ask("What drives it?", r`NaCl does not dissolve in dry acetone. What does it do in the reaction?`, "It settles out, so the reaction goes forward.", undefined, roads("Sodium iodide in acetone turns R-Cl into R-I.", ["R-Cl", "NaI, acetone", "R-I"])),
        idea("Swap the halogen", undefined, [r`Finkelstein: NaI in dry acetone gives R-I.`, r`Swartz: AgF, $\text{Hg}_2\text{F}_2$, $\text{CoF}_2$ or $\text{SbF}_3$ gives R-F.`, "Only the halogen changes. The chain stays."], roads("Finkelstein makes iodides; Swartz makes fluorides.", ["R-Cl", "NaI", "R-I"], ["R-Br", "AgF", "R-F"])),
        q("282f6585-b21c-441f-ba5d-075f538d94ea", after(roads("Chloroethane to iodoethane.", ["C₂H₅Cl", "NaI, acetone", "C₂H₅I"])), { faster: "Iodide is made here. I for Finkelstein, F for Swartz." }),
        q("4145b080-cc56-4821-bc99-ad686a5d55e0", after(roads("Swartz reaction.", ["R-Cl", "metal fluoride", "R-F"]))),
        q("30fca6e3-d10c-4785-a7e2-b5a04ca973fd", after(scheme("tert-Butyl bromide gives tert-butyl fluoride.", condensed({ atoms: ["CH₃", "C", "CH₃"], up: { 2: "CH₃" }, down: { 2: "Br" } }), { over: "AgF" }, condensed({ atoms: ["CH₃", "C", "CH₃"], up: { 2: "CH₃" }, down: { 2: "F" } }))), { trap: "1-Fluoro-2-methylpropane has F on another carbon. In this swap F takes the place Br had." }),
      ],
      exam: [
        ask("Join two", r`Two molecules of $\text{CH}_3\text{Br}$ react with 2 Na in dry ether. What forms?`, r`Ethane, $\text{CH}_3{-}\text{CH}_3$, and 2 NaBr.`, undefined, after(condensed({ atoms: ["CH₃", "CH₃"], mark: [1, 2] }))),
        idea("Sodium in dry ether", r`2\,\text{R-X} + 2\,\text{Na} \rightarrow \text{R-R} + 2\,\text{NaX}`, ["Wurtz: two alkyl halides give R-R.", "Fittig: two aryl halides give Ar-Ar.", "Wurtz-Fittig: one aryl and one alkyl give Ar-R."], roads("The three sodium coupling reactions.", ["2 R-X", "Wurtz", "R-R"], ["2 Ar-X", "Fittig", "Ar-Ar"], ["Ar-X + R-X", "Wurtz-Fittig", "Ar-R"])),
        q("5d6cf452-d6f1-4cac-a6cf-4de3308b2077", after(scheme("Two chlorobenzene molecules join to biphenyl.", benzene({ groups: { 1: "Cl" } }), "+", benzene({ groups: { 1: "Cl" } }), { over: "Na", under: "ether" }, condensed({ atoms: ["C₆H₅", "C₆H₅"], mark: [1, 2] }))), { faster: "Fittig needs two aryl halides. Look for two C₆H₅Cl." }),
        q("67b41ac2-d9f1-4a89-aaf3-1d55bbb5b6bc", after(list("Count the molecules: two go into one biphenyl.", [["2 C₆H₅Cl + 2 Na", "1 biphenyl"], ["2n C₆H₅Cl + 2n Na", "n biphenyl"]], [1])), { faster: "n moles from 2n moles: two rings joined into one molecule. Only biphenyl has two rings." }),
        challenge("4a10de86-1666-4282-a06f-7f52215473c9", after(list("The three pairs that can join, and what each gives.", [["CH₃ + CH₃", "ethane"], ["CH₃ + C₂H₅", "propane"], ["C₂H₅ + C₂H₅", "butane"]])), { trap: "Three alkanes form, with 2, 3 and 4 carbons. Five carbons cannot come from these halves." }),
      ],
      close: [
        wrong("Swapping the two names", "Swartz makes alkyl iodides.", "Swartz makes fluorides. Finkelstein makes iodides.", roads("Finkelstein gives iodide, Swartz gives fluoride.", ["Finkelstein", "NaI", "R-I"], ["Swartz", "AgF", "R-F"])),
        recap("PCl₅ gives POCl₃ and HCl. SOCl₂ gives SO₂ and HCl.", "NaI in acetone: Finkelstein, iodide.", "Metal fluoride: Swartz, fluoride.", "Na, dry ether: halves join."),
        ...homework("26b0fef4-ad03-4f59-97ad-fb890687797c", "bde8bae4-b8d6-46a9-86b9-300e94d54c75", "75bec231-f60d-4b05-a6e7-44f5efeeefa2", "da0f7096-a190-46db-bbf0-31675385f640", "7790ad08-a31b-44b2-9d62-43d774511587", "e588069d-e542-4b4e-b50d-dfa97a8f0771"),
      ],
    },
    {
      title: "Which reagent gives which product",
      goal: "Pick the product from the reagent: substitution, or elimination to an alkene.",
      recall: [
        ask("Two ends", r`In $\text{CN}^-$, which two atoms have a lone pair to give?`, "Both C and N.", undefined, condensed({ atoms: ["C", "N"], bonds: [3] })),
        ask("Who leaves?", r`$\text{OH}^-$ attacks $\text{C}_2\text{H}_5\text{Br}$. What leaves?`, r`$\text{Br}^-$.`, undefined, condensed({ atoms: ["CH₃", "CH₂", "Br"] })),
      ],
      basic: [
        ask("Water or alcohol", r`In aqueous KOH, what can $\text{OH}^-$ do to R-X?`, "Take the place of X and give an alcohol.", undefined, after(roads("Aqueous KOH gives an alcohol.", ["R-X", "KOH (aq)", "R-OH"]))),
        idea("A new group takes X's place", undefined, [r`Aqueous KOH or NaOH: alcohol.`, r`$\text{R}'\text{ONa}$: ether. $\text{NH}_3$: amine.`, r`$\text{R}'\text{COOAg}$: ester, $\text{R}'\text{COOR}$.`, "This is nucleophilic substitution."], reactionBranch("R-X", ["KOH", "aq", "R-OH"], ["R'ONa", "", "R-O-R'"], ["NH₃", "", "R-NH₂"], ["R'COOAg", "", "R'COOR"])),
        q("b5f149b7-30cc-4c13-8b7d-c50d3cf81747", after(roads("OH⁻ takes the place of Br⁻.", ["C₂H₅Br", "OH⁻", "C₂H₅OH"]))),
        q("434c1cef-1b09-49ae-aa8b-878710de5afe", after(condensed({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "OH" }, mark: [2], name: "butan-2-ol" })), { trap: "Butene is the answer for alcoholic KOH. Here it is aqueous." }),
        q("48ad7296-381d-4104-bd1c-94108d4948a8", after(roads("Silver propanoate gives ethyl propanoate.", ["C₂H₅Br", "C₂H₅COOAg", "C₂H₅COOC₂H₅"])), { faster: "Propanoate is in the ester's name, so silver propanoate supplies it." }),
      ],
      build: [
        ask("Which end is free?", r`In AgCN, C is held to Ag by a covalent bond. Which atom is free to attack?`, "N. So AgCN gives the isocyanide.", undefined, after(condensed({ atoms: ["Ag", "C", "N"], bonds: [1, 3] }))),
        idea("K salts and Ag salts", undefined, [r`KCN: R-CN, a nitrile (C attacks).`, r`AgCN: R-NC, an isocyanide (N attacks).`, r`$\text{KNO}_2$: R-O-N=O, an alkyl nitrite.`, r`$\text{AgNO}_2$: $\text{R-NO}_2$, a nitroalkane.`], roads("Potassium and silver salts give different products.", ["R-X", "KCN", "R-CN"], ["R-X", "AgCN", "R-NC"], ["R-X", "KNO₂", "R-ONO"], ["R-X", "AgNO₂", "R-NO₂"])),
        q("e871e661-3c25-4641-a45d-e0d7cae2c5f4", after(roads("KCN gives a nitrile.", ["R-X", "KCN (alc)", "R-C≡N"])), { faster: "KCN is ionic, so the carbon of CN⁻ attacks. That gives a nitrile." }),
        q("a9e91920-04be-4fdb-a7ac-81bb0acfc451", after(roads("AgCN gives an isocyanide.", ["CH₃CH₂Br", "AgCN", "CH₃CH₂NC"])), { trap: r`$\text{CH}_3\text{CH}_2\text{CN}$ is what KCN gives. Silver turns it round.` }),
        q("9298ba88-ebb9-4dae-b91a-2122e3aa4d50", after(reactionChain("CH₃Br", ["AgNO₂", "", "CH₃NO₂"], ["Sn/HCl", "", "CH₃NH₂"]))),
      ],
      exam: [
        ask("HBr goes away", r`Alcoholic KOH takes HBr out of $\text{C}_2\text{H}_5\text{Br}$. What is left?`, r`Ethene, $\text{CH}_2{=}\text{CH}_2$.`, undefined, after(condensed({ atoms: ["CH₂", "CH₂"], bonds: [2] }))),
        idea("Alcoholic KOH: elimination", r`\text{R}_2\text{CH-CR}_2\text{X} \xrightarrow{\text{alc. KOH}} \text{R}_2\text{C=CR}_2`, ["X leaves from one carbon, H from the next.", "Saytzeff: the alkene with more alkyl groups wins.", r`Ease: $3^\circ > 2^\circ > 1^\circ$.`, "An alkoxide does it too on 2° and 3° halides."], condensed({ atoms: ["CH₃", "C", "CH", "CH₃"], up: { 2: "CH₃" }, bonds: [1, 2, 1], mark: [2, 3], name: "major, from 2-bromo-2-methylbutane" }, { atoms: ["CH₂", "C", "CH₂", "CH₃"], up: { 2: "CH₃" }, bonds: [2, 1, 1], name: "minor" })),
        q("e68649c6-783f-444e-8035-484adbbbff46", after(condensed({ atoms: ["CH₃", "CH", "CH", "CH₃"], bonds: [1, 2, 1], mark: [2, 3], name: "but-2-ene" })), { trap: "But-1-ene forms too, but it has only one alkyl group on C=C." }),
        q("b7a5f2b2-8b35-4dcf-bd21-6aba65a620c0", after(condensed({ atoms: ["CH₃", "CH", "CH₂"], bonds: [1, 2], name: "propene" })), { trap: "An ether looks natural. But ethanol is a product, so ethoxide took an H: elimination." }),
        challenge("7e332c4b-840b-436a-b4d0-0807fff8224b", after(reactionChain("2-bromo\npropane", ["alc. KOH", "heat", "propene"], ["HBr", "no peroxide", "2-bromo\npropane"])), { faster: "Br starts where Markovnikov puts it, so taking HBr out and adding it back returns the start." }),
      ],
      close: [
        wrong("Same KOH, same product", "KOH gives an alcohol from any alkyl halide.", "Aqueous KOH gives the alcohol. Alcoholic KOH gives the alkene.", roads("Aqueous and alcoholic KOH.", ["R-X", "KOH (aq)", "alcohol"], ["R-X", "KOH (alc)", "alkene"])),
        recap("Aqueous KOH substitutes, alcoholic KOH eliminates.", "KCN nitrile, AgCN isocyanide.", "KNO₂ nitrite, AgNO₂ nitro compound.", "Saytzeff: more substituted alkene."),
        ...homework("05ed76dc-562e-4c33-8494-ac40957d0096", "57242d60-73f6-4fed-b4c2-56bf97f54ad7", "cc844fd5-7160-4f0c-a420-ba946f4cfe5b", "cbf12cc4-2634-45d9-bf81-2ee32faeb70a", "8ce449b4-aa8b-4f56-abb6-6ca1b916c6ee", "8397fc3c-ab6c-449b-87ba-effe2a17347f"),
      ],
    },
    {
      title: "SN1 and SN2",
      goal: "Say how each mechanism runs, and which halide is fast or slow in it.",
      recall: [
        ask("Which end is positive?", r`In a C-Br bond, which atom carries $\delta+$?`, "Carbon. A nucleophile attacks it.", undefined, condensed({ atoms: ["C", "Br"] })),
        ask("Steady cation", "Put methyl, 1°, 2° and 3° carbocations in order of stability.", r`$3^\circ > 2^\circ > 1^\circ > $ methyl.`, undefined, after(list("Alkyl groups steady the positive charge.", [["3°", "most stable"], ["2°", "next"], ["1°", "less"], ["methyl", "least"]], [0]))),
      ],
      basic: [
        ask("Easy to reach?", r`To attack from behind Br, which carbon is easier to reach: in $\text{CH}_3\text{Br}$ or $(\text{CH}_3)_3\text{CBr}$?`, r`In $\text{CH}_3\text{Br}$. Only small H atoms stand there.`, undefined, condensed({ atoms: ["CH₃", "Br"] }, { atoms: ["CH₃", "C", "Br"], up: { 2: "CH₃" }, down: { 2: "CH₃" } })),
        idea("SN2: one step", r`\text{rate} = k[\text{R-X}][\text{Nu}^-]`, ["Back side attack. Bonds make and break together.", "One transition state with five groups on C.", "Configuration is inverted.", r`Fast: $\text{CH}_3\text{X} > 1^\circ > 2^\circ > 3^\circ$.`], sn2()),
        q("4ead8f21-7d2f-44b0-adf6-703e57cba1ea", after(list("SN2 has one step and no carbocation; SN1 has a flat carbocation.", [["SN2", "one step, back side"], ["SN1", "flat carbocation"]])), { trap: "A carbocation belongs to SN1. SN2 never stops in the middle." }),
        q("e37b8d70-1611-411a-9735-2473ae922173", after(list("Crowding round the carbon slows SN2.", [["CH₃Br", "3 H, open"], ["C₂H₅Br", "2 H"], ["(CH₃)₂CHBr", "1 H"], ["(CH₃)₃CBr", "no H, shut"]], [0])), { faster: "Br is in all four, so SN2 is fastest on the least crowded carbon: CH₃." }),
        q("c0de8afa-9a28-4805-b00f-8ee94208aeef", after(condensed({ atoms: ["CH₃", "C", "Cl"], up: { 2: "CH₃" }, down: { 2: "CH₃" }, name: "three CH₃ block the back" }))),
      ],
      build: [
        ask("Br leaves first", r`$(\text{CH}_3)_3\text{C-Br}$ loses $\text{Br}^-$ before anything attacks. What is left?`, r`The tert-butyl cation, $(\text{CH}_3)_3\text{C}^+$.`, undefined, after(condensed({ atoms: ["CH₃", "C⁺", "CH₃"], down: { 2: "CH₃" } }))),
        idea("SN1: two steps", r`\text{rate} = k[\text{R-X}]`, ["Slow: C-X breaks and a flat carbocation forms.", "Fast: the nucleophile joins from either face.", "A chiral halide gives a racemic mixture.", r`Fast: $3^\circ > 2^\circ > 1^\circ$. Polar protic solvent helps.`], sn1()),
        q("9026daef-d45c-45cf-8611-11f119783f19", after(list("The more stable the cation, the faster SN1.", [["tert-butyl", "3°"], ["sec-butyl", "2°"], ["isobutyl", "1°"], ["n-butyl", "1°"]], [0]))),
        q("a5c4e710-7585-40a4-b834-3d1dbf10e524", after(propertyBars("C to X bond enthalpy, kJ/mol", [["C-F", 452], ["C-Cl", 351], ["C-Br", 293], ["C-I", 234]])), { faster: "All four are tertiary. So pick the weakest bond, C-I." }),
        q("766df090-3d75-4b30-bf0a-263cee58f238", after(list("A polar protic solvent holds both ions of the slow step.", [["C⁺", "held by the solvent"], ["X⁻", "held by the solvent"]])), { trap: "A stronger nucleophile speeds up SN2. In SN1 it is not in the slow step." }),
      ],
      exam: [
        ask("Half and half", r`A flat carbocation is attacked equally from both faces. What mixture forms from a chiral halide?`, "Equal amounts of both mirror forms: racemic.", undefined, after(tetrahedral({ groups: ["OH", "H", "CH₃", "C₂H₅"], mirror: true }))),
        idea("Two opposite orders", undefined, [r`SN2: less crowded carbon is faster.`, r`SN1: more stable cation is faster.`, r`2° halides can go either way.`, r`Leaving group in both: $\text{I} > \text{Br} > \text{Cl} > \text{F}$.`], list("SN2 and SN1 orders are opposite.", [["SN2", "CH₃ > 1° > 2° > 3°"], ["SN1", "3° > 2° > 1° > CH₃"]])),
        q("b732d69c-ed9e-4b49-84a4-dc35655c12a6", after(list("SN2: one state with five groups on carbon, then inversion.", [["transition state", "five groups on C"], ["product", "inverted"], ["carbocation", "never forms"]], [0])), { faster: "Three options speak of carbocation or racemisation. Those are SN1, so only one is left." }),
        q("35df6f81-51e7-40bf-a89b-482a988dbfe3", after(condensed({ atoms: ["CH₃", "CH", "CH₃"], down: { 2: "Br" }, mark: [2], name: "2° halide" })), { faster: "Either way means the middle case: find the 2° halide." }),
        challenge("4f0351e5-82fc-435d-9dc9-e2fec8d23c2d", after(condensed({ atoms: ["CH₃", "CH₂", "CH", "CH₃"], down: { 3: "Cl" }, mark: [3], name: "2-chlorobutane" })), { trap: "(D) looks like a 3° halide, but its Cl sits on a CH₂. That carbon is not chiral." }),
      ],
      close: [
        wrong("One order for both", r`$3^\circ$ halides react fastest in SN2 too.`, r`No. $3^\circ$ is fastest in SN1 and slowest in SN2.`, list("The two orders are opposite.", [["SN2", "CH₃X fastest"], ["SN1", "3° fastest"]])),
        recap("SN2: one step, back side, inversion.", "SN1: carbocation, racemic mixture.", "SN2 likes methyl, SN1 likes 3°.", "C-I breaks most easily."),
        ...homework("06e7deeb-da0e-4641-902e-9b242787144d", "0d512c7a-df53-4337-ba6b-555fbcdaadfa", "23372d79-7588-45fd-a4ec-3a8c008a2542", "db85902d-3799-414c-bf7e-9085a1a126a9", "a21be1b5-32bb-42f3-8c10-7d5542c005f9", "68c7be2d-3085-4eb2-af93-927af66369d5"),
      ],
    },
    {
      title: "Haloarenes and polyhalogen compounds",
      goal: "Rank chloroarenes, and know the named compounds with many halogens.",
      recall: [
        ask("Flat or not?", r`Is the carbon holding Cl in chlorobenzene $sp^2$ or $sp^3$?`, r`$sp^2$. It is a ring carbon.`, undefined, benzene({ groups: { 1: "Cl" } })),
        ask("Count the Cl", "How many Cl atoms are in chloroform and in carbon tetrachloride?", r`3 in $\text{CHCl}_3$, 4 in $\text{CCl}_4$.`, undefined, after(condensed({ atoms: ["Cl", "CH", "Cl"], down: { 2: "Cl" } }, { atoms: ["Cl", "C", "Cl"], up: { 2: "Cl" }, down: { 2: "Cl" } }))),
      ],
      basic: [
        ask("Slow to change", "Chlorobenzene needs NaOH at 623 K and 300 atm to give phenol. Is its C-Cl bond easy to break?", "No. It is short and strong, with part double bond character.", undefined, roads("Dow process.", ["C₆H₅Cl", "NaOH, 623 K", "C₆H₅O⁻"])),
        idea("Nitro groups help", undefined, [r`$\text{NO}_2$ at ortho or para takes the negative charge.`, r`More such $\text{NO}_2$ groups, faster reaction.`, r`A meta $\text{NO}_2$ hardly helps.`, "Each extra o or p group also eases the conditions."], ring({ aromatic: true, subs: { 1: "Cl" }, positions: true }, { aromatic: true, subs: { 1: "Cl", 2: "NO₂", 4: "NO₂", 6: "NO₂" } })),
        q("29b0ecdd-1cd8-414d-bbcc-08bde24ccffb", after(list("Nitro groups at ortho and para, compound by compound.", [["III", "3 groups, fastest"], ["II", "2 groups"], ["I", "no group, slowest"]], [0])), { faster: "Every NO₂ here is ortho or para, so count them: III has 3, II has 2, I none." }),
        q("199132d1-dde2-4f41-9189-c4e99d3d8b58", after(benzene({ groups: { 1: "Cl", 3: "NO₂" }, name: "meta" })), { trap: "Para nitro helps the reaction. Meta nitro does not, so it is the hard one." }),
        q("8b27d386-9214-4d2c-9e67-696b70a6d50a", after(benzene({ groups: { 1: "Cl", 2: "NO₂" }, name: "ortho" }, { groups: { 1: "Cl", 4: "NO₂" }, name: "para, major" })), { trap: "Para is the major one, but ortho forms too. The product is a mixture." }),
      ],
      build: [
        ask("Left in light", r`Chloroform stands in air and light. Which element from air adds to it?`, "Oxygen. It is oxidised.", undefined, after(roads("Chloroform is oxidised to phosgene.", ["CHCl₃", "O₂, light", "COCl₂"]))),
        idea("Useful and dangerous", undefined, [r`$\text{CHCl}_3$ + air + light: phosgene $\text{COCl}_2$, poison.`, r`So chloroform is kept in dark, full bottles.`, r`Freon-12 is $\text{CCl}_2\text{F}_2$, a refrigerant.`, r`Refrigerant-22, $\text{CHClF}_2$, is made from $\text{CHCl}_3$.`], roads("Two products from chloroform and one from carbon tetrachloride.", ["CHCl₃", "O₂, light", "COCl₂"], ["CHCl₃", "HF, SbCl₅", "CHClF₂"], ["CCl₄", "SbF₃", "CCl₂F₂"])),
        q("fdec14af-e466-43b1-963c-bf6a1a3b1449", after(condensed({ atoms: ["Cl", "C", "Cl"], up: { 2: "=O" }, name: "phosgene" }))),
        q("ba905374-9a46-4ad1-885a-bc8ff6c4c65d", after(condensed({ atoms: ["Cl", "C", "Cl"], up: { 2: "F" }, down: { 2: "F" }, name: "Freon-12" })), { trap: "Chlorodifluoromethane is refrigerant-22, not Freon-12." }),
        q("e620b738-9f93-47e9-9a88-814b524f29e0", after(roads("Chloroform is fluorinated to refrigerant-22.", ["CHCl₃", "HF, SbCl₅", "CHClF₂"])), { faster: "Refrigerant-22 has one H. F only replaces Cl, so start with one H: CHCl₃." }),
      ],
      exam: [
        ask("Moles of atoms", r`In $n$ moles of $\text{H}_2\text{O}$, how many moles of H atoms are there?`, r`$2n$. Multiply by the number in the formula.`),
        idea("War gases and insecticides", undefined, [r`Mustard gas: $(\text{ClCH}_2\text{CH}_2)_2\text{S}$.`, r`Tear gas (chloropicrin): $\text{CCl}_3\text{NO}_2$. Phosgene: $\text{COCl}_2$.`, r`DDT and BHC ($\text{C}_6\text{H}_6\text{Cl}_6$) are insecticides.`, "Lindane (gammexane) is the gamma form of BHC."], scheme("Mustard gas and chloropicrin.", condensed({ atoms: ["Cl", "CH₂", "CH₂", "S", "CH₂", "CH₂", "Cl"], name: "mustard gas" }), condensed({ atoms: ["Cl", "C", "NO₂"], up: { 2: "Cl" }, down: { 2: "Cl" }, name: "tear gas" }))),
        q("cad8f1e2-0c66-4594-b76f-012aef9fb15c", after(condensed({ atoms: ["Cl", "C", "NO₂"], up: { 2: "Cl" }, down: { 2: "Cl" }, mark: [2], name: "CCl₃NO₂" })), { faster: "CCl₃NO₂ has 3 Cl and 1 N: multiply both by n." }),
        q("743087a3-c9a7-40c7-84e6-f3bc3c565acb", after(ddt()), { trap: "Drawing (a) looks close, but its rings have no Cl. DDT has one para Cl on each ring." }),
        challenge("59d9c881-0622-47c1-b52c-fa012eeedc31", after(list("Cl atoms in one molecule.", [["tear gas", "3 Cl"], ["mustard gas", "2 Cl"], ["phosgene", "2 Cl"], ["phosphine", "no Cl"]], [0])), { trap: "Mustard gas has a long chain, but only two Cl, one at each end." }),
      ],
      close: [
        wrong("Meta helps too", "Any nitro group makes chlorobenzene react faster.", "Only ortho and para nitro groups do. A meta group hardly helps.", benzene({ groups: { 1: "Cl", 3: "NO₂" }, positions: true })),
        recap("More o and p nitro, faster substitution.", "Chlorobenzene nitrates at o and p.", "Chloroform in light gives phosgene.", "Freon-12 is CCl₂F₂. Lindane is γ BHC."),
        ...homework("8dff047f-72e6-4e55-bf1e-c7b19dca15bf", "4cff867d-2b5d-4d73-90ab-17a594100f75", "fed8bc51-bb7d-4ead-b3f6-6353b994a014", "b658ccbc-ea83-4b71-ad9b-e3884f1a3488", "f7dece93-3846-4113-be23-bf6dbdedb9d4", "93f4df06-deef-45ce-a20d-004388fbee92"),
      ],
    },
  ]
);
