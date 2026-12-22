import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Coordination Compounds",
  title: "Bonding: Valence Bond Theory and Crystal Field Splitting",
  oneLineDefinition:
    "Valence bond theory explains a complex by hybrid orbitals on the metal that accept the ligands' lone pairs, giving its shape and magnetism; crystal field theory splits the five d orbitals into t₂g and e_g sets by an energy Δo, and whether Δo is bigger than the pairing energy decides high or low spin.",
  whyItMatters:
    "7 questions, the biggest page of the chapter, and all written. Every sitting from 2024 to 2026 asked a bonding answer: valence bond theory for [Co(NH₃)₆]³⁺ (2024 and 2026 Exam 1) or [Ni(CN)₄]²⁻ (2026 Exam 2), the octahedral splitting diagram (2024, 2025 and 2026 Exam 2), and in 2024 the spectrochemical series with the chelate effect.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kaccc-vbt-three-marks",
      name: "Valence bond theory: hybridisation, geometry and magnetism",
      intuition:
        "The metal ion has to clear out empty orbitals to take the ligands' electron pairs. A strong-field ligand such as CN⁻ squeezes the metal's d electrons into pairs, so inner 3d orbitals become free and the complex has few or no unpaired electrons. A weak-field ligand such as F⁻ or Cl⁻ leaves the d electrons spread out, and the metal must use its outer 4d orbitals. The orbitals used fix the shape; the electrons left unpaired fix the magnetism.",
      definition:
        "Write a 3-mark answer in this order, one step a line:\n" +
        "- **1. Configuration:** the atom, then the ion (remove 4s electrons first): Co [Ar]3d⁷4s², Co³⁺ [Ar]3d⁶.\n" +
        "- **2. The ligand:** strong field (CN⁻, CO, en, and NH₃ with Co³⁺) pairs the d electrons; weak field (F⁻, Cl⁻, H₂O) does not.\n" +
        "- **3. Hybridisation:** the empty orbitals mix. sp³ (4s + three 4p), dsp² (one 3d + 4s + two 4p), d²sp³ (two 3d + 4s + three 4p, inner orbital), sp³d² (4s + three 4p + two 4d, outer orbital).\n" +
        "- **4. Geometry:** sp³ tetrahedral, dsp² square planar, d²sp³ and sp³d² octahedral.\n" +
        "- **5. Magnetic property:** any unpaired electron makes it paramagnetic; none makes it diamagnetic.\n" +
        "- **Limits of VBT:** it does not explain colour, does not tell weak from strong ligands, gives no quantitative magnetic data and cannot predict square planar against tetrahedral for coordination number 4.",
      formula: {
        label: "Hybrid orbitals needed",
        latex: "\\text{number of hybrid orbitals} = \\text{coordination number}",
      },
      authoredExample: {
        prompt:
          "On the basis of valence bond theory, explain the hybridisation, geometry and magnetic property of \\([\\text{Fe}(\\text{CN})_6]^{4-}\\). (Atomic number of Fe = 26)",
        steps: [
          "Oxidation state: \\(x + 6(-1) = -4\\), so iron is \\(\\text{Fe}^{2+}\\).",
          "Fe: \\([\\text{Ar}]3d^64s^2\\); \\(\\text{Fe}^{2+}\\): \\([\\text{Ar}]3d^6\\), four unpaired electrons in the free ion.",
          "\\(\\text{CN}^-\\) is a strong-field ligand: the six 3d electrons pair up in three 3d orbitals, leaving two 3d orbitals empty.",
          "Two 3d, one 4s and three 4p orbitals give six \\(d^2sp^3\\) hybrid orbitals, which take six electron pairs from six \\(\\text{CN}^-\\) (inner orbital complex).",
          "\\(d^2sp^3\\) gives an octahedral shape; no unpaired electron is left.",
        ],
        answer: "d²sp³, octahedral, inner orbital, diamagnetic",
      },
      selfCheckExample: {
        prompt: "\\([\\text{Cr}(\\text{NH}_3)_6]^{3+}\\) is an inner orbital complex, yet it is paramagnetic. Explain. (Atomic number of Cr = 24)",
        steps: [
          "Cr is \\([\\text{Ar}]3d^54s^1\\), so \\(\\text{Cr}^{3+}\\) is \\(3d^3\\): one electron in each of three 3d orbitals, and two 3d orbitals are already empty.",
          "Those two empty 3d orbitals join 4s and three 4p for \\(d^2sp^3\\), with no pairing needed, so three electrons stay unpaired.",
        ],
        answer: "d²sp³ octahedral, but 3 unpaired electrons, so paramagnetic",
      },
      practiceSet: [
        { prompt: "How many unpaired electrons does the outer orbital complex \\([\\text{FeF}_6]^{3-}\\) have?", answer: "Five: Fe³⁺ is 3d⁵ and F⁻ does not pair them (sp³d²)" },
        { prompt: "State the hybridisation and magnetic behaviour of \\([\\text{Co}(\\text{C}_2\\text{O}_4)_3]^{3-}\\).", answer: "d²sp³ (inner orbital), octahedral, diamagnetic" },
        { prompt: "Name one property of complexes that valence bond theory cannot explain.", answer: "Their colour" },
      ],
      pyqExampleId: "9840ade7-d51f-4463-b497-1c7ae0753a80",
      traps: [
        {
          title: "Taking 4s electrons last",
          body: "Electrons leave 4s before 3d. Co³⁺ is 3d⁶, not 3d⁴4s². A wrong count of d electrons spoils every later line of the answer.",
        },
        {
          title: "Not saying the ligand is strong field",
          body: "The pairing step needs its reason. Write that the ligand is strong field and forces the d electrons to pair; without that line the empty 3d orbitals appear from nowhere and a mark is lost.",
        },
        {
          title: "Assuming four ligands means tetrahedral",
          body: "Four ligands can sit in a tetrahedron (sp³) or in a square plane (dsp²). Only the electron filling decides: a strong-field ligand on nickel(II) empties one 3d orbital, and the complex turns square planar.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kaccc-octahedral-split",
      name: "Crystal field splitting in an octahedral field, high and low spin",
      intuition:
        "Six ligands come in along the x, y and z axes. The two d orbitals that point straight at them (d of x² − y² and d of z²) are pushed up in energy by the repulsion; the three that point between the axes drop. The gap between the two sets is Δo. A new electron then has a choice: climb the gap into e_g, or pay the pairing energy P to share a t₂g orbital. Whichever costs less wins.",
      definition:
        "- **Crystal field theory:** an electrostatic model; ligands are point charges (anions) or point dipoles (neutral molecules), and the five d orbitals, equal in energy in the free ion, lose their degeneracy.\n" +
        "- **Octahedral splitting:** \\(e_g\\) (\\(d_{x^2-y^2}\\), \\(d_{z^2}\\)) rises by \\(\\tfrac{3}{5}\\Delta_o\\); \\(t_{2g}\\) (\\(d_{xy}\\), \\(d_{yz}\\), \\(d_{xz}\\)) falls by \\(\\tfrac{2}{5}\\Delta_o\\), measured from the average energy (the barycentre).\n" +
        "- **The diagram (2 marks):** a single level for the five degenerate d orbitals; to its right, two \\(e_g\\) lines above and three \\(t_{2g}\\) lines below; label \\(+0.6\\Delta_o\\), \\(-0.4\\Delta_o\\), the gap \\(\\Delta_o\\) and the barycentre.\n" +
        "- **Filling:** \\(d^1\\) to \\(d^3\\) go singly into \\(t_{2g}\\). From \\(d^4\\): if \\(\\Delta_o < P\\) (weak field) the next electron enters \\(e_g\\), high spin; if \\(\\Delta_o > P\\) (strong field) it pairs in \\(t_{2g}\\), low spin.\n" +
        "- **Tetrahedral field:** the splitting is inverted and smaller, \\(\\Delta_t = \\tfrac{4}{9}\\Delta_o\\), so low spin tetrahedral complexes are rare.",
      formula: {
        label: "Energies of the two sets in an octahedral field",
        latex: "E(e_g) = +0.6\\,\\Delta_o \\qquad E(t_{2g}) = -0.4\\,\\Delta_o",
        symbols: [
          { symbol: "\\(\\Delta_o\\)", meaning: "crystal field splitting energy in an octahedral field" },
          { symbol: "\\(P\\)", meaning: "pairing energy, the energy needed to put two electrons in one orbital" },
        ],
      },
      authoredExample: {
        prompt: "Write the \\(t_{2g}\\), \\(e_g\\) configuration and the number of unpaired electrons of an octahedral \\(\\text{Co}^{2+}\\) (\\(d^7\\)) complex (a) with a weak-field ligand and (b) with a strong-field ligand.",
        steps: [
          "(a) Weak field, \\(\\Delta_o < P\\): fill all five orbitals singly first: \\(t_{2g}^3e_g^2\\), then the last two pair in \\(t_{2g}\\): \\(t_{2g}^5e_g^2\\).",
          "Unpaired in (a): one in \\(t_{2g}\\) and two in \\(e_g\\), \\(1 + 2 = 3\\).",
          "(b) Strong field, \\(\\Delta_o > P\\): fill \\(t_{2g}\\) completely first: \\(t_{2g}^6\\), then the seventh electron enters \\(e_g\\): \\(t_{2g}^6e_g^1\\).",
          "Unpaired in (b): 1.",
        ],
        answer: "(a) t₂g⁵e_g², 3 unpaired, high spin (b) t₂g⁶e_g¹, 1 unpaired, low spin",
      },
      selfCheckExample: {
        prompt: "Write the configuration of an octahedral \\(\\text{Ni}^{2+}\\) (\\(d^8\\)) complex. Does it depend on the ligand?",
        steps: [
          "Six electrons fill \\(t_{2g}\\); the last two must go into \\(e_g\\) in either field.",
        ],
        answer: "t₂g⁶e_g², 2 unpaired, the same for weak and strong ligands",
      },
      practiceSet: [
        { prompt: "Write the configuration of a \\(d^3\\) ion in an octahedral field.", answer: "\\(t_{2g}^3e_g^0\\), three unpaired electrons, in any field" },
        { prompt: "Which set of d orbitals lies higher in energy in an octahedral field?", answer: "The \\(e_g\\) set (\\(d_{x^2-y^2}\\) and \\(d_{z^2}\\))" },
        { prompt: "What is the pairing energy P?", answer: "The energy needed to pair two electrons in a single orbital" },
      ],
      pyqExampleId: "692086ed-4905-4927-aca3-1b44d1ab0c6a",
      traps: [
        {
          title: "Drawing t₂g on top",
          body: "In an octahedral field the two e_g orbitals are the HIGHER set and the three t₂g the lower. The tetrahedral diagram is the one that is inverted.",
        },
        {
          title: "An unlabelled diagram",
          body: "The diagram marks go to the labels: name both sets with their orbitals, mark +0.6Δo and −0.4Δo, and show the gap Δo. Two lines with no labels earn little.",
        },
        {
          title: "Reading Δo < P the wrong way",
          body: "Small splitting (Δo < P) means it is cheaper to climb than to pair: high spin, as in t₂g³e_g¹ for d⁴. Large splitting (Δo > P) gives low spin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kaccc-ligand-strength",
      name: "The spectrochemical series and the chelate effect",
      intuition:
        "Ligands can be lined up by how widely they split the d orbitals. The order was found by measuring the light complexes absorb, not worked out from charges; in fact the anions I⁻ and Br⁻ sit at the weak end and neutral CO at the strong end. A ligand that grips with two donor atoms, such as en, also makes a ring with the metal, and a ring is harder to pull off than two separate ligands.",
      definition:
        "- **Spectrochemical series:** ligands arranged in increasing order of the crystal field splitting they produce, found from the absorption of light by complexes:\n" +
        "- I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < edta⁴⁻ < NH₃ < en < CN⁻ < CO\n" +
        "- Ligands at the weak end tend to give high spin complexes; those at the strong end give low spin complexes.\n" +
        "- **Chelate effect:** a complex in which a didentate or polydentate ligand forms rings with the metal is more stable than a similar complex of unidentate ligands.\n" +
        "- The series shows a limit of crystal field theory: treating ligands as point charges predicts that anions split most, yet anions sit at the weak end.",
      table: {
        columns: ["Ligand", "Place in the series", "Usual result"],
        rows: [
          { cells: ["\\(\\text{I}^-\\), \\(\\text{Br}^-\\), \\(\\text{Cl}^-\\)", "Weak end", "Small \\(\\Delta_o\\), high spin"] },
          { cells: ["\\(\\text{F}^-\\), \\(\\text{OH}^-\\), \\(\\text{H}_2\\text{O}\\)", "Lower middle", "High spin with most metal ions"] },
          { cells: ["\\(\\text{NH}_3\\)", "Upper middle", "Low spin with \\(\\text{Co}^{3+}\\)"] },
          { cells: ["en", "Above \\(\\text{NH}_3\\)", "Larger splitting, and a chelate ring that adds stability"] },
          { cells: ["\\(\\text{CN}^-\\), CO", "Strong end", "Large \\(\\Delta_o\\), low spin"] },
        ],
      },
      practiceSet: [
        { prompt: "Arrange \\(\\text{CN}^-\\), \\(\\text{Cl}^-\\) and \\(\\text{H}_2\\text{O}\\) in increasing order of field strength.", answer: "\\(\\text{Cl}^- < \\text{H}_2\\text{O} < \\text{CN}^-\\)" },
        { prompt: "Which ligand stands at the strong end of the spectrochemical series?", answer: "CO" },
        { prompt: "How was the order of the spectrochemical series found?", answer: "By experiment, from the light absorbed by complexes with different ligands" },
      ],
      pyqExampleId: "6282ed91-55ca-4cd1-9172-c0ece54b0b7a",
      traps: [
        {
          title: "Writing the series backwards",
          body: "The series is written in INCREASING order of splitting, from I⁻ to CO. If you write it strongest first, say so, or the order reads as wrong.",
        },
        {
          title: "Giving stability without its reason",
          body: "For which complex is more stable, the reason earns the mark: name the chelate effect and say the didentate ligand forms a ring with the metal.",
        },
      ],
    },
  ],
};
