import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_CARBONYL_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carbonyl Group",
  title: "The Carbonyl Group: What It Is Bonded To",
  oneLineDefinition:
    "The carbonyl group >C=O has an sp² carbon with bond angles near 120°; in an aldehyde it carries one H and one carbon group, in a ketone two carbon groups, and on a benzene ring the ring keeps five hydrogens (C₆H₅).",
  whyItMatters:
    "2 questions, both one-mark parts of the 2025 paper: a true or false on whether ketones contain the carbonyl group, and an MCQ asking the formula of benzaldehyde. Both test exactly what is joined to the C=O carbon.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcak-cgroup",
      name: "The C=O carbon and its partners",
      intuition:
        "Every compound in this chapter carries a C=O. What sits on the other two bonds of that carbon decides the family: a hydrogen and a carbon group make an aldehyde, two carbon groups make a ketone, an OH makes a carboxylic acid.",
      definition:
        "- **Shape:** the carbonyl carbon is **sp² hybridised**. Its three σ bonds lie in one plane about **120°** apart, and its p orbital forms a **π bond** with oxygen.\n" +
        "- **Polarity:** oxygen is more electronegative, so the C=O bond is polar. The carbon is the **electrophilic** end (a Lewis acid) and the oxygen the **nucleophilic** end (a Lewis base).\n" +
        "- **Aldehyde:** C=O joined to one H and one carbon group (HCHO has two H). **Ketone:** C=O joined to two carbon groups. **Carboxylic acid:** C=O joined to an OH.\n" +
        "- So aldehydes, ketones and carboxylic acids ALL contain the carbonyl group.",
      table: {
        columns: ["Family", "Groups on the C=O carbon", "Example"],
        rows: [
          { cells: ["Aldehyde", "One H and one carbon group (HCHO: two H)", "CH₃CH₂CHO, propanal"] },
          { cells: ["Ketone", "Two carbon groups", "CH₃COCH₂CH₃, butanone"] },
          { cells: ["Carboxylic acid", "An OH and a carbon group (or H)", "CH₃CH₂COOH, propanoic acid"] },
          { cells: ["Acid chloride", "A Cl and a carbon group", "CH₃COCl, ethanoyl chloride"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is methoxyethane, CH₃OCH₂CH₃, a carbonyl compound? Give a reason.",
        steps: [
          "Look for a C=O double bond in the formula.",
          "CH₃OCH₂CH₃ has oxygen only in a C-O-C single-bond link between two carbons.",
          "That makes it an ether, not a carbonyl compound.",
        ],
        answer: "No. It is an ether: its oxygen is single-bonded to two carbons and there is no C=O.",
      },
      practiceSet: [
        { prompt: "What is the hybridisation of the carbonyl carbon in propanone?", answer: "sp², with bond angles of about 120°" },
        { prompt: "Which atom of the C=O group does a nucleophile attack?", answer: "The carbon, because oxygen pulls the electrons away from it" },
        { prompt: "Write True or False: in every aldehyde the carbonyl carbon carries at least one hydrogen.", answer: "True" },
      ],
      pyqExampleId: "222dff03-3a01-48ab-a5a4-40863911fd52",
      traps: [
        {
          title: "Thinking only aldehydes have a carbonyl group",
          body: "Ketones and carboxylic acids contain C=O as well. Only what is joined to the C=O carbon differs between the families.",
        },
        {
          title: "Calling the carbonyl carbon electron-rich",
          body: "Oxygen is the electron-rich end. The carbon carries a partial positive charge, which is why nucleophiles attack it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcak-aromatic-names",
      name: "Formulas of aromatic carbonyl compounds",
      intuition:
        "Take benzene, C₆H₆, remove one hydrogen to make the phenyl group C₆H₅, and fix the functional group where that hydrogen was. The ring now keeps only five hydrogens.",
      definition:
        "- **Phenyl group:** C₆H₅, benzene less one H.\n" +
        "- **Benzaldehyde:** C₆H₅CHO; IUPAC name **benzenecarbaldehyde**.\n" +
        "- **Acetophenone:** C₆H₅COCH₃ (1-phenylethanone), a ketone. **Benzophenone:** C₆H₅COC₆H₅ (diphenylmethanone).\n" +
        "- A ring carrying TWO groups has only four hydrogens left (C₆H₄): a hydroxybenzaldehyde is C₆H₄(OH)CHO, not benzaldehyde.\n" +
        "- Phenol, C₆H₅OH, has no C=O at all.",
      table: {
        columns: ["Formula", "Common name", "IUPAC name"],
        rows: [
          { cells: ["C₆H₅CHO", "Benzaldehyde", "Benzenecarbaldehyde"] },
          { cells: ["C₆H₅COCH₃", "Acetophenone", "1-Phenylethanone"] },
          { cells: ["C₆H₅COC₆H₅", "Benzophenone", "Diphenylmethanone"] },
          { cells: ["C₆H₅COOH", "Benzoic acid", "Benzenecarboxylic acid"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the molecular formula of acetophenone.", answer: "C₈H₈O" },
        { prompt: "Name C₆H₅COC₆H₅.", answer: "Benzophenone (diphenylmethanone)" },
        { prompt: "How many hydrogen atoms are left on the ring of benzoic acid?", answer: "Five: the ring is C₆H₅" },
      ],
      pyqExampleId: "ca6761c3-4119-4430-a1c0-a87045ccfac8",
      traps: [
        {
          title: "Adding CHO to benzene without removing a hydrogen",
          body: "A group can join the ring only where a hydrogen was. The ring of benzaldehyde is C₆H₅, so the formula has five ring hydrogens, not six.",
        },
        {
          title: "Picking phenol for an aldehyde",
          body: "C₆H₅OH is phenol: an OH on the ring and no C=O. An aldehyde must show CHO.",
        },
      ],
    },
  ],
};
