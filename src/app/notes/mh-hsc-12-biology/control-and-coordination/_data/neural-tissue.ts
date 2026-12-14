import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_NEURAL_TISSUE_NOTE: SubtopicNote = {
  subtopicName: "Neural Tissue",
  title: "Neural Tissue: Neurons and Neuroglia",
  oneLineDefinition:
    "The parts of a multipolar neuron, nerves, tracts and ganglia, medullated and non-medullated fibres, and the six kinds of neuroglial cells.",
  whyItMatters:
    "Four exercise questions: the part of a neuron that receives an impulse, ganglia, the cells that make myelin in the PNS, and a table of glial cells and their work.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-neuron",
      name: "The neuron",
      intuition:
        "A neuron is a cell built for messages: many short branches (dendrons) take messages in, one long cable (the axon) sends them out.",
      definition:
        "**Neurons** are the structural and functional units of the nervous system. A **multipolar neuron** has three parts:\n" +
        "- **Cyton (cell body):** a central nucleus with nucleolus; **Nissl's granules** (riboprotein, help make the enzymes for neurotransmitters) and **neurofibrils** (transmit impulses).\n" +
        "- **Dendrons:** many short branched processes ending in **dendrites**; they carry messages **towards** the cyton.\n" +
        "- **Axon:** a single long process from the **axon hillock**, with no Nissl's granules, ending in **telodendrons**; it carries messages **away** from the cyton.\n\n" +
        "- A **nerve** is a bundle of axons outside the CNS; inside the CNS the same is a **tract**.\n" +
        "- Cytons lie in the brain, spinal cord and **ganglia**; a ganglion is a group of cell bodies **outside** the CNS.\n" +
        "- **Medullated** nerves have a **myelin (medullary) sheath** and **neurilemma** and conduct about **50 times faster** than **non-medullated** nerves, which have only neurilemma.\n" +
        "- Coverings: **endoneurium** around a fascicle, **perineurium** around a few, **epineurium** around the whole nerve.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Dendron", "Carries impulse towards the cyton"] },
          { cells: ["Axon", "Carries impulse away from the cyton"] },
          { cells: ["Nerve and tract", "Bundle of axons outside and inside the CNS"] },
          { cells: ["Ganglion", "Cell bodies outside the CNS"], pyqExampleId: "4f193a2b-2ca3-4e0c-a0c8-db1628661f91" },
          { cells: ["Basal nuclei", "Cell bodies inside the white matter of the brain"] },
        ],
      },
      pyqExampleId: "fce83941-7d76-46d5-ab17-ca63bb04ded6",
      selfCheckExample: {
        prompt: "Nissl's granules are seen in the cyton and the dendrons. Are they in the axon?",
        steps: ["The axon arises at the axon hillock and is a bundle of neurofibrils."],
        answer: "No; Nissl's granules are absent in the axon.",
      },
      practiceSet: [
        { prompt: "Name the branches at the end of an axon.", answer: "Telodendrons" },
        { prompt: "How much faster do medullated nerves conduct?", answer: "About 50 times faster" },
      ],
      traps: [
        {
          title: "Ganglion is outside, nucleus is inside",
          body: "A group of cell bodies **outside** the CNS is a **ganglion**; inside the brain's white matter it is a **nucleus** (basal nuclei).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-neuroglia",
      name: "Neuroglial cells",
      intuition:
        "Neurons carry the messages; the glial cells are their support crew: insulation, cleaning, feeding and the brain's fluid.",
      definition:
        "**Neuroglia (glial cells)** are the supporting cells of the CNS and PNS. They outnumber neurons and, like neurons, come from **ectoderm**.\n" +
        "- **CNS:** **oligodendrocytes**, **microglia**, **astrocytes**, **ependymal cells**.\n" +
        "- **PNS:** **Schwann cells** and **satellite cells**.\n\n" +
        "**Myelin** is an insulating sheath of protein and fat that speeds up impulses; it is made by **oligodendrocytes** in the CNS and by **Schwann cells** in the PNS.",
      table: {
        columns: ["Location", "Cell", "Function"],
        rows: [
          { cells: ["CNS", "Oligodendrocytes", "Myelin around central axons (white matter)"] },
          { cells: ["CNS", "Microglia", "Brain macrophages from monocytes; immune response"] },
          { cells: ["CNS", "Astrocytes", "Star shaped, most abundant in CNS; blood-brain barrier, neurotransmitters"] },
          { cells: ["CNS", "Ependymal cells", "Line ventricles and central canal; produce CSF"] },
          { cells: ["PNS", "Schwann cells", "Myelin around PNS nerves; most abundant in PNS"] },
          { cells: ["PNS", "Satellite cells", "Support the functions of neurons"], pyqExampleId: "010b29bc-1345-4e46-bcd3-362d50b208f4" },
        ],
      },
      pyqExampleId: "c16c5913-b78a-48d4-a4bd-7e10143321d8",
      selfCheckExample: {
        prompt: "Which glial cell would you expect to multiply at the site of a brain injury to clear dead cells?",
        steps: ["Clearing debris is the work of macrophages.", "The brain's macrophages are a glial cell type."],
        answer: "Microglia.",
      },
      practiceSet: [
        { prompt: "Which cells form myelin in the CNS?", answer: "Oligodendrocytes" },
        { prompt: "Which glial cells help keep the blood-brain barrier?", answer: "Astrocytes" },
      ],
      traps: [
        {
          title: "Myelin makers by location",
          body: "**Oligodendrocytes** in the **CNS**, **Schwann cells** in the **PNS**. Satellite cells make no myelin.",
        },
      ],
    },
  ],
};
