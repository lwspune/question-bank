import { hybrid, reactionBranch, reactionChain } from "../chemistryFigures";
import { alkene, condensed } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import { ask, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Condensed structures, with plain hyphens in the picture's description. */
const chains = (...mols: Parameters<typeof condensed>) => {
  const picture = condensed(...mols);
  return { ...picture, alt: picture.alt.replace(/\u2013/g, "-") };
};
const ethyne = { atoms: ["H", "C", "C", "H"], bonds: [1, 3, 1] };
const diyne = { atoms: ["CH", "C", "CH₂", "C", "C", "CH₃"], bonds: [3, 1, 1, 3, 1], numbers: true };

/** MHT-CET Chemistry, Alkynes. From the past questions and the chapter notes. */
export const CET_CHEMISTRY_ALKYNES = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Alkynes", slug: "cet-chemistry-alkynes" },
  [
    {
      title: "The triple bond and its reactions",
      goal: "Spot sp carbons and haloalkynes, make ethyne, and pick the product of each alkyne reaction.",
      recall: [
        ask("Count the bonds", r`How many σ and π bonds are there in ethyne, $\text{H}{-}\text{C}{\equiv}\text{C}{-}\text{H}$?`, "3 σ bonds and 2 π bonds.", "Two C−H σ bonds. The triple bond is one σ and two π.", after(chains({ ...ethyne, mark: [2, 3], name: "look at the triple bond" }))),
      ],
      basic: [
        q("75a7b927-81d5-47a6-a6a2-d2b35b15d6b9", after(chains({ ...diyne, name: "hexa-1,4-diyne" })), { faster: "The name says diyne and has no ene. So there is no sp² carbon." }),
        idea("Alkynes and sp carbon", r`\mathrm{C_nH_{2n-2}}`, ["An alkyne has a C≡C bond. The formula is for an open chain with one such bond.", "Each triple bonded carbon is sp, a straight line of 180°.", "A carbon with one double bond is sp², with only single bonds sp³."], hybrid("sp", "C")),
        idea("Two names to know", undefined, ["Terminal alkyne: the triple bond is at the end, ≡C−H.", "Haloalkyne: the halogen is on a C of the triple bond.", "A halogen on the next carbon does not count."], chains({ atoms: ["CH", "C", "Cl"], bonds: [3, 1], mark: [3], name: "chloroethyne" }, { atoms: ["CH", "C", "CH₂", "Cl"], bonds: [3, 1, 1], mark: [4], name: "not a haloalkyne" })),
        q("5c806b49-bf20-43ac-847f-99fe41fdc768", { trap: "In CH₃−C≡C−CH₂X the halogen is near the triple bond but sits on an sp³ carbon." }),
      ],
      build: [
        idea("Making ethyne", r`\mathrm{CaC_2 + 2H_2O \rightarrow C_2H_2 + Ca(OH)_2}`, ["Calcium carbide with water gives ethyne.", "A dihalide loses HX with alcoholic KOH.", "The second HX needs the stronger base, NaNH₂."], reactionChain("CaC₂", ["H₂O", "", "HC≡CH"])),
        ask("Lose HBr twice", r`1,2-Dibromoethane is treated with alcoholic KOH, then with $\text{NaNH}_2$. What is formed?`, "Ethyne.", r`First vinyl bromide, $\text{CH}_2{=}\text{CHBr}$. Then one more HBr leaves.`, after(reactionChain("CH₂Br−CH₂Br", ["KOH", "alcohol", "CH₂=CHBr"], ["NaNH₂", "", "HC≡CH"]))),
        idea("The acidic H", undefined, ["H on an sp carbon can leave as H⁺.", "sp has the most s character, so C holds the electrons tightly.", "Acid strength: ethyne > ethene > ethane."], chains({ ...ethyne, mark: [1, 4], name: "both H are acidic" })),
        q("f080cc0a-68a6-476f-8853-5ebd0d5fb132", after(chains({ atoms: ["CH₃", "CH₃"], name: "sp³" }, { atoms: ["CH₂", "CH₂"], bonds: [2], name: "sp²" }, { atoms: ["CH", "CH"], bonds: [3], name: "sp" }))),
        q("484d2880-23f6-4ab0-8bd1-245f44776bc6", after(reactionChain("HC≡CH", ["LiNH₂", "", "HC≡C⁻Li⁺"], ["C₂H₅Br", "", "HC≡C−C₂H₅"])), { trap: "Ethene has two carbons too, but its H is not acidic enough for lithium amide.", faster: "But-1-yne has 4 C and bromoethane gives 2. So A is the 2 carbon alkyne." }),
      ],
      exam: [
        idea("Adding water", r`\mathrm{HC{\equiv}CH + H_2O \xrightarrow{Hg^{2+},\,H_2SO_4} CH_3CHO}`, ["Use 40% H₂SO₄ with 1% HgSO₄.", "An enol forms first and changes to C=O.", "Ethyne gives ethanal.", "In propyne the O goes to the middle carbon."], reactionChain("HC≡CH", ["H₂O", "Hg²⁺, H⁺", "CH₂=CHOH"], ["shift", "", "CH₃CHO"])),
        q("6f332825-1619-4885-a672-eb0f1d77a93c", after(reactionChain("CH₃−C≡CH", ["H₂O", "Hg²⁺, H⁺", "CH₃COCH₃"])), { trap: "Propanal puts the O on the end carbon. OH follows Markovnikov and goes to the middle." }),
        idea("Adding hydrogen", undefined, ["Lindlar catalyst (Pd-C with quinoline): stops at the cis alkene.", "Na in liquid NH₃: stops at the trans alkene.", "Excess H₂ with Ni or Pt: goes on to the alkane."], reactionBranch("alkyne", ["Lindlar", "H₂", "cis alkene"], ["Na, NH₃", "", "trans alkene"], ["Ni", "excess H₂", "alkane"])),
        q("c594999c-7613-4ec7-a7f9-497b22601127", after(alkene({ left: ["CH₃", "H"], right: ["CH₃", "H"], name: "cis-but-2-ene" })), { trap: "Butane needs excess H₂ on Ni or Pt. Lindlar is poisoned so that it stops early." }),
        idea("One carbon more", r`\mathrm{CH_3X \xrightarrow{KCN} CH_3CN \xrightarrow{Na/C_2H_5OH} CH_3CH_2NH_2}`, ["KCN puts CN in place of X.", "The chain grows by one carbon.", "Na in ethanol reduces C≡N to CH₂NH₂."], chains({ atoms: ["CH₃", "C", "N"], bonds: [1, 3], mark: [2], name: "the new carbon is in bold" })),
        q("99bb5f81-3088-4efe-9818-4867c4d79f0b", after(reactionChain("CH₃I", ["KCN", "", "CH₃CN"], ["Na", "C₂H₅OH", "CH₃CH₂NH₂"])), { faster: "Methyl iodide plus one CN carbon means 2 carbons. Only one option has 2." }),
      ],
      close: [
        wrong("Sodium in ammonia for cis", "Na in liquid NH₃ turns but-2-yne into cis-but-2-ene.", "It gives the trans alkene. For cis use Lindlar catalyst, Pd-C with quinoline.", alkene({ left: ["CH₃", "H"], right: ["CH₃", "H"], name: "cis: Lindlar" }, { left: ["CH₃", "H"], right: ["H", "CH₃"], name: "trans: Na, NH₃" })),
        recap("A haloalkyne has X on a triple bonded carbon.", "The ≡C−H is acidic and makes acetylides.", "Water with Hg²⁺: ethyne to ethanal, propyne to propanone.", "Lindlar gives cis, Na in NH₃ gives trans."),
        ...homework("44152afa-e783-4b7f-a056-f3e76a6ac621", "5846b2f9-c7c7-433b-bbf6-896edee31cf2", "384fb714-7202-48a6-a6ed-91e7fc3e4d6c", "c9a36d9c-d664-415e-b0a7-20216cd98834", "59e1c049-d0df-4989-b147-463157598382", "6f1e632a-3fea-4b99-9737-d9771945c216"),
      ],
    },
  ]
);
