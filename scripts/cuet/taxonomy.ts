/**
 * CUET (UG) chapters and subtopics per subject. Physics, Chemistry, Mathematics
 * and Biology follow NTA's syllabus, which is the NCERT Class 12 book, so they
 * reuse the bank's CBSE Class 12 chapter and subtopic names exactly (read from
 * the live taxonomy, 2026-12-08). A subject is added here when its first paper
 * is transcribed.
 */
import type { Chapter } from "./lib";
import type { SubjectSlug } from "./config";

const PHYSICS: Chapter[] = [
  { name: "Electric Charges and Fields", subtopics: ["Electric Charge and its Basic Properties", "Coulomb's Law and Forces Between Multiple Charges", "Electric Field and Field Lines", "Electric Dipole and Dipole in a Uniform Field", "Electric Flux and Gauss's Law", "Applications of Gauss's Law"] },
  { name: "Electrostatic Potential and Capacitance", subtopics: ["Electrostatic Potential due to Charges and Dipoles", "Equipotential Surfaces", "Potential Energy of a System of Charges", "Electrostatics of Conductors and Dielectrics", "Capacitors, Capacitance and their Combinations", "Energy Stored in a Capacitor"] },
  { name: "Current Electricity", subtopics: ["Electric Current and Ohm's Law", "Drift of Electrons and Resistivity", "Temperature Dependence of Resistivity", "Electrical Energy and Power", "Combination of Resistors", "Cells, EMF and Internal Resistance", "Kirchhoff's Rules and Wheatstone Bridge"] },
  { name: "Moving Charges and Magnetism", subtopics: ["Magnetic Force and Motion in a Magnetic Field", "Biot-Savart Law and Field of a Circular Loop", "Ampere's Circuital Law and the Solenoid", "Force Between Parallel Currents", "Torque on a Current Loop and Magnetic Dipole", "The Moving Coil Galvanometer"] },
  { name: "Magnetism and Matter", subtopics: ["The Bar Magnet", "Magnetism and Gauss's Law", "Magnetisation and Magnetic Intensity", "Magnetic Properties of Materials"] },
  { name: "Electromagnetic Induction", subtopics: ["Magnetic Flux and Faraday's Law", "Lenz's Law and Conservation of Energy", "Motional Electromotive Force", "Inductance", "AC Generator"] },
  { name: "Alternating Current", subtopics: ["AC Voltage Applied to a Resistor", "AC Voltage Applied to an Inductor and a Capacitor", "Series LCR Circuit and Resonance", "Power in AC Circuits and the Power Factor", "Transformers"] },
  { name: "Electromagnetic Waves", subtopics: ["Displacement Current", "Electromagnetic Waves and their Properties", "Electromagnetic Spectrum"] },
  { name: "Ray Optics and Optical Instruments", subtopics: ["Reflection by Spherical Mirrors", "Refraction and Total Internal Reflection", "Refraction at Spherical Surfaces and by Lenses", "Refraction Through a Prism", "Optical Instruments"] },
  { name: "Wave Optics", subtopics: ["Huygens Principle", "Refraction and Reflection of Plane Waves", "Interference and Young's Experiment", "Diffraction", "Polarisation"] },
  { name: "Dual Nature of Radiation and Matter", subtopics: ["Electron Emission", "Photoelectric Effect and its Experimental Study", "Einstein's Photoelectric Equation and the Photon", "Wave Nature of Matter"] },
  { name: "Atoms", subtopics: ["Alpha-Particle Scattering and Rutherford's Model", "Atomic Spectra", "Bohr Model of the Hydrogen Atom", "Line Spectra of the Hydrogen Atom", "de Broglie's Explanation of Bohr's Postulate"] },
  { name: "Nuclei", subtopics: ["Atomic Masses and Composition of the Nucleus", "Size of the Nucleus", "Mass-Energy and Nuclear Binding Energy", "Nuclear Force", "Nuclear Energy"] },
  { name: "Semiconductor Electronics: Materials, Devices and Simple Circuits", subtopics: ["Classification of Metals, Conductors and Semiconductors", "Intrinsic and Extrinsic Semiconductors", "p-n Junction and the Semiconductor Diode", "Application of Junction Diode as a Rectifier", "Special Purpose p-n Junction Diodes"] },
];

export const CUET_TAXONOMY: Partial<Record<SubjectSlug, Chapter[]>> = {
  physics: PHYSICS,
};

export function taxonomyFor(subject: SubjectSlug): Chapter[] {
  const t = CUET_TAXONOMY[subject];
  if (!t) throw new Error(`no CUET taxonomy for "${subject}" yet: add it to scripts/cuet/taxonomy.ts`);
  return t;
}
