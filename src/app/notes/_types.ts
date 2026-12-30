/**
 * Editorial types for /notes — per-subtopic teaching content for student
 * self-study (and digital-board teaching). Notes are authored as TS modules
 * under each chapter's _data/ directory and rendered top-to-bottom (scrollable,
 * indexable): every concept end-to-end with intuition + definition + formula +
 * worked example + PYQ + trap, in sequence. (A slide-deck "Present mode" existed
 * until 2026-06-09 and was removed.)
 *
 * The atomic block is the ConceptUnit, not the subtopic. A subtopic is an
 * ordered list of concept units; each unit is a self-contained mini-lesson.
 */

export type FormulaSpec = {
  /** Short label shown above the formula, e.g. "Arithmetic Mean". */
  label: string;
  /** LaTeX source, rendered display-mode via KatexRenderer. */
  latex: string;
  /** Optional legend mapping symbol → meaning. Rendered as a tight list. */
  symbols?: { symbol: string; meaning: string }[];
};

export type AuthoredExample = {
  /** Question text, plain language. KaTeX-aware. */
  prompt: string;
  /**
   * Ordered worked-solution steps. Each rendered as a numbered row.
   * KaTeX-aware — inline math via \(...\), display math via \[...\].
   */
  steps: string[];
  /** Final answer, displayed prominently below the steps. KaTeX-aware. */
  answer: string;
  /**
   * Optional answer choices, shown under the prompt as (A), (B), ... in this
   * order. Set when a self-check is written as an exam item (IMAT notes: five
   * options, `answer` starting "(C)" etc.). Absent, the card is unchanged.
   */
  options?: string[];
};

/**
 * A single Level 1 mastery rep — a short, procedurally-simple practice
 * problem for drilling one concept to fluency. Authored (not bank-derived)
 * because per-concept EASY bank coverage is too thin and mastery reps are
 * best when procedurally near-identical. Lighter than AuthoredExample: an
 * answer plus an optional one-line method, no full step list.
 */
export type PracticeProblem = {
  /** Short question. KaTeX-aware. */
  prompt: string;
  /** Final answer, revealed on click. KaTeX-aware. */
  answer: string;
  /** Optional one-line method/hint shown with the answer. KaTeX-aware. */
  method?: string;
};

/**
 * The stable identifier of an interactive visualization component rendered
 * inline within a concept unit. The slug maps 1:1 to a client island under
 * `src/app/notes/_components/visualizations/`. Locked union — adding a new
 * visualization requires landing the component AND extending this union.
 */
