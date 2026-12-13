/**
 * MHT-CET Physics Electrostatics: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts. MHT-CET's one chapter spans two Learn chapters: Electrostatics
 * (fields and forces) and the HSC one (Gauss, potential, capacitors). The links below are HSC
 * Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";

const es = learnChapter("electrostatics");
const COULOMB = es("C02", "Coulomb's law");
const SUPERPOSITION = es("C03", "Superposition of forces");
const FIELD = es("C04", "Electric field and lines of force");
const FLUX = es("C05", "Electric flux and Gauss' law");
const DIPOLE = es("C06", "The electric dipole");
const CHARGE_IN_FIELD = es("C07", "A charge in a uniform electric field");

const e12 = learnChapter("electrostatics-12");
const GAUSS = e12("C01", "Gauss' law");
const SPHERE = e12("C02", "Field of a charged sphere");
const LINE = e12("C03", "Field of a line of charge");
const SHEET = e12("C04", "Field of a plane sheet");
const POTENTIAL = e12("C05", "Electric potential");
const GRADIENT = e12("C06", "Potential gradient");
const DIPOLE_POTENTIAL = e12("C07", "Potential of a dipole and equipotentials");
const PE_SYSTEM = e12("C08", "Potential energy of a system of charges");
const DIPOLE_IN_FIELD = e12("C09", "A dipole in a uniform field");
const CONDUCTORS = e12("C10", "Conductors and dielectrics");
const CAPACITANCE = e12("C11", "Capacitance and the parallel plate capacitor");
const COMBINATIONS = e12("C12", "Capacitors in series and parallel");
const DIELECTRIC = e12("C13", "A capacitor with a dielectric");
const STORED_ENERGY = e12("C14", "Energy stored in a capacitor");

export const ELECTROSTATICS: ChapterMap = {
  bankChapter: "Electrostatics",
  notes: "electrostatics",
  skills: {
    "cetp-coulomb-law": [COULOMB],
    "cetp-null-point": [SUPERPOSITION, FIELD],
    "cetp-field-superposition": [SUPERPOSITION, FIELD],
    "cetp-charge-in-field": [CHARGE_IN_FIELD],
    "cetp-gauss-flux": [FLUX, GAUSS],
    "cetp-gauss-fields": [SPHERE, LINE, SHEET],
    "cetp-dipole-field": [DIPOLE, DIPOLE_POTENTIAL],
    "cetp-dipole-torque-energy": [DIPOLE_IN_FIELD],
    "cetp-potential-point-charges": [POTENTIAL, DIPOLE_POTENTIAL],
    "cetp-field-from-potential": [GRADIENT],
    "cetp-pe-system": [PE_SYSTEM],
    "cetp-accelerated-charges": [POTENTIAL, CHARGE_IN_FIELD],
    "cetp-drops-and-spheres": [POTENTIAL, CONDUCTORS],
    "cetp-capacitance-basics": [CAPACITANCE],
    "cetp-series-parallel": [COMBINATIONS],
    "cetp-qv-graph": [CAPACITANCE],
    "cetp-dielectric-basics": [DIELECTRIC],
    "cetp-dielectric-slab": [DIELECTRIC],
    "cetp-layered-dielectrics": [DIELECTRIC, COMBINATIONS],
    "cetp-energy-formulas": [STORED_ENERGY],
    "cetp-combination-energy": [STORED_ENERGY, COMBINATIONS],
    "cetp-charge-sharing": [STORED_ENERGY, COMBINATIONS],
    "cetp-plate-separation": [STORED_ENERGY, CAPACITANCE],
  },
  cross: [],
};
