import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AL_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Reactions of Alcohols",
  title: "Reactions of Alcohols",
  oneLineDefinition:
    "Losing water, oxidation to aldehydes and ketones, Lucas test, and denatured alcohol.",
  whyItMatters:
    "13 questions: 4 from KEAM Pharmacy and 9 from KEAM Engineering (7 from 2026). Temperature and reagent decide the product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecal-dehydrate",
      name: "Dehydration",
      intuition:
        "Acid turns OH into water, which leaves. Then either a hydrogen goes too, or another alcohol molecule comes in.",
      definition:
        "- Ethanol with conc. \\(\\mathrm{H_2SO_4}\\): at **443 K** ethene, at **413 K** ethoxyethane.\n" +
        "- Ease: \\(3^\\circ>2^\\circ>1^\\circ\\), because a carbocation forms.\n" +
        "- Secondary: 85% \\(\\mathrm{H_3PO_4}\\) at 440 K. Tertiary: 20% \\(\\mathrm{H_3PO_4}\\) at 358 K.\n" +
        "- The main alkene is the more substituted one.\n" +
        "- Test for the alkene: bromine water and dilute \\(\\mathrm{KMnO_4}\\) lose their colour.",
      formula: {
        label: "Two temperatures",
        latex: "C_2H_5OH\\xrightarrow{443\\,K}C_2H_4,\\qquad 2C_2H_5OH\\xrightarrow{413\\,K}(C_2H_5)_2O",
      },
      authoredExample: {
        prompt: "Name the main alkene from butan-2-ol and acid.",
        steps: [
          "H is lost from C3 more than from C1.",
        ],
        answer: "But-2-ene",
      },
      selfCheckExample: {
        prompt: "Which needs the mildest conditions: ethanol, propan-2-ol or 2-methylpropan-2-ol?",
        steps: [
          "The tertiary carbocation is the most stable.",
        ],
        answer: "2-methylpropan-2-ol",
      },
      practiceSet: [
        { prompt: "Ethanol at 443 K with acid?", answer: "ethene" },
        { prompt: "Intermediate in dehydration?", answer: "carbocation" },
        { prompt: "Most stable: ethyl or tert-butyl cation?", answer: "tert-butyl" },
        { prompt: "Alkene from propan-1-ol?", answer: "propene" },
      ],
      pyqExampleId: "ca95cae1-5065-4a2e-98e8-795ad40ec575",
      traps: [
        {
          title: "30 kelvin apart",
          body: "413 K gives the ether, 443 K the alkene. The temperature is the only sign in the question.",
        },
        {
          title: "Isobutyl alcohol is primary",
          body: "\\(\\mathrm{CH_3CH(CH_3)CH_2OH}\\) is branched, but its OH is on a \\(\\mathrm{CH_2}\\) group. It does not form a tertiary cation directly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-oxidise",
      name: "Oxidation and reagents",
      intuition:
        "A strong oxidising agent in water takes a primary alcohol to the acid. A mild one without water stops at the aldehyde.",
      definition:
        "- \\(\\mathrm{CrO_3}\\) in anhydrous medium, or **PCC** (\\(\\mathrm{CrO_3}\\) with pyridine and HCl): primary to aldehyde.\n" +
        "- \\(\\mathrm{KMnO_4}\\) or acidified \\(\\mathrm{K_2Cr_2O_7}\\): primary to carboxylic acid.\n" +
        "- Secondary: to ketone with \\(\\mathrm{CrO_3}\\). Tertiary: resists.\n" +
        "- Hot copper at 573 K: primary to aldehyde, secondary to ketone, tertiary to alkene.\n" +
        "- Phenol with \\(\\mathrm{Na_2Cr_2O_7/H_2SO_4}\\): benzoquinone.",
      formula: {
        label: "Stops at the aldehyde",
        latex: "RCH_2OH\\xrightarrow{PCC}RCHO",
      },
      authoredExample: {
        prompt: "What forms when 2-methylpropan-2-ol vapour passes over copper at 573 K?",
        steps: [
          "A tertiary alcohol has no H on the OH carbon, so it loses water.",
        ],
        answer: "2-methylpropene",
      },
      selfCheckExample: {
        prompt: "Which reagent turns but-2-en-1-ol into but-2-enal without touching the double bond?",
        steps: [
          "A mild one.",
        ],
        answer: "PCC",
      },
      practiceSet: [
        { prompt: "Propan-2-ol oxidised gives?", answer: "propanone" },
        { prompt: "Ethanol with acidified dichromate gives finally?", answer: "ethanoic acid" },
        { prompt: "Phenol oxidised by chromic acid?", answer: "benzoquinone" },
        { prompt: "Acid used in PCC?", answer: "HCl" },
      ],
      pyqExampleId: "98170e3f-fe0c-4219-a34e-dc4bb76eac66",
      traps: [
        {
          title: "Water is the danger",
          body: "An aldehyde takes up water and is oxidised further. The word \"anhydrous\" with \\(\\mathrm{CrO_3}\\) is the key.",
        },
        {
          title: "Which chromium compound",
          body: "PCC is made from \\(\\mathrm{CrO_3}\\), not from dichromate. Both appear with pyridine and HCl in the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-lucas",
      name: "Lucas test and commercial alcohol",
      intuition:
        "The speed of turning into a chloride depends on the carbocation. So the time until the liquid turns cloudy shows the class of the alcohol.",
      definition:
        "- **Lucas reagent**: conc. HCl with \\(\\mathrm{ZnCl_2}\\). Tertiary: cloudy at once. Secondary: about 5 minutes. Primary: not at room temperature.\n" +
        "- OH is replaced by Cl on the same carbon.\n" +
        "- **Denatured alcohol**: ethanol with \\(\\mathrm{CuSO_4}\\) (colour) and pyridine (smell).\n" +
        "- Methanol is poisonous: it causes blindness.\n" +
        "- Fermentation: sugar gives ethanol and \\(\\mathrm{CO_2}\\) with zymase.\n" +
        "- Methanol is made from CO and \\(\\mathrm{H_2}\\) at 573 to 673 K and 200 to 300 atm over \\(\\mathrm{ZnO{-}Cr_2O_3}\\).",
      formula: {
        label: "Lucas reaction",
        latex: "R_3C{-}OH+HCl\\xrightarrow{ZnCl_2}R_3C{-}Cl+H_2O",
      },
      authoredExample: {
        prompt: "Three alcohols, butan-1-ol, butan-2-ol and 2-methylpropan-2-ol, are shaken with Lucas reagent. Which turns cloudy first?",
        steps: [
          "The tertiary one.",
        ],
        answer: "2-methylpropan-2-ol",
      },
      selfCheckExample: {
        prompt: "What is the product of butan-2-ol in the same test?",
        steps: [
          "Cl takes the place of OH.",
        ],
        answer: "2-chlorobutane",
      },
      practiceSet: [
        { prompt: "Lucas test at room temperature for ethanol?", answer: "no change" },
        { prompt: "Composition of Lucas reagent?", answer: "conc. HCl and \\(\\mathrm{ZnCl_2}\\)" },
        { prompt: "Enzyme that turns glucose into ethanol?", answer: "zymase" },
        { prompt: "Which substance gives denatured alcohol its smell?", answer: "pyridine" },
      ],
      pyqExampleId: "511d51d3-9d1e-4f72-a6cc-5cda9d664cee",
      traps: [
        {
          title: "Losing a carbon in the name",
          body: "The skeleton does not change. Check that the chloride has as many carbons as the alcohol.",
        },
        {
          title: "Methanol or copper sulphate",
          body: "Methanol was used earlier to spoil alcohol. For \"colour and foul smell\" the answer is \\(\\mathrm{CuSO_4}\\) and pyridine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-ester",
      name: "Esterification and acetylation",
      intuition:
        "An acid and an alcohol join and lose water. Water can also split the ester again, so the reaction stops at an equilibrium.",
      definition:
        "- \\(\\mathrm{RCOOH}+\\mathrm{R'OH}\\rightleftharpoons \\mathrm{RCOOR'}+\\mathrm{H_2O}\\) with a few drops of conc. \\(\\mathrm{H_2SO_4}\\): reversible.\n" +
        "- Remove the water or the ester as it forms to get more product.\n" +
        "- Acid chloride with an alcohol: not reversible. A base such as pyridine takes up the HCl.\n" +
        "- Acetylation of salicylic acid with acetic anhydride gives aspirin, acetylsalicylic acid.",
      formula: {
        label: "Reversible reaction",
        latex: "\\mathrm{RCOOH+R'OH\\rightleftharpoons RCOOR'+H_2O}",
      },
      authoredExample: {
        prompt: "Name the ester from ethanoic acid and ethanol.",
        steps: [
          "The alcohol gives the first word, the acid the second.",
        ],
        answer: "Ethyl ethanoate",
      },
      selfCheckExample: {
        prompt: "Why is water removed during the preparation of an ester?",
        steps: [
          "Removing a product moves the equilibrium forward.",
        ],
        answer: "To get more ester",
      },
      practiceSet: [
        { prompt: "Catalyst for esterification?", answer: "conc. sulphuric acid" },
        { prompt: "Ester from methanol and ethanoic acid?", answer: "methyl ethanoate" },
        { prompt: "Aspirin is made from which acid?", answer: "salicylic acid" },
        { prompt: "Is the reaction of an acid chloride with an alcohol reversible?", answer: "no" },
      ],
      pyqExampleId: "054b335b-3899-4bbc-a78a-be6be83a3986",
      traps: [
        {
          title: "Which one is reversible",
          body: "Making an ester from an acid chloride with pyridine goes to the end. Making it from the acid with an acid catalyst does not.",
        },
        {
          title: "Aspirin is an ester of the phenol OH",
          body: "The acetyl group goes on the OH of salicylic acid. The COOH group stays free.",
        },
      ],
    },
  ],
};