export type VisualizationSlug =
  | "af-cone-cut"
  | "af-cuboid-diagonal"
  | "af-square-in-circle"
  | "af-path-around-lawn"
  | "af-two-sightings"
  | "af-angle-of-depression"
  | "af-ogive-median"
  | "af-dice-sum-grid"
  | "af-clock-mirror"
  | "af-clock-angle"
  | "af-alligation-cross"
  | "regression-line-fit"
  | "variance-squared-deviations"
  | "histogram-bin-slider"
  | "vector-addition"
  | "vector-projection"
  | "cross-product-area"
  | "dice-sum-grid"
  | "venn-two-events"
  | "probability-tree"
  // Statistics — batch 2
  | "skew-mean-median-mode"
  | "pie-chart-sectors"
  | "correlation-scatter"
  // Vectors — batch 2
  | "right-hand-rule-cross"
  | "unit-normal-vector"
  | "direction-cosines"
  | "triple-product-box"
  | "section-formula"
  | "triangle-centroid"
  | "parallelogram-diagonals"
  // Probability — batch 2
  | "exclusive-vs-independent"
  | "conditional-restrict"
  | "set-operations-venn"
  // Statistics — batch 3
  | "median-middle-value"
  | "mode-bar-plot"
  | "mean-balance-point"
  | "mean-deviation-spread"
  | "identify-regression-line"
  | "angle-between-regression-lines"
  // Vectors — batch 3
  | "component-form-basis"
  | "orthonormal-triple"
  | "torque-moment"
  | "position-displacement"
  | "magnitude-right-triangle"
  | "scalar-multiply"
  | "dot-product-work"
  // Probability — batch 3
  | "sample-space-event"
  | "coin-toss-tree"
  | "neither-complement-union"
  | "exhaustive-events-tiling"
  // NDA Physics — Sound chapter
  | "compression-rarefaction-wave"
  | "beats-envelope"
  | "ear-anatomy"
  | "frequency-spectrum-strip"
  | "echo-geometry"
  // MHT-CET Maths — Indefinite Integration chapter
  | "antiderivative-family"
  // NDA Maths — 3D Geometry chapter
  | "octants-coordinate-planes"
  | "line-plane-intersection"
  | "plane-with-normal"
  | "sphere-plane-tangency"
  | "angle-between-lines-3d"
  | "sphere-centre-radius-3d"
  // NDA Maths — Matrices & Determinants chapter
  | "determinant-as-area"
  | "cofactor-sign-grid"
  | "sarrus-rule"
  // NDA Physics — Electricity & Magnetism chapter
  | "field-lines-charge"
  | "iv-characteristic-graph"
  | "resistance-wire-geometry"
  | "resistors-series-parallel"
  | "emf-internal-resistance"
  | "magnetic-field-around-wire"
  | "flemings-left-hand-rule"
  | "magnetic-force-triad"
  | "bar-magnet-field-lines"
  | "solenoid-field-lines"
  // NDA Maths — Sequence & Series chapter
  | "am-gm-hm-means"
  // NDA Maths — Binomial Distribution chapter
  | "binomial-pmf-interactive"
  | "binomial-coefficient-tree"
  | "binomial-tail-shading"
  | "binomial-mean-spread"
  // NDA Maths — Functions chapter
  | "function-mapping-diagram"
  | "function-domain-range-graph"
  | "even-odd-symmetry"
  | "composition-machine"
  | "inverse-reflection-line"
  | "greatest-integer-staircase"
  // NDA Maths — Differentiation chapter
  | "diff-tangent-slope"
  | "diff-modulus-corner"
  | "diff-piecewise-join"
  // NDA Maths — Trigonometric Identities chapter
  | "trig-astc-quadrants"
  | "trig-amplitude-phase"
  // NDA Maths — Limits & Continuity chapter
  | "lim-discontinuity-types"
  | "lim-one-sided-approach"
  // NDA Maths — Application of Derivatives chapter
  | "aod-sign-of-derivative"
  | "aod-extrema-curve"
  // NDA Maths — Lines chapter
  | "lines-angle-between-diagram"
  | "lines-distance-point-line"
  // NDA Maths — Permutation & Combination chapter
  | "pc-geometric-counting-diagram"
  // NDA Maths — Complex Numbers chapter
  | "cn-argand-plane"
  | "cn-cube-roots-circle"
  // NDA Biology — Human Physiology chapter
  | "hp-heart-chambers"
  | "hp-eye-cross-section"
  | "hp-nephron-schematic"
  | "hp-reflex-arc"
  | "hp-lung-volumes"
  | "hp-alveolus-gas-exchange"
  // NDA Maths — Sets & Relations chapter
  | "sets-venn-two"
  | "sets-venn-three"
  | "sets-relation-digraph"
  | "sets-cartesian-grid"
  // NDA Maths — Definite Integration chapter
  | "defint-area-region"
  | "defint-kings-reflection"
  | "defint-greatest-integer-area"
  | "defint-absolute-value-fold"
  // NDA Maths — Differential Equations chapter
  | "defeq-family-of-curves"
  | "defeq-growth-decay"
  // NDA Maths — Quadratic Equations chapter
  | "qe-discriminant-parabola"
  | "qe-roots-in-interval"
  // NDA Maths — Binomial Theorem chapter
  | "bt-pascal-triangle"
  // NDA Maths — Properties of Triangle chapter
  | "pt-triangle-labeled"
  | "pt-circumcircle-incircle"
  // NDA Maths — Conics chapter
  | "conics-parabola-diagram"
  | "conics-ellipse-diagram"
  // NDA Maths — Inverse Trigonometry chapter
  | "it-principal-ranges"
  // NDA Maths — Trigonometric Equations chapter
  | "te-solution-counting"
  // NDA Maths — Circles chapter
  | "circ-circle-anatomy"
  | "circ-inscribed-angle"
  // NDA Maths — Applications of Integration chapter
  | "aoi-area-under-curve-region"
  | "aoi-area-between-curves-region"
  // NDA Maths — Height & Distance chapter
  | "hd-elevation-triangle"
  | "hd-shadow-sun"
  // NDA Chemistry
  | "carb-allotrope-structures"
  | "atom-bohr-shells"
  | "atom-periodic-trends"
  | "matt-states-of-matter"
  // NDA Chemistry — batch 2 (spatial-answer concepts)
  | "carb-micelle"
  | "carb-functional-groups"
  | "acid-ph-scale-strip"
  | "matt-distillation-apparatus"
  | "matt-colloid-tyndall"
  | "bond-ionic-covalent-formation"
  | "hyd-water-hydrogen-bonding"
  | "rxn-reaction-types"
  // NDA Physics — Light and Optics chapter
  | "opt-concave-mirror-rays"
  | "opt-convex-mirror-rays"
  | "opt-refraction-tir"
  | "opt-convex-lens-rays"
  | "opt-prism-dispersion"
  | "opt-human-eye"
  // NDA Physics — Laws of Motion chapter
  | "lmf-free-body-diagram"
  | "lmf-action-reaction-pair"
  | "lmf-resultant-parallelogram"
  | "lmf-friction-incline"
  // NDA Physics — Heat and Thermodynamics chapter
  | "ht-heat-transfer-modes"
  | "ht-pv-process-diagram"
  | "ht-anomalous-water-expansion"
  // NDA Physics — Modern Physics chapter
  | "mp-photoelectric-setup"
  | "mp-bohr-energy-levels"
  | "mp-radiation-penetration"
  // NDA Physics — Kinematics chapter
  | "kin-velocity-time-graph"
  | "kin-position-time-graph"
  | "kin-projectile-parabola"
  // NDA Physics — Fluid Mechanics chapter
  | "fluid-pressure-depth"
  | "surface-tension-meniscus"
  | "archimedes-floating-block"
  | "pascal-hydraulic-press"
  // NDA Physics — Work, Energy and Power chapter
  | "wep-work-at-angle"
  | "wep-energy-conservation-track"
  // NDA Physics — Gravitation chapter
  | "grav-kepler-orbit"
  | "grav-composite-sphere"
  | "grav-field-vs-potential"
  // NDA Physics — Units, Measurement and Dimensions chapter
  | "umd-least-count-ruler"
  // NDA Physics — Oscillations and Waves chapter
  | "osc-shm-displacement-time"
  | "osc-pendulum-restoring-force"
  | "osc-wave-types"
  // NDA Biology — Cell Biology chapter
  | "cell-fluid-mosaic-membrane"
  | "cell-animal-plant-structure"
  | "cell-organelle-map"
  | "cell-prokaryote-eukaryote"
  | "cell-osmosis-tonicity"
  // NDA Biology — Plant Biology chapter
  | "plant-photosynthesis-flow"
  | "plant-tropism-bending"
  | "plant-seed-parts"
  // NDA Biology — Microbiology and Disease chapter
  | "micro-pathogen-tree"
  | "micro-malaria-cycle"
  // NDA Biology — Reproduction chapter
  | "repro-flower-structure"
  | "repro-double-fertilisation"
  // NDA Biology — Ecology and Environment chapter
  | "eco-food-chain-pyramid"
  // NDA Biology — Biodiversity and Classification chapter
  | "biodiv-five-kingdoms"
  | "biodiv-plant-progression"
  // NDA Biology — Genetics and Evolution chapter
  | "gen-dna-base-pairing"
  // NDA Biology — Biochemistry chapter
  | "biochem-protein-structure-levels"
  // NDA Geography — Earth's Structure, Landforms and Geological Time chapter
  | "esl-earth-interior-layers"
  | "esl-plate-boundary-types"
  | "esl-earthquake-focus-epicentre"
  | "esl-seismic-wave-types"
  | "esl-seismic-shadow-zones"
  | "esl-volcano-types"
  | "esl-rock-cycle"
  | "esl-fluvial-landforms"
  // NDA Geography — Indian Geography Economy chapter
  | "ige-cropping-calendar"
  // NDA Geography — Indian Geography Physical Features chapter
  | "igp-physiographic-cross-section"
  | "igp-himalayan-ranges"
  | "igp-india-extent"
  // NDA Geography — Climatology, Atmosphere and Weather chapter
  | "clim-atmosphere-layers"
  | "clim-pressure-belts-winds"
  | "clim-tropical-cyclone-structure"
  | "clim-warm-cold-front"
  // NDA Geography — World and Human Geography chapter
  | "whg-canals-map"
  // NDA Geography — Earth in Space, Maps and Coordinates chapter
  | "eis-lat-long-grid"
  | "eis-rotation-revolution"
  | "eis-solar-system-order"
  | "eis-time-zones-idl"
  // NDA Geography — Oceanography chapter
  | "ocn-seafloor-profile"
  | "ocn-spring-neap-tides"
  | "ocn-coral-reef-types"
  // CDS Elementary Mathematics — Number System chapter
  | "cds-unit-digit-cycle-wheel"
  | "cds-trig-right-triangle"
  | "cds-touching-circles"
  | "cds-cone-anatomy"
  | "cds-altitude-hypotenuse"
  | "cds-rational-irrational-line"
  | "ratio-bar-model"
  | "af-circular-track"
  | "af-train-platform"
  | "af-area-change"
  // MHT-CET Maths — Mathematical Logic chapter
  | "logic-switch-series-parallel"
  | "logic-circuit-simplification"
  // IMAT Logical Reasoning: Data Interpretation
  | "imat-mitosis-steps"
  | "imat-boyle-curve"
  | "imat-charles-line"
  | "imat-phase-diagram"
  | "imat-galvanic-cell"
  | "imat-chirality-mirror"
  | "imat-cis-trans"
  | "imat-ionisation-jumps"
  | "imat-graph-transformations"
  | "imat-trig-graphs"
  | "imat-sign-chart"
  | "imat-sector-arc"
  | "imat-similar-scaling"
  | "imat-parallel-angles"
  | "imat-standard-graphs"
  | "imat-radian-arc"
  | "imat-chemiosmosis"
  | "imat-chloroplast-reactions"
  | "imat-enzyme-temp-ph"
  | "imat-michaelis-menten"
  | "imat-enzyme-inhibition"
  | "imat-punnett-square"
  | "imat-pedigree-symbols"
  | "imat-meiosis-counts"
  | "imat-replication-fork"
  | "imat-transcription"
  | "imat-translation"
  | "imat-pcr-cycles"
  | "imat-gel-electrophoresis"
  | "imat-cardiac-cycle"
  | "imat-double-circulation"
  | "imat-action-potential"
  | "imat-synapse"
  | "imat-sarcomere"
  | "imat-cross-bridge"
  | "imat-oxygen-dissociation"
  | "imat-hardy-weinberg"
  | "imat-selection-types"
  | "imat-population-growth"
  | "imat-bacterial-growth-curve"
  | "imat-lytic-lysogenic"
  | "imat-sa-volume"
  | "imat-syllogism-venn"
  | "imat-painted-cube"
  | "imat-grid-routes"
  | "imat-seating-circle"
  | "imat-paper-folding"
  | "imat-cube-net-fold"
  | "imat-moments-seesaw"
  | "imat-snell-refraction"
  | "imat-em-spectrum"
  | "imat-superposition"
  | "imat-circular-motion"
  | "imat-collision-momentum"
  | "imat-vsepr-shapes"
  | "imat-titration-curve"
  | "imat-energy-profile"
  | "imat-catalyst-profile"
  | "imat-le-chatelier"
  | "imat-aufbau-filling"
  | "imat-half-life-decay"
  | "imat-supply-demand"
  | "imat-eu-timeline"
  | "imat-italian-institutions"
  | "cet-pn-depletion"
  | "cet-diode-bias"
  | "cet-rectifier-waves"
  | "cet-photoelectric-threshold"
  | "cet-photoelectric-graphs"
  | "cet-hydrogen-series"
  | "cet-standing-wave-modes"
  | "cet-pipe-modes"
  | "cet-beats-envelope"
  | "cet-shm-reference-circle"
  | "cet-ydse-fringe-width"
  | "cet-doppler-wavefronts"
  | "cet-lcr-phasors"
  | "cet-resonance-curve"
  | "cet-lenz-magnet-coil"
  | "cet-continuity-pipe"
  | "cet-dipole-torque"
  | "cet-rolling-energy-split"
  | "cet-unit-cell-counting"
  | "cet-tetra-octa-voids"
  | "cet-edge-length-radius"
  | "cet-d-electron-pairing"
  | "cet-glucose-ring-closure"
  | "cet-dna-base-pairing"
  | "cet-hess-cycle"
  | "cet-gibbs-sign"
  | "cet-raoult-two-liquids"
  | "cet-molar-conductivity-dilution"
  | "cet-first-order-plot"
  | "cet-boiling-point-elevation"
  | "cet-sn1-vs-sn2"
  | "cet-eas-mechanism"
  | "cet-directing-effects"
  | "cet-carbonyl-addition"
  | "cet-saytzeff-elimination"
  | "cet-chain-growth"
  | "cet-lpp-corner-points"
  | "cet-lpp-half-plane"
  | "cet-pair-of-lines-angle"
  | "cet-unit-circle-solutions"
  | "cet-argand-rotation"
  | "cet-modulus-circle"
  | "cet-de-solution-family"
  | "cet-cooling-curve"
  | "jee-pv-work-area"
  | "jee-force-displacement-area"
  | "jee-stress-strain"
  | "jee-parallel-axis"
  | "jee-shm-energy-graphs"
  | "jee-prism-min-deviation"
  | "jee-binding-energy-curve"
  | "jee-maxwell-speeds"
  | "jee-moving-rod-emf"
  | "jee-malus-polaroids"
  | "jee-gauss-field-graphs"
  | "jee-terminal-velocity"
  | "jee-wheatstone-bridge"
  | "jee-vernier-scale"
  | "jee-logic-gate-switches"
  | "jee-magnetic-dipole-torque"
  | "jee-apparent-depth"
  | "jee-crystal-field-splitting"
  | "jee-mo-diagram"
  | "jee-raoult-deviations"
  | "jee-reaction-order-plots"
  | "jee-arrhenius-plot"
  | "jee-radial-probability"
  | "jee-born-haber"
  | "jee-complex-isomers"
  | "jee-point-image-line"
  | "jee-chord-length"
  | "jee-two-circles"
  | "jee-hyperbola-focal"
  | "jee-ellipse-focal"
  | "jee-skew-lines-distance"
  | "jee-complex-rotation"
  | "jee-mean-value-theorem"
  | "jee-riemann-sum"
  | "neet-z-scheme"
  | "neet-calvin-cycle"
  | "neet-kranz-anatomy"
  | "neet-respiration-pathway"
  | "neet-lac-operon"
  | "neet-embryo-sac"
  | "neet-prism-deviation"
  | "neet-equipotentials"
  | "neet-capacitor-dielectric"
  | "neet-ethane-conformations"
  | "neet-carbocation-stability"
  | "neet-chem-pv-work"
  | "neet-countercurrent"
  | "neet-cardiac-conduction"
  | "neet-menstrual-cycle"
  | "neet-neuron-structure"
  | "neet-meiosis-prophase"
  | "neet-thylakoid-chemiosmosis"
  | "ssc-mirror-water-image"
  | "ssc-family-tree"
  | "ssc-medians-centroid"
  | "ssc-tower-two-observers"
  | "ssc-cylinder-net"
  | "ssc-sphere-in-cylinder"
  | "ssc-alligation-cross"
  | "ssc-boats-streams"
  | "ssc-sound-media"
  | "ssc-respiration-stages"
  | "ssc-decay-modes"
  | "ssc-leaf-venation"
  | "ssc-rainfall-types"
  | "ssc-stomata-transpiration"
  | "ssc-demographic-transition"
  | "ssc-glacial-karst-landforms"
  | "ssc-row-rule-grid"
  | "ssc-week-wheel"
  | "ssc-bodmas-row"
  | "ssc-opposite-letters"
  | "ssc-alphabet-positions"
  | "ssc-difference-ladder"
  | "ssc-turning-arrow"
  | "ssc-grid-squares"
  | "ssc-inequality-chain"
  | "ssc-symmetry-quarters"
  | "ssc-t2-milk-replacement"
  | "ssc-t2-angle-bisector"
  | "ssc-t2-square-of-sum"
  | "ssc-t2-ci-minus-si"
  | "ssc-t2-work-units"
  | "ssc-t2-combined-average"
  | "ssc-t2-pair-of-lines"
  | "ssc-t2-chord-distance"
  | "ssc-t2-trapezium"
  | "neet-taxon-hierarchy"
  | "neet-life-cycle-patterns"
  | "neet-cambium-ring"
  | "neet-growth-curves"
  | "neet-dihybrid-cross"
  | "neet-brewed-drinks"
  | "neet-species-area"
  | "ssc-t2-series-block"
  | "ssc-t2-sign-rewrite"
  | "ssc-t2-ds-row"
  | "ssc-t2-coded-relations"
  | "ssc-t2-shared-code"
  | "ssc-t2-letter-steps"
  | "ssc-t2-odd-pair"
  | "ssc-t2-digits-in-place"
  | "ssc-t2-cause-links"
  | "ssc-t2-figure-series"
  | "ssc-t2-segment-digits"
  | "ssc-t2-memory-ladder"
  | "ssc-t2-excel-range"
  | "ssc-t2-upload-download"
  | "ssc-t2-software-layers"
  | "ssc-t2-security-tools"
  | "ssc-t2-hub-switch"
  | "cet-wien-peak"
  | "cet-g-height-depth"
  | "cet-hysteresis-loop"
  | "cet-errors-add"
  | "cet-cut-spring"
  | "jee-heating-curve"
  | "jee-am-envelope"
  | "neet-em-wave-fields"
  | "jee-matrix-row-column"
  | "jee-two-lines-parameter"
  | "jee-implication-false-rows"
  | "jee-repeated-parts"
  | "ssc-pipes-net-fill"
  | "ssc-square-of-sum"
  | "ssc-nested-brackets"
  | "ssc-ci-vs-si"
  | "ssc-lines-solution-count"
  | "ssc-trapezium-diagonals"
  | "cet-mole-chain"
  | "cet-nitrophenol-h-bonds"
  | "cet-amine-nh-tests"
  | "cet-spin-only-moment"
  | "cet-xenon-shapes"
  | "cet-oxidation-ladder"
  | "cet-freundlich-plots"
  | "cet-solvay-loop"
  | "cet-pentane-carbon-types"
  | "cet-nano-dimensions"
  | "cet-alkyne-reduction"
  | "ssc-plant-groups"
  | "ssc-blood-flow"
  | "ssc-bacterial-shapes"
  | "neet-coelom-types"
  | "neet-simple-epithelium"
  | "neet-hormone-action"
  | "neet-plasmodium-cycle"
  | "neet-art-transfers"
  | "neet-bt-toxin"
  | "jee-carbocation-shift"
  | "jee-diborane-borazine"
  | "jee-spin-only-moment"
  | "jee-phenoxide-resonance"
  | "jee-amine-basicity"
  | "neet-xenon-shapes"
  | "neet-lanthanoid-contraction"
  | "neet-amine-basicity"
  | "neet-limiting-reagent"
  | "neet-redox-balance"
  | "neet-phenol-acidity"
  | "ssc-income-aggregates"
  | "ssc-plan-timeline"
  | "ssc-budget-deficits"
  | "ssc-elasticity-scale"
  | "ssc-periodic-groups"
  | "ssc-hydrocarbon-families"
  | "ssc-redox-numbers"
  | "ssc-milk-ph"
  | "ssc-mass-percent"
  | "ssc-valency-cross"
  | "ssc-satellite-orbits"
  | "ssc-vernier-parts"
  | "ssc-matka-cooling"
  | "ssc-rigid-rotation"
  | "jee-three-planes"
  | "jee-flagpole-subtended"
  | "jee-orthogonal-rotation"
  | "jee-two-antennas"
  | "jee-osmosis-direction"
  | "jee-tlc-rf"
  | "jee-brine-electrolysis"
  | "jee-nh3-nf3-dipoles"
  | "jee-gibbs-graphs"
  | "cet-combining-volumes"
  | "cet-allylic-benzylic-vinylic"
  | "cet-square-planar-isomers"
  | "cet-acetophenone-reductions"
  | "ssc-parallel-cut"
  | "ssc-tangent-pair"
  | "ssc-triangle-count"
  | "ssc-centre-angle"
  | "ssc-coord-centroid"
  | "ssc-chords-crossing"
  | "ssc-more-than-base"
  | "ssc-cluster-columns"
  | "ssc-repeat-replacement"
  | "ssc-above-average"
  | "ssc-si-multiples"
  | "ssc-work-together-units"
  | "ssc-surd-square"
  | "ssc-letter-gaps"
  | "ssc-decagon-angles"
  | "ssc-rank-row"
  | "ssc-t2-hcf-lcm-venn"
  | "ssc-atmosphere-layers"
  | "ssc-t2-reciprocal-ladder"
  | "ssc-t2-pipes-tank"
  | "ssc-corner-dot-series"
  | "cet-complete-square"
  | "jee-infinite-gp-sum"
  | "jee-stars-and-bars"
  | "cet-round-table-gaps"
  | "jee-hockey-stick"
  | "jee-inverse-trig-triangles"
  | "cet-parallel-pair-distance"
  | "cet-conditional-relatives"
  | "cet-common-ion-solubility"
  | "neet-gametogenesis"
  | "neet-pcr-steps"
  | "neet-forelimb-homology"
  | "neet-enzyme-cycle"
  | "neet-centromere-types"
  | "neet-gene-map"
  | "neet-spin-only-moment"
  | "neet-bryophyte-cycle"
  | "jee-limiting-reagent"
  | "jee-p-oxoacid-basicity"
  | "jee-3d-oxidation-states"
  | "jee-hinsberg-test"
  | "jee-error-powers"
  | "jee-haloform"
  | "jee-indicator-choice"
  | "jee-g-inside-outside"
  | "neet-order-plots"
  | "cet-rotating-rod-emf"
  | "cet-metre-bridge"
  | "cet-carnot-engine"
  | "neet-brewster-angle"
  | "neet-decomposition-steps"
  | "imat-chart-types"
  // MH HSC 12 Physics, Kinetic Theory of Gases and Radiation chapter
  | "ferry-blackbody"
  // MH HSC 12 Physics, Wave Optics chapter
  | "huygens-plane-wavefront";

