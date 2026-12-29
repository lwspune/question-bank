import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AL_ETHERS_NOTE: SubtopicNote = {
  subtopicName: "Ethers",
  title: "Ethers",
  oneLineDefinition:
    "Making ethers by the Williamson method and cutting them with HI.",
  whyItMatters:
    "4 questions, none from KEAM Pharmacy, two from 2026. Use a primary halide.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecal-williamson",
      name: "Williamson synthesis",
      intuition:
        "An alkoxide pushes a halide out from behind. If the halide is crowded, the alkoxide acts as a base and an alkene forms.",
      definition:
        "- \\(\\mathrm{RONa}+\\mathrm{R'X}\\rightarrow \\mathrm{ROR'}+\\mathrm{NaX}\\), an SN2 reaction.\n" +
        "- The halide should be **primary**. The branched group should be in the alkoxide.\n" +
        "- Tertiary halide: only the alkene.\n" +
        "- Aryl halides do not react, so use phenoxide with an alkyl halide.\n" +
        "- Works for symmetrical and unsymmetrical ethers.",
      formula: {
        label: "Williamson",
        latex: "RO^-+R'{-}X\\rightarrow R{-}O{-}R'+X^-",
      },
      authoredExample: {
        prompt: "How would you make tert-butyl methyl ether?",
        steps: [
          "The methyl group must come from the halide.",
        ],
        answer: "Sodium tert-butoxide with \\(\\mathrm{CH_3Br}\\)",
      },
      selfCheckExample: {
        prompt: "What forms from sodium methoxide and tert-butyl bromide?",
        steps: [
          "Elimination in place of substitution.",
        ],
        answer: "2-methylpropene",
      },
      practiceSet: [
        { prompt: "Mechanism?", answer: "SN2" },
        { prompt: "Halides for ethyl phenyl ether: bromobenzene or bromoethane?", answer: "bromoethane" },
        { prompt: "Best class of halide?", answer: "primary" },
        { prompt: "Sodium ethoxide and methyl iodide give?", answer: "methoxyethane" },
      ],
      pyqExampleId: "b87c3de6-a630-4d8d-a94c-c89ca2a9eb3e",
      traps: [
        {
          title: "Secondary and tertiary halides",
          body: "They give alkenes, not better yields. This is the false statement in the list.",
        },
        {
          title: "Naming the ether",
          body: "Number the longer chain from the end that gives the alkoxy group the lower number, and list ethoxy before methyl.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-cleave",
      name: "Cleavage by HI",
      intuition:
        "Acid puts a proton on the oxygen. Iodide then attacks the carbon that is easier to reach.",
      definition:
        "- Two primary or secondary groups: iodide goes to the **smaller** group, the larger one becomes the alcohol.\n" +
        "- A **tertiary** or benzyl group: iodide goes to it, since its carbocation is stable.\n" +
        "- **Aryl** ether: always phenol and alkyl iodide, never iodobenzene.\n" +
        "- Excess hot HI turns the alcohol into iodide as well.\n" +
        "- Reactivity: \\(\\mathrm{HI}>\\mathrm{HBr}>\\mathrm{HCl}\\).",
      formula: {
        label: "Anisole with HI",
        latex: "C_6H_5OCH_3+HI\\rightarrow C_6H_5OH+CH_3I",
      },
      authoredExample: {
        prompt: "Name the products of tert-butyl methyl ether with one mole of HI.",
        steps: [
          "The tertiary carbocation forms.",
        ],
        answer: "tert-Butyl iodide and methanol",
      },
      selfCheckExample: {
        prompt: "Name the products of 1-methoxypropane with one mole of HI.",
        steps: [
          "Methyl is smaller.",
        ],
        answer: "Iodomethane and propan-1-ol",
      },
      practiceSet: [
        { prompt: "Phenetole (ethoxybenzene) with HI?", answer: "phenol and iodoethane" },
        { prompt: "Most reactive: HI or HCl?", answer: "HI" },
        { prompt: "Ethoxyethane with excess hot HI?", answer: "two moles of iodoethane" },
        { prompt: "Does iodobenzene form from an aryl ether?", answer: "no" },
      ],
      pyqExampleId: "a1892c06-c1f7-4d9f-855d-74c3d38ef397",
      traps: [
        {
          title: "The strong aryl bond",
          body: "The bond between oxygen and the ring has double bond character. Any option with \\(\\mathrm{C_6H_5I}\\) is wrong.",
        },
        {
          title: "Which side gets iodine",
          body: "For two primary groups choose the smaller one. The option with the larger iodide and the smaller alcohol is printed.",
        },
      ],
    },
  ],
};
