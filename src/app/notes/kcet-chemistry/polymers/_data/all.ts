import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_PO_ALL_NOTE: SubtopicNote = {
  subtopicName: "Monomers, Fibres and Biodegradable Polymers",
  title: "Monomers, Fibres and Biodegradable Polymers",
  oneLineDefinition:
    "Which small molecule makes which polymer, and what the polymer is used for.",
  whyItMatters:
    "5 questions, all of them EASY. Two are about biodegradable polymers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccpo-addition",
      name: "Polymers and their monomers",
      intuition:
        "In an addition polymer the double bond opens and the units join. So the repeating unit has the same atoms as the monomer.",
      definition:
        "- **Ethene**: polythene. **Propene**: polypropene.\n" +
        "- **Vinyl chloride** \\(\\mathrm{CH_2=CHCl}\\): PVC. **Styrene** \\(\\mathrm{CH_2=CHC_6H_5}\\): polystyrene.\n" +
        "- **Tetrafluoroethene**: Teflon. **Acrylonitrile** \\(\\mathrm{CH_2=CHCN}\\): Orlon (PAN).\n" +
        "- **Isoprene**: natural rubber (cis form). **Chloroprene**: neoprene.\n" +
        "- **Two monomers**: Buna-S (butadiene + styrene), Buna-N (butadiene + acrylonitrile).\n" +
        "- **Caprolactam**: nylon-6, by opening its ring.",
      visualizationSlug: "cet-chain-growth",
      formula: {
        label: "Addition of vinyl chloride",
        latex: "\\mathrm{n\\,CH_2=CHCl\\to[CH_2-CHCl]_n}",
      },
      authoredExample: {
        prompt: "A polymer has the unit \\(\\mathrm{[CH_2-CH(CN)]}\\). Name the monomer and the polymer.",
        steps: [
          "Put the double bond back between the two carbons.",
        ],
        answer: "Acrylonitrile; polyacrylonitrile (Orlon)",
      },
      selfCheckExample: {
        prompt: "Name the two monomers of Buna-S.",
        steps: [
          "Bu for butadiene, S for styrene.",
        ],
        answer: "Buta-1,3-diene and styrene",
      },
      practiceSet: [
        { prompt: "Monomer of Teflon?", answer: "tetrafluoroethene" },
        { prompt: "Monomer of natural rubber?", answer: "isoprene" },
        { prompt: "Polymer of styrene?", answer: "polystyrene" },
        { prompt: "Monomer of neoprene?", answer: "chloroprene" },
      ],
      pyqExampleId: "537a21de-8c51-4f2c-90d1-a174f7b25884",
      traps: [
        {
          title: "Caprolactam among the alkenes",
          body: "It has no C=C. Its polymer has CO and NH in the chain, so that match can be made first.",
        },
        {
          title: "Ring or methyl group",
          body: "Styrene gives the unit with \\(\\mathrm{C_6H_5}\\) and propene the one with \\(\\mathrm{CH_3}\\). Two of the options exchange them.",
        },
        {
          title: "Nylon-6 and nylon-6,6",
          body: "One number means one monomer, caprolactam. Two numbers mean two monomers, a diamine and an acid.",
        },
        {
          title: "Vinyl is not ethyl",
          body: "Vinyl is the group \\(\\mathrm{CH_2=CH-}\\), so vinyl chloride has a double bond.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpo-condensation",
      name: "Condensation polymers",
      intuition:
        "Two groups react and a small molecule such as water leaves. This makes amides, esters and the resins of formaldehyde.",
      definition:
        "- **Nylon-6,6**: hexamethylenediamine + adipic acid.\n" +
        "- **Terylene (Dacron)**: ethylene glycol + terephthalic acid. **Glyptal**: ethylene glycol + phthalic acid.\n" +
        "- **Bakelite**: phenol + formaldehyde. First **novolac** (linear), then heating with more formaldehyde gives the cross-linked solid.\n" +
        "- **Melamine resin**: melamine + formaldehyde.\n" +
        "- **Thermoplastic**: softens on heating: polythene, PVC, polystyrene. **Thermosetting**: does not: Bakelite, melamine resin.",
      formula: {
        label: "Novolac to Bakelite",
        latex: "\\mathrm{\\text{phenol}+HCHO\\to\\text{novolac}\\ \\xrightarrow{HCHO,\\ \\Delta}\\ \\text{Bakelite}}",
      },
      authoredExample: {
        prompt: "Which monomers give a polymer with ester links and are used for terylene?",
        steps: [
          "One must have two OH groups, the other two COOH groups.",
        ],
        answer: "Ethylene glycol and terephthalic acid",
      },
      selfCheckExample: {
        prompt: "Can a broken Bakelite switch be melted and shaped again?",
        steps: [
          "Its chains are cross-linked.",
        ],
        answer: "No, it is thermosetting",
      },
      practiceSet: [
        { prompt: "Link in nylon?", answer: "amide" },
        { prompt: "Link in terylene?", answer: "ester" },
        { prompt: "Is novolac linear or cross-linked?", answer: "linear" },
        { prompt: "Carbon atoms in adipic acid?", answer: "6" },
      ],
      pyqExampleId: "82649815-b471-43f9-82a4-788c4989886e",
      traps: [
        {
          title: "Names moved by one place",
          body: "In the 2022 question three pairs hold real monomers beside the wrong polymers. Tetrafluoroethene is for Teflon and acrylonitrile for Orlon.",
        },
        {
          title: "Novolac is not a monomer",
          body: "It is the linear polymer in between. \"Matched\" here means that it belongs to the making of Bakelite.",
        },
        {
          title: "Phthalic and terephthalic",
          body: "Glyptal has phthalic acid (ortho), terylene has terephthalic acid (para).",
        },
        {
          title: "Condensation without water",
          body: "Nylon-6 from caprolactam is a polyamide, but its ring opens and no water is left over.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpo-uses",
      name: "Biodegradable polymers and fibres",
      intuition:
        "Most plastics stay in the soil for many years. Polymers with ester or amide links like those in living things can be broken by microbes.",
      definition:
        "- **PHBV**: 3-hydroxybutanoic acid + 3-hydroxypentanoic acid. A polyester, used in packing and for slow release of drugs.\n" +
        "- **Nylon-2-nylon-6**: glycine + aminocaproic acid. A polyamide.\n" +
        "- **Natural** biodegradable: starch, cellulose, proteins.\n" +
        "- **Fibres** (strong forces between chains): nylon-6,6, **terylene**, **Orlon**.\n" +
        "- **Elastomers** (weak forces): rubber, Buna-S, Buna-N, neoprene.\n" +
        "- **Plastics**: polythene, PVC, Teflon, polystyrene.",
      formula: {
        label: "PHBV",
        latex: "\\text{3-hydroxybutanoic acid}+\\text{3-hydroxypentanoic acid}\\to\\text{PHBV}",
      },
      authoredExample: {
        prompt: "Why is the name nylon-2-nylon-6 used for the polymer of glycine and aminocaproic acid?",
        steps: [
          "Glycine has 2 carbon atoms.",
          "Aminocaproic acid has 6.",
        ],
        answer: "From the number of carbon atoms in the two monomers",
      },
      selfCheckExample: {
        prompt: "Arrange fibre, elastomer and thermoplastic by the forces between their chains, weakest first.",
        steps: [
          "Rubber stretches, fibres hardly do.",
        ],
        answer: "Elastomer, thermoplastic, fibre",
      },
      practiceSet: [
        { prompt: "Is PHBV a polyester or polyamide?", answer: "polyester" },
        { prompt: "Is Teflon a fibre?", answer: "no, a plastic" },
        { prompt: "Kind of polymer: neoprene?", answer: "elastomer" },
        { prompt: "Carbon atoms in 3-hydroxypentanoic acid?", answer: "5" },
      ],
      pyqExampleId: "13c54b4f-c9c3-4baa-96a3-da2e0a480996",
      traps: [
        {
          title: "Hydroxy acids or amino acids",
          body: "PHBV comes from two hydroxy acids, nylon-2-nylon-6 from two amino acids. The monomers tell you which name to choose.",
        },
        {
          title: "Nylon-6,10",
          body: "It is a real nylon but made from a diamine and an acid, and it is not biodegradable.",
        },
        {
          title: "Starch as a fibre",
          body: "Starch is a natural polymer for storage. The plant fibre is cellulose.",
        },
        {
          title: "All polyesters break down",
          body: "Terylene is a polyester too, but it is not biodegradable. Its benzene rings protect the chain.",
        },
      ],
    },
  ],
};
