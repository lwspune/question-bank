import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SS_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Solids and Unit Cells",
  title: "Solids and Unit Cells",
  oneLineDefinition:
    "Types of solid, the count of atoms in a cell, and the size of a cell.",
  whyItMatters:
    "8 questions, 3 from 2023. One table does most of the work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccss-types",
      name: "Types of solid",
      intuition:
        "What sits at the lattice points, and what holds it there, decides the hardness, the melting point and whether it conducts.",
      definition:
        "- **Molecular**: ice, \\(\\mathrm{I_2}\\), solid \\(\\mathrm{CO_2}\\). Soft, low melting.\n" +
        "- **Ionic**: \\(\\mathrm{NaCl}\\), \\(\\mathrm{MgO}\\). Hard, brittle, conducts only when melted or dissolved.\n" +
        "- **Metallic**: Mg, Cu. Conducts as a solid.\n" +
        "- **Covalent network**: diamond, \\(\\mathrm{SiC}\\), \\(\\mathrm{SiO_2}\\). Very hard. Graphite is soft and conducts.\n" +
        "- **Crystalline**: long-range order, sharp melting point, **anisotropic**.\n" +
        "- **Amorphous**: short-range order, softens over a range, **isotropic**. Glass, rubber, plastics.",
      formula: {
        label: "Direction and order",
        latex: "\\text{crystalline: anisotropic}\\qquad\\text{amorphous: isotropic}",
      },
      authoredExample: {
        prompt: "A solid melts sharply at 1074 K, is brittle, and conducts only when molten. What type is it?",
        steps: [
          "Conducting only when molten means that ions are present.",
        ],
        answer: "Ionic",
      },
      selfCheckExample: {
        prompt: "Is quartz glass crystalline or amorphous?",
        steps: [
          "Its atoms have no long-range order.",
        ],
        answer: "Amorphous",
      },
      practiceSet: [
        { prompt: "Type of solid: dry ice?", answer: "molecular" },
        { prompt: "Type of solid: diamond?", answer: "covalent network" },
        { prompt: "Do amorphous solids have a sharp melting point?", answer: "no" },
        { prompt: "Is a crystal isotropic?", answer: "no" },
      ],
      pyqExampleId: "a641937f-3259-483d-9fa9-c3d4aa048d70",
      traps: [
        {
          title: "Magnesium and magnesium oxide",
          body: "Mg is a metal and MgO is ionic. In the matching question both stand in the same column.",
        },
        {
          title: "Not true about amorphous solids",
          body: "Old glass can become partly crystalline, so statements about crystallising are true. \"Anisotropic\" is the false one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccss-count",
      name: "Crystal systems and atoms per cell",
      intuition:
        "An atom at a corner is shared by eight cells. So only the part inside the cell counts for this cell.",
      definition:
        "- Corner \\(\\dfrac18\\), edge \\(\\dfrac14\\), face \\(\\dfrac12\\), inside 1.\n" +
        "- **Simple cubic** 1, **bcc** 2, **fcc** 4 atoms per cell.\n" +
        "- A cube has 8 corners, 12 edges, 6 faces and **4 body diagonals**.\n" +
        "- **Cubic**: \\(a=b=c\\), all angles 90°. **Hexagonal**: \\(a=b\\ne c\\), \\(\\gamma=120^\\circ\\), as in graphite and ZnO.\n" +
        "- **Tetragonal**: \\(a=b\\ne c\\), all 90°. **Rhombohedral**: \\(a=b=c\\), equal angles, not 90°.",
      visualizationSlug: "cet-unit-cell-counting",
      formula: {
        label: "Atoms in a cell",
        latex: "Z=\\dfrac{\\text{corners}}8+\\dfrac{\\text{edges}}4+\\dfrac{\\text{faces}}2+\\text{inside}",
      },
      authoredExample: {
        prompt: "Atoms A are at the corners and B at the centres of the faces of a cube. Find the formula.",
        steps: [
          "A: \\(\\dfrac88=1\\). B: \\(\\dfrac62=3\\).",
        ],
        answer: "\\(\\mathrm{AB_3}\\)",
      },
      selfCheckExample: {
        prompt: "A cube has atoms at all corners and at the centres of all edges. How many atoms are in the cell?",
        steps: [
          "\\(1+\\dfrac{12}4\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Atoms in an fcc cell?", answer: "4" },
        { prompt: "Share of an edge atom?", answer: "\\(\\dfrac14\\)" },
        { prompt: "Body diagonals in a cube?", answer: "4" },
        { prompt: "Angle that marks the hexagonal system?", answer: "120°" },
      ],
      pyqExampleId: "6c49e71c-4cf6-4a42-9a94-2d38a314907d",
      traps: [
        {
          title: "Counting the diagonal atoms once",
          body: "Two atoms on each of 4 body diagonals make 8 atoms, all inside. With the corners it is \\(8+1=9\\).",
        },
        {
          title: "8 or 9",
          body: "8 was an option for those who forget the corners. Eight corners together still give one atom.",
        },
        {
          title: "Graphite is hexagonal",
          body: "Zinc blende is cubic. The angle 120° in the question points to the hexagonal system at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccss-size",
      name: "Radius, packing and density",
      intuition:
        "Atoms touch along one line of the cube: the edge, the body diagonal or the face diagonal. That line gives the radius.",
      definition:
        "- **Simple cubic**: \\(r=\\dfrac a2\\), filled 52.4%, empty 47.6%.\n" +
        "- **bcc**: \\(r=\\dfrac{\\sqrt3}4a\\), filled 68%, empty 32%.\n" +
        "- **fcc**: \\(r=\\dfrac a{2\\sqrt2}\\), filled 74%, empty 26%.\n" +
        "- **Density**: \\(d=\\dfrac{ZM}{a^3N_A}\\). Mass of one cell \\(=d\\,a^3\\).\n" +
        "- 1 pm \\(=10^{-10}\\) cm, 1 Å \\(=10^{-8}\\) cm \\(=10^{-10}\\) m.",
      visualizationSlug: "cet-edge-length-radius",
      formula: {
        label: "Density of a crystal",
        latex: "d=\\dfrac{Z\\,M}{a^3\\,N_A}",
      },
      authoredExample: {
        prompt: "A bcc metal has edge 300 pm and molar mass 54 g/mol. Find its density. Take the Avogadro number as 6 × 10²³.",
        steps: [
          "\\(a^3=(3\\times10^{-8})^3=2.7\\times10^{-23}\\) cm³.",
          "\\(\\dfrac{2\\times54}{2.7\\times10^{-23}\\times6\\times10^{23}}=\\dfrac{108}{16.2}\\).",
        ],
        answer: "6.67 g/cm³",
      },
      selfCheckExample: {
        prompt: "An fcc metal has edge 400 pm. Find the radius of its atoms.",
        steps: [
          "\\(\\dfrac{400}{2\\times1.414}\\).",
        ],
        answer: "141 pm",
      },
      practiceSet: [
        { prompt: "Empty space in fcc?", answer: "26%" },
        { prompt: "Atoms touch along which line in bcc?", answer: "body diagonal" },
        { prompt: "\\(r\\) in simple cubic for \\(a=300\\) pm?", answer: "150 pm" },
        { prompt: "200 pm in cm?", answer: "\\(2\\times10^{-8}\\) cm" },
      ],
      pyqExampleId: "fb3e2688-4334-4b7a-9b31-7441e6df2b67",
      traps: [
        {
          title: "Power of ten for volume",
          body: "\\(64\\) Å³ \\(=64\\times10^{-30}\\) m³ \\(=6.4\\times10^{-29}\\) m³. The option \\(64\\times10^{-29}\\) is ten times too big.",
        },
        {
          title: "Filled or vacant",
          body: "68% of a bcc cell is filled. The question asked for the vacant part, 32%.",
        },
        {
          title: "Cells or atoms",
          body: "4.5 g holds \\(1.67\\times10^{22}\\) cells. Multiply by 4 for the atoms in an fcc crystal.",
        },
        {
          title: "Diagonal in place of radius",
          body: "\\(\\sqrt3a\\) is the whole body diagonal, which is \\(4r\\). Divide by 4.",
        },
      ],
    },
  ],
};