export type TrapCallout = {
  /** Short trap headline. KaTeX-aware. */
  title: string;
  /** What goes wrong + how to avoid it. KaTeX-aware. */
  body: string;
};

/**
 * A positive shortcut: a faster or safer way to get the answer that the
 * concept's own working does not spell out ("2×2 adjoint: swap the diagonal,
 * negate the rest"). The mirror of a trap: a trap warns, a trick saves time.
 * Same shape as a trap so every surface that lists traps can list these.
 */
export type TrickCallout = {
  /** The shortcut in one line. KaTeX-aware. */
  title: string;
  /** When it applies and how to use it, with a quick example. KaTeX-aware. */
  body: string;
};

/**
 * One row of a reference table — N cell strings that line up with the
 * parent table's column headers. KaTeX-aware via inline `\(...\)`; renders
 * bold via `**text**` within cells (no block bullets — cells are inline).
 */
export type ReferenceRow = {
  /** N strings, must satisfy `cells.length === table.columns.length`. */
  cells: string[];
  /**
   * Optional amber-highlighted callout shown beneath the row — used for
   * trap-aware annotations like "watch the units" or "this is the answer
   * the bank tests, not the textbook one". KaTeX-aware, plain text.
   */
  noteAmber?: string;
  /**
   * Optional UUID of a PYQ that specifically tests this row's fact.
   * Surfaces as a small `[Q]` chip on the row when set. Per-row pyq
   * lookups are RESOLVED separately from the concept-level pyqExampleId
   * and don't replace it.
   */
  pyqExampleId?: string;
};

