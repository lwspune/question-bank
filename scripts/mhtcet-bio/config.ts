/**
 * MHT-CET Biology lane constants. README.md has the method; lib.ts the pure core.
 */
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";

/** The exam every row hangs off, and its new subject. */
export const EXAM_NAME = "MHT-CET";
export const SUBJECT = "Biology";

export const DATA = join(__dirname, "data");

/** The PCB shifts of 2025 and 2026 in C:\Vilas\PYQVault\PYQs\MHT-CET\PCB_examgoal (owner: the latest two years). */
export const SHIFTS = [
  "2025-apr-09-s1",
  "2025-apr-09-s2",
  "2026-apr-21-s1",
  "2026-apr-21-s2",
  "2026-apr-22-s1",
  "2026-apr-22-s2",
  "2026-apr-23-s1",
  "2026-apr-23-s2",
  "2026-apr-24-s1",
  "2026-apr-24-s2",
  "2026-apr-25-s1",
  "2026-apr-25-s2",
  "2026-apr-26-s1",
  "2026-may-10-s1",
] as const;

/**
 * The MHT-CET Biology syllabus is the Balbharati Class 11 and 12 books, so the chapters and
 * subtopics are theirs (as the bank's mh-sb-11 and mh-hsc-12 Biology hold them), under a short
 * code for authoring: "11.<chapter>" and "12.<chapter>".
 */
