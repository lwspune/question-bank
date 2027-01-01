import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-physics/_data/matrix.generated";
import { circuit } from "../circuitFigures";
import { circle, figure, line, numberLine, words } from "../figures";
import { shape } from "../geometry";
import { graph } from "../graphFigures";
import { inField } from "../fieldFigures";
import { forces, torque } from "../mechanicsFigures";
import { withAnswer as after } from "../pictures";
import { quarterTurn } from "../trigFigures";
import { pendulum, shmCurves } from "../waveFigures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_DECIMALS } from "./afcat-decimals";
import { AFCAT_INDICES } from "./afcat-indices";
import { CDS_LINEAR_EQUATIONS } from "./cds-linear-equations";
import { CDS_LOGARITHMS } from "./cds-logarithms";
import { CDS_MENSURATION_2D } from "./cds-mensuration-2d";
import { CDS_NUMBER_SYSTEM } from "./cds-number-system";
import { AFCAT_PERCENTAGE } from "./afcat-percentage";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";
import { NDA_LINES } from "./nda-lines";
import { NDA_TRIGONOMETRY } from "./nda-trigonometry";
import { cetMatters } from "./cetMatters";
import { CET_PHYSICS_AC_CIRCUITS } from "./cet-physics-ac-circuits";
import { CET_PHYSICS_KINETIC_THEORY_OF_GASES } from "./cet-physics-kinetic-theory-of-gases";
import { CET_PHYSICS_DUAL_NATURE_OF_RADIATION_AND_MATTER } from "./cet-physics-dual-nature-of-radiation-and-matter";
import { CET_PHYSICS_ELECTROMAGNETIC_INDUCTION } from "./cet-physics-electromagnetic-induction";
import { CET_PHYSICS_ELECTROSTATICS } from "./cet-physics-electrostatics";
import { CET_PHYSICS_LAWS_OF_MOTION } from "./cet-physics-laws-of-motion";
import { CET_PHYSICS_MAGNETIC_FIELDS } from "./cet-physics-magnetic-fields-due-to-electric-current";
import { CET_PHYSICS_MAGNETIC_MATERIALS } from "./cet-physics-magnetic-materials";
import { CET_PHYSICS_MOTION_IN_A_PLANE } from "./cet-physics-motion-in-a-plane";
import { CET_PHYSICS_OSCILLATIONS } from "./cet-physics-oscillations";
import { CET_PHYSICS_ROTATIONAL_DYNAMICS } from "./cet-physics-rotational-dynamics";
import { CET_PHYSICS_SOUND } from "./cet-physics-sound";
import { CET_PHYSICS_STRUCTURE_OF_ATOMS_AND_NUCLEI } from "./cet-physics-structure-of-atoms-and-nuclei";
import { CET_PHYSICS_SUPERPOSITION_OF_WAVES } from "./cet-physics-superposition-of-waves";
import { CET_PHYSICS_WAVE_OPTICS } from "./cet-physics-wave-optics";

const r = String.raw;
const table = { rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS };
const matters = (sessions: readonly LessonSession[]) => cetMatters(table, sessions, ASKED[sessions[0].chapter]);

