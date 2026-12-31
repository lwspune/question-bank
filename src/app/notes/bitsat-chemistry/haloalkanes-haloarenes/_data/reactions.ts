import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_HA_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Substitution, Elimination and Metals",
  title: "Substitution, Elimination and Metals",
  oneLineDefinition:
    "Decide the path a halide takes with a base or a nucleophile.",
  whyItMatters:
    "5 questions, 3 of them EASY. Crowding and the base decide most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcha-elim",
      name: "Elimination against substitution",
      intuition:
        "A crowded carbon cannot be attacked from behind, so a strong base takes a neighbouring hydrogen instead.",
      definition:
        "- **Tertiary** halide + strong base: **E2 elimination** to an alkene.\n" +
        "- **Primary** halide + small strong nucleophile: mostly substitution.\n" +
        "- Small bases (ethoxide, hydroxide in alcohol) give the **more substituted** alkene (Saytzeff).\n" +
        "- A **bulky** base (tert-butoxide) takes the easiest to reach hydrogen and gives the **less substituted** alkene (Hofmann).",
      visualizationSlug: "cet-saytzeff-elimination",
      formula: {
        label: "Dehydrohalogenation",
        latex: "R_2CH{-}CR_2X\\xrightarrow{base}R_2C{=}CR_2+HX",
      },
      authoredExample: {
        prompt: "What is the major product of 2-bromobutane with alcoholic \\(\\mathrm{KOH}\\)?",
        steps: [
          "Small base, so the more substituted alkene forms.",
        ],
        answer: "But-2-ene",
      },
      selfCheckExample: {
        prompt: "What forms when 2-bromo-2-methylpropane meets \\(\\mathrm{NaOC_2H_5}\\) in ethanol?",
        steps: [
          "The halide is tertiary and the base is strong.",
        ],
        answer: "2-methylpropene",
      },
      practiceSet: [
        { prompt: "Mechanism for tertiary halide with strong base?", answer: "E2" },
        { prompt: "Is tert-butoxide bulky?", answer: "yes" },
        { prompt: "Which alkene is favoured by Saytzeff?", answer: "the more substituted" },
        { prompt: "Product of primary halide with \\(\\mathrm{NaOH}\\) (aqueous)?", answer: "alcohol" },
      ],
      pyqExampleId: "002c00c4-aca6-47ba-858f-1e375275d88b",
      traps: [
        {
          title: "Ether from a tertiary halide",
          body: "An ether forms only if the carbon can be attacked. With a tertiary halide the base removes a hydrogen instead.",
        },
        {
          title: "Saytzeff with every base",
          body: "A large base cannot reach the inner hydrogen easily, so it gives the other alkene.",
        },
        {
          title: "Hydrogen on the same carbon",
          body: "The hydrogen leaves from the carbon next to the one carrying halogen.",
        },
        {
          title: "Rearranged alkene",
          body: "E2 takes a hydrogen and the halogen together, so there is no shift of the carbon skeleton.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcha-sn2",
      name: "SN2 rate and reactivity of halogens",
      intuition:
        "The nucleophile attacks the carbon from behind. Anything crowding that side slows the reaction.",
      definition:
        "- Rate: **methyl > primary > secondary > tertiary**.\n" +
        "- Branching on the **next** carbon also slows it: neopentyl is very slow.\n" +
        "- **Benzyl** and allyl halides react fast.\n" +
        "- A halogen on a benzene ring is **unreactive**: the C to X bond has partial double bond character.\n" +
        "- So a molecule with both kinds reacts at the side chain first.",
      visualizationSlug: "cet-sn1-vs-sn2",
      formula: {
        label: "SN2 rate law",
        latex: "\\text{rate}=k[RX][Nu^-]",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{CH_3Br}\\), \\(\\mathrm{(CH_3)_2CHBr}\\) and \\(\\mathrm{(CH_3)_3CBr}\\) by SN2 rate.",
        steps: [
          "Crowding rises from left to right.",
        ],
        answer: "\\(\\mathrm{CH_3Br}\\) > \\(\\mathrm{(CH_3)_2CHBr}\\) > \\(\\mathrm{(CH_3)_3CBr}\\)",
      },
      selfCheckExample: {
        prompt: "p-Bromobenzyl chloride is warmed with aqueous \\(\\mathrm{KCN}\\). Which halogen is replaced?",
        steps: [
          "The chlorine is on the side chain, the bromine on the ring.",
        ],
        answer: "The chlorine",
      },
      practiceSet: [
        { prompt: "Which is faster in SN2: benzyl chloride or chlorobenzene?", answer: "benzyl chloride" },
        { prompt: "Order of the SN2 reaction?", answer: "second" },
        { prompt: "Stereochemistry of SN2?", answer: "inversion" },
        { prompt: "Is vinyl chloride reactive in SN2?", answer: "no" },
      ],
      pyqExampleId: "77214ed1-ed08-4502-b0f1-0f004b8758f6",
      traps: [
        {
          title: "All primary halides equal",
          body: "Primary halides are not equal. Branches on the neighbouring carbon still block the attack.",
        },
        {
          title: "Ring halogen replaced",
          body: "A halogen joined to the benzene ring stays under mild conditions.",
        },
        {
          title: "Better leaving group wins",
          body: "Bromine leaves faster than chlorine, but not from a ring carbon.",
        },
        {
          title: "Solvent ignored",
          body: "A polar aprotic solvent such as DMF leaves the nucleophile free and speeds up SN2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcha-nucleo",
      name: "Nucleophile strength",
      intuition:
        "A nucleophile gives an electron pair. The more tightly it holds or spreads its charge, the less willing it is.",
      definition:
        "- Charge spread by **resonance** makes a weaker nucleophile.\n" +
        "- Resonance over three oxygens (sulphonate) is weaker than over two (carboxylate).\n" +
        "- A carbon donor, such as cyanide, is usually stronger than an oxygen donor: less electronegative and more polarisable.\n" +
        "- A negative ion is stronger than its neutral form: \\(\\mathrm{OH^-}\\) > \\(\\mathrm{H_2O}\\).\n" +
        "- A stronger base of the **same atom** is the stronger nucleophile.",
      formula: {
        label: "Nucleophile with the same atom",
        latex: "RO^->HO^->C_6H_5O^->CH_3COO^-",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{H_2O}\\), \\(\\mathrm{OH^-}\\) and \\(\\mathrm{C_2H_5O^-}\\) by nucleophilicity.",
        steps: [
          "A neutral molecule is weakest.",
          "Ethyl pushes charge onto oxygen.",
        ],
        answer: "\\(\\mathrm{C_2H_5O^-}\\) > \\(\\mathrm{OH^-}\\) > \\(\\mathrm{H_2O}\\)",
      },
      selfCheckExample: {
        prompt: "Which is the stronger nucleophile, phenoxide or ethoxide?",
        steps: [
          "Phenoxide spreads its charge into the ring.",
        ],
        answer: "ethoxide",
      },
      practiceSet: [
        { prompt: "Is \\(\\mathrm{I^-}\\) a better nucleophile than \\(\\mathrm{F^-}\\) in water?", answer: "yes" },
        { prompt: "Is \\(\\mathrm{NH_3}\\) stronger than \\(\\mathrm{H_2O}\\)?", answer: "yes" },
        { prompt: "Is \\(\\mathrm{NO_3^-}\\) a strong nucleophile?", answer: "no" },
        { prompt: "Atom that donates in cyanide to alkyl halides with \\(\\mathrm{KCN}\\)?", answer: "carbon" },
      ],
      pyqExampleId: "a1f6fbd4-5999-4ff8-8dd9-06ace5bb0595",
      traps: [
        {
          title: "Basicity equals nucleophilicity",
          body: "They go together only for the same donating atom. A carbon donor can beat a stronger base of oxygen.",
        },
        {
          title: "Resonance counted wrongly",
          body: "Count the oxygens sharing the charge. More sharing means a weaker nucleophile.",
        },
        {
          title: "Reversed order",
          body: "The question may ask for decreasing order. Start with the strongest.",
        },
        {
          title: "Charge as strength",
          body: "A negative charge alone does not make a strong nucleophile if it is spread out.",
        },
      ],
    },
  ],
};
