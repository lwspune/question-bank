import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_NEURAL_TISSUE_NOTE: SubtopicNote = {
  subtopicName: "Neural Tissue",
  title: "Neural Tissue: Parts of a Neuron and the Glial Cells",
  oneLineDefinition:
    "The cyton, dendrons and axon of a multipolar neuron with what each carries, nerve versus tract, and the six kinds of neuroglial cells with their jobs.",
  whyItMatters:
    "8 questions, all from 2026. Five are on the glial cells: myelin makers of the CNS and PNS (23 April Shift I, 24 April Shift II), the blood brain barrier (26 April Shift I), microglia (25 April Shift I) and a four-pair match. Three are on the neuron: dendrons, the axon and Nissl's granules, each as a 'pick the wrong statement'.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-neuron",
      name: "The parts of a neuron",
      intuition:
        "A neuron is a house with many front doors and one long driveway. The dendrons are the doors where messages come in, the cyton is the house that runs everything, and the axon is the driveway that carries the message out to the next house.",
      definition:
        "A **multipolar neuron** has three parts.\n" +
        "- **Cyton (cell body):** nucleus with neuroplasm. **Nissl's granules** are **riboprotein** bodies that help make the enzyme needed to form the neurotransmitter. **Neurofibrils** help in transmitting the impulse.\n" +
        "- **Dendrons:** many small **conical** processes from the cyton, branching into fine dendrites. **Nissl's granules and neurofibrils** are both seen at their base. They carry the message **towards** the cyton.\n" +
        "- **Axon:** a **single, long, usually unbranched** process that starts at the **axon hillock**. It is a bundle of neurofibrils with **no Nissl's granules**. It may give **lateral branches called collaterals** and ends in **telodendrons**. It carries the message **away** from the cyton.\n" +
        "- A bundle of axons **outside** the CNS is a **nerve**; inside the CNS the same bundle is a **tract**.",
      table: {
        columns: ["Part", "Key feature", "Direction of message"],
        rows: [
          {
            cells: ["Dendrons", "Many short conical processes; Nissl's granules at the base", "Towards the cyton"],
            noteAmber: "25 April 2026 Shift I: the wrong statement about dendrons was that they give out collaterals.",
            pyqExampleId: "404ee25c-d68c-4b69-bcb5-d016811fbe0c",
          },
          {
            cells: ["Cyton", "Nucleus, Nissl's granules (riboprotein), neurofibrils", "Receives from dendrons"],
            noteAmber: "10 May 2026 Shift I: Nissl's granules were picked as riboprotein components.",
            pyqExampleId: "76844ac2-3626-4d8d-a3f4-8019542420db",
          },
          { cells: ["Axon", "Single, long, from the axon hillock; collaterals; no Nissl's granules", "Away from the cyton"] },
        ],
      },
      pyqExampleId: "64eb2938-dc0f-4cd7-97bb-8594b1b1b8c5",
      selfCheckExample: {
        prompt: "A slide shows a branch leaving the side of a long neuron process, well away from the cell body. Is the process a dendron or the axon, and what is the branch called?",
        steps: [
          "Lateral branches along the length belong to the axon.",
          "Such side branches of the axon are named collaterals.",
        ],
        answer: "The axon; the side branch is a collateral.",
      },
      practiceSet: [
        { prompt: "From which point of the cyton does the axon arise?", answer: "The axon hillock" },
        { prompt: "In which part of a neuron are Nissl's granules absent?", answer: "The axon" },
        { prompt: "What is a bundle of axons inside the CNS called?", answer: "A tract" },
        { prompt: "What do the fine terminal branches of an axon end in?", answer: "Telodendrons, which attach to a muscle, gland, skin or another neuron" },
      ],
      traps: [
        {
          title: "Collaterals belong to the axon",
          body: "Dendrons branch into **dendrites**. The lateral branches called **collaterals** come from the **axon**. An option giving collaterals to dendrons is the wrong one.",
        },
        {
          title: "Nerve outside, tract inside",
          body: "A statement that calls a bundle of axons **outside** the CNS a **tract** is false. Outside it is a **nerve**; a tract is inside the brain or spinal cord.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-neuroglia",
      name: "Neuroglial cells and their jobs",
      intuition:
        "Neurons do the talking; glial cells keep the place running. Some wrap the wires in insulation, some guard the gate between blood and brain, some clean up after an injury, and some make the fluid the brain floats in.",
      definition:
        "**Neuroglia** are the supporting cells of the CNS and PNS. They far **outnumber** the neurons and come from the same **ectoderm**.\n" +
        "- **Oligodendrocytes (CNS):** few branches; form the **myelin sheath around central axons**, which make the **white matter** of the CNS.\n" +
        "- **Microglia (CNS):** small cells **derived from monocytes**; act as **macrophages** at injuries and dead neurons; **mediate the immune response** in the CNS.\n" +
        "- **Astrocytes (CNS):** **star shaped**, the **most abundant glial cells of the CNS**; secrete and absorb neurotransmitters and maintain the **blood brain barrier**.\n" +
        "- **Ependymal cells (CNS):** a single layer lining the **ventricles and central canal**; mainly **produce CSF**.\n" +
        "- **Schwann cells (PNS):** the **most abundant glial cells of the PNS**; make the **myelin sheath of medullated nerves** of the PNS.\n" +
        "- **Satellite cells (PNS):** support the functions of neurons.",
      table: {
        columns: ["Glial cell", "Where", "Main job"],
        rows: [
          {
            cells: ["Oligodendrocyte", "CNS", "Myelin of central axons, white matter"],
            noteAmber: "24 April 2026 Shift II: the myelin maker of the CNS was oligodendrocytes, with Schwann cells as the trap.",
            pyqExampleId: "c4ceaa67-f006-4cba-b3ae-750ed5e98e32",
          },
          {
            cells: ["Microglia", "CNS", "Macrophages from monocytes; immune response"],
            pyqExampleId: "d63811df-7a7e-4761-8c36-a29cfec2fee9",
          },
          {
            cells: ["Astrocyte", "CNS", "Blood brain barrier; most abundant in CNS"],
            pyqExampleId: "d9377039-5e6f-4d89-91a3-e6dc4152d05e",
          },
          { cells: ["Ependymal cell", "CNS", "Lines ventricles; produces CSF"] },
          {
            cells: ["Schwann cell", "PNS", "Myelin of PNS nerves; most abundant in PNS"],
            pyqExampleId: "08f86968-df1a-4345-b95e-6149a1608b7b",
          },
        ],
      },
      pyqExampleId: "6f8e9dc6-f8e5-490c-9008-a61c8dbcd0a5",
      selfCheckExample: {
        prompt: "A disease destroys the myelin of nerves in the arms and legs but leaves the brain's white matter whole. Which glial cell is under attack?",
        steps: [
          "Nerves of the limbs are part of the PNS.",
          "Myelin in the PNS is made by one cell type; in the CNS by another.",
        ],
        answer: "Schwann cells, the myelin makers of the PNS.",
      },
      practiceSet: [
        { prompt: "Which glial cells line the brain ventricles and the central canal of the spinal cord?", answer: "Ependymal cells" },
        { prompt: "From which blood cells are microglia derived?", answer: "Monocytes" },
        { prompt: "Which glial cells are the most abundant in the CNS?", answer: "Astrocytes" },
        { prompt: "Name the two kinds of glial cells found in the PNS.", answer: "Schwann cells and satellite cells" },
      ],
      traps: [
        {
          title: "Myelin: the place decides the cell",
          body: "A hurried student writes **Schwann cells** for every myelin question. In the **CNS** the myelin is made by **oligodendrocytes**; **Schwann cells** do it in the **PNS** only.",
        },
        {
          title: "Astrocytes guard the barrier, ependymal cells make CSF",
          body: "The **blood brain barrier** is kept by **astrocytes** (with the capillary lining). **CSF** comes from **ependymal cells**. Matches swap these two often.",
        },
      ],
    },
  ],
};
