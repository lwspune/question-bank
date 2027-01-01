import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-physics/_data/matrix.generated";
import { circuit } from "../circuitFigures";
import { circle, figure, line, poly, words } from "../figures";
import { shape } from "../geometry";
import { graph } from "../graphFigures";
import { forces, molecules, piston, vectors } from "../mechanicsFigures";
import { bars, split, withAnswer as after } from "../pictures";
import { quarterTurn } from "../trigFigures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_INDICES } from "./afcat-indices";
import { CDS_LINEAR_EQUATIONS } from "./cds-linear-equations";
import { CDS_RATIO } from "./cds-ratio";
import { CDS_TRIANGLES } from "./cds-triangles";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";
import { cetMatters } from "./cetMatters";
import { CET_CHEMISTRY_CHEMICAL_BONDING } from "./cet-chemistry-chemical-bonding";
import { CET_PHYSICS_CURRENT_ELECTRICITY } from "./cet-physics-current-electricity";
import { CET_PHYSICS_ELECTROSTATICS } from "./cet-physics-electrostatics";
import { CET_PHYSICS_KINETIC_THEORY_OF_GASES } from "./cet-physics-kinetic-theory-of-gases";
import { CET_PHYSICS_LAWS_OF_MOTION } from "./cet-physics-laws-of-motion";
import { CET_PHYSICS_MECHANICAL_PROPERTIES_OF_FLUIDS } from "./cet-physics-mechanical-properties-of-fluids";
import { CET_PHYSICS_MECHANICAL_PROPERTIES_OF_SOLIDS } from "./cet-physics-mechanical-properties-of-solids";
import { CET_PHYSICS_MOTION_IN_A_PLANE } from "./cet-physics-motion-in-a-plane";
import { CET_PHYSICS_OSCILLATIONS } from "./cet-physics-oscillations";
import { CET_PHYSICS_ROTATIONAL_DYNAMICS } from "./cet-physics-rotational-dynamics";
import { CET_PHYSICS_SEMICONDUCTOR_DEVICES } from "./cet-physics-semiconductor-devices";
import { CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER } from "./cet-physics-thermal-properties-of-matter";
import { CET_PHYSICS_THERMODYNAMICS } from "./cet-physics-thermodynamics";
import { NDA_DIFFERENTIATION } from "./nda-differentiation";
import { NDA_VECTORS } from "./nda-vectors";

const r = String.raw;

