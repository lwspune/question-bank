import { box, figure, line, words } from "../figures";
import { benzene, carboxylate, condensed as drawCondensed, ring, scheme, tetrahedral, zigzag } from "../moleculeFigures";
import { reactionChain } from "../chemistryFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** Condensed formulas, with a plain hyphen for the bond in the spoken description. */
function condensed(...mols: Parameters<typeof drawCondensed>): FigurePicture {
  const picture = drawCondensed(...mols) as FigurePicture;
  return { ...picture, alt: picture.alt.replaceAll("\u2013", "-") };
}

/** Rows one under the other, highest first: the order of principal groups. */
function ladder(alt: string, rows: string[], markFrom = rows.length): FigurePicture {
  const shapes: Shape[] = rows.flatMap((text, i) => {
    const y = 8 + i * 40;
    return [box(150, y, 260, 32, { fill: i >= markFrom ? 1 : 0, step: i + 1 }), words(280, y + 16, text, { bold: true, step: i + 1 })];
  });
  return figure(alt, rows.length * 40 + 8, shapes, [line([110, 12], [110, rows.length * 40]), words(100, 24, "high", { side: "end" }), words(100, rows.length * 40 - 12, "low", { side: "end" })]);
}

/** MHT-CET Basic Principles of Organic Chemistry. From /notes and the past questions. */
export const CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Basic Principles of Organic Chemistry", slug: "cet-chemistry-basic-principles-of-organic-chemistry" },
  [
    {
      title: "Carbon skeletons and names",
      goal: "Count sp³, sp² and sp carbons, read bond-line formulas, and name compounds and families.",
      recall: [
        ask("Count the bonds", "How many bonds does carbon make? And hydrogen?", "Carbon makes 4, hydrogen makes 1.", undefined, after(condensed({ atoms: ["CH₃", "CH₂", "OH"], name: "ethanol" }))),
        ask("Write the formula", "What is the molecular formula of ethane and of ethene?", r`$\text{C}_2\text{H}_6$ and $\text{C}_2\text{H}_4$.`, undefined, after(condensed({ atoms: ["CH₃", "CH₃"], name: "ethane" }, { atoms: ["CH₂", "CH₂"], bonds: [2], name: "ethene" }))),
      ],
      basic: [
        ask("Which is different?", r`In $\text{CH}_3\text{CH}=\text{CHCH}_3$, which carbons are sp³?`, "The two end CH₃ carbons. The two C=C carbons are sp².", undefined, after(condensed({ atoms: ["CH₃", "CH", "CH", "CH₃"], bonds: [1, 2, 1], mark: [2, 3], name: "but-2-ene" }))),
        idea("Read the bonds", r`4\sigma \Rightarrow sp^3;\quad 3\sigma + 1\pi \Rightarrow sp^2;\quad 2\sigma + 2\pi \Rightarrow sp`, ["Only single bonds: sp³.", "One double bond: sp². One triple bond: sp.", "An iso or neo name marks a branch, not a double bond."], condensed({ atoms: ["CH₃", "CH", "CH", "C", "CH"], bonds: [1, 2, 1, 3], numbers: "reverse", name: "sp³, sp², sp in one chain" })),
        q("df5073c4-b67e-4256-b0b8-e9cea77d0dfe", after(condensed({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "CH₃" }, name: "isopentane" })), { trap: "Iso only means a branch. Isopentane is an alkane, so no carbon in it is sp².", faster: "Any alkane has zero sp² carbons. No drawing is needed." }),
        q("a2d6a128-5fac-49b1-8bac-82b8b3415261", after(condensed({ atoms: ["HO", "CH₂", "CH₂", "CH₂", "CH", "CH", "CH₃"], up: { 5: "CH₃" }, down: { 6: "CH₃" } })), { faster: "No double bond, so every carbon is sp³. Just count the carbons." }),
      ],
      build: [
        idea("Homologous series", r`\text{C}_n\text{H}_{2n+2} \to \text{C}_{n+1}\text{H}_{2n+4}:\ +14\ \text{g mol}^{-1}`, ["Same functional group and same general formula.", "Next member adds one CH₂, that is 14.", "Physical properties change step by step; chemical properties stay alike."], condensed({ atoms: ["CH₃", "CH₃"], name: "C₂, mass 30" }, { atoms: ["CH₃", "CH₂", "CH₃"], name: "C₃, mass 44" })),
        q("ae75b934-82b8-4974-b8c9-1c360ad3bced", after(condensed({ atoms: ["CH₃", "OH"], name: "C₁" }, { atoms: ["CH₃", "CH₂", "OH"], name: "C₂, one CH₂ more" })), { trap: "Ethylene is C₂H₄, two carbons. Members differ by a methylene group, CH₂." }),
        q("5671e4c7-9972-4e52-8800-a452a0448ed1", after(condensed({ atoms: ["CH₃", "CH₂", "CH₂", "COOH"], name: "4 C, given" }, { atoms: ["CH₃", "COOH"], name: "2 C, answer" })), { trap: "Stopping after one CH₂ gives propanoic acid. Second lower means two CH₂ less." }),
        q("e5370585-5963-45bd-9b97-5160e2e7b59c", after(condensed({ atoms: ["CH₃", "C", "CH₃"], up: { 2: "CH₃" }, down: { 2: "CH₃" }, name: "neopentane, C(CH₃)₄" })), { faster: "Neopentane has one carbon in the middle and four around it. Look for four lines meeting at a point." }),
      ],
      exam: [
        idea("Who gets the suffix", undefined, ["Only the highest group becomes the suffix.", "Other groups become prefixes. Double and triple bonds stay as ene and yne.", "Order: COOH, SO₃H, COOR, COCl, CONH₂, CN, CHO, C=O, OH, NH₂, C=C, C≡C."], ladder("Priority of groups, highest at the top", ["COOH", "SO₃H", "COOR, COCl", "CONH₂, CN", "CHO, C=O", "OH, NH₂", "C=C, C≡C"])),
        q("60c81d06-2c25-417f-b2f7-fc1b011adb00", after(ladder("CONH2 above CHO above OH above C triple bond C", ["CONH₂", "CHO", "OH", "C≡C"])), { faster: "The list must start with CONH₂ and end with C≡C. Only one option does both.", trap: "CHO above CONH₂ looks natural, but an amide is an acid derivative and ranks higher." }),
        q("4d873848-ce07-426c-8a96-4c6a9063293d", after(zigzag({ carbons: 6, bonds: { 3: 2 }, subs: { 3: "Br", 4: "CH₃" }, name: "3-bromo-4-methylhex-3-ene" })), { trap: "Both ends give 3 and 4. Then alphabet order decides: bromo takes the lower number.", faster: "Six carbons means hex. Br gets the lower number 3, so only one name is left." }),
        idea("Rings with another atom", undefined, ["A ring with a non-carbon atom is heterocyclic.", "N: pyrrole, pyridine, piperidine.", "O: furan, pyran. S: thiophene."], ring({ size: 5, atoms: { 1: "O" }, double: [2, 4], name: "furan" }, { size: 5, atoms: { 1: "NH" }, double: [2, 4], name: "pyrrole" }, { size: 5, atoms: { 1: "S" }, double: [2, 4], name: "thiophene" })),
        q("e7954c36-8fc9-4a75-b82b-a8211c4bdfdc", after(ring({ size: 6, atoms: { 1: "NH" }, name: "piperidine" }, { size: 6, atoms: { 1: "N" }, aromatic: true, name: "pyridine" }, { size: 6, atoms: { 1: "O" }, double: [2, 5], name: "pyran" })), { trap: "Piperidine is a less familiar name, but it is a ring with NH. Pyran has O, not N." }),
        challenge("76a5cae3-a7bb-4a74-a94c-4622d16e47ed", after(zigzag({ carbons: 7, bonds: { 3: 2 }, subs: { 2: "I", 4: "CH₃", 5: "CH₃" }, name: "2-iodo-4,5-dimethylhept-3-ene" })), { faster: "The ethyl end belongs to the main chain: seven carbons. Only one option says hept." }),
      ],
      close: [
        wrong("Stopping at the drawn chain", "The longest straight line is the parent chain.", "Follow every path. An ethyl branch is often part of the main chain.", zigzag({ carbons: 6, bonds: { 3: 2 }, subs: { 2: "I", 4: "CH₃", 5: "C₂H₅" }, name: "6 in a line, 7 through C₂H₅" })),
        recap("Only single bonds: sp³. Double: sp². Triple: sp.", "Next homologue adds CH₂, mass 14.", "COOH highest; C=C and C≡C lowest.", "O: furan and pyran. S: thiophene. N: pyrrole and pyridine."),
        ...homework("1e697bb8-ec86-4b34-aacb-6fec06251edd", "465bbf5c-9340-4597-b667-14f470cf8325", "39a900e6-b035-404f-8f91-718a858e8a90", "0b6712d4-457a-4b9a-9b95-674ae056766d", "72c58da8-632c-431f-8d8b-9df42db04684", "38ea1210-e304-4d56-baf6-d2448ec67349"),
      ],
    },
    {
      title: "Isomers and chirality",
      goal: "Name the type of isomerism, find chiral carbons and use the properties of enantiomers.",
      recall: [
        ask("Same formula?", r`Write the formula of butan-1-ol and of ethoxyethane.`, r`Both are $\text{C}_4\text{H}_{10}\text{O}$.`, undefined, after(condensed({ atoms: ["CH₃", "CH₂", "CH₂", "CH₂OH"], name: "butan-1-ol" }, { atoms: ["CH₃", "CH₂", "O", "CH₂", "CH₃"], name: "ethoxyethane" }))),
        ask("Mirror hands", "Can your left hand sit exactly on your right hand?", "No. They are mirror images that do not overlap.", undefined, tetrahedral({ groups: ["W", "X", "Y", "Z"], mirror: true })),
      ],
      basic: [
        ask("What changed?", "n-Butane and 2-methylpropane are both C₄H₁₀. How do they differ?", "The carbon chain: one is straight, one is branched.", undefined, after(condensed({ atoms: ["CH₃", "CH₂", "CH₂", "CH₃"], name: "n-butane" }, { atoms: ["CH₃", "CH", "CH₃"], down: { 2: "CH₃" }, name: "2-methylpropane" }))),
        idea("Types of structural isomerism", undefined, ["Chain: a different skeleton. Position: same skeleton, group moved.", "Functional: a different group.", "Metamerism: same group, alkyls shared differently on its two sides.", "Tautomerism: forms that change into each other quickly."], condensed({ atoms: ["CH₃", "O", "CH₂", "CH₂", "CH₃"], name: "methyl, propyl" }, { atoms: ["CH₃", "CH₂", "O", "CH₂", "CH₃"], name: "ethyl, ethyl" })),
        q("4bfb977d-03fe-41ca-a922-2874e9b4d4a4", after(condensed({ atoms: ["CH₃", "CH₂", "CH₂", "CH₂OH"], name: "alcohol" }, { atoms: ["CH₃", "O", "CH₂", "CH₂", "CH₃"], name: "ether" })), { faster: "Functional isomers are in different families. Pick the pair with an alcohol and an ether." }),
        q("eebf474c-ef58-457c-8f4d-ac248198e612", after(condensed({ atoms: ["CH₃", "CH₂", "O", "CH₂", "CH₃"], name: "2 + 2 carbons" }, { atoms: ["CH₃", "O", "CH₂", "CH₂", "CH₃"], name: "1 + 3 carbons" })), { trap: "Ether with alcohol is functional isomerism. Metamers keep the same functional group." }),
        q("3e5894e7-f1ee-4a1e-946b-d7dc879e1e2f", after(scheme("Example: propanone changes into its enol form and back.", condensed({ atoms: ["CH₃", "C", "CH₃"], up: { 2: "=O" }, name: "propanone" }), "⇌", condensed({ atoms: ["CH₂", "C", "CH₃"], bonds: [2, 1], up: { 2: "OH" }, name: "its enol" }))), { trap: "The groups differ, but rapid equilibrium by a shifting H means tautomerism." }),
      ],
      build: [
        ask("Four different?", "In 2-bromobutane, name the four groups on C2.", "H, Br, CH₃ and C₂H₅.", undefined, after(condensed({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "Br" }, mark: [2], name: "2-bromobutane" }))),
        idea("Chiral carbon", r`\text{C}abcd,\quad a \ne b \ne c \ne d`, ["Four different groups make a chiral carbon.", "Two same groups on it: not chiral.", "Compare the whole branch, not only the next atom."], tetrahedral({ groups: ["H", "Br", "CH₃", "C₂H₅"] })),
        q("257f8e3c-2530-4744-b3c3-f1e5aaaeef40", after(condensed({ atoms: ["CH₃", "CH", "CH", "CH₃"], up: { 2: "Br" }, down: { 3: "CH₃" }, mark: [2], name: "2-bromo-3-methylbutane" })), { faster: "Look at the carbon holding Br. Two CH₃ or two C₂H₅ on it: not chiral. One compound is left." }),
        q("358004bb-f2cf-4d8b-b270-5dbe723b5364", after(condensed({ atoms: ["CH₃", "C", "CH₂", "CH₃"], up: { 2: "Cl" }, down: { 2: "CH₃" }, mark: [2], name: "2-chloro-2-methylbutane" })), { trap: "3-Chlorohexane looks balanced, but its two sides are ethyl and propyl, so it is chiral." }),
        q("b3af946b-f87a-4d35-968d-521f6002a224", after(condensed({ atoms: ["CH₃", "CH₂", "CH", "CH", "CH₂", "CH₃"], up: { 3: "Br" }, down: { 4: "Br" }, mark: [3, 4], name: "3,4-dibromohexane" })), { trap: "Counting the two CH₂ carbons too gives 4. A carbon with two H is never chiral." }),
      ],
      exam: [
        idea("Enantiomers", undefined, ["Mirror images that cannot be superimposed.", "Same melting point, density, refractive index and chemistry with ordinary reagents.", "They turn polarised light equally, but in opposite directions.", "A 1:1 mixture is racemic: optically inactive."], tetrahedral({ groups: ["COOH", "H", "OH", "CH₃"], mirror: true })),
        q("0cff1808-b412-487b-9b2a-ea9911d58255", after(tetrahedral({ groups: ["COOH", "H", "OH", "CH₃"], mirror: true })), { faster: "Superimposable mirror images are one and the same molecule. So that statement is false." }),
        q("0a63e874-890a-4359-9c12-3a89766d203f", undefined, { trap: "A wedge formula shows solid and dashed wedges. Plain crossed lines are a Fischer projection." }),
        challenge("3dd4ef20-a017-45ed-900b-0de021425f50", after(condensed({ atoms: ["CH₃", "CH", "CH", "CH", "CH", "CH₃"], up: { 2: "Br", 4: "CH₃" }, down: { 3: "CH₃", 5: "CH₃" }, mark: [2, 3, 4], name: "three chiral carbons" })), { trap: "C5 carries two CH₃ groups, C6 and the methyl on it, so C5 is not chiral." }),
      ],
      close: [
        wrong("Calling the wrong pair metamers", "Dimethyl ether and ethanol are metamers.", "They are functional isomers. Metamers keep the same group, like two ethers.", condensed({ atoms: ["CH₃", "O", "CH₃"], name: "ether" }, { atoms: ["CH₃", "CH₂", "OH"], name: "alcohol" })),
        recap("Different group: functional. Same group, alkyls moved: metamerism.", "Chiral carbon: four different groups.", "Enantiomers: same physical properties, opposite rotation.", "Racemic mixture: optically inactive."),
        ...homework("5953e25e-60c2-4e52-85db-b8f61bb83dc0", "14047a48-57fd-4a77-9ebe-3f656e7c9594", "ce0c5b5c-919d-42be-8b8f-06d5f94187be", "d99b0d4f-81fb-4c59-8c0c-96a74026b899", "09e6044a-9aa0-424f-9152-0be93d3dd674", "a7dbaae3-1439-40a0-af1a-197e4fece4b1"),
      ],
    },
    {
      title: "Electron effects and reactive species",
      goal: "Identify inductive, resonance and hyperconjugation effects, and use them to compare ions and reagents.",
      recall: [
        ask("Which way?", "In a C to Cl bond, which atom pulls the shared electrons?", "Chlorine. It is more electronegative.", undefined, after(condensed({ atoms: ["δ+ CH₃", "Cl δ−"] }))),
        ask("Count alpha H", "How many H are on the carbons next to the + carbon in (CH₃)₃C⁺?", "Nine, three on each CH₃.", undefined, after(condensed({ atoms: ["CH₃", "C⁺", "CH₃"], down: { 2: "CH₃" }, name: "tert-butyl cation" }))),
      ],
      basic: [
        ask("Pushing or pulling", "Does a CH₃ group push electrons to the next carbon, or pull them?", "It pushes: +I effect.", undefined, after(condensed({ atoms: ["CH₃", "CH₂", "Cl"], name: "CH₃ pushes, Cl pulls" }))),
        idea("Inductive effect", undefined, ["Shift of σ electrons along a chain. It is permanent.", "+I: alkyl groups, which release electrons.", "−I: NO₂, CN, COOH, F, Cl, Br, OH and OR."], condensed({ atoms: ["δδδ+ CH₃", "δδ+ CH₂", "δ+ CH₂", "F δ−"], name: "pull fades along the chain" })),
        q("9bccd4fb-c4d8-447f-8500-2dc41f073a08", after(condensed({ atoms: ["CH₃", "CH₂", "Cl"], name: "CH₃ is +I" })), { trap: "COOR, CN and Cl all draw electrons. Here only CH₃, an alkyl group, shows +I." }),
        q("964cdc9d-32cc-48d0-a969-b91554ec443a", after(condensed({ atoms: ["CH₃", "CH₂", "Cl"], name: "σ: inductive" }, { atoms: ["CH₂", "CH", "CH", "CH₂"], bonds: [2, 1, 2], name: "π: resonance" })), { faster: "Inductive is σ, resonance is π. III and IV swap them, so only I and II stay." }),
      ],
      build: [
        idea("Resonance effect", undefined, ["Shift of π electrons or lone pairs through a π system.", "+R gives electrons: NH₂, NHR, OH, OR, Cl.", "−R takes electrons: NO₂, CN, CHO, COR, COOH."], carboxylate("CH₃")),
        q("e6eb9107-7ad3-4c85-bc76-7a7da856cbb8", after(benzene({ groups: { 1: "NHR" }, name: "lone pair on N" })), { trap: "CN, NO₂ and COOR have multiple bonds that pull electrons. They are −R groups." }),
        idea("Hyperconjugation", r`\text{structures} = \text{number of } \alpha\text{-H}`, ["σ electrons of a C to H bond spread into an empty or π orbital.", "More α-H means a more stable cation.", "3° > 2° > 1° > CH₃⁺."], condensed({ atoms: ["CH₃", "CH₂⁺"], name: "ethyl: three α-H" })),
        q("8ec8ab98-d01f-4f23-910f-4e3d3f935035", after(condensed({ atoms: ["CH₃", "CH⁺", "CH₃"], name: "3 H + 3 H = 6" })), { trap: "Counting only one CH₃ gives 3. Both CH₃ groups count, but not the H on the + carbon." }),
      ],
      exam: [
        q("92648fee-0b2e-4136-a8fd-fc308227f61f", after(condensed({ atoms: ["CH₃", "CH⁺", "CH₃"], name: "CH₃ pushes" }, { atoms: ["CF₃", "CH₂⁺"], name: "CF₃ pulls" })), { trap: "CF₃ groups pull electrons and make the cation worse, even though they look big." }),
        idea("Two kinds of reagent", undefined, ["Electrophile: electron poor, takes a pair (BF₃, SO₃, NO⁺).", "Nucleophile: electron rich, gives a pair (H₂O, NH₃, R₂N⁻)."], scheme("An electrophile takes an electron pair from a nucleophile.", condensed({ atoms: ["H₃N:"], name: "gives" }), { over: "pair" }, condensed({ atoms: ["BF₃"], name: "takes" }))),
        q("bc6ab7c8-e403-4d4b-925d-c458efc80b67", after(condensed({ atoms: ["BF₃"], name: "empty orbital" }, { atoms: ["SO₃"], name: "S is δ+" }, { atoms: ["NO⁺"], name: "positive" })), { faster: "One wrong member ruins a series. NH₃, H₂O and R-NH₂ are nucleophiles." }),
        idea("Two named reactions", undefined, ["Grignard reagent R-Mg-X plus CO₂, then dilute HCl, gives R-COOH.", "Clemmensen: Zn-Hg, conc. HCl turns an aldehyde or ketone C=O into CH₂."], reactionChain("CH₃MgBr", ["CO₂", "dry ether", "CH₃COOMgBr"], ["HCl", "dil.", "CH₃COOH"])),
        q("30c662d1-1ac9-4842-b57f-309efc02f8d1", after(reactionChain("CH₃CH₂MgBr", ["dry ice", "", "CH₃CH₂COOMgBr"], ["HCl", "", "CH₃CH₂COOH"])), { trap: "CO₂ adds one carbon: ethyl gives propanoic acid, not ethanoic." }),
        challenge("700d3b3a-ec5d-44b7-a79f-ae3dbd5eca87"),
      ],
      close: [
        wrong("Calling OH a withdrawer", "O is electronegative, so OH only pulls.", "Through σ bonds it is −I. On a π system its lone pair gives electrons: +R wins.", benzene({ groups: { 1: "OH" }, name: "OH donates to the ring" })),
        recap("Inductive: σ electrons. Resonance: π electrons. Hyperconjugation: C to H σ.", "Cations: 3° > 2° > 1° > CH₃⁺.", "Electrophiles are electron poor.", "CO₂ on R-MgX gives an acid with one extra carbon."),
        ...homework("985eb0d1-37b9-452f-a1e7-56dc1f987b1b", "706d3e77-6ed9-48e1-8e71-3384cdd243b1", "ff997d00-da29-411e-abd7-12af2511a100", "93902df2-e314-408e-b0be-1791d665756b", "55b25aa9-fa08-4404-bdb1-c9c776290cf3", "e74f36fd-bae2-4bf9-bf1d-4737b900bff9"),
      ],
    },
  ]
);
