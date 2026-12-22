import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AK_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Aldehydes and Ketones",
  title: "Making Aldehydes and Ketones: Alcohols, Alkynes and Named Reactions",
  oneLineDefinition:
    "Alcohol vapour over hot copper and water added to ethyne give simple carbonyl compounds; Rosenmund reduction, the Stephen reaction, the Etard and Gatterman-Koch reactions give aldehydes; Friedel-Crafts acylation gives aryl ketones.",
  whyItMatters:
    "6 questions, three in 2025 and three in 2026, so this is the busiest page of the chapter. Rosenmund reduction was asked in 2025 (explain with an example) and 2026 (benzoyl chloride with H₂ over Pd-BaSO₄), the Gatterman-Koch reaction in 2025 and Friedel-Crafts acylation in 2026. One-mark parts asked the product of ethyne with water (2025) and of ethyl alcohol vapour over hot copper (2026), and the 2026 written answers opened with the aldehyde from vanilla beans or from meadowsweet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcak-alcohol-alkyne",
      name: "From alcohols and hydrocarbons",
      intuition:
        "The quickest carbonyl compounds come from molecules that already carry the right carbon skeleton. Take two hydrogens off an alcohol and its C-OH becomes C=O. Add water across the triple bond of an alkyne and the enol that forms settles down as a carbonyl compound.",
      definition:
        "- **Oxidation of alcohols:** a primary alcohol gives an aldehyde and a secondary alcohol gives a ketone.\n" +
        "- **Dehydrogenation:** the vapour of a volatile alcohol is passed over a heated metal, **Cu or Ag** (copper at 573 K). It is an industrial method, and H₂ is the other product: \\(\\text{RCH}_2\\text{OH} \\xrightarrow{\\text{Cu, heat}} \\text{RCHO} + \\text{H}_2\\).\n" +
        "- **Ozonolysis of alkenes:** ozone, then zinc dust and water, cuts the C=C and gives aldehydes, ketones or a mixture, depending on the groups on each carbon.\n" +
        "- **Hydration of alkynes:** water adds to **ethyne** with **H₂SO₄ and HgSO₄** to give **acetaldehyde**: \\(\\text{HC}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4,\\ \\text{H}_2\\text{SO}_4} \\text{CH}_3\\text{CHO}\\). Every other alkyne gives a **ketone**.",
      table: {
        columns: ["Method", "Starting compound", "Product"],
        rows: [
          { cells: ["Dehydrogenation over heated Cu", "Primary alcohol", "Aldehyde and H₂"] },
          { cells: ["Dehydrogenation over heated Cu", "Secondary alcohol", "Ketone and H₂"] },
          { cells: ["Ozonolysis, then Zn and H₂O", "Alkene", "Aldehydes, ketones or both"] },
          {
            cells: ["Hydration with HgSO₄ and H₂SO₄", "Ethyne", "Ethanal (acetaldehyde)"],
            pyqExampleId: "916dd247-d738-4b66-8939-fc7099a092e2",
            noteAmber: "Board 2025 asked this product as a fill in the blank.",
          },
          { cells: ["Hydration with HgSO₄ and H₂SO₄", "Any other alkyne", "A ketone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pentan-3-ol vapour is passed over heated copper. Name the product and write the equation.",
        steps: [
          "Pentan-3-ol, CH₃CH₂CH(OH)CH₂CH₃, is a secondary alcohol, so it gives a ketone.",
          "Copper takes two hydrogen atoms away as H₂.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_2\\text{CH}_3 \\xrightarrow{\\text{Cu, heat}} \\text{CH}_3\\text{CH}_2\\text{COCH}_2\\text{CH}_3 + \\text{H}_2\\)",
        ],
        answer: "Pentan-3-one, CH₃CH₂COCH₂CH₃, with hydrogen gas",
      },
      practiceSet: [
        { prompt: "Which carbonyl compound forms when water is added to propyne with HgSO₄ and H₂SO₄?", answer: "Propanone (acetone), CH₃COCH₃: an alkyne other than ethyne gives a ketone" },
        { prompt: "But-2-ene, CH₃CH=CHCH₃, is ozonolysed and the ozonide treated with zinc and water. Name the product.", answer: "Ethanal, two molecules of CH₃CHO" },
        { prompt: "Does a primary or a secondary alcohol give an aldehyde on oxidation?", answer: "A primary alcohol" },
      ],
      pyqExampleId: "e1bd6328-e6a2-48d3-a8eb-f12808e8375d",
      traps: [
        {
          title: "Every alkyne gives an aldehyde",
          body: "Only ethyne gives an aldehyde (ethanal) on hydration. Propyne, butyne and every other alkyne give ketones.",
        },
        {
          title: "Hot copper giving an acid",
          body: "Copper only removes hydrogen. A primary alcohol stops at the aldehyde, because no oxygen is added to take it further to an acid.",
        },
        {
          title: "Leaving H₂ out of the equation",
          body: "Dehydrogenation means hydrogen leaves. Write H₂ on the right, or the equation is not balanced.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcak-acyl-reduction",
      name: "Rosenmund reduction, Stephen reaction and DIBAL-H",
      intuition:
        "An aldehyde sits halfway between an acid and an alcohol, so a reduction meant to give an aldehyde must be stopped early. Each method here uses a mild or a weakened reagent that cannot push the molecule on to the alcohol or the amine.",
      definition:
        "- **Rosenmund reduction:** an **acyl chloride** is hydrogenated over **palladium on barium sulphate**: \\(\\text{R-COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd-BaSO}_4} \\text{R-CHO} + \\text{HCl}\\). The catalyst is partly poisoned, so the aldehyde is not reduced on to an alcohol.\n" +
        "- **Stephen reaction:** a **nitrile** is reduced by **stannous chloride and hydrochloric acid** to an imine, and hydrolysis of the imine gives the aldehyde.\n" +
        "- **DIBAL-H** (diisobutylaluminium hydride) also reduces a nitrile to the imine, then water gives the aldehyde. It reduces **esters** to aldehydes too.\n" +
        "- All three make **aldehydes** only.",
      table: {
        columns: ["Name", "Start", "Reagent", "Example and product"],
        rows: [
          {
            cells: ["Rosenmund reduction", "Acyl chloride", "H₂ over Pd on BaSO₄", "Ethanoyl chloride gives ethanal"],
            pyqExampleId: "a01f498e-ef71-401d-b683-5d0d8b0fff5f",
            noteAmber: "Board 2026 asked the product of benzoyl chloride with H₂ over Pd-BaSO₄ (benzaldehyde), in the same question as the aldehyde from vanilla beans (vanillin).",
          },
          { cells: ["Stephen reaction", "Nitrile", "SnCl₂ and HCl, then H₃O⁺", "Ethanenitrile gives ethanal"] },
          { cells: ["DIBAL-H", "Nitrile or ester", "AlH(i-Bu)₂, then H₂O", "Ethyl benzoate gives benzaldehyde"] },
        ],
      },
      selfCheckExample: {
        prompt: "Propanenitrile, CH₃CH₂CN, is treated with SnCl₂ and HCl and the product is hydrolysed. Name the reaction and the aldehyde.",
        steps: [
          "SnCl₂ and HCl reduce the nitrile to an imine: \\(\\text{CH}_3\\text{CH}_2\\text{CN} \\xrightarrow{\\text{SnCl}_2,\\ \\text{HCl}} \\text{CH}_3\\text{CH}_2\\text{CH=NH}\\)",
          "Hydrolysis replaces =NH by =O: \\(\\text{CH}_3\\text{CH}_2\\text{CH=NH} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CH}_2\\text{CHO}\\)",
        ],
        answer: "Stephen reaction; the aldehyde is propanal, CH₃CH₂CHO",
      },
      practiceSet: [
        { prompt: "Which aldehyde forms when butanoyl chloride, CH₃CH₂CH₂COCl, is reduced by H₂ over Pd-BaSO₄?", answer: "Butanal, CH₃CH₂CH₂CHO" },
        { prompt: "Why is the palladium catalyst in Rosenmund reduction partly poisoned?", answer: "So that the aldehyde formed is not reduced further to an alcohol" },
        { prompt: "Name a reagent that reduces an ester straight to an aldehyde.", answer: "DIBAL-H, diisobutylaluminium hydride" },
      ],
      pyqExampleId: "9f0a94f8-9f9c-4be5-a16b-9a95d88616c2",
      traps: [
        {
          title: "Rosenmund reduction for a ketone",
          body: "An acyl chloride becomes R-CHO, an ALDEHYDE. Rosenmund reduction never gives a ketone.",
        },
        {
          title: "Swapping the two starting compounds",
          body: "Rosenmund starts from an ACYL CHLORIDE with H₂ and Pd-BaSO₄. Stephen starts from a NITRILE with SnCl₂ and HCl.",
        },
        {
          title: "No example in an 'explain with an example' answer",
          body: "When the paper says 'with the help of an example', the general equation alone loses marks. Add one real compound, such as ethanoyl chloride to ethanal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcak-ring-routes",
      name: "Aromatic aldehydes and ketones: Etard, Gatterman-Koch, Friedel-Crafts",
      intuition:
        "On a benzene ring the carbonyl group can be built in two ways. Either a CH₃ already on the ring is oxidised gently, stopping at CHO, or a new group carrying C=O is fixed onto the ring with the help of anhydrous AlCl₃.",
      definition:
        "- **Etard reaction:** chromyl chloride, CrO₂Cl₂, turns the CH₃ of toluene into a chromium complex, and hydrolysis gives **benzaldehyde**.\n" +
        "- **Chromic oxide:** CrO₃ in acetic anhydride gives benzylidene diacetate, hydrolysed by aqueous acid to benzaldehyde.\n" +
        "- **Side chain chlorination:** toluene gives benzal chloride, C₆H₅CHCl₂, which hydrolyses to benzaldehyde (the commercial method).\n" +
        "- **Gatterman-Koch reaction:** benzene with **CO and HCl** and **anhydrous AlCl₃ or CuCl** gives benzaldehyde: \\(\\text{C}_6\\text{H}_6 + \\text{CO} \\xrightarrow{\\text{HCl, anhyd. AlCl}_3/\\text{CuCl}} \\text{C}_6\\text{H}_5\\text{CHO}\\).\n" +
        "- **Friedel-Crafts acylation:** benzene and an **acid chloride** with **anhydrous AlCl₃** give an aryl **ketone**: \\(\\text{C}_6\\text{H}_6 + \\text{R-COCl} \\xrightarrow{\\text{anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{COR} + \\text{HCl}\\).\n" +
        "- **Natural aldehydes:** vanillin comes from **vanilla beans**, salicylaldehyde from **meadowsweet** and cinnamaldehyde from **cinnamon**.",
      table: {
        columns: ["Name", "Start", "Reagent", "Product"],
        rows: [
          { cells: ["Etard reaction", "Toluene", "CrO₂Cl₂, then H₃O⁺", "Benzaldehyde"] },
          { cells: ["Side chain chlorination", "Toluene", "Cl₂, then hydrolysis", "Benzaldehyde"] },
          {
            cells: ["Gatterman-Koch reaction", "Benzene", "CO and HCl, anhydrous AlCl₃ or CuCl", "Benzaldehyde"],
            pyqExampleId: "d2735c6e-2841-488a-bb26-0b689e8a10b5",
            noteAmber: "Board 2025 asked this product, with acetone and phenylhydrazine (acetone phenylhydrazone) in the same question.",
          },
          { cells: ["Friedel-Crafts acylation", "Benzene", "Acid chloride, anhydrous AlCl₃", "Aryl ketone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the Friedel-Crafts acylation of benzene with butanoyl chloride and name the ketone.",
        steps: [
          "AlCl₃ helps the acyl group CH₃CH₂CH₂CO replace one hydrogen of the ring; that hydrogen leaves with Cl as HCl.",
          "\\(\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COCl} \\xrightarrow{\\text{anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{COCH}_2\\text{CH}_2\\text{CH}_3 + \\text{HCl}\\)",
        ],
        answer: "1-Phenylbutan-1-one, C₆H₅COCH₂CH₂CH₃",
      },
      practiceSet: [
        { prompt: "Which aldehyde gives cinnamon its pleasant smell?", answer: "Cinnamaldehyde" },
        { prompt: "4-Chlorotoluene is treated with chromyl chloride and then hydrolysed. Name the product.", answer: "4-Chlorobenzaldehyde: only the CH₃ group is changed" },
        { prompt: "Name the compound that hydrolyses to benzaldehyde in the commercial method from toluene.", answer: "Benzal chloride, C₆H₅CHCl₂" },
      ],
      pyqExampleId: "356a81ad-19ad-474b-a8e2-1838bdad2415",
      traps: [
        {
          title: "Etard reaction on benzene",
          body: "The Etard reaction needs a CH₃ group to oxidise, so it starts from TOLUENE. Benzene gets a CHO group by the Gatterman-Koch reaction.",
        },
        {
          title: "Friedel-Crafts acylation giving an aldehyde",
          body: "An acid chloride puts R-CO on the ring, so the product is a KETONE (acetophenone from acetyl chloride), never an aldehyde.",
        },
        {
          title: "Leaving the catalyst off the arrow",
          body: "Write anhydrous AlCl₃ over the arrow in Gatterman-Koch and Friedel-Crafts equations. Without it the equation is incomplete.",
        },
        {
          title: "Mixing up the natural aldehydes",
          body: "Vanilla beans give vanillin; meadowsweet gives salicylaldehyde (2-hydroxybenzaldehyde); cinnamon gives cinnamaldehyde.",
        },
      ],
    },
  ],
};