/** `label` is the homework plan's own name for the type. */
export const ASKED: Record<string, Asked[]> = {
  "Electrostatics": [
    { says: "A slab in part of a capacitor's gap", papers: 12, session: 8, label: "Capacitance with a dielectric or metal slab partly filling the gap" },
    { says: "Charge that makes a triangle's energy zero", papers: 7, session: 5, label: "Charge that makes the potential energy of three charges at a triangle zero" },
    { says: "Energy stored: series against parallel", papers: 7, session: 7, label: "Energy stored in series compared with parallel combinations" },
    { says: "Capacitor network in a figure", papers: 6, session: 7, label: "Equivalent capacitance of a capacitor network shown in a figure" },
  ],
  "Current Electricity": [
    { says: "Shunt and the share through the galvanometer", papers: 12, session: 3, label: "Shunt resistance and the fraction of the main current through a galvanometer" },
    { says: "Potentiometer: cells helping and opposing", papers: 9, session: 5, label: "Potentiometer: comparing emfs with the cells aiding and opposing (sum and difference method)" },
    { says: "Galvanometer resistance from two ranges", papers: 8, session: 4, label: "Galvanometer resistance from two series resistances that give two voltmeter ranges" },
    { says: "E.m.f. from a length of potentiometer wire", papers: 7, session: 5, label: "Emf or potential difference from a length of wire and the potential gradient" },
  ],
  "Semiconductor Devices": [
    { says: "One gate that equals a group of gates", papers: 12, session: 5, label: "Single gate equivalent to a combination of logic gates" },
    { says: "Current in a circuit with ideal diodes", papers: 7, session: 2, label: "Current in a circuit containing ideal diodes (decide which diodes conduct)" },
    { says: "Output of a logic circuit", papers: 7, session: 6, label: "Output of a given logic circuit for stated inputs" },
    { says: "Bias and the depletion layer", papers: 7, session: 2, label: "Effect of forward and reverse bias on the depletion layer and potential barrier" },
  ],
  "Rotational Dynamics": [
    { says: "Disc about a diameter, tangent or new axis", papers: 8, session: 4, label: "Disc about a diameter, a tangent or a parallel axis (parallel and perpendicular axis theorems)" },
    { says: "Spin energy, angular momentum and I", papers: 8, session: 5, label: "Relations between rotational kinetic energy, angular momentum and moment of inertia" },
    { says: "A rod swinging about one end", papers: 8, session: 6, label: "Rod pivoted at one end: angular velocity or height risen from energy conservation" },
    { says: "Sphere about a shifted axis", papers: 7, session: 4, label: "Solid or hollow sphere about an axis parallel to a diameter (parallel axis theorem)" },
  ],
  "Mechanical Properties of Fluids": [
    { says: "Sizes of bubbles from excess pressure", papers: 16, session: 3, label: "Ratio of sizes of two bubbles or drops from their excess pressures" },
    { says: "Work when drops split or join", papers: 13, session: 2, label: "Work done or energy released when a drop splits into droplets or drops merge" },
    { says: "Surface energy of big and small drops", papers: 12, session: 2, label: "Surface energy ratio when a drop splits into or forms from equal droplets" },
    { says: "Work to blow a soap bubble", papers: 9, session: 1, label: "Work done in blowing or expanding a soap bubble" },
  ],
  "Kinetic Theory of Gases": [
    { says: "Specific heats and γ of different gases", papers: 9, session: 3, label: "Molar specific heats and gamma of monoatomic, diatomic and polyatomic gases" },
    { says: "Mean kinetic energy and temperature", papers: 8, session: 3, label: "Mean kinetic energy of gas molecules is proportional to absolute temperature" },
    { says: "Expand a gas to cut its rms speed", papers: 7, session: 4, label: "How many times a gas (gamma = 1.5) must expand adiabatically to cut the rms speed by a factor" },
    { says: "Pressure from energy per unit volume", papers: 6, session: 2, label: "Pressure from the kinetic energy per unit volume (P = 2E/3V)" },
  ],
  "Thermodynamics": [
    { says: "Sudden squeeze: new pressure or temperature", papers: 14, session: 3, label: "Adiabatic compression to a fraction of volume: final pressure or temperature" },
    { says: "Heat at fixed pressure: work and energy", papers: 13, session: 1, label: "Isobaric heating: share of heat going to work and to internal energy" },
    { says: "Find γ or a power from P, T or V", papers: 9, session: 3, label: "Adiabatic relation in P-T or T-V form: find the exponent or gamma" },
    { says: "Slow and sudden squeeze compared", papers: 9, session: 4, label: "Isothermal versus adiabatic change: compare the final pressures" },
  ],
  "Oscillations": [
    { says: "Speed at a given displacement", papers: 10, session: 1, label: "Speed at a displacement, or displacement at a speed, from v = omega sqrt(A^2 - x^2)" },
    { says: "Where K.E. and P.E. are in a given ratio", papers: 10, session: 3, label: "Displacement at which kinetic and potential energy are in a given ratio, or the ratio at a given displacement" },
    { says: "Pendulum in a lift or moving support", papers: 8, session: 5, label: "Period of a pendulum in an accelerating lift or with a moving support" },
    { says: "Energy of a simple pendulum", papers: 7, session: 6, label: "Energy of a simple pendulum from its mass, length and amplitude" },
  ],
};

const why = (sessions: readonly LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);