/**
 * A flat reference table — the "named-fact lookup" teaching primitive for
 * recall-heavy subtopics (Sound's frequency bands, transducer chain;
 * Modern Physics's scientist-discovery pairs; etc.). Discriminated by
 * `ConceptUnit.kind === "reference"` and rendered via
 * `_components/ReferenceTableBlock` in Read mode + as its own slide kind
 * in Present mode.
 */
export type ReferenceTable = {
  /**
   * 2–5 column headers. PLAIN TEXT — no LaTeX (the audit script enforces
   * this). Multi-column for domain-specific shapes:
   *   - Frequency bands: `["Band", "Range", "Examples"]`
   *   - Speed in media:  `["Medium", "Speed (m/s)"]`
   *   - Acronyms:        `["Acronym", "Expansion", "Uses"]`
   */
  columns: string[];
  /** ≥1 row; row.cells.length must equal columns.length. */
  rows: ReferenceRow[];
  /** Optional one-line caption shown beneath the table. KaTeX-aware. */
  caption?: string;
};

/**
 * Shared fields between formula- and reference-variant concept units.
 * Both variants get the practice ramp (self-check + Level 1 reps), the
 * featured PYQ, the visualization slot, and traps — the variant choice
 * only swaps the *core teaching* slot (formula+worked example vs. table).
 */
