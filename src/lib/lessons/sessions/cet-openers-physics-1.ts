import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-physics/_data/matrix.generated";
import { circle, figure, line, numberLine, words } from "../figures";
import { ball, cylinder, shape, solids, triangle } from "../geometry";
import { graph } from "../graphFigures";
import { forces, turn, vectors } from "../mechanicsFigures";
import { bars, split, withAnswer } from "../pictures";
import type { LessonSession } from "../types";
import { travellingWave } from "../waveFigures";
import { cetMatters } from "./cetMatters";
import { check, opener, type Asked } from "../write";
import { AFCAT_DECIMALS } from "./afcat-decimals";
import { AFCAT_INDICES } from "./afcat-indices";
import { AFCAT_PERCENTAGE } from "./afcat-percentage";
import { AFCAT_RATIO } from "./afcat-ratio";
import { AFCAT_SPEED_1 } from "./afcat-speed-1";
import { CDS_MENSURATION_2D } from "./cds-mensuration-2d";
import { CDS_MENSURATION_3D } from "./cds-mensuration-3d";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CDS_SURDS_INDICES } from "./cds-surds-indices";
import { CDS_TRIANGLES } from "./cds-triangles";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";
import { CET_PHYSICS_GRAVITATION } from "./cet-physics-gravitation";
import { CET_PHYSICS_LAWS_OF_MOTION } from "./cet-physics-laws-of-motion";
import { CET_PHYSICS_MECHANICAL_PROPERTIES_OF_SOLIDS } from "./cet-physics-mechanical-properties-of-solids";
import { CET_PHYSICS_MOTION_IN_A_PLANE } from "./cet-physics-motion-in-a-plane";
import { CET_PHYSICS_RAY_OPTICS } from "./cet-physics-ray-optics";
import { CET_PHYSICS_SOUND } from "./cet-physics-sound";
import { CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER } from "./cet-physics-thermal-properties-of-matter";
import { CET_PHYSICS_UNITS_AND_MEASUREMENT } from "./cet-physics-units-and-measurement";
import { NDA_LINES } from "./nda-lines";

const r = String.raw;
const matters = (sessions: readonly LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);

