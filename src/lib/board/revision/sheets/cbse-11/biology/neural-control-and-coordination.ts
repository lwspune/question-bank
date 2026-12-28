import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 18 Neural Control and Coordination. Checked
 * against the NCERT text (the book's own wording, trimmed). Class 11 has no
 * board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Neural Control and Coordination",
  chapterSlug: "neural-control-and-coordination",
  source: "NCERT Biology (CBSE Class 11), Chapter 18",
  keyPoints: [
    {
      term: "Neural system",
      text: "Neural and endocrine systems coordinate organ activity; the neural system gives quick, point-to-point coordination. Lower invertebrates have simple systems: in ***Hydra*** a network of neurons. Insects have a brain and ganglia; vertebrates a more developed one.",
    },
    {
      term: "Human neural system",
      text: "**CNS:** brain and spinal cord, the site of information processing and control. **PNS:** all nerves linked to the CNS. **Afferent** fibres carry impulses from organs to the CNS; **efferent** fibres carry regulatory impulses from the CNS to organs.",
    },
    {
      term: "Divisions of the PNS",
      text: "**Somatic neural system:** CNS to **skeletal muscles**. **Autonomic neural system:** CNS to **involuntary organs and smooth muscles**; divided into **sympathetic** and **parasympathetic**. The **visceral nervous system** carries impulses between the CNS and the viscera.",
    },
    {
      term: "Neuron",
      text: "**Cell body** (cytoplasm with **Nissl's granules**), **dendrites** (short, branched, carry impulses **towards** the cell body) and **axon** (long, carries impulses **away** to a synapse or neuro-muscular junction). Axon branches end in **synaptic knobs** with vesicles of **neurotransmitters**.",
    },
    {
      term: "Types of neurons",
      text: "**Multipolar:** one axon, two or more dendrites (**cerebral cortex**). **Bipolar:** one axon, one dendrite (**retina**). **Unipolar:** cell body with one axon only (embryonic stage).",
    },
    {
      term: "Myelinated and nonmyelinated fibres",
      text: "**Myelinated** fibres are wrapped by **Schwann cells** forming a myelin sheath; the gaps between sheaths are **nodes of Ranvier** (found in spinal and cranial nerves). **Unmyelinated** fibres are enclosed by a Schwann cell that forms no myelin sheath; common in autonomous and somatic neural systems.",
    },
    {
      term: "Resting potential",
      text: "At rest the axonal membrane is more permeable to **K+**, nearly impermeable to **Na+**. Inside: high K+, negative proteins, low Na+; outside: high Na+, low K+. The **sodium-potassium pump** moves **3 Na+ out for 2 K+ in**. The outer surface is **positive**, inner **negative**: the membrane is **polarised**; this potential difference is the **resting potential**.",
    },
    {
      term: "Action potential",
      text: "A stimulus at a site makes the membrane freely permeable to **Na+**; rapid **Na+ influx** reverses the polarity (outside negative, inside positive): **depolarised**. This potential difference is the **action potential = nerve impulse**. Current flows to the next site, so the impulse is conducted along the axon.",
    },
    {
      term: "Repolarisation",
      text: "The rise in Na+ permeability is **extremely shortlived**, quickly followed by a rise in **K+** permeability. K+ diffuses **out** and restores the resting potential within a fraction of a second; the fibre becomes responsive to further stimulation.",
    },
    {
      term: "Synapse",
      text: "Formed by pre- and post-synaptic neuron membranes. **Electrical synapse:** membranes very close; transmission like conduction along one axon and always **faster**. **Chemical synapse:** a fluid-filled **synaptic cleft**; an impulse makes vesicles release **neurotransmitters** (e.g. acetylcholine), which bind receptors and open ion channels, giving an **excitatory or inhibitory** potential.",
    },
    {
      term: "Brain coverings",
      text: "The brain sits in the skull and is covered by **cranial meninges**: outer **dura mater**, thin middle **arachnoid**, inner **pia mater** in contact with brain tissue. Three parts: **forebrain, midbrain, hindbrain**.",
    },
    {
      term: "Forebrain",
      text: "**Cerebrum:** two hemispheres joined by the **corpus callosum**; the folded **cerebral cortex** is **grey matter** with motor, sensory and **association areas** (memory, communication); myelinated tracts inside form **white matter**. **Thalamus:** major coordinating centre for sensory and motor signals. **Hypothalamus:** body temperature, eating and drinking; it makes hypothalamic hormones.",
    },
    {
      term: "Limbic system",
      text: "Inner parts of the hemispheres with **amygdala** and **hippocampus** form the **limbic lobe (system)**. With the hypothalamus it regulates **sexual behaviour**, expression of **emotional reactions** (excitement, pleasure, rage, fear) and motivation.",
    },
    {
      term: "Midbrain and hindbrain",
      text: "**Midbrain:** between thalamus/hypothalamus and pons; the **cerebral aqueduct** passes through; dorsal **corpora quadrigemina** (four lobes). **Hindbrain:** **pons** (fibre tracts linking brain regions), **cerebellum** (very convoluted surface for more neurons), **medulla** (centres for **respiration, cardiovascular reflexes, gastric secretions**). **Brain stem** = midbrain, pons, medulla.",
    },
  ],
  formulas: [],
  derivations: [
    {
      title: "Explain how a nerve impulse is transmitted across a chemical synapse",
      steps: [
        "The impulse reaches the **axon terminal** and moves **synaptic vesicles** to the membrane.",
        "Vesicles fuse with the membrane and release **neurotransmitters** into the **synaptic cleft**.",
        "Neurotransmitters bind specific **receptors** on the post-synaptic membrane.",
        "This opens **ion channels**; ions enter and a new potential, **excitatory or inhibitory**, forms in the post-synaptic neuron.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Structure of a neuron (Figure 18.1)",
      labels: ["dendrites", "cell body with Nissl's granules", "axon", "Schwann cell, myelin sheath", "node of Ranvier", "synaptic knob"],
    },
    {
      title: "Impulse conduction through an axon at points A and B (Figure 18.2)",
      labels: ["polarised membrane (+ outside, - inside)", "depolarised site A (Na+ in)", "current flow to site B", "action potential at B"],
    },
    {
      title: "Axon terminal and synapse (Figure 18.3)",
      labels: ["axon terminal", "synaptic vesicles", "neurotransmitters", "synaptic cleft", "receptors on post-synaptic membrane"],
    },
    {
      title: "Sagital section of the human brain (Figure 18.4)",
      labels: ["cerebrum, corpus callosum", "thalamus, hypothalamus", "midbrain", "pons", "cerebellum", "medulla oblongata, spinal cord"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Charge of the resting membrane",
      body: "At rest the **outside is positive** and the **inside negative**; depolarisation reverses this.",
    },
    {
      title: "Sodium-potassium pump ratio",
      body: "It moves **3 Na+ out** for **2 K+ in**, using ATP.",
    },
    {
      title: "Which ion restores the resting potential",
      body: "**Na+ influx** depolarises; **K+ outflow** repolarises.",
    },
    {
      title: "Dendrites and axon direction",
      body: "**Dendrites** carry impulses **towards** the cell body; the **axon** carries them **away**.",
    },
    {
      title: "Parts of the brain stem",
      body: "Brain stem = **midbrain, pons, medulla**. The **cerebellum** is part of the hindbrain but not of the brain stem.",
    },
  ],
};

export default sheet;