export const CHAPTERS: Record<string, { name: string; subtopics: string[] }> = {
  "11.1": { name: "Living World", subtopics: ["Basic Principles of Life", "Botanical Gardens", "Conservation of Biodiversity", "Herbarium", "Zoological Parks"] },
  "11.2": { name: "Systematics of Living Organisms", subtopics: ["Acellular Organisms", "Five Kingdom Classification", "Kingdom Fungi", "Kingdom Monera", "Kingdom Protista", "Nomenclature"] },
  "11.3": { name: "Kingdom Plantae", subtopics: ["Algae", "Angiosperms", "Bryophytes", "Classification of Kingdom Plantae", "Gymnosperms", "Plant Life Cycles and Alternation of Generations", "Pteridophytes"] },
  "11.4": { name: "Kingdom Animalia", subtopics: ["Animal Body Plan and Symmetry", "Annelida and Arthropoda", "Chordata and Protochordates", "Cyclostomes, Pisces and Amphibia", "Mollusca, Echinodermata and Hemichordata", "Platyhelminthes and Aschelminthes", "Porifera, Cnidaria and Ctenophora", "Reptilia, Aves and Mammalia"] },
  "11.5": { name: "Cell Structure and Organization", subtopics: ["Cell Membrane and Cell Wall", "Endomembrane System", "Mitochondria and Plastids", "Nucleus and Chromatin", "Prokaryotic and Eukaryotic Cells"] },
  "11.6": { name: "Biomolecules", subtopics: ["Biomolecules in the Cell", "Carbohydrates", "Classification and Nomenclature of Enzymes", "Lipids", "Nucleic Acids", "Properties and Nature of Enzymes", "Proteins"] },
  "11.7": { name: "Cell Division", subtopics: ["Amitosis", "Cell Cycle", "Meiosis I", "Meiosis II", "Mitosis", "Significance of Meiosis", "Significance of Mitosis"] },
  "11.8": { name: "Plant Tissues and Anatomy", subtopics: ["Anatomy of Root, Stem and Leaf", "Cork Cambium", "Meristematic Tissue", "Permanent Tissue", "Secondary Growth", "Tissue Systems", "Wood"] },
  "11.9": { name: "Morphology of Flowering Plants", subtopics: ["Flower", "Inflorescence", "Leaf and its Modifications", "Root and its Modifications", "Seed", "Stem and its Modifications"] },
  "11.10": { name: "Animal Tissue", subtopics: ["Connective Tissue", "Epithelial Tissue", "Histology and Types of Tissues", "Muscular Tissue", "Nervous Tissue"] },
  "11.11": { name: "Study of Animal Type: Cockroach", subtopics: ["Circulatory System", "Digestive System", "External Morphology", "Habit, Habitat and Systematic Position", "Nervous System and Sense Organs", "Reproductive System", "Respiratory System"] },
  "11.12": { name: "Photosynthesis", subtopics: ["C4 Pathway", "Chloroplast", "Dark Reaction", "Light Reaction", "Mechanism of Photosynthesis", "Nature of Light", "Photophosphorylation", "Photorespiration"] },
  "11.13": { name: "Respiration and Energy Transfer", subtopics: ["Anaerobic Respiration and Fermentation", "Electron Transport System", "Formation of ATP", "Glycolysis", "Krebs Cycle", "Utility of Stepwise Oxidation"] },
  "11.14": { name: "Human Nutrition", subtopics: ["Absorption, Assimilation and Egestion", "Digestive Glands", "Histology of Alimentary Canal", "Human Digestive System", "Nutritional and Digestive Disorders", "Physiology of Digestion"] },
  "11.15": { name: "Excretion and Osmoregulation", subtopics: ["Composition of Urine", "Concentration of Urine", "Disorders and Diseases of the Excretory System", "Excretion and Excretory Products", "Human Excretory System", "Osmoregulation", "Role of Other Organs in Excretion", "Urine Formation"] },
  "11.16": { name: "Skeleton and Movement", subtopics: ["Axial and Appendicular Skeleton", "Disorders of Muscles and Bones", "Joints", "Muscle Contraction and Relaxation", "Properties of Muscles", "Structure of Skeletal Muscle"] },
  "12.1": { name: "Reproduction in Lower and Higher Plants", subtopics: ["Asexual Reproduction", "Sexual Reproduction", "Microsporogenesis", "Structure of Anatropous Ovule", "Megasporogenesis", "Pollination", "Outbreeding Devices", "Pollen-Pistil Interaction", "Double Fertilization", "Development of Endosperm", "Development of Embryo", "Seed and Fruit Development", "Apomixis", "Parthenocarpy", "Polyembryony"] },
  "12.2": { name: "Reproduction in Lower and Higher Animals", subtopics: ["Asexual Reproduction in Animals", "Sexual Reproduction in Animals", "Menstrual Cycle", "Gametogenesis", "Fertilization", "Embryonic Development", "Pregnancy", "Placenta", "Parturition", "Lactation", "Reproductive Health", "Birth Control", "Sexually Transmitted Diseases", "Infertility"] },
  "12.3": { name: "Inheritance and Variation", subtopics: ["Chromosomes and Mechanism of Inheritance", "Genetic Terminology", "Mendel's Laws of Inheritance", "Back Cross and Test Cross", "Deviations from Mendel's Findings", "Chromosomal Theory of Inheritance", "Chromosomes", "Linkage and Crossing Over", "Autosomal Inheritance", "Sex Linked Inheritance", "Sex Determination", "Genetic Disorders"] },
  "12.4": { name: "Molecular Basis of Inheritance", subtopics: ["The Discovery of DNA", "The Genetic Material is DNA", "DNA Packaging", "DNA Replication", "Protein Synthesis", "Regulation of Gene Expression", "Operon Concept", "Genomics", "Human Genome Project", "DNA Fingerprinting"] },
  "12.5": { name: "Origin and Evolution of Life", subtopics: ["Origin of Life", "Chemical Evolution of Life", "Organic Evolution", "Darwinism", "Mutation Theory", "Modern Synthetic Theory of Evolution", "Mechanism of Organic Evolution", "Hardy-Weinberg Principle", "Adaptive Radiation", "Evidences of Organic Evolution", "Speciation", "Geological Time Scale", "Human Evolution"] },
  "12.6": { name: "Plant Water Relation", subtopics: ["Properties of Water", "Water Absorbing Organ", "Water Available to Roots for Absorption", "Absorption of Water by Roots from Soil", "Water Potential", "Plasmolysis", "Path of Water Across the Root", "Mechanism of Absorption of Water", "Translocation of Water", "Transport of Mineral Ions", "Transport of Food", "Transpiration", "Structure of Stomatal Apparatus"] },
  "12.7": { name: "Plant Growth and Mineral Nutrition", subtopics: ["Plant Growth", "Phases of Growth", "Conditions for Growth", "Growth Rate and Types of Growth", "Growth Curve", "Differentiation, De-differentiation and Re-differentiation", "Development", "Plasticity", "Growth Hormones", "Photoperiodism", "Vernalization", "Mineral Nutrition", "Nitrogen Cycle"] },
  "12.8": { name: "Respiration and Circulation", subtopics: ["Organs of Respiratory Exchange", "Human Respiratory System", "Mechanism of Respiration", "Regulation of Breathing", "Modified Respiratory Movements", "Common Disorders of Respiratory System", "Transportation in Living Organisms", "Circulation in Animals", "Circulatory System in Human", "Red Blood Corpuscles", "White Blood Corpuscles", "Platelets", "Heart", "Working Mechanism of Human Heart", "Blood Vessels", "Blood Pressure", "Electrocardiogram", "Lymphatic System"] },
  "12.9": { name: "Control and Coordination", subtopics: ["Nervous System in Hydra", "Nervous System in Planaria", "Neural Tissue", "Synapse", "Transmission of Nerve Impulse", "Human Nervous System", "Sensory Receptors", "Disorders of Nervous System", "Endocrine System"] },
  "12.10": { name: "Human Health and Diseases", subtopics: ["Immunity", "Structure of Antibody", "Common Human Diseases", "Adolescence", "Addiction", "Drug Abuse"] },
  "12.11": { name: "Enhancement of Food Production", subtopics: ["Improvement in Food Production", "Plant Breeding", "Tissue Culture", "Single Cell Protein", "Biofortification", "Animal Husbandry", "Microbes in Human Welfare", "Role of Microbes in Industrial Production", "Microbes in Sewage Treatment", "Microbes in Energy Generation", "Microbes as Biocontrol Agents", "Microbes as Biofertilizers"] },
  "12.12": { name: "Biotechnology", subtopics: ["Biotechnology", "Principles and Processes of Biotechnology", "Methodology for rDNA Technology", "Applications of Biotechnology", "Bioethics", "Effects of Biotechnology on the Environment", "Effects of Biotechnology on Human Health", "Biopatent and Biopiracy"] },
  "12.13": { name: "Organisms and Populations", subtopics: ["Organisms and the Environment", "Major Abiotic Factors", "Adaptation", "Population", "Population Interactions"] },
  "12.14": { name: "Ecosystems and Energy Flow", subtopics: ["Ecosystem", "Energy Flow", "Ecological Pyramids", "Nutrient Cycles", "Ecological Succession", "Ecosystem Services"] },
  "12.15": { name: "Biodiversity, Conservation and Environmental Issues", subtopics: ["Levels of Biodiversity", "Patterns of Biodiversity", "Biodiversity: Current Scenario", "Loss of Biodiversity", "Conservation of Biodiversity", "Biological Diversity Act 2002", "Environmental Issues", "Greenhouse Effect and Global Warming", "Ozone Depletion", "Deforestation", "Mission Harit Maharashtra"] },
};
