import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 9 Hydrocarbons. Checked against the NCERT text
 * (the book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Hydrocarbons",
  chapterSlug: "hydrocarbons",
  source: "NCERT Chemistry Part II (CBSE Class 11), Chapter 9",
  keyPoints: [
    {
      term: "Alkanes: structure",
      text: "Saturated, general formula **CₙH₂ₙ₊₂**. Each carbon is **sp³**, tetrahedral; C-C **154 pm**, C-H 112 pm, formed by head-on overlap.",
    },
    {
      term: "Preparing alkanes",
      text: "**Hydrogenation** of alkenes and alkynes over Pt, Pd or Ni. Alkyl halides with Zn/H⁺. **Wurtz reaction:** R-X + 2Na in dry ether gives R-R (higher alkanes with an **even** number of carbons). **Decarboxylation:** sodium salt of an acid heated with **soda lime** gives an alkane with **one carbon less**. **Kolbe's electrolytic method** on sodium or potassium salts.",
    },
    {
      term: "Halogenation of alkanes",
      text: "Substitution of H by halogen in light or heat. Rate: **F₂ > Cl₂ > Br₂ > I₂**; for H atoms, **3° > 2° > 1°**. Goes by a **free radical chain** mechanism: **initiation** (Cl₂ homolysis), **propagation**, **termination**; termination explains the **ethane** by-product in chlorination of methane.",
    },
    {
      term: "Other alkane reactions",
      text: "**Combustion** gives CO₂ and H₂O. **Isomerisation** (n-alkanes to branched, anhydrous AlCl₃ + HCl). **Aromatisation (reforming):** n-alkanes of six or more carbons, at 773 K and 10-20 atm over oxides of V, Mo or Cr on alumina, give benzene and its homologues. **Pyrolysis (cracking):** heating breaks higher alkanes into lower ones.",
    },
    {
      term: "Conformations of ethane",
      text: "Arrangements interconverted by **rotation about the C-C single bond**; bond angles and lengths stay the same. **Eclipsed:** H atoms as close as possible; **staggered:** as far apart as possible. Shown by **Sawhorse** and **Newman** projections. The staggered form has the **least torsional strain** and is more stable, but the conformers cannot be isolated.",
    },
    {
      term: "Alkenes: structure and isomerism",
      text: "General formula **CₙH₂ₙ**; C=C is one strong **σ** (sp²-sp²) and one weaker **π** bond, length **134 pm**. Alkenes show structural and **geometrical (cis-trans)** isomerism. cis-But-2-ene is **polar** (μ = 0.33 D); trans is almost **non-polar**. The trans isomer of a solid usually has the **higher melting point**.",
    },
    {
      term: "Preparing alkenes",
      text: "Partial reduction of alkynes with **Lindlar's catalyst** (Pd on charcoal deactivated with sulphur compounds or quinoline) gives **cis** alkenes; **Na in liquid ammonia** gives **trans** alkenes. Also **dehydrohalogenation** of alkyl halides (alcoholic KOH), dehalogenation of vicinal dihalides (Zn) and **acidic dehydration** of alcohols.",
    },
    {
      term: "Markovnikov's rule",
      text: "In addition of HX to an unsymmetrical alkene, the **negative part** of the reagent goes to the carbon with **fewer hydrogen atoms**: propene + HBr gives **2-bromopropane** (major). The reaction goes through the **more stable carbocation**. H₂SO₄ and acid-catalysed water also add by this rule.",
    },
    {
      term: "Peroxide (Kharasch) effect",
      text: "With a **peroxide**, HBr adds to an unsymmetrical alkene **against Markovnikov's rule** (propene gives 1-bromopropane), by a **free radical** mechanism. It is **not seen with HCl or HI**.",
    },
    {
      term: "Oxidation and ozonolysis",
      text: "**Baeyer's reagent** (cold, dilute, alkaline KMnO₄) turns alkenes to **vicinal glycols**, and its pink colour fades: a test for unsaturation. Acidic KMnO₄ or K₂Cr₂O₇ cleaves the alkene to ketones or acids. **Ozonolysis:** O₃ gives an **ozonide**, cleaved by **Zn-H₂O** to aldehydes and ketones.",
    },
    {
      term: "Alkynes",
      text: "General formula **CₙH₂ₙ₋₂**; C≡C is one σ and two π bonds, **120 pm**, linear (sp). H on a triply bonded carbon is **acidic** (sp carbon has **50% s character**, most electronegative): ethyne reacts with Na or NaNH₂, ethene and ethane do not. HX adds by Markovnikov's rule to give **gem dihalides**. Red hot iron tube at 873 K: ethyne trimerises to **benzene**.",
    },
    {
      term: "Benzene: structure",
      text: "**Kekulé** (1865): a ring of alternate single and double bonds, made to **oscillate** to explain one 1,2-dibromobenzene. X-ray: all six C-C bonds **139 pm**, between single (154) and double (133). Resonance and **six delocalised π electrons** make benzene more stable than cyclohexatriene, so it prefers **substitution** to addition.",
    },
    {
      term: "Aromaticity",
      text: "**Hückel's rule**: a compound is aromatic if it is **planar**, has **complete delocalisation** of π electrons in the ring, and has **(4n + 2) π electrons** (n = 0, 1, 2, ...). Benzene has 6 (n = 1).",
    },
    {
      term: "Electrophilic substitution and directing groups",
      text: "**Nitration** (conc. HNO₃ + H₂SO₄, electrophile NO₂⁺), **halogenation** (FeCl₃), **sulphonation**, **Friedel-Crafts alkylation and acylation** (anhydrous AlCl₃). **o,p-directing, activating:** -OH, -NH₂, -OCH₃, -CH₃. **Halogens:** o,p-directing but deactivating. **Meta, deactivating:** -NO₂, -CN, -CHO, -COR, -COOH, -SO₃H. Benzene and fused polynuclear hydrocarbons are **carcinogenic**.",
    },
  ],
  formulas: [
    { label: "Alkanes, alkenes, alkynes", latex: "\\text{C}_n\\text{H}_{2n+2},\\quad \\text{C}_n\\text{H}_{2n},\\quad \\text{C}_n\\text{H}_{2n-2}" },
    {
      label: "Combustion of an alkane",
      latex: "\\text{C}_n\\text{H}_{2n+2} + \\left(\\frac{3n+1}{2}\\right)\\text{O}_2 \\rightarrow n\\text{CO}_2 + (n+1)\\text{H}_2\\text{O}",
    },
    { label: "Wurtz reaction", latex: "2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R-R} + 2\\text{NaX}" },
    {
      label: "Decarboxylation",
      latex: "\\text{RCOONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\,\\Delta} \\text{R-H} + \\text{Na}_2\\text{CO}_3",
    },
    { label: "Hückel's rule", latex: "\\pi\\ \\text{electrons} = 4n + 2,\\quad n = 0, 1, 2, \\ldots" },
  ],
  derivations: [
    {
      title: "Free radical chlorination of methane",
      steps: [
        "Initiation: \\(\\text{Cl}_2 \\xrightarrow{h\\nu} 2\\,\\dot{\\text{Cl}}\\) (homolysis).",
        "Propagation: \\(\\text{CH}_4 + \\dot{\\text{Cl}} \\rightarrow \\dot{\\text{C}}\\text{H}_3 + \\text{HCl}\\), then \\(\\dot{\\text{C}}\\text{H}_3 + \\text{Cl}_2 \\rightarrow \\text{CH}_3\\text{Cl} + \\dot{\\text{Cl}}\\).",
        "Termination: radicals combine, e.g. \\(\\dot{\\text{C}}\\text{H}_3 + \\dot{\\text{C}}\\text{H}_3 \\rightarrow \\text{CH}_3\\text{CH}_3\\), which is why ethane appears as a by-product.",
      ],
    },
    {
      title: "HBr adds to propene: Markovnikov",
      steps: [
        "H⁺ adds to the double bond, giving either a 1° carbocation \\(\\text{CH}_3\\text{CH}_2\\overset{+}{\\text{C}}\\text{H}_2\\) or a 2° carbocation \\(\\text{CH}_3\\overset{+}{\\text{C}}\\text{HCH}_3\\).",
        "The 2° carbocation is more stable, so it forms faster.",
        "Br⁻ attacks it, giving 2-bromopropane as the major product.",
      ],
    },
    {
      title: "Why ethyne is acidic",
      steps: [
        "In ethyne the C-H bond uses an sp orbital (50% s); in ethene sp² (33%), in ethane sp³ (25%).",
        "More s character makes the carbon more electronegative, pulling the C-H bond pair towards itself.",
        "So H leaves as H⁺ more easily: ethyne reacts with Na or NaNH₂, while ethene and ethane do not.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Conformations of ethane",
      labels: ["Sawhorse: eclipsed and staggered", "Newman: front carbon as a dot", "rear carbon as a circle"],
    },
    {
      title: "Orbital picture of ethene",
      labels: ["sp²-sp² σ bond", "π cloud above and below", "bond angle about 120°", "C=C 134 pm"],
    },
    {
      title: "Structure of benzene",
      labels: ["Kekulé structures", "resonance hybrid with a circle", "six delocalised π electrons", "all C-C 139 pm"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Peroxide effect only for HBr",
      body: "Anti-Markovnikov addition in the presence of peroxide is seen only with HBr, not HCl or HI.",
    },
    {
      title: "Wurtz with two different halides",
      body: "Two different alkyl halides give a mixture of three alkanes, so Wurtz is used for symmetrical (even carbon) alkanes.",
    },
    {
      title: "Decarboxylation loses a carbon",
      body: "Sodium butanoate with soda lime gives propane, not butane: the product has one carbon less than the acid.",
    },
    {
      title: "Halogens on benzene",
      body: "Halogens are ortho and para directing but deactivating: their -I effect wins on rate, their +R effect decides position.",
    },
    {
      title: "Lindlar versus Na in liquid NH₃",
      body: "Lindlar's catalyst gives cis alkenes; sodium in liquid ammonia gives trans alkenes.",
    },
  ],
};

export default sheet;