type ConceptUnitBase = {
  /**
   * Stable slug used for in-page anchors and concept-tag joins to
   * questions. Lowercase, hyphenated, scoped within the subtopic.
   */
  slug: string;
  /** Display name shown as the section heading. */
  name: string;
  /** 1-2 sentences building the mental model. Plain language. */
  intuition: string;
  /** Formal statement. RichText — supports bold + bullet definitions. */
  definition: string;
  /**
   * Optional UUID of a real PYQ from the bank that applies this concept.
   * Stays editorial (TS-curated) — drill-list questions live in the
   * `question_concept_tags` DB table (migration 0021), not on this type.
   */
  pyqExampleId?: string;
  /**
   * Optional independent-practice problem rendered with the full solution
   * hidden behind a single reveal — the independent-attempt rung after
   * the core teaching slot.
   */
  selfCheckExample?: AuthoredExample;
  /**
   * Optional set of Level 1 mastery reps — short, procedurally-simple
   * problems for drilling to fluency. For reference variant these are
   * single-fact recall reps ("Q: ultrasonic range? A: > 20 kHz").
   */
  practiceSet?: PracticeProblem[];
  /**
   * Optional inline visualization. Rendered as a client island
   * immediately after the concept intro.
   */
  visualizationSlug?: VisualizationSlug;
  /** Optional shortcuts for this concept. Rendered inline, above the traps,
   *  and listed in the subtopic summary. */
  tricks?: TrickCallout[];
  /** Optional gotchas specific to this concept. Rendered inline. */
  traps?: TrapCallout[];
};

