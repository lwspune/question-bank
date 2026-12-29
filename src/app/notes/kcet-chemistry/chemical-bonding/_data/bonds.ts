import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CB_BONDS_NOTE: SubtopicNote = {
  subtopicName: "Bonds, Hybridisation and Shape",
  title: "Bonds, Hybridisation and Shape",
  oneLineDefinition:
    "Which bond forms, how the orbitals mix, and what shape and polarity follow.",
  whyItMatters:
    "5 questions, 3 of them from 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcccb-valency",
      name: "Formula and type of bond",
      intuition:
        "An atom gives, takes or shares electrons until its outer shell is full. The number it needs is its valency.",
      definition:
        "- Outer electrons 1, 2, 3: loses them. 5, 6, 7: gains or shares \\(8-\\text{outer}\\).\n" +
        "- **Ionic**: metal with non-metal, large difference in electronegativity.\n" +
        "- **Covalent**: non-metal with non-metal.\n" +
        "- **Coordinate**: both electrons of the pair come from one atom, as in \\(\\mathrm{NH_4^+}\\).\n" +
        "- Cross the valencies to get the formula: valencies 3 and 1 give \\(\\mathrm{XY_3}\\).",
      formula: {
        label: "Valency of a non-metal",
        latex: "\\text{valency}=8-\\text{outer electrons}",
      },
      authoredExample: {
        prompt: "A is \\([Ne]3s^2\\) and B is \\([He]2s^22p^5\\). Give the formula and the bond.",
        steps: [
          "A loses 2 electrons, B gains 1.",
          "A is a metal and B is a non-metal.",
        ],
        answer: "\\(\\mathrm{AB_2}\\), ionic",
      },
      selfCheckExample: {
        prompt: "An element has 4 outer electrons and joins with chlorine. Give the formula and the bond.",
        steps: [
          "It shares 4 electrons. Chlorine shares 1.",
        ],
        answer: "\\(\\mathrm{XCl_4}\\), covalent",
      },
      practiceSet: [
        { prompt: "Valency of an element with 6 outer electrons?", answer: "2" },
        { prompt: "Bond in \\(\\mathrm{MgO}\\)?", answer: "ionic" },
        { prompt: "Bond in ammonia?", answer: "covalent" },
        { prompt: "Formula from valencies 2 and 3?", answer: "\\(\\mathrm{X_3Y_2}\\)" },
      ],
      pyqExampleId: "d422ffdc-659b-4876-ab36-7fba4dacf8cc",
      traps: [
        {
          title: "Counting the inner shells",
          body: "For X, \\(3s^23p^3\\) means 5 outer electrons. The \\(2p^6\\) is not part of the outer shell.",
        },
        {
          title: "Formula right, bond wrong",
          body: "Each option has two parts. Phosphorus and chlorine are both non-metals, so an option with an ionic bond fails even before you check the formula.",
        },
        {
          title: "Which atom gets the number",
          body: "The one with the smaller valency appears more times. Chlorine has valency 1, so three chlorines are needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccb-hybrid",
      name: "Hybridisation of an atom",
      intuition:
        "Atomic orbitals mix to give equal new ones that point as far apart as they can. You only need to count how many are needed.",
      definition:
        "- Steric number = sigma bonds + lone pairs on the atom.\n" +
        "- 2: \\(sp\\), linear. 3: \\(sp^2\\), trigonal planar. 4: \\(sp^3\\), tetrahedral. 5: \\(sp^3d\\). 6: \\(sp^3d^2\\).\n" +
        "- \\(H=\\dfrac12(V+M-C+A)\\): outer electrons, single-bonded atoms, cation charge, anion charge.\n" +
        "- When a lone pair is accepted, the steric number goes up by one: \\(\\mathrm{AlCl_3}\\) (\\(sp^2\\)) to \\(\\mathrm{AlCl_4^-}\\) (\\(sp^3\\)).",
      visualizationSlug: "imat-vsepr-shapes",
      formula: {
        label: "Steric number",
        latex: "H=\\tfrac12(V+M-C+A)",
      },
      authoredExample: {
        prompt: "Find the hybridisation of nitrogen in \\(\\mathrm{NO_2^-}\\).",
        steps: [
          "\\(V=5\\), no single-bonded atoms such as H, \\(A=1\\).",
          "\\(\\dfrac12(5+1)=3\\).",
        ],
        answer: "\\(sp^2\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{BF_3}\\) takes a fluoride ion to form \\(\\mathrm{BF_4^-}\\). How does the hybridisation of B change?",
        steps: [
          "From 3 bond pairs to 4.",
        ],
        answer: "\\(sp^2\\) to \\(sp^3\\)",
      },
      practiceSet: [
        { prompt: "Hybridisation in \\(\\mathrm{BeCl_2}\\)?", answer: "\\(sp\\)" },
        { prompt: "Hybridisation of O in \\(\\mathrm{H_2O}\\)?", answer: "\\(sp^3\\)" },
        { prompt: "Hybridisation of S in \\(\\mathrm{SF_6}\\)?", answer: "\\(sp^3d^2\\)" },
        { prompt: "Hybridisation of C in \\(\\mathrm{CO_3^{2-}}\\)?", answer: "\\(sp^2\\)" },
      ],
      pyqExampleId: "1e1d7ae2-6a86-414c-afd8-efb2a6acee5f",
      traps: [
        {
          title: "Counting pi bonds",
          body: "\\(\\mathrm{NO_2^+}\\) has two double bonds, but only two sigma bonds. The pi bonds do not need hybrid orbitals.",
        },
        {
          title: "Sign of the charge",
          body: "For a cation take the charge away, for an anion add it. \\(\\mathrm{NO_2^+}\\) gives \\(\\dfrac{5-1}2=2\\) and \\(\\mathrm{NO_3^-}\\) gives \\(\\dfrac{5+1}2=3\\).",
        },
        {
          title: "The order asked",
          body: "All the options hold the same three hybrid types in a different order. Match them with the ions in the order given.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccb-dipole",
      name: "Dipole moment, angle and bond length",
      intuition:
        "A bond dipole is an arrow. The molecule is polar only if the arrows do not cancel.",
      definition:
        "- **Zero dipole**: \\(\\mathrm{BF_3}\\), \\(\\mathrm{CO_2}\\), \\(\\mathrm{CCl_4}\\), \\(\\mathrm{BeCl_2}\\), \\(\\mathrm{SF_6}\\), all with a symmetrical shape.\n" +
        "- \\(\\mathrm{NH_3}\\) (1.47 D) > \\(\\mathrm{NF_3}\\) (0.23 D). In \\(\\mathrm{NF_3}\\) the bond dipoles act against the lone pair.\n" +
        "- **Bond angle**: linear 180° > trigonal 120° > tetrahedral 109.5° > octahedral 90°.\n" +
        "- **Bond length** rises with the size of the atoms: HF < HCl < HBr < HI.\n" +
        "- **Hydrogen bond** strength: HF > \\(\\mathrm{H_2O}\\) > \\(\\mathrm{NH_3}\\).",
      visualizationSlug: "jee-nh3-nf3-dipoles",
      formula: {
        label: "Dipole moment",
        latex: "\\mu=q\\times d",
      },
      authoredExample: {
        prompt: "Which has a dipole moment: \\(\\mathrm{CO_2}\\), \\(\\mathrm{SO_2}\\), \\(\\mathrm{CCl_4}\\)?",
        steps: [
          "\\(\\mathrm{CO_2}\\) is linear and \\(\\mathrm{CCl_4}\\) tetrahedral, so the arrows cancel.",
          "\\(\\mathrm{SO_2}\\) is bent.",
        ],
        answer: "\\(\\mathrm{SO_2}\\)",
      },
      selfCheckExample: {
        prompt: "Arrange \\(\\mathrm{H_2O}\\), \\(\\mathrm{BF_3}\\), \\(\\mathrm{BeF_2}\\) by bond angle, largest first.",
        steps: [
          "180° for the linear one, 120° for the planar one, 104.5° for water.",
        ],
        answer: "\\(\\mathrm{BeF_2}\\) > \\(\\mathrm{BF_3}\\) > \\(\\mathrm{H_2O}\\)",
      },
      practiceSet: [
        { prompt: "Dipole moment of \\(\\mathrm{BF_3}\\)?", answer: "0" },
        { prompt: "Longer bond: HF or HI?", answer: "HI" },
        { prompt: "More polar: \\(\\mathrm{NH_3}\\) or \\(\\mathrm{NF_3}\\)?", answer: "\\(\\mathrm{NH_3}\\)" },
        { prompt: "Angle in methane?", answer: "109.5°" },
      ],
      pyqExampleId: "57d3537f-bc1a-480a-84c0-2aad2dd7d0de",
      traps: [
        {
          title: "Polar bond, polar molecule",
          body: "The B-F bond is very polar, yet \\(\\mathrm{BF_3}\\) has zero dipole moment, as the three arrows cancel.",
        },
        {
          title: "Looking for the wrong order",
          body: "The question asked for the order that does NOT agree. Three true statements lead to one letter only.",
        },
        {
          title: "Strength and number of hydrogen bonds",
          body: "One HF hydrogen bond is the strongest, but water boils higher because each molecule forms more of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccb-resonance",
      name: "Resonance and formal charge",
      intuition:
        "Sometimes one drawing cannot show the real molecule. The true structure is one average of several drawings, not a jump between them.",
      definition:
        "- In resonance structures **only electrons move**. The atoms stay in place.\n" +
        "- \\(\\mathrm{CO_3^{2-}}\\) has three equivalent structures. All C-O bonds are equal, with bond order \\(\\dfrac43\\).\n" +
        "- Formal charge \\(=V-L-\\dfrac12B\\): outer electrons, lone electrons, shared electrons.\n" +
        "- Other examples: \\(\\mathrm{O_3}\\) and \\(\\mathrm{NO_2^-}\\) (2 structures), \\(\\mathrm{NO_3^-}\\) (3), benzene (2).",
      formula: {
        label: "Formal charge",
        latex: "FC=V-L-\\tfrac12B",
      },
      authoredExample: {
        prompt: "Find the formal charge on a singly bonded oxygen in the carbonate ion.",
        steps: [
          "6 outer electrons, 6 lone electrons, 2 shared.",
          "\\(6-6-\\dfrac22\\).",
        ],
        answer: "−1",
      },
      selfCheckExample: {
        prompt: "Find the N-O bond order in \\(\\mathrm{NO_3^-}\\).",
        steps: [
          "4 bonds shared over 3 places.",
        ],
        answer: "\\(\\dfrac43\\)",
      },
      practiceSet: [
        { prompt: "Formal charge on C in carbonate?", answer: "0" },
        { prompt: "Do atoms move in resonance?", answer: "no" },
        { prompt: "Bond order in \\(\\mathrm{O_3}\\)?", answer: "1.5" },
        { prompt: "Number of resonance structures of carbonate?", answer: "3" },
      ],
      pyqExampleId: "2535e942-f81c-411f-ab78-73e76a7875b4",
      traps: [
        {
          title: "The charge on the ion",
          body: "The ion has charge \\(-2\\), but carbon has formal charge 0. The two negative charges are on two of the oxygens.",
        },
        {
          title: "One short and two long bonds",
          body: "A single drawing shows one double bond and two single ones. Measurements show three equal bonds.",
        },
        {
          title: "Changing positions",
          body: "A structure with atoms in new places is an isomer, not a resonance form.",
        },
      ],
    },
  ],
};