/** One resistor whose two ends are at known potentials. */
const ends = figure("A resistor with one end at 9 V and the other end at 4 V.", 180,
  line([90, 110], [200, 110]),
  poly([[200, 85], [360, 85], [360, 135], [200, 135]], { fill: 2 }),
  line([360, 110], [470, 110]),
  circle(90, 110, 7, { fill: 0 }),
  circle(470, 110, 7, { fill: 0 }),
  words(90, 70, "9 V"),
  words(470, 70, "4 V"),
  words(280, 110, "R"),
);
/** Two silicon atoms with one bond between them. */
const pair = figure("Two silicon atoms joined by one covalent bond.", 220,
  circle(170, 110, 55, { fill: 2 }),
  circle(390, 110, 55, { fill: 2 }),
  words(170, 110, "Si"),
  words(390, 110, "Si"),
  line([225, 110], [335, 110], { ink: 1 }),
);

/** Ten minutes before session 1. The checks are skills from other chapters. */
export const OPENERS: LessonSession[] = [
  opener(CET_PHYSICS_ELECTROSTATICS, why(CET_PHYSICS_ELECTROSTATICS), [
    check("Powers of ten", r`What is $10^9 \times 10^{-6} \times 10^{-6}$?`, r`$10^{-3}$.`, r`Multiplying: add the powers. $9 - 6 - 6 = -3$.`, AFCAT_INDICES[0]),
    check("Arrows at right angles", "A 6 N force points east and an 8 N force points north. How big is the total?", "10 N.", r`At right angles use Pythagoras: $\sqrt{6^2 + 8^2}$. Do not just add.`, CET_PHYSICS_MOTION_IN_A_PLANE[0], after(vectors([6, 0, "6 N"], [8, 90, "8 N"], { sum: "10 N" }))),
    check("Work and direction", "A force points straight up. The body moves level, sideways. How much work does this force do?", "None.", r`Work is force times the movement ALONG the force: $W = Fs\cos\theta$, and $\cos 90^\circ = 0$.`, NDA_VECTORS[3]),
    check("Slope of a curve", r`$y = x^3$. What is $\frac{dy}{dx}$ at $x = 2$?`, "12.", r`$\frac{d}{dx}x^3 = 3x^2$. Differentiate first, then put in the value of x.`, NDA_DIFFERENTIATION[0], after(graph("The curve y = x³ with the point x = 2 marked.", { from: 0, to: 3, low: 0, high: 30, curves: [{ f: (x) => x ** 3 }], dots: [[2, 8, ""]], across: [[2, "x = 2"]], upright: [2] }))),
  ]),
  opener(CET_PHYSICS_CURRENT_ELECTRICITY, why(CET_PHYSICS_CURRENT_ELECTRICITY), [
    check("Which way does it flow?", "One end of a resistor is at 9 V, the other at 4 V. Which way does the current flow?", "From the 9 V end to the 4 V end.", "Current in a resistor runs from the higher potential to the lower one.", undefined, ends),
    check("Charge and current", "12 C of charge passes a point in 4 s. What is the current?", "3 A.", "Current is the charge that passes in each second: I = q ÷ t."),
    check("Part of a wire", "A uniform wire 1 m long has 10 Ω. What is the resistance of 30 cm of it?", "3 Ω.", "Same wire: resistance grows in step with length. 30 cm is 0.3 of the metre.", CDS_RATIO[2], after(bars(split("1 m", [30, "30 cm"], [70, "70 cm"])))),
    check("Two unknowns", r`$I_1 + I_2 = 7$ and $I_1 - I_2 = 3$. Find both.`, r`$I_1 = 5$ and $I_2 = 2$.`, r`Add the two lines to lose $I_2$: $2I_1 = 10$.`, CDS_LINEAR_EQUATIONS[0]),
  ]),
  opener(CET_PHYSICS_SEMICONDUCTOR_DEVICES, why(CET_PHYSICS_SEMICONDUCTOR_DEVICES), [
    check("A covalent bond", "Two silicon atoms form a covalent bond. Do they give an electron away or share?", "They share a pair of electrons, one from each.", "Covalent means shared. Ionic means one atom gives an electron to the other.", CET_CHEMISTRY_CHEMICAL_BONDING[0], after(pair)),
    check("Current through a resistor", "6 V is across 2 kΩ. What is the current in mA?", "3 mA.", "I = V ÷ R. Volts divided by kilo-ohms gives milliamperes at once.", CET_PHYSICS_CURRENT_ELECTRICITY[0], circuit(["battery 6 V"], ["R 2 kΩ"])),
    check("Work from potential", "How much work moves a charge of 2 C up through 5 V?", "10 J.", "Work = charge × potential difference: W = qV.", CET_PHYSICS_ELECTROSTATICS[3]),
    check("Small units", "How many microamperes are there in 1 mA?", "1000.", "milli is a thousandth, micro a millionth. So 1 mA = 1000 µA."),
  ]),
  opener(CET_PHYSICS_ROTATIONAL_DYNAMICS, why(CET_PHYSICS_ROTATIONAL_DYNAMICS), [
    check("Momentum", r`A 4 kg body moves at $5\,\text{m s}^{-1}$. What is its momentum?`, r`$20\,\text{kg m s}^{-1}$.`, "Momentum is mass × velocity: p = mv.", CET_PHYSICS_LAWS_OF_MOTION[1]),
    check("Crossing unit vectors", r`What is $\hat{i} \times \hat{j}$?`, r`$\hat{k}$.`, r`Cross two of $\hat{i}, \hat{j}, \hat{k}$ in the order i, j, k and you get the third. The other order flips the sign.`, CET_PHYSICS_MOTION_IN_A_PLANE[0]),
    check("Part of a rod", "A uniform rod 3 m long has a mass of 6 kg. What is the mass of 2 m of it?", "4 kg.", "Uniform means every metre has the same mass. Here each metre has 2 kg.", CDS_RATIO[2], after(bars(split("3 m", [2, "2 m"], [1, "1 m"])))),
    check("Across a square", "A square has side 2 m. How far is one corner from the opposite corner?", r`$2\sqrt2$ m.`, r`Pythagoras: $\sqrt{2^2 + 2^2}$. Across a square is side × √2.`, CDS_TRIANGLES[1], after(shape("A square of side 2 m with its diagonal.", [[0, 0], [2, 0], [2, 2], [0, 2]], ["2 m", "2 m", "", ""], (at) => [line(at(0, 0), at(2, 2), { ink: 1 })]))),
  ]),
  opener(CET_PHYSICS_MECHANICAL_PROPERTIES_OF_FLUIDS, why(CET_PHYSICS_MECHANICAL_PROPERTIES_OF_FLUIDS), [
    check("Pressure", r`A force of 20 N presses evenly on $0.5\,\text{m}^2$. What is the pressure?`, "40 Pa.", "Pressure = force ÷ area. One pascal is one newton on each square metre.", CET_PHYSICS_LAWS_OF_MOTION[1], forces([[270, 20, "20 N"]], { ground: true })),
    check("Square centimetres", r`How many $\text{m}^2$ is $1\,\text{cm}^2$?`, r`$10^{-4}\,\text{m}^2$.`, r`$1\,\text{cm} = 10^{-2}\,\text{m}$. Square the whole of it.`, AFCAT_INDICES[0]),
    check("A power that is a fraction", r`What is $27^{2/3}$?`, "9.", "Bottom number is the root, top is the power: cube root first, 3, then square it.", AFCAT_INDICES[1]),
    check("Mass from density", r`Water has density $1000\,\text{kg m}^{-3}$. What is the mass of $0.002\,\text{m}^3$ of it?`, "2 kg.", "Mass = density × volume."),
  ]),
  opener(CET_PHYSICS_KINETIC_THEORY_OF_GASES, why(CET_PHYSICS_KINETIC_THEORY_OF_GASES), [
    check("Force from momentum", r`A wall gets $12\,\text{kg m s}^{-1}$ of momentum in 3 s. What is the average force on it?`, "4 N.", r`Force is the change of momentum in each second: $F = \Delta p \div t$.`, CET_PHYSICS_LAWS_OF_MOTION[1], molecules()),
    check("Energy of motion", r`A 3 kg ball moves at $4\,\text{m s}^{-1}$. What is its kinetic energy?`, "24 J.", r`$\tfrac12 mv^2 = \tfrac12 \times 3 \times 16$. Square the speed first.`, CET_PHYSICS_MECHANICAL_PROPERTIES_OF_SOLIDS[0]),
    check("Heat to warm a thing", r`How much heat warms 2 kg of water by 5 °C? c = $4200\,\text{J kg}^{-1}\text{K}^{-1}$.`, "42000 J.", r`$Q = mc\,\Delta T$: mass × specific heat × rise in temperature.`, CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER[1]),
    check("Root of a fraction", r`What is $\sqrt{\frac{900}{400}}$?`, r`$\frac32$.`, r`Take the root of the top and of the bottom: $\frac{30}{20}$.`, AFCAT_INDICES[2]),
  ]),
  opener(CET_PHYSICS_THERMODYNAMICS, why(CET_PHYSICS_THERMODYNAMICS), [
    check("The gas law", "2 mol of gas are at 300 K. Take R = 8.3. What is PV in joules?", "4980 J.", r`$PV = nRT = 2 \times 8.3 \times 300$. T is in kelvin.`, CET_PHYSICS_KINETIC_THEORY_OF_GASES[0]),
    check("A rise in temperature", "A gas warms from 20 °C to 50 °C. What is the rise in kelvin?", "30 K.", "A step of 1 °C equals a step of 1 K. For a difference, add no 273.", CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER[0]),
    check("Litres to cubic metres", r`A gas grows from 1 litre to 3 litres. By how many $\text{m}^3$ does it grow?`, r`$2 \times 10^{-3}\,\text{m}^3$.`, r`1 litre is $10^{-3}\,\text{m}^3$. It grew by 2 litres.`),
    check("Work by a push", "A force of 50 N moves a piston 0.2 m along the force. How much work is done?", "10 J.", "Work = force × distance moved along the force.", NDA_VECTORS[3], piston([[0.4, "start"], [0.7, "0.2 m on"]])),
  ]),
  opener(CET_PHYSICS_OSCILLATIONS, why(CET_PHYSICS_OSCILLATIONS), [
    check("Radians to degrees", r`How many degrees is $\frac{\pi}{3}$ radians?`, "60°.", r`$\pi$ radians is 180°. Put 180° in place of $\pi$.`, CDS_TRIGONOMETRY[0], after(quarterTurn(60, ["up", "across", "π/3"]))),
    check("Differentiate a sine", r`$x = \sin 3t$. What is $\frac{dx}{dt}$?`, r`$3\cos 3t$.`, "Sine becomes cosine, then multiply by the slope of the inside, here 3.", NDA_DIFFERENTIATION[0]),
    check("A missing side", r`What is $\sqrt{13^2 - 5^2}$?`, "12.", "5, 12, 13 is a right triangle. Square, take away, then take the root.", CDS_TRIANGLES[1], after(shape("A right triangle with sides 5, 12 and 13.", [[0, 0], [12, 0], [12, 5]], ["12", "5", "13"]))),
    check("Force and acceleration", "A net force of 10 N acts on a 2 kg body. What is its acceleration?", r`$5\,\text{m s}^{-2}$.`, r`$F = ma$, so $a = \frac{F}{m}$.`, CET_PHYSICS_LAWS_OF_MOTION[0], forces([[0, 10, "10 N"]], { name: "2 kg", ground: true })),
  ]),
];