/**
 * Formula-variant ConceptUnit — the original shape. Core teaching slot is
 * an optional formula box + a required step-by-step authored example.
 * Used for technique-driven concepts (`v = fλ`, `\bar{x} = Σx/n`, etc.).
 */
export type ConceptUnitFormula = ConceptUnitBase & {
  kind: "formula";
  /** Optional formula box. Some "always sort first" concepts have none. */
  formula?: FormulaSpec;
  /**
   * Authored inline example with step-by-step working — written to teach
   * the concept simply, not pulled from the bank.
   */
  authoredExample: AuthoredExample;
};

/**
 * Reference-variant ConceptUnit — the named-fact lookup shape introduced
 * for Recall-strand chapters where the bank tests memorisation of a flat
 * table rather than a technique. Core teaching slot is a `ReferenceTable`
 * in place of formula+authored example. Practice/PYQ/traps slots still
 * apply: self-check becomes "hide a cell" recall, practice reps become
 * single-fact MCQ.
 */
export type ConceptUnitReference = ConceptUnitBase & {
  kind: "reference";
  /** The table — the core teaching content. */
  table: ReferenceTable;
};

/** Discriminated by `kind`. Adding a third variant is a breaking change. */
export type ConceptUnit = ConceptUnitFormula | ConceptUnitReference;