/** `label` is the homework plan's own name for the type: the daily live test compares the count with it. */
export const ASKED: Record<string, Asked[]> = {
  "Units and Measurement": [
    { says: "Error in density from mass and size", papers: 7, session: 1, label: "Percentage error in density from errors in mass and the dimensions of the body" },
    { says: "Error in a product of powers", papers: 7, session: 1, label: "Percentage error in a quantity given as a product of powers of measured quantities" },
    { says: "Error in g from a pendulum", papers: 5, session: 1, label: "Percentage error in g measured with a simple pendulum (or in X from a square-root formula)" },
    { says: "Error in a sum or a difference", papers: 4, session: 1, label: "Error in the sum or difference of two measured quantities" },
  ],
  "Motion in a Plane": [
    { says: "Find a missing part: vectors at right angles or parallel", papers: 7, session: 1, label: "Unknown component from perpendicular or parallel vectors" },
    { says: "Resultant at right angles to one vector", papers: 4, session: 1, label: "Resultant of two vectors perpendicular to one of them" },
    { says: "Height or range of two throws", papers: 4, session: 3, label: "Maximum height or range of two projectiles thrown at different angles" },
    { says: "Speed or energy at the top of a throw", papers: 4, session: 3, label: "Speed or energy of a projectile at its highest point or at a later point" },
  ],
  "Laws of Motion": [
    { says: "Weight or cable pull in a moving lift", papers: 6, session: 1, label: "Apparent weight, spring balance reading or cable tension in an accelerating lift" },
    { says: "Head-on hit on a body at rest, and e", papers: 5, session: 2, label: "Head-on collision with a body at rest and coefficient of restitution e" },
    { says: "Force from a stream of bullets or balls", papers: 5, session: 2, label: "Force from a stream of bullets or balls (momentum change per second)" },
    { says: "Compare momentum and kinetic energy", papers: 4, session: 2, label: "Comparing momentum and kinetic energy using p squared = 2mK" },
  ],
  "Gravitation": [
    { says: "g or weight at a height", papers: 8, session: 1, label: "Value of g or weight at a height above the earth's surface" },
    { says: "g from a planet's density and radius", papers: 8, session: 2, label: "Acceleration due to gravity from a planet's density and radius" },
    { says: "Height reached below escape speed", papers: 7, session: 4, label: "Maximum height reached by a body projected with a fraction of escape velocity" },
    { says: "A pendulum where g changes", papers: 7, session: 2, label: "Time period or frequency of a pendulum where g changes (height, depth, another planet)" },
  ],
  "Mechanical Properties of Solids": [
    { says: "Cut a spring: force constant of a piece", papers: 3, session: 1, label: "Spring of length L cut into two parts with L1 = n L2: force constant of one part" },
    { says: "A bullet stops: how much it warms", papers: 3, session: 1, label: "Lead bullet strikes a wall and stops: temperature rise when a fraction of its energy becomes heat" },
  ],
  "Thermal Properties of Matter": [
    { says: "Peak wavelength shifts: new power", papers: 11, session: 4, label: "Wavelength of maximum emission shifts to a fraction of its value: new power radiated by a black body" },
    { says: "Power when size or temperature changes", papers: 11, session: 4, label: "Rate of radiation when size, temperature or emissivity of a body changes" },
    { says: "Newton's law of cooling: time or temperature", papers: 10, session: 5, label: "Newton's law of cooling with the average-temperature method: time or temperature over an interval" },
    { says: "Heat absorbed, reflected or passed through", papers: 8, session: 3, label: "Using a + r + t = 1 to find absorbed, reflected or transmitted heat" },
  ],
  "Sound": [
    { says: "Closed and open pipe in unison", papers: 10, session: 2, label: "A closed pipe and an open pipe are in unison at given overtones: ratio of their lengths" },
    { says: "Doppler: only one of the two moves", papers: 7, session: 3, label: "Doppler effect: apparent frequency when only the source or only the observer moves towards the other" },
    { says: "Doppler: a source passes you", papers: 5, session: 3, label: "Doppler effect for a source passing a stationary observer: frequencies while approaching and receding" },
    { says: "An open pipe dipped in water", papers: 5, session: 2, label: "Pipe open at both ends is dipped partly in water: new fundamental frequency of the air column" },
  ],
  "Optics (Ray)": [
    { says: "A lens put in a liquid", papers: 7, session: 4, label: "Focal length or power of a lens immersed in a liquid" },
    { says: "Real image n times the object", papers: 6, session: 3, label: "Object or image distance when a convex lens or concave mirror forms a real image n times the object" },
    { says: "Two thin lenses touching", papers: 5, session: 4, label: "Power or focal length of two thin lenses in contact" },
    { says: "A thin prism in a liquid", papers: 5, session: 2, label: "Deviation of a thin prism when it is immersed in a liquid" },
  ],
};

