import { reactionBranch, reactionChain } from "../chemistryFigures";
import { figure, line, words } from "../figures";
import { benzene, condensed, ring, scheme } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Condensed structures, with plain hyphens in the picture's description. */
const chains = (...mols: Parameters<typeof condensed>) => {
  const picture = condensed(...mols);
  return { ...picture, alt: picture.alt.replace(/\u2013/g, "-") };
};

const plain = (name?: string) => ({ groups: {} as Record<number, string>, name });
const tropone = { size: 7, double: [2, 4, 6], subs: { 1: "=O" }, name: "tropone" };
const pyrrole = { size: 5, atoms: { 1: "NH" }, double: [2, 4], name: "pyrrole" };
const toluene = { groups: { 1: "CH₃" }, name: "toluene" };
const chloro = { groups: { 1: "Cl" }, name: "chlorobenzene" };
const benzaldehyde = { groups: { 1: "CHO" }, name: "benzaldehyde" };
const benzoic = { groups: { 1: "COOH" }, name: "benzoic acid" };
const glyoxal = chains({ atoms: ["CHO", "CHO"], name: "3 glyoxal" });

/** Two starting compounds, one product: toluene from above and benzene from below. */
const twoRoads = figure(
  "Toluene by the Étard reaction and benzene by the Gattermann-Koch reaction both give benzaldehyde.",
  200,
  words(70, 40, "toluene", { bold: true }),
  words(70, 160, "benzene", { bold: true }),
  words(470, 100, "C₆H₅CHO", { bold: true }),
  line([130, 46], [400, 92], { ink: 0, step: 1 }),
  line([389, 83], [400, 92], { ink: 0, step: 1 }),
  line([386, 97], [400, 92], { ink: 0, step: 1 }),
  words(300, 36, "Étard: CrO₂Cl₂", { step: 1 }),
  line([130, 154], [400, 110], { ink: 1, step: 2 }),
  line([386, 105], [400, 110], { ink: 1, step: 2 }),
  line([389, 119], [400, 110], { ink: 1, step: 2 }),
  words(300, 170, "CO, HCl, AlCl₃", { step: 2 })
);