export type RelatedLink = {
  label: string;
  href: string;
};

export type SubtopicNote = {
  /** Canonical DB subtopic name. Resolved to UUID at request time. */
  subtopicName: string;
  /** Display title on the page. */
  title: string;
  /** Plain-language one-line definition for the hero. */
  oneLineDefinition: string;
  /**
   * 2-3 sentences: PYQ frequency + difficulty mix + why teachers/students
   * should care. Rendered under the hero. Empty string omits the section.
   */
  whyItMatters: string;
  /** The body: ordered list of concept units. */
  concepts: ConceptUnit[];
  /** Optional cross-refs to other notes or guide principles. */
  related?: RelatedLink[];
};

export type ChapterNote = {
  chapterName: string;
  /**
   * A translated chapter only (src/lib/notes/translation.ts): the names a page SHOWS.
   * `chapterName` stays the bank's own English name, which every lookup needs.
   */
  displayName?: string;
  displaySubject?: string;
  title: string;
  /**
   * The chapter-page hero opener. It is read by someone who has already chosen
   * this chapter, so it may safely say "below" about the notes beneath it.
   *
   * It is NOT what the subject-landing card, the <meta description> or the
   * JSON-LD description render: those go through `chapterCardBlurb`, which
   * takes `cardBlurb` if set and otherwise the first sentence of this. So a
   * deictic reference here is fine; in `cardBlurb` it would be false.
   *
   * DO NOT ENUMERATE THE SUBTOPICS HERE. The landing renders `subtopicOrder`
   * immediately below this as one card per subtopic, each with its
   * `oneLineDefinition` and a LIVE PYQ count — so a "(1) … (2) …" list in the
   * intro is the same information twice in one scroll, and the prose copy is
   * the one that goes stale. Write only what the cards cannot: density,
   * the kind of work the chapter demands, whether order matters, where the
   * difficulty sits. 54 of the 85 shipped chapters still carry an enumeration
   * (backfill logged in ROADMAP.md); new chapters should not add one.
   *
   * Counts stated here are gated against the live bank by
   * tests/notes-intro-counts.test.ts. `npm run notes:intro` reports stale
   * counts, enumerations and over-long intros as triage.
   */
  intro: string;
  /**
   * OPTIONAL override for the card / meta description. Set it only when the
   * first sentence of `intro` is not card-sized — the 8-40 word band in
   * tests/notes-card-blurb.test.ts is the gate, and it tells you. 8 of the
   * first 84 chapters needed one.
   *
   * PLAIN TEXT, like `title` and `intro`: it feeds `<meta description>` and
   * JSON-LD, so no LaTeX and no Markdown (see the notes:latex audit). Do not
   * state a bank count here — the card already renders a LIVE count chip
   * beside it, so a hardcoded number can visibly contradict it.
   */
  cardBlurb?: string;
  /** Ordered subtopic slugs for the chapter landing + side nav + prev/next. */
  subtopicOrder: string[];
};