/** `label` is the homework plan's own name for the type. */
export const ASKED: Record<string, Asked[]> = {
  "Superposition of Waves": [
    { says: "Phase difference from path difference", papers: 10, session: 2, label: "Converting between phase difference and path difference using wavelength = velocity / frequency" },
    { says: "Open and closed pipes in unison: lengths", papers: 10, session: 5, label: "A closed pipe and an open pipe are in unison at given overtones: ratio of their lengths" },
    { says: "How a string's frequency changes", papers: 8, session: 3, label: "Frequency of a stretched string when its length, diameter, tension or density changes" },
    { says: "Particle speed against wave speed", papers: 7, session: 1, label: "Ratio of the maximum particle velocity to the wave velocity of a progressive wave" },
  ],
  "Wave Optics": [
    { says: "Intensity at a point in Young's experiment", papers: 17, session: 4, label: "Intensity at a point in Young's experiment from the path or phase difference" },
    { says: "Fringe shift with a thin plate", papers: 12, session: 3, label: "Fringe shift when a thin transparent plate is placed over one slit" },
    { says: "Where single slit minima and maxima fall", papers: 11, session: 5, label: "Positions of minima and maxima on the screen in single slit diffraction" },
    { says: "How the fringe width changes", papers: 10, session: 1, label: "Fringe width when the wavelength, slit separation or screen distance changes" },
  ],
  "Magnetic Fields Due to Electric Current": [
    { says: "Field midway between two wires", papers: 9, session: 1, label: "Field midway between two parallel current-carrying wires" },
    { says: "Field of a charge going round", papers: 7, session: 3, label: "Field at the centre of a revolving charge or rotating charged ring" },
    { says: "Comparing magnetic moments of coils", papers: 7, session: 6, label: "Magnetic moment of a coil (NIA) compared between coils or after rewinding" },
    { says: "Wires made of straight parts and arcs", papers: 7, session: 2, label: "Field at a point due to a wire made of straight parts and arcs (figure)" },
  ],
  "Magnetic Materials": [
    { says: "Permeability of a rod from its flux", papers: 6, session: 2, label: "Permeability of a rod from flux, area and magnetic intensity (mu = B/H)" },
    { says: "Links between B, H, M and χ", papers: 5, session: 2, label: "Standard relations linking B, H, M, susceptibility and permeability" },
    { says: "Magnetisation: moment per unit volume", papers: 5, session: 1, label: "Intensity of magnetisation as magnetic moment per unit volume" },
    { says: "Period of a swinging magnet", papers: 4, session: 1, label: "Period or frequency of a magnet oscillating in a magnetic field" },
  ],
  "Electromagnetic Induction": [
    { says: "Mutual inductance of two flat rings", papers: 12, session: 6, label: "Mutual inductance of two concentric coplanar loops (small loop at the centre of a large one)" },
    { says: "Energy stored in an inductor", papers: 12, session: 5, label: "Energy stored in an inductor (half L I squared)" },
    { says: "How a coil's self-inductance changes", papers: 11, session: 4, label: "Factor change in a coil's self-inductance when turns, dimensions or the core change" },
    { says: "Transformers: turns, voltage, current", papers: 10, session: 6, label: "Transformer: turns, voltages, currents and power loss" },
  ],
  "AC Circuits": [
    { says: "Average power in a series circuit", papers: 12, session: 4, label: "Average power in a series LR or LCR circuit from R and the reactances or impedance" },
    { says: "Power factor of a series circuit", papers: 10, session: 4, label: "Power factor of a series circuit from R and the reactances or impedance (cos phi = R/Z)" },
    { says: "Resonance: the L, C or f needed", papers: 10, session: 5, label: "Resonance condition: capacitance, inductance or frequency for maximum current" },
    { says: "Time to reach a value in the cycle", papers: 10, session: 1, label: "Time for an alternating voltage or current to reach a given value in its cycle" },
  ],
  "Dual Nature of Radiation and Matter": [
    { says: "De Broglie wavelength as energy changes", papers: 14, session: 4, label: "De Broglie wavelength when the kinetic energy or accelerating potential changes" },
    { says: "A new frequency: new energy and voltage", papers: 14, session: 2, label: "How the maximum kinetic energy, speed or stopping potential changes when the frequency or wavelength changes" },
    { says: "What brightness and frequency change", papers: 12, session: 1, label: "Effect of intensity and frequency of light on photocurrent, kinetic energy and stopping potential" },
    { says: "Threshold wavelength from two readings", papers: 12, session: 3, label: "Threshold wavelength from the stopping potentials at two wavelengths" },
  ],
  "Structure of Atoms and Nuclei": [
    { says: "Ratios of lines in the hydrogen spectrum", papers: 16, session: 4, label: "Ratio of wavelengths or frequencies of two given lines of the hydrogen spectrum" },
    { says: "How orbit quantities depend on n", papers: 13, session: 2, label: "How a Bohr-orbit quantity (force, field, frequency, energy, acceleration, magnetic moment) depends on n" },
    { says: "What is left after some half-lives", papers: 9, session: 5, label: "Fraction remaining or decayed after a number of half-lives" },
    { says: "Radius of Bohr orbits", papers: 6, session: 1, label: "Radius or area of Bohr orbits using r proportional to n squared over Z" },
  ],
};