/** MHT-CET Chemistry, Aromatic Compounds. From the past questions and the chapter notes. */
export const CET_CHEMISTRY_AROMATIC_COMPOUNDS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Aromatic Compounds", slug: "cet-chemistry-aromatic-compounds" },
  [
    {
      title: "The ring and what replaces its H",
      goal: "Spot an aromatic compound, pick the reagent for a ring substitution, and place the new group.",
      recall: [
        ask("Benzene", "Write the formula of benzene. How many double bonds do we draw?", r`$\text{C}_6\text{H}_6$, with 3 double bonds.`, undefined, after(benzene(plain("benzene")))),
        ask("Three places", "On a ring with one group, what are positions 2, 3 and 4 called?", "Ortho, meta and para.", undefined, after(benzene({ groups: { 1: "X" }, positions: true }))),
      ],
      basic: [
        q("9d08e2c2-09e0-41e2-b4be-4d3600cde11f", after(benzene(plain("n = 1 gives 6"))), { faster: "Test with benzene, which has 6. With n = 1, only 4n + 2 gives 6." }),
        idea("What makes it aromatic", r`(4n+2)\ \pi\ \text{electrons},\quad n = 0, 1, 2, \ldots`, ["A flat ring, with p orbitals all the way round.", "Benzenoid has a benzene ring: aniline, phenol, naphthalene.", "Non-benzenoid has none: tropone is the one to know.", "N sits in the ring of pyrrole, O in furan, S in thiophene."], ring(tropone, pyrrole)),
        q("22b63e9c-9106-44eb-8bd9-cfbe05872fd5", after(ring({ aromatic: true, subs: { 1: "NH₂" }, name: "aniline" }, tropone)), { trap: "Naphthalene looks different, but it is two benzene rings joined. It is benzenoid." }),
        q("1d3d74e2-f34d-4a55-9c52-9a94ff93f19d", after(ring({ aromatic: "circle", name: "π electrons are shared" })), { trap: "Benzene is drawn with double bonds, yet it does not add Br₂ like ethene. The shared π electrons are stable." }),
      ],
      build: [
        ask("Swap or add?", r`Benzene and $\text{Cl}_2$ with $\text{FeCl}_3$ give $\text{C}_6\text{H}_5\text{Cl}$ and HCl. Was Cl added, or swapped for H?`, "Swapped. This is substitution, and the ring stays aromatic.", undefined, after(scheme("Benzene with chlorine and FeCl₃ gives chlorobenzene.", benzene(plain()), { over: "Cl₂", under: "FeCl₃" }, benzene(chloro)))),
        idea("Reagents for the ring", undefined, [r`Halogen: $\text{X}_2$ with $\text{FeX}_3$ or $\text{AlCl}_3$. Iodine needs $\text{HNO}_3$ too.`, r`Nitro: conc. $\text{HNO}_3$ + conc. $\text{H}_2\text{SO}_4$.`, r`Friedel-Crafts: RCl (alkyl); RCOCl or $(\text{RCO})_2\text{O}$ (acyl); anhydrous $\text{AlCl}_3$.`, r`Making benzene: n-hexane over $\text{V}_2\text{O}_5$ on alumina, heat and pressure.`], reactionBranch("benzene", ["Cl₂", "FeCl₃", "C₆H₅Cl"], ["HNO₃", "H₂SO₄", "C₆H₅NO₂"], ["CH₃Cl", "AlCl₃", "C₆H₅CH₃"], ["CH₃COCl", "AlCl₃", "C₆H₅COCH₃"])),
        q("13e9176f-bd4f-49f5-99a2-b48d6373c0b6", after(scheme("Benzene with an acid chloride and anhydrous AlCl₃ gives a ketone.", benzene(plain()), { over: "CH₃COCl", under: "AlCl₃" }, benzene({ groups: { 1: "COCH₃" } }))), { trap: "FeCl₃ is also a Lewis acid, but the Friedel-Crafts catalyst to name is anhydrous AlCl₃." }),
        q("a7bc9a1f-957c-4601-b2eb-a22cf3a0d7ac", after(reactionChain("RCOCl", ["AlCl₃", "", "R-C⁺=O"], ["benzene", "", "C₆H₅COR"])), { trap: "All four have R−C=O. Take the one with Cl, which AlCl₃ can pull away." }),
        q("3abbe533-4fcd-46e6-9fbf-17c3ca449e47", after(chains({ atoms: ["CH₃", "COCl"], name: "acetyl chloride" }, { atoms: ["CH₃", "CO", "O", "CO", "CH₃"], name: "acetic anhydride" })), { faster: r`$\text{H}_2$/Pt has no acetyl group, so strike every option with (B). Only one option is left.` }),
      ],
      exam: [
        idea("Who directs where", undefined, [r`Ortho and para: OH, $\text{OCH}_3$, $\text{NH}_2$, alkyl, halogens.`, r`Meta: $\text{NO}_2$, CHO, COOH, COR, CN, $\text{SO}_3\text{H}$.`, "Halogens slow the ring, but still send to ortho and para.", "Para is usually the major product."], benzene({ groups: { 1: "Cl" }, positions: true, mark: [2, 4, 6], name: "o and p" })),
        q("97a1f855-1c21-48c3-a4b5-e42cfe877dc4", after(benzene({ groups: { 1: "Cl", 4: "Cl" }, name: "1,4-dichlorobenzene" })), { trap: "Benzene hexachloride is made by adding Cl₂ in UV light, not with FeCl₃." }),
        q("ea1e4728-2454-4f66-bdcf-431c07756ef6", after(reactionBranch("C₆H₅Cl", ["CH₃Cl", "AlCl₃", "2-chlorotoluene"], ["CH₃Cl", "AlCl₃", "4-chlorotoluene"])), { faster: "Both products keep a Cl, so A already had Cl. Only one option does.", trap: "Toluene is tempting for the methyl group, but it has no Cl to give." }),
        q("37a1b6d6-7747-45a8-8928-2fe9fcc5043a", after(benzene({ groups: { 1: "Cl", 2: "COCH₃" }, name: "ortho" }, { groups: { 1: "Cl", 4: "COCH₃" }, name: "para" })), { trap: "Acetyl chloride gives COCH₃, not CH₃ and not a second Cl." }),
        challenge("906a4881-b1b5-469e-a981-48390e3b11cc", after(reactionChain("C₆H₆ + I₂", ["reversible", "", "C₆H₅I + HI"], ["HNO₃", "", "HI removed"]))),
      ],
      close: [
        wrong("Two compounds, one name apart", r`Hexachlorobenzene is $\text{C}_6\text{H}_6\text{Cl}_6$.`, r`Hexachlorobenzene is $\text{C}_6\text{Cl}_6$ (all H swapped). $\text{C}_6\text{H}_6\text{Cl}_6$ is BHC (Cl added).`, benzene({ groups: { 1: "Cl", 2: "Cl", 3: "Cl", 4: "Cl", 5: "Cl", 6: "Cl" }, name: "C₆Cl₆" })),
        recap("Aromatic: flat ring with 4n + 2 π electrons.", "The ring likes substitution, not addition.", "Friedel-Crafts needs anhydrous AlCl₃.", "Cl on the ring sends the next group to o and p."),
        ...homework("e054ddc0-72b6-4bd5-9b69-1d70909c92cb", "56f1f5be-1590-444a-87cc-51707dde3333", "c602dce1-b9d4-4013-a0f4-b669d9ae66f7", "5068fc49-2767-4000-b781-6b63642f0719", "3343d5aa-ab9a-4727-b048-2b050daeec7e", "688d0973-1806-4f31-bf75-e84f9a5d8ab2", "34013415-cff3-41c2-a9e0-b03b975b8a90", "3827e129-26bb-426c-a9ba-8a0892861680", "0aa0475e-cf93-4865-9253-f449d30143e7"),
      ],
    },
    {
      title: "Side chains and other changes",
      goal: "Predict what an oxidiser does to a side chain, make benzaldehyde, and learn the reactions that open the ring or join a group to it.",
      recall: [
        ask("Toluene", "What is toluene? Where is its side chain?", r`Benzene with a $\text{CH}_3$ group. The $\text{CH}_3$ is the side chain.`, undefined, after(benzene(toluene))),
        ask("Two levels", "Oxidise a CH₃ group gently, then strongly. Which two groups do you get?", "CHO first, then COOH.", undefined, after(benzene(benzaldehyde, benzoic))),
      ],
      basic: [
        ask("Long side chain", r`Hot alkaline $\text{KMnO}_4$, then acid, on $\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$. How many side chain carbons are left in the product?`, "Only one, as COOH.", undefined, after(scheme("Ethylbenzene is oxidised to benzoic acid.", benzene({ groups: { 1: "CH₂CH₃" } }), { over: "KMnO₄", under: "OH⁻, H₃O⁺" }, benzene({ groups: { 1: "COOH" } })))),
        idea("Strong oxidisers", r`\text{C}_6\text{H}_5\text{R} \xrightarrow{[\text{O}]} \text{C}_6\text{H}_5\text{COOH}`, [r`Alkaline $\text{KMnO}_4$, then $\text{H}_3\text{O}^+$.`, r`Dilute $\text{HNO}_3$ also oxidises the side chain.`, "The carbon next to the ring must carry an H.", "The whole chain becomes one COOH."], benzene({ groups: { 1: "CH₃" }, name: "toluene" }, { groups: { 1: "CH₂CH₃" }, name: "ethylbenzene" }, benzoic)),
        q("9a16dd3e-e0eb-480d-8705-162f8a6c8ef4", after(benzene({ groups: { 1: "CH₂CH₃" } }, { groups: { 1: "COOH" }, name: "one carbon kept" })), { trap: r`$\text{C}_6\text{H}_5\text{CH}_2\text{COOH}$ keeps both carbons. The chain is cut down to one.`, faster: "One side chain with H next to the ring, strong oxidiser: mark benzoic acid." }),
        q("a23e673b-6535-4da9-9a53-567fa0aab0bc", after(scheme("Cumene is oxidised to benzoic acid.", benzene({ groups: { 1: "CH(CH₃)₂" }, name: "cumene" }), { over: "KMnO₄", under: "KOH, H₃O⁺" }, benzene(benzoic))), { trap: "Cumene makes phenol with air, then acid. KMnO₄ gives the acid instead." }),
      ],
      build: [
        idea("Stopping at the aldehyde", undefined, [r`Étard: toluene + $\text{CrO}_2\text{Cl}_2$ in $\text{CS}_2$, then $\text{H}_3\text{O}^+$.`, r`Gattermann-Koch: benzene + CO + HCl, anhydrous $\text{AlCl}_3$.`, r`Both give benzaldehyde, $\text{C}_6\text{H}_5\text{CHO}$.`, "Étard starts from toluene, Gattermann-Koch from benzene."], twoRoads),
        q("124a38c4-4c0d-4492-88be-ef842915242f", after(scheme("Toluene with chromyl chloride then water gives benzaldehyde.", benzene(toluene), { over: "CrO₂Cl₂", under: "CS₂, H₃O⁺" }, benzene(benzaldehyde))), { trap: "Chromyl chloride has Cl, so benzal chloride looks right. Acid hydrolysis turns the complex into the aldehyde." }),
        q("38225600-b71e-401f-8071-8dfe92b8107d", after(reactionChain("C₆H₆", ["CO, HCl", "AlCl₃", "C₆H₅CHO"])), { trap: r`$\text{CrO}_2\text{Cl}_2$ also gives benzaldehyde, but that is the Étard reaction.` }),
        q("b391109d-adb0-4a1e-9a1e-762b7b49b068", after(scheme("Benzene with carbon monoxide and HCl over AlCl₃ gives benzaldehyde.", benzene(plain()), { over: "CO, HCl", under: "AlCl₃" }, benzene(benzaldehyde))), { faster: "CO brings one carbon and one O, HCl brings the H: you have added CHO." }),
      ],
      exam: [
        idea("When the ring adds", undefined, [r`Excess $\text{O}_3$, then $\text{Zn/H}_2\text{O}$: benzene gives 3 glyoxal.`, r`$3\text{Cl}_2$ in UV light: BHC, $\text{C}_6\text{H}_6\text{Cl}_6$.`, "Gammexane is one isomer of BHC, used as an insecticide."], scheme("Benzene with ozone then zinc and water gives three glyoxal.", benzene(plain()), { over: "O₃", under: "Zn/H₂O" }, glyoxal)),
        q("21a25ee5-74ed-482d-b8ef-07c0a482a0a2", after(glyoxal), { faster: "6 carbons cut at 3 double bonds give three 2 carbon pieces." }),
        q("2e3f5c5e-37e6-492d-8d9a-8ec4e6dff296", after(reactionChain("C₆H₆", ["O₃", "", "triozonide"], ["Zn, H₂O", "", "3 (CHO)₂"])), { trap: r`Added $\text{H}_2\text{O}_2$ would oxidise the aldehyde. Zn is there to destroy $\text{H}_2\text{O}_2$.` }),
        q("33c4aa7a-f094-4f8d-a67b-ab671bece65c", after(scheme("Bromobenzene and bromomethane with sodium give toluene.", benzene({ groups: { 1: "Br" } }), "+", chains({ atoms: ["CH₃", "Br"] }), { over: "Na", under: "dry ether" }, benzene({ groups: { 1: "CH₃" } }))), { trap: "Wurtz joins two alkyl halides, Fittig two aryl. One of each is Wurtz-Fittig." }),
        challenge("d8abb9c7-5b6e-4991-af86-8b44740e3ed9", after(reactionChain("C₆H₅CN", ["C₆H₅MgBr", "", "imine salt"], ["H₃O⁺", "", "C₆H₅COC₆H₅"])), { trap: "The Grignard brings a second ring, so the product is a ketone, not benzaldehyde." }),
      ],
      close: [
        wrong("Keeping the chain", r`Ethylbenzene + $\text{KMnO}_4$ gives $\text{C}_6\text{H}_5\text{CH}_2\text{COOH}$.`, r`It gives $\text{C}_6\text{H}_5\text{COOH}$. Only the carbon on the ring stays.`, benzene({ groups: { 1: "CH₂CH₃" }, name: "2 carbons" }, { groups: { 1: "COOH" }, name: "1 carbon" })),
        recap("Strong oxidiser: if the carbon next to the ring has an H, the side chain becomes COOH.", "Étard and Gattermann-Koch give benzaldehyde.", "Ozone then Zn and water gives glyoxal.", "Aryl halide + alkyl halide + Na: Wurtz-Fittig."),
        ...homework("6f029e9a-f2d5-4f0a-abb8-d6357ce53f01", "42c15fc0-a164-451b-af90-139a2f0d1682", "24b3c0c3-4a37-4e57-afec-3bcaa6fac8c3", "de97147e-474d-4f66-a99b-7b7d22646cbf", "c97444dc-4ccc-4f59-ba36-e1cd775966be", "31ae720c-6295-4aeb-bb1b-282d390d6157", "a356e8c4-12db-46a9-a028-e5c23ca632f8", "7d3fa448-df54-406a-8c43-08023d7566ec", "9a8c86b2-a6ee-408b-98e4-08b484317af2"),
      ],
    },
  ]
);
