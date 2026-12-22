import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AP_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Classifying Alcohols and Phenols: By OH Count and by the Carbinol Carbon",
  oneLineDefinition:
    "Alcohols and phenols are mono-, di-, tri- or polyhydric by their number of OH groups, and a monohydric alcohol is primary, secondary or tertiary by how many carbons sit on the carbon that holds the OH.",
  whyItMatters:
    "1 question, from 2026: a half-mark MCQ in Section A asked which of four common names (ethyl, isopropyl and isobutyl alcohol, and ethylene glycol) is a secondary alcohol.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcap-carbinol-carbon",
      name: "Hydric classes and primary, secondary, tertiary alcohols",
      intuition:
        "Two separate questions sort an alcohol. How many OH groups does the molecule carry? And for an alcohol with one OH, how many other carbons are joined to the carbon that holds it? Answer the second by drawing the carbon chain, never by reading the name.",
      definition:
        "- **By the number of OH groups:** one OH makes a monohydric compound, two a dihydric, three a trihydric, many a polyhydric. This applies to phenols too: phenol is monohydric, catechol (benzene-1,2-diol) is dihydric.\n" +
        "- **Primary (1°):** the OH carbon is joined to one other carbon (or none, in methanol); the group is -CH₂OH.\n" +
        "- **Secondary (2°):** the OH carbon is joined to two carbons; the group is >CH-OH.\n" +
        "- **Tertiary (3°):** the OH carbon is joined to three carbons and has no hydrogen left.\n" +
        "- **Allylic:** OH on an sp³ carbon next to a C=C. **Benzylic:** OH on an sp³ carbon next to a benzene ring. Each of these can itself be primary, secondary or tertiary.\n" +
        "- **Vinylic:** OH directly on a C=C carbon, CH₂=CH-OH. Phenols have OH on an sp² ring carbon.",
      table: {
        columns: ["Compound", "Condensed formula", "How it is classified"],
        rows: [
          { cells: ["Butan-2-ol", "CH₃CH(OH)CH₂CH₃", "Secondary, monohydric"] },
          { cells: ["Cyclohexanol", "C₆H₁₁OH", "Secondary: the OH carbon has two ring carbons beside it"] },
          { cells: ["2-Methylbutan-2-ol", "CH₃C(OH)(CH₃)CH₂CH₃", "Tertiary, monohydric"] },
          { cells: ["Prop-2-en-1-ol", "CH₂=CHCH₂OH", "Primary and allylic"] },
          { cells: ["1-Phenylethanol", "C₆H₅CH(OH)CH₃", "Secondary and benzylic"] },
          { cells: ["Propane-1,2,3-triol (glycerol)", "HOCH₂CH(OH)CH₂OH", "Trihydric"] },
        ],
      },
      selfCheckExample: {
        prompt: "Classify 3-methylbutan-1-ol and 3-methylbutan-2-ol as primary, secondary or tertiary.",
        steps: [
          "3-Methylbutan-1-ol is (CH₃)₂CHCH₂CH₂OH. Its OH carbon is a CH₂ joined to one carbon.",
          "3-Methylbutan-2-ol is (CH₃)₂CHCH(OH)CH₃. Its OH carbon is joined to two carbons, the CH₃ and the CH.",
        ],
        answer: "3-Methylbutan-1-ol is primary; 3-methylbutan-2-ol is secondary",
      },
      practiceSet: [
        { prompt: "Is cyclohexanol a primary, secondary or tertiary alcohol?", answer: "Secondary" },
        { prompt: "Give the IUPAC name of a dihydric alcohol with two carbons.", answer: "Ethane-1,2-diol (ethylene glycol)" },
        { prompt: "Is CH₂=CH-CH₂OH allylic or vinylic?", answer: "Allylic: its OH sits on the sp³ carbon next to the double bond" },
        { prompt: "Why can a tertiary alcohol never be written with a -CH₂OH group?", answer: "Its OH carbon is joined to three carbons, so no hydrogen is left on it" },
      ],
      pyqExampleId: "5ee30424-7ccf-438e-875b-d0b55090e05f",
      traps: [
        {
          title: "A branched name taken as tertiary",
          body: "Isobutyl alcohol, (CH₃)₂CHCH₂OH, has a branched chain, but its OH sits on a CH₂ joined to one carbon: it is PRIMARY. Only the carbon holding the OH decides the class.",
        },
        {
          title: "A diol called secondary",
          body: "Ethylene glycol, HOCH₂CH₂OH, has two OH groups, so it is a dihydric alcohol, and each OH is on a -CH₂- group (primary). Two OH groups do not make it secondary.",
        },
      ],
    },
  ],
};