/** Ten minutes before session 1. The checks are skills from other chapters; each names the session that teaches it. */
export const OPENERS: LessonSession[] = [
  opener(CET_PHYSICS_SUPERPOSITION_OF_WAVES, matters(CET_PHYSICS_SUPERPOSITION_OF_WAVES), [
    check("Pull in a wire", "A 2 kg block hangs at rest from a wire. g = 10 m/s². What is the tension?", "20 N.", "At rest the pull up equals the weight, mg. A hanging load sets a wire's tension.", CET_PHYSICS_LAWS_OF_MOTION[0], forces([[90, 1.2, "T"], [-90, 1.2, "mg"]], { body: "box" })),
    check("Speed inside an SHM", r`SHM: $A = 5$ cm, $\omega = 2$ rad/s. Speed at $x = 3$ cm?`, "8 cm/s.", r`$v = \omega\sqrt{A^2 - x^2}$. Fastest in the middle, zero at the ends.`, CET_PHYSICS_OSCILLATIONS[0]),
    check("Start of an SHM", r`$x = 4\sin\left(\omega t + \frac{\pi}{2}\right)$ cm. Where is the particle at $t = 0$?`, "At x = 4 cm, one end of the path.", r`Put t = 0 inside the sine. $\sin\frac{\pi}{2} = 1$ gives the full amplitude.`, CET_PHYSICS_OSCILLATIONS[1], after(shmCurves(["x"], { phaseDeg: 90 }))),
    check("Warmer air", "Air is warmed from 27 °C to 927 °C. What happens to the speed of sound in it?", "It doubles.", r`$v \propto \sqrt{T}$, with $T$ in kelvin.`, CET_PHYSICS_SOUND[0]),
    check("Two sines into one", r`Write $\sin(x + y) + \sin(x - y)$ as a product.`, r`$2\sin x\cos y$.`, "Sin of half the sum times cos of half the difference, times 2.", NDA_TRIGONOMETRY[6]),
  ]),
  opener(CET_PHYSICS_WAVE_OPTICS, matters(CET_PHYSICS_WAVE_OPTICS), [
    check("A sine times a cosine", r`Write $\sin\theta\cos\theta$ using $\sin 2\theta$.`, r`$\frac12\sin 2\theta$.`, r`$\sin 2\theta = 2\sin\theta\cos\theta$.`, NDA_TRIGONOMETRY[4]),
    check("Angle from its tan", r`$\tan\theta = \sqrt3$. What is $\theta$?`, "60°.", "tan 30°, 45°, 60° are 1/√3, 1 and √3.", CDS_TRIGONOMETRY[1], after(shape("A right triangle with sides 1, root 3 and 2, angle 60 degrees.", [[0, 0], [1, 0], [1, 1.732]], ["1", "√3", "2"], (at) => [words(at(0, 0)[0] + 34, at(0, 0)[1] - 20, "θ")]))),
    check("First place they meet", r`Find the smallest whole numbers n and m with $4n = 6m$.`, "n = 3 and m = 2.", "Both sides must reach a common multiple. The smallest is the LCM, 12.", CDS_NUMBER_SYSTEM[5], after(numberLine(0, 12, [0, "0"], [4, "4"], [6, "6"], [8, "8"], [12, "12"]))),
    check("Small lengths in metres", "Write 0.5 mm and 6000 Å in metres.", r`$5 \times 10^{-4}$ m and $6 \times 10^{-7}$ m.`, r`1 mm $= 10^{-3}$ m and 1 Å $= 10^{-10}$ m. Change every length first.`),
  ]),
  opener(CET_PHYSICS_MAGNETIC_FIELDS, matters(CET_PHYSICS_MAGNETIC_FIELDS), [
    check("A longer wire", "A wire is made twice as long. The metal and thickness stay the same. What happens to its resistance?", "It doubles.", r`$R = \frac{\rho l}{A}$: resistance grows with length.`),
    check("Cancel the π", r`What is $\frac{4\pi \times 10^{-7}}{2\pi \times 10^{-1}}$?`, r`$2 \times 10^{-6}$.`, "Cancel π first, then subtract the powers of ten.", AFCAT_INDICES[0]),
    check("Length of an arc", "An arc of radius 2 m spans an angle of 3 rad. How long is it?", "6 m.", r`$s = r\theta$, with $\theta$ in radians.`, CET_PHYSICS_MOTION_IN_A_PLANE[3]),
    check("Turning effect", "A 10 N push acts at right angles, 0.3 m from the pivot. What is the torque?", "3 N m.", r`$\tau = rF\sin\theta$. At right angles, just multiply.`, CET_PHYSICS_ROTATIONAL_DYNAMICS[4], torque(90, { arm: "0.3 m", force: "10 N" })),
  ]),
  opener(CET_PHYSICS_MAGNETIC_MATERIALS, matters(CET_PHYSICS_MAGNETIC_MATERIALS), [
    check("Moment of a coil", "A coil of 50 turns and area 0.02 m² carries 2 A. What is its magnetic moment?", "2 A m².", r`$m = NIA$: turns, current and area multiplied.`, CET_PHYSICS_MAGNETIC_FIELDS[5]),
    check("A charge that circles", r`A charge of $1.6 \times 10^{-19}$ C goes round $10^{15}$ times a second. What current is it?`, r`$1.6 \times 10^{-4}$ A.`, "Current is the charge passing each second: charge times turns per second.", CET_PHYSICS_MAGNETIC_FIELDS[2]),
    check("A root in the bottom", r`$T = 2\pi\sqrt{L/g}$. If g becomes 4 times, what happens to T?`, "It becomes half.", r`T goes as $\frac{1}{\sqrt g}$, and $\sqrt4 = 2$.`, CET_PHYSICS_OSCILLATIONS[4], pendulum({ length: "L" })),
    check("One minus a cosine", r`What are $1 - \cos 60^\circ$ and $1 - \cos 180^\circ$?`, r`$\frac12$ and 2.`, r`$\cos 60^\circ = \frac12$ and $\cos 180^\circ = -1$.`, NDA_TRIGONOMETRY[0], after(quarterTurn(60, ["√3/2", "1/2", "60°"]))),
  ]),
  opener(CET_PHYSICS_ELECTROMAGNETIC_INDUCTION, matters(CET_PHYSICS_ELECTROMAGNETIC_INDUCTION), [
    check("Push on a moving charge", "A charge of 2 C moves at 3 m/s at right angles to a 4 T field. What force acts on it?", "24 N.", r`$F = qvB\sin\theta$. At right angles, just multiply.`, CET_PHYSICS_MAGNETIC_FIELDS[3], inField([[1, 1, "2 C"]], { v: "3 m/s", field: "4 T" })),
    check("Area of a circle", "A circle has radius 10 cm. What is its area in m²?", r`$0.01\pi$ m².`, r`Change cm to m first, then use $\pi r^2$.`, CDS_MENSURATION_2D[3], figure("A circle of radius 10 cm.", 240, circle(280, 120, 100), line([280, 120], [380, 120]), words(330, 100, "10 cm", { side: "middle" }))),
    check("A part in per cent", "A machine is given 500 W and gives out 80% of it. How much power comes out?", "400 W.", "80% means 80 in every 100. Efficiency is output over input.", AFCAT_PERCENTAGE[0]),
    check("Turn the formula round", r`$E = \frac12 LI^2$. Write L using E and I.`, r`$L = \frac{2E}{I^2}$.`, "Multiply by 2, then divide by I squared.", CDS_LINEAR_EQUATIONS[0]),
  ]),
  opener(CET_PHYSICS_AC_CIRCUITS, matters(CET_PHYSICS_AC_CIRCUITS), [
    check("Turn a sine by 90°", r`What is $\sin(90^\circ + \theta)$?`, r`$\cos\theta$.`, r`At $90^\circ \pm \theta$, sin and cos swap. Fix the sign from the quarter.`, NDA_TRIGONOMETRY[0]),
    check("e.m.f. of a coil", "The current in a 2 H coil changes by 3 A each second. What e.m.f. is induced?", "6 V.", r`$e = L\,\frac{dI}{dt}$: inductance times how fast the current changes.`, CET_PHYSICS_ELECTROMAGNETIC_INDUCTION[4]),
    check("Root of powers of ten", r`What is $\sqrt{10^{-2} \times 10^{-6}}$?`, r`$10^{-4}$.`, "Add the powers first, then halve the total.", AFCAT_INDICES[1]),
    check("Capacitors in a row", "3 µF and 6 µF are joined in series. What is the total?", "2 µF.", r`In series add $\frac1C$. In parallel add $C$.`, CET_PHYSICS_ELECTROSTATICS[6]),
  ]),
  opener(CET_PHYSICS_DUAL_NATURE_OF_RADIATION_AND_MATTER, matters(CET_PHYSICS_DUAL_NATURE_OF_RADIATION_AND_MATTER), [
    check("Warm molecules", "A gas is heated from 27 °C to 327 °C. What happens to the mean kinetic energy of a molecule?", "It doubles.", "The mean kinetic energy goes as the temperature in kelvin.", CET_PHYSICS_KINETIC_THEORY_OF_GASES[2]),
    check("Photons each second", r`A lamp gives 6 J of light each second. One photon has $3 \times 10^{-19}$ J. How many photons a second?`, r`$2 \times 10^{19}$.`, "Number of photons is the total energy divided by the energy of one."),
    check("Read a straight line", r`For $y = 2x - 6$, what is the slope, and where does it cross the x axis?`, "Slope 2, at x = 3.", "The number with x is the slope. Put y = 0 for the crossing point.", NDA_LINES[1], after(graph("The line y = 2x - 6 crossing the x axis at 3.", { from: -1, to: 6, low: -7, high: 5, curves: [{ f: (x) => 2 * x - 6 }], dots: [[3, 0, "3"]] }))),
    check("Å to nm", "Write 5500 Å in nm.", "550 nm.", "10 Å make 1 nm."),
  ]),
  opener(CET_PHYSICS_STRUCTURE_OF_ATOMS_AND_NUCLEI, matters(CET_PHYSICS_STRUCTURE_OF_ATOMS_AND_NUCLEI), [
    check("Divide two fractions", r`What is $\frac34 \div \frac{5}{36}$?`, r`$\frac{27}{5}$.`, "Turn the second fraction upside down and multiply.", AFCAT_DECIMALS[3]),
    check("A cube root", r`What is $\sqrt[3]{\frac{64}{27}}$?`, r`$\frac43$.`, "Take the cube root of the top and of the bottom.", AFCAT_INDICES[1]),
    check("Log of a power", r`Write $\ln 8$ using $\ln 2$.`, r`$3\ln 2$.`, r`$\log a^n = n\log a$, in any base.`, CDS_LOGARITHMS[0]),
    check("Take away a negative", r`What is $(-1.5) - (-3.4)$?`, "1.9.", "Taking away a negative number is the same as adding it."),
  ]),
];
