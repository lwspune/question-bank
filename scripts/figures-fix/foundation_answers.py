"""Foundation corrections settled against the original worksheets (2027-01-02).

id8 -> answer (new letter, or None when it stays), solution, strip, optionText.
`strip`: "brackets" removes our own picture description; a list of exact strings removes those.
Read by build_foundation_manifest.py. Why each answer moved: FOUNDATION_ANSWERS_IN_DOUBT.md.
"""
B = "brackets"
C = {
 "b0c963c9": dict(answer="B", strip=B, solution=r"""The figure is a chloroplast.
Label 'a' points to the clear space around the stacks of discs. This is the stroma, where the dark reaction takes place.
Label 'b' is a stack of discs, so it is a granum, and 'c' is the membrane joining two stacks, so it is an intergranal thylakoid. Options C and D have these two names the wrong way round.
Chlorophyll is held in the membranes of 'b' and 'c', not in the stroma, so option A is wrong.
So the answer is (B) The part labelled 'a' is the site of dark reaction."""),
 "9525c389": dict(answer="A", strip=B, solution=r"""The figure is a mitochondrion. X is the outer membrane, Y is a fold of the inner membrane (a crista) and Z is the matrix.
The outer membrane lets small molecules and ions pass freely, so D is correct.
The cristae are arranged in a pattern that differs from cell to cell and carry oxysomes, so C is correct.
The matrix (Z) holds respiratory enzymes, lipids, RNA and DNA, so B is correct.
RNA is found in the matrix, not in the cristae, so the statement about Y is the incorrect one.
So the answer is (A) Y contains respiratory enzymes, lipids, RNA, etc."""),
 "c32c8e73": dict(answer="C", strip=B, solution=r"""A stoma is the small pore between two guard cells.
Arrow III points to this pore.
Arrow II points to the nucleus inside a guard cell, and I and IV point to other parts of the peel, so none of them is the stoma.
So the answer is (C) III."""),
 "a2b8092a": dict(answer="C", strip=B, solution=r"""Guard cells contain many small, round chloroplasts.
D points to one of these small round bodies, so D is a chloroplast.
B points to the single large dark body, which is the nucleus, and C points to the pore between the two guard cells.
So the answer is (C) D."""),
 "9325489c": dict(answer="B", strip=B, solution=r"""The figure shows wide, hollow tubes joined end to end, with thickened walls that carry pits and no living contents inside.
These are the features of xylem vessels, which form long channels for carrying water and minerals.
Sclerenchyma fibres are narrow, with pointed ends and very little space inside. Collenchyma is thickened only at the corners, and phloem parenchyma has thin walls and stored food.
So the answer is (B) Xylem vessel that forms long channels for conduction of water and minerals."""),
 "dda31c2f": dict(answer="B", solution=r"""Acetic acid and sodium carbonate react to give carbon dioxide, which turns lime water milky.
In the figure the lower end of the thistle funnel stays above the liquid in the flask.
The gas therefore escapes up through the funnel instead of going to the lime water, so the lime water does not turn milky.
To stop this, the end of the funnel must dip into the liquid.
So the answer is (B) The thistle funnel is not dipping in the acetic acid solution and \(\text{CO}_2\) gas escapes."""),
 "0403dc8d": dict(answer="D", solution=r"""Zinc reacts with sodium hydroxide solution to give hydrogen, which burns with a pop when a lighted splint is brought near.
In set-up II the zinc is covered by dilute NaOH and the outlet tube starts above the liquid, so the gas reaches the splint.
In set-up I the tube dips into the liquid, so the gas pushes liquid up the tube instead of coming out by itself.
Set-up III has solid NaOH pellets and no solution, and set-up IV has no outlet tube for the gas.
So the answer is (D) II."""),
 "e5da7424": dict(answer="B", strip=[r" (Four sealed conical-flask setups labelled a, b, c and d, each containing one reactant solution with a small inner tube holding the second reactant: in a the inner tube lies tilted on the solution surface, in b the inner tube stands upright clear of the solution, in c the inner tube hangs from the top dipping into the solution, and in d the inner tube stands but is partly submerged in the solution.)"],
   solution=r"""The flask must be closed so that nothing escapes, and the two solutions must stay apart until the first weighing is done.
In c the flask is corked and the small tube hangs upright above the liquid, so its solution stays inside it.
In a and b the flask has no cork. In d the small tube is upside down and stands in the liquid, so the two solutions are not kept apart.
So the answer is (B) c."""),
 "d13a8f4d": dict(answer="C", strip=[r" (Four electron-dot/structural formulae labelled (i)-(iv). (i) a straight chain of four carbons H-C-C-C-C-H = n-butane. (ii) a central carbon bonded to three CH3 groups and one H (2-methylpropane / isobutane), drawn with broken spacing. (iii) a chain H-C-C-C-H with a fourth carbon (C-H) branching off the middle carbon = 2-methylpropane / isobutane. (iv) four carbons joined in a closed square ring, each with 2 H = cyclobutane.)"],
   solution=r"""Butane is \(\text{C}_4\text{H}_{10}\). Its isomers must have the same formula but a different structure.
(i) is a straight chain of four carbons, \(\text{C}_4\text{H}_{10}\): this is n-butane.
(ii) is a chain of three carbons with a \(\text{CH}_3\) branch on the middle one, \(\text{C}_4\text{H}_{10}\): this is isobutane.
(iii) and (iv) have their carbons joined in a ring, which gives \(\text{C}_4\text{H}_8\), so they are not isomers of butane.
So the answer is (C) (i) and (ii)."""),
 "e69bd493": dict(answer="D", strip=B, solution=r"""The cells in the figure are full of oval starch grains.
Onion cells store sugar and not starch, and cheek cells and prokaryotic cells do not store starch.
Starch in plant cells is stored in amyloplasts, so this is the only option that holds starch. Strictly, an amyloplast is a plastid inside the cell and not a cell itself.
So the answer is (D) Amyloplast."""),
 "53b2c3b3": dict(answer="C", strip=B, optionText=dict(A="Set-up (a)", B="Set-up (b)", C="Set-up (c)", D="Set-up (d)"), solution=r"""The thermometer bulb must be surrounded by the crushed ice and must not touch the container, so that it reads the temperature of the melting ice.
In set-up (c) the bulb is inside the ice and clear of the bottom.
In set-up (b) the bulb only touches the top of the ice, and in (a) and (d) it is held in the air above the ice.
So the answer is (C) Set-up (c)."""),
 "46c6dfba": dict(answer="C", strip=B, solution=r"""The gas jar is full of water at the start and stands upside down in a trough of water.
The gas bubbles rise to the top of the jar and push the water down and out of it.
The water is displaced downwards, so this is the downward displacement of water. It suits hydrogen, which hardly dissolves in water.
So the answer is (C) Downward displacement method."""),
 "0ec15b1a": dict(answer="A", solution=r"""In Bohr's model the first shell can hold at most 2 electrons and the second shell at most 8.
Atom (ii) has 4 electrons in its first shell, which is more than 2.
Atom (iv) has 9 electrons in its second shell, which is more than 8.
Atoms (i) and (iii) keep to both limits.
So the answer is (A) (ii) and (iv)."""),
 "d49ed84c": dict(answer="D", strip=B, solution=r"""The water that overflows must be equal to the water the solid displaces, so the can must be full up to its spout before the solid is lowered.
Only can C is filled exactly to the level of its spout.
In the other cans the water stands below the spout, so part of the displaced water only fills this gap and is not collected.
So the answer is (D) C."""),
 "713587c4": dict(answer="C", strip=B, solution=r"""The water level rises from 5 ml to 9 ml, so the volume of the solid is \(9 - 5 = 4\) ml, which is \(4\ \text{cm}^3\).
Density \(= \frac{\text{mass}}{\text{volume}} = \frac{8\ \text{g}}{4\ \text{cm}^3} = 2\ \text{g/cm}^3\).
So the answer is (C) 2 g/cm³."""),
 "d7487e0a": dict(answer="D", solution=r"""The tree is very far away, so the convex lens forms a real image at its focus.
A real image formed by a single convex lens is inverted, so the image of the tree on the screen must point downwards.
Only the diagram in option D shows the rays meeting on the screen with the image inverted.
So the answer is (D)."""),
 "356c3542": dict(answer="C", strip=B, solution=r"""The pins are fixed upright on the board, so the head of each pin is straight above its foot.
When the feet of \(P_3\) and \(P_4\) are in line with the images of the feet of \(P_1\) and \(P_2\), the heads are also in line.
So the answer is (C) feet, as well as the heads, are in line."""),
 "64403c16": dict(answer="C", strip=B, solution=r"""In the figure all three angles are measured from the surface of the slab, not from the normal.
Inside the glass the ray bends towards the normal, so it makes a larger angle with the surface: \(\theta_1 < \theta_2\).
The emergent ray is parallel to the incident ray, so both make the same angle with the surface: \(\theta_1 = \theta_3\).
So the answer is (C) \(\theta_1 < \theta_2\) but \(\theta_1 = \theta_3\)."""),
 "ea927c90": dict(answer="C", solution=r"""The focal length is the distance between the mirror and the screen when a distant object gives a sharp image on the screen.
The mirror and the screen must stand upright, and the scale must be level and run straight from one to the other.
Only student C has a sharp image on the screen and a level scale.
So the answer is (C) C."""),
 "d927aee4": dict(answer="B", strip=B, solution=r"""A ray parallel to the principal axis must pass through the focus F after reflection. Rays I and II do this, so they are correct.
Ray III passes through the centre of curvature C, so it strikes the mirror along the normal and comes back along the same path. This is also correct.
Ray IV is parallel to the axis but does not pass through F after reflection, so it is the incorrect one.
So the answer is (B) IV."""),
 "eb36cc73": dict(answer="C", strip=B, solution=r"""The slope of an x-t graph gives the speed.
In interval 1 the curve is rising steadily, so the position changes by a clear amount in that time.
Interval 2 lies around the lowest point of the curve, where it is nearly flat, so the position hardly changes.
So \(v_1 > v_2\).
So the answer is (C) \(v_1 > v_2\)."""),
 "6381f131": dict(answer="A", strip=B, solution=r"""The circles lie flat around the vertical wire, and we see them from slightly above.
The arrows on the left side point away from us, so the field goes round clockwise when seen from above.
By the right-hand thumb rule, when the fingers curl this way the thumb points downwards.
So the current flows down the wire, from A to B.
So the answer is (A) Current flows from A to B."""),
 "70668cb9": dict(answer="B", solution=r"""The angle of incidence and the angle of reflection are both measured from the normal, the line at right angles to the reflecting surface.
Only figure (i) marks both \(i\) and \(r\) between the tube and the normal.
In (ii) both angles are measured from the surface, and in (iii) and (iv) one of them is measured from the surface and both lie on the same side.
So the answer is (B) (i)."""),
 "de6d409b": dict(answer="B", solution=r"""A pulse that reaches a fixed end is reflected upside down and travels back the way it came.
Just after reflection the pulse is still next to the wall.
Figure (ii) shows the inverted pulse at the wall, moving away from it. In (i) and (iii) the pulse has already moved away from the wall, and in (iv) it is not inverted.
So the answer is (B) (ii)."""),
 "2bd03c78": dict(answer="D", solution=r"""\(\angle A\) is the angle between the two refracting faces, and it is marked correctly.
\(\angle i\) is marked between the incident ray and the normal, which is correct.
\(\angle r\) should be between the refracted ray and the normal, but here it is marked between the refracted ray and the extended incident ray.
\(\angle e\) should be outside the prism, between the emergent ray and the normal. That angle is marked as \(\angle D\) here, so \(\angle e\) and \(\angle D\) are both wrong.
So the answer is (D) \(\angle A\) and \(\angle i\)."""),
 "2be65644": dict(answer="D", strip=B, solution=r"""\(\angle A\) is the angle between the two refracting faces, and it is marked correctly.
\(\angle e\) is marked between the emergent ray and the normal, which is correct.
\(\angle i\) is marked from the face of the prism and not from the normal, so it is wrong.
\(\angle r\) is marked from the extended incident ray and not from the normal, so it is wrong.
\(\angle D\) should be between the extended incident ray and the emergent ray, but it is marked where the two normals meet, so it is wrong.
So the answer is (D) \(\angle A\) and \(\angle e\)."""),
 "792e43e7": dict(answer="C", strip=["(The figure shows two set-ups on loose sand. In Activity (i) the cuboid stands upright, resting on its small base, so it sinks deep into the sand. In Activity (ii) an identical cuboid lies flat on its large face, resting on a much larger contact area, so it barely sinks.)\n\n"],
   solution=r"""Pressure is \(P = \frac{F}{A}\).
Both set-ups have the same total weight, so the force on the sand is the same.
In Activity (i) the block lying flat touches the sand, so the area is large and the pressure is small.
In Activity (ii) the upright block touches the sand, so the area is small and the pressure is large.
So the answer is (C) \(P_1 < P_2\)."""),
 "03f893f3": dict(answer="D", strip=B, solution=r"""Sound from the first tube must strike the board at the point where the normal meets it, and the second tube must receive it from the same point.
So the open ends of the two tubes must be level with each other, close to the board, and meet at the normal. The screen below stops sound from going straight across.
Only set-up D shows this. In A and B one tube is further from the board than the other, and in C the two tubes are joined into one.
So the answer is (D) D."""),
 "f0e43cd5": dict(answer="D", optionText=dict(C="Glucose → (cytoplasm) pyruvate + Energy → (mitochondria) CO₂ + H₂O", D="Glucose → (cytoplasm) pyruvate + Energy → (mitochondria) CO₂ + H₂O + Energy"), solution=r"""In aerobic respiration glucose is first broken down to pyruvate in the cytoplasm, and a small amount of energy is released.
The pyruvate then enters the mitochondria, where it is broken down completely to \(\text{CO}_2\) and \(\text{H}_2\text{O}\), and a large amount of energy is released.
Energy is released in both steps, and only option D shows this with both places correct.
So the answer is (D)."""),
 # the answer stays; the solution or our description was wrong
 "89c1b409": dict(strip=B, solution=r"""Each switch is connected across its own resistor, so closing a switch short-circuits that resistor.
The current is largest when the total resistance is smallest.
When \(S_1\), \(S_3\) and \(S_5\) are closed, all three resistors of the lower branch are short-circuited. The two branches together then have zero resistance, and only \(R\) is left in the circuit.
In the other options each branch still has at least one resistor, so the current is smaller.
So the answer is (C) \(S_1\), \(S_3\), \(S_5\) are closed."""),
 "707dfed8": dict(strip=B, solution=r"""The volume of the solid is the volume of the water that overflows, so this water must be collected in a vessel that can measure volume.
Students A and B collect it in a measuring cylinder, so they can read the volume.
Student C collects it in a plain beaker with no proper scale, so the volume cannot be read correctly.
So the answer is (D) Student C."""),
 "473690ad": dict(strip=[r" (Two Bohr-model diagrams. Diagram P shows a nucleus (p, n) with its outermost shell labelled \"N shell\" carrying 7 electrons. Diagram Q shows a nucleus (p, n) with its outermost shell labelled \"M shell\" carrying 7 electrons.)".replace('\\"','"')],
   solution=r"""In P the outermost shell is the N shell with 6 electrons. Filling the inner shells as 2, 8, 8 gives \(2 + 8 + 8 + 6 = 24\).
In Q the outermost shell is the M shell with 7 electrons, so the total is \(2 + 8 + 7 = 17\).
So the answer is (D) 24, 17."""),
 "916243ae": dict(strip=B, solution=r"""A shows cells with very thick walls and almost no living contents, so it is sclerenchyma.
B shows thin-walled cells packed together, so it is parenchyma.
C shows separate, irregular cells with a nucleus and no cell wall, so they are cheek cells.
D shows brick-like cells in a continuous sheet, so it is onion peel.
So the answer is (A)."""),
 "efdeed7e": dict(solution=r"""Dilute hydrochloric acid is a strong acid with a very low pH.
Universal indicator turns red in a strongly acidic solution.
So the answer is (C) red."""),
 "91339aaa": dict(strip=B),
 "8914c333": dict(strip=B),
}