export const OPENERS: LessonSession[] = [
  opener(CET_PHYSICS_UNITS_AND_MEASUREMENT, matters(CET_PHYSICS_UNITS_AND_MEASUREMENT), [
    check("A percentage of a number", "What is 3% of 250?", "7.5.", "1% of 250 is 2.5, so 3% is three times that.", AFCAT_PERCENTAGE[1]),
    check("A root as a power", r`Write $\sqrt{a}$ as a power of a.`, r`$a^{1/2}$.`, r`A square root is the power one half. A cube root is the power $\frac13$.`, AFCAT_INDICES[1]),
    check("Volume of a wire", "A wire is a long, thin cylinder of radius r and length l. What is its volume?", r`$\pi r^2 l$.`, "Area of the round end times the length. The radius comes twice.", CDS_MENSURATION_3D[1], solids(cylinder(2, 8, ["r", "l"]))),
    check("Change the unit", "How many millimetres are there in 8 cm?", "80 mm.", "1 cm = 10 mm. Put both numbers in one unit before you divide them.", undefined, withAnswer(numberLine(0, 9, [0, "0"], [4, "40 mm"], [8, "80 mm"]))),
    check("Momentum and energy of motion", "Write the momentum and the kinetic energy of a mass m moving with speed v.", r`$mv$ and $\frac12 mv^2$.`, "Momentum has v once. Kinetic energy has v twice, and a half."),
  ]),
  opener(CET_PHYSICS_MOTION_IN_A_PLANE, matters(CET_PHYSICS_MOTION_IN_A_PLANE), [
    check("Known angles", r`What are $\sin 60^\circ$ and $\cos 60^\circ$?`, r`$\frac{\sqrt3}{2}$ and $\frac12$.`, "sin goes 0, ½, 1/√2, √3/2, 1 from 0° to 90°. cos is the same list backwards.", CDS_TRIGONOMETRY[1], withAnswer(triangle(60, ["1/2", "√3/2", "1"]))),
    check("sin and cos swap", r`$\cos 70^\circ$ is equal to the sine of which angle?`, r`$20^\circ$.`, r`$\cos\theta = \sin(90^\circ - \theta)$.`, CDS_TRIGONOMETRY[2]),
    check("km/h to m/s", "A car moves at 54 km/h. What is this in m/s?", "15 m/s.", r`Multiply by $\frac{5}{18}$.`, AFCAT_SPEED_1),
    check("Slope of a line", "A straight line goes from (1, 4) to (4, 10). What is its slope?", "2.", "Rise divided by run: (10 − 4) ÷ (4 − 1).", NDA_LINES[1], graph("A straight line through (1, 4) and (4, 10).", { from: -1, to: 5, low: 0, high: 12, curves: [{ f: (x) => 2 * x + 2 }], dots: [[1, 4, "(1, 4)"], [4, 10, "(4, 10)"]] })),
    check("A quadratic by factors", r`Solve $t^2 - 5t + 6 = 0$.`, r`$t = 2$ or $t = 3$.`, "Find two numbers that multiply to 6 and add to 5.", CDS_QUADRATIC[0]),
  ]),
  opener(CET_PHYSICS_LAWS_OF_MOTION, matters(CET_PHYSICS_LAWS_OF_MOTION), [
    check("Acceleration", "A car goes from 4 m/s to 16 m/s in 6 s. What is its acceleration?", r`$2\ \text{m s}^{-2}$.`, "Change of speed divided by the time: (16 − 4) ÷ 6.", CET_PHYSICS_MOTION_IN_A_PLANE[1]),
    check("Towards the centre", "A body goes round a circle of radius 9 m at 6 m/s. What is its acceleration to the centre?", r`$4\ \text{m s}^{-2}$.`, r`$a = \dfrac{v^2}{r} = \dfrac{36}{9}$.`, CET_PHYSICS_MOTION_IN_A_PLANE[3], turn({ speed: "6 m/s", radius: "9 m", force: "a = ?" })),
    check("Two vectors at right angles", "Add a vector of size 6 and one of size 8 at right angles. How big is the sum?", "10.", r`$\sqrt{6^2 + 8^2}$. Vectors do not just add as numbers.`, CET_PHYSICS_MOTION_IN_A_PLANE[0], vectors([6, 0, "6"], [8, 90, "8"], { sum: "?" })),
    check("Weight", "What is the weight of a 5 kg bag? Take g = 10.", "50 N.", "Weight is mg. Mass is in kg, weight is in newtons.", undefined, withAnswer(forces([[270, 50, "mg = 50 N"]]))),
    check("A part of a force", r`A force of 20 N is at $60^\circ$ to the floor. How big is its part along the floor?`, "10 N.", r`The part next to the angle is $F\cos\theta$.`, CET_PHYSICS_MOTION_IN_A_PLANE[0]),
  ]),
  opener(CET_PHYSICS_GRAVITATION, matters(CET_PHYSICS_GRAVITATION), [
    check("Size and volume", "A ball's radius becomes three times. How many times is its volume?", "27 times.", r`Volume is $\frac43\pi r^3$, so it goes as $r^3$.`, CDS_MENSURATION_3D[3], solids(ball(1, ["r"]), ball(3, ["3r"]))),
    check("Force towards the centre", "A 2 kg stone goes round a circle of radius 1 m at 3 m/s. What force pulls it to the centre?", "18 N.", r`$F = \dfrac{mv^2}{r}$.`, CET_PHYSICS_MOTION_IN_A_PLANE[3], turn({ speed: "3 m/s", force: "F = ?", radius: "1 m" })),
    check("Speed and kinetic energy", "A body's speed becomes three times. What happens to its kinetic energy?", "It becomes 9 times.", r`$K = \frac12 mv^2$. The speed is squared.`, CET_PHYSICS_LAWS_OF_MOTION[1]),
    check("Get the letter alone", r`$\dfrac{h}{R + h} = \dfrac14$. Find h in terms of R.`, r`$h = \dfrac{R}{3}$.`, r`Cross multiply: $4h = R + h$, so $3h = R$.`, AFCAT_RATIO[4]),
    check("A power of three halves", r`What is $9^{3/2}$?`, "27.", "Take the square root first, then cube: 3, then 27.", AFCAT_INDICES[1]),
  ]),
  opener(CET_PHYSICS_MECHANICAL_PROPERTIES_OF_SOLIDS, matters(CET_PHYSICS_MECHANICAL_PROPERTIES_OF_SOLIDS), [
    check("A hanging weight", "What force must a string give to hold up a 3 kg mass at rest? Take g = 10.", "30 N.", "At rest the pull up equals the weight, mg.", CET_PHYSICS_LAWS_OF_MOTION[0], forces([[90, 40, "T = ?"], [270, 40, "mg"]], { body: "ball", name: "3 kg" })),
    check("Area under a straight line", "A graph rises in a straight line from 0 to 8 as x goes from 0 to 5. What is the area under it?", "20.", "It is a triangle: half of base times height.", CET_PHYSICS_MOTION_IN_A_PLANE[1], figure("A straight line rising from 0 to 8 while x goes from 0 to 5, with the triangle under it.", 240, line([100, 200], [470, 200]), line([100, 200], [100, 30]), line([100, 200], [400, 50]), line([400, 50], [400, 200], { dashed: true }), words(400, 220, "5"), words(420, 50, "8", { side: "start" }), words(85, 215, "0"))),
    check("Share in a ratio", "A 30 cm stick is cut into two pieces in the ratio 2 : 1. How long is each?", "20 cm and 10 cm.", "Make 3 equal parts of 10 cm. Give 2 parts and 1 part.", AFCAT_RATIO[3], withAnswer(bars(split("30 cm", [20, "20 cm"], [10, "10 cm"])))),
    check("Add two turned-over numbers", r`What is $\frac16 + \frac13$? What is 1 divided by your answer?`, r`$\frac12$, and 2.`, "Make the bottoms the same, add the tops, then turn the fraction over.", CDS_SURDS_INDICES[0]),
    check("Heat to warm something", "How much heat warms 2 kg of water by 5 °C? Take c = 4200 J per kg per °C.", "42,000 J.", "Heat = mass × specific heat × rise in temperature."),
  ]),
  opener(CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER, matters(CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER), [
    check("Solve with fractions", r`Solve $\dfrac{x - 10}{4} = \dfrac{x}{9}$.`, r`$x = 18$.`, "Cross multiply: 9x − 90 = 4x.", AFCAT_RATIO[5]),
    check("Energy of a moving bullet", "A 20 g bullet moves at 100 m/s. What is its kinetic energy?", "100 J.", r`$\frac12 mv^2$ with the mass in kg: $\frac12 \times 0.02 \times 10^4$.`, CET_PHYSICS_LAWS_OF_MOTION[1]),
    check("Powers of ten", r`Work out $\dfrac{4 \times 10^{-3}}{2 \times 10^{-6}}$.`, "2000.", "Divide the numbers, then take the bottom power from the top one: −3 − (−6) = 3.", AFCAT_INDICES[0]),
    check("A share of the heat", "What is 30% of 200 J?", "60 J.", "10% of 200 is 20, so 30% is three times that.", AFCAT_PERCENTAGE[1], withAnswer(bars(split("200 J", [60, "60 J"], [140, ""])))),
    check("Power and time", "A 50 W heater runs for 2 minutes. How much heat does it give?", "6000 J.", "Energy = power × time, with the time in seconds."),
  ]),
  opener(CET_PHYSICS_SOUND, matters(CET_PHYSICS_SOUND), [
    check("Mass of each metre", "A string 2 m long has a mass of 20 g. What is the mass of one metre of it, in kg?", "0.01 kg.", "Divide the mass by the length. Change grams to kilograms.", undefined, withAnswer(bars(split("2 m, 20 g", [1, "1 m: 10 g"], [1, "1 m: 10 g"])))),
    check("Celsius to kelvin", "Air is at 127 °C. What is this in kelvin?", "400 K.", "Add 273 to the Celsius reading.", CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER[0]),
    check("Square root of a fraction", r`What is $\sqrt{\dfrac{900}{400}}$?`, r`$\dfrac32$.`, "Take the root of the top and of the bottom: 30 over 20.", AFCAT_DECIMALS[5]),
    check("Thickness of a wire", "Wire B has twice the radius of wire A. How many times is its area of cross section?", "4 times.", r`The area is $\pi r^2$, so it goes as $r^2$.`, CDS_MENSURATION_2D[3], figure("Two circles, the second with twice the radius of the first.", 210, circle(150, 100, 40), line([150, 100], [190, 100]), words(170, 82, "r"), words(150, 195, "A"), circle(390, 100, 80), line([390, 100], [470, 100]), words(430, 82, "2r"), words(390, 195, "B"))),
    check("Find x in a ratio", r`Solve $\dfrac{x}{x - 20} = \dfrac54$.`, r`$x = 100$.`, "Cross multiply: 4x = 5x − 100.", AFCAT_RATIO[5]),
  ]),
  opener(CET_PHYSICS_RAY_OPTICS, matters(CET_PHYSICS_RAY_OPTICS), [
    check("Angle from its sine", r`Which acute angle has $\sin\theta = \dfrac{\sqrt3}{2}$?`, r`$60^\circ$.`, "sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2.", CDS_TRIGONOMETRY[1], triangle(60, ["", "√3", "2"], "θ")),
    check("Third angle of a triangle", r`Two angles of a triangle are $60^\circ$ and $75^\circ$. What is the third?`, r`$45^\circ$.`, "The three angles add to 180°.", CDS_TRIANGLES[0], shape("A triangle with angles of 60 and 75 degrees marked.", [[0, 0], [6, 0], [4.1, 7.1]], ["", "", ""], (at) => { const [a, b, c] = [at(0, 0), at(6, 0), at(4.1, 7.1)]; return [words(a[0] + 55, a[1] - 20, "60°"), words(b[0] - 45, b[1] - 20, "75°"), words(c[0], c[1] + 55, "?")]; })),
    check("Subtract two fractions", r`What is $\dfrac{1}{10} - \dfrac{1}{15}$?`, r`$\dfrac{1}{30}$.`, r`Use 30 as the bottom: $\dfrac{3}{30} - \dfrac{2}{30}$.`, CDS_SURDS_INDICES[0]),
    check("Time from speed", r`How long does light take to go $6 \times 10^8$ m at $3 \times 10^8$ m/s?`, "2 s.", "Time = distance ÷ speed.", AFCAT_SPEED_1),
    check("Speed and wavelength", "A wave slows to half its speed but keeps its frequency. What happens to its wavelength?", "It becomes half.", r`$v = f\lambda$. With f fixed, λ goes as v.`, CET_PHYSICS_SOUND[0], travellingWave({ wavelength: "λ", moves: "right" })),
  ]),
];
