"""Foundation: printed options and stems of every text question compared with our copy (2027-01-02).

O: wrong options put back to the worksheet's print; the answer does not change.
F: questions where the key, the stem or the solution changes too. id8 -> optionText, answer,
   stem [(old, new), ...], solution. What was found and why: FOUNDATION_ANSWERS_IN_DOUBT.md.

    python scripts/figures-fix/foundation_options.py <live.json>   writes manifest/foundation-options-{1,2}.json
"""
import json, os, re, sys

O = {
 "1b5dd7ea": dict(D="Adrenaline"),
 "c8f8ce93": dict(B="(i) and (ii)", C="(ii) and (iv)"),
 "b25b94c6": dict(A="two genera of a family"),
 "d4cdef61": dict(A="1 - B, 2 - D, 3 - A, 4 - C", C="1 - D, 2 - A, 3 - C, 4 - B"),
 "0800e100": dict(A="(i) and (iii)"),
 "49c29483": dict(A="Recessive trait, Dominant trait"),
 "43264a7f": dict(B="B and C"),
 "a8a94fa1": dict(C="(i) and (iv)"),
 "f14386d0": dict(A="doubling of chromosomes after zygote formation"),
 "1f53444e": dict(D="Bacteria"),
 "c5d7bbc1": dict(D="(i), (iii) and (iv)"),
 "319df5cd": dict(B="A and B"),
 "fd3ea96a": dict(D="6CO₂ + H₂O + Sunlight → C₆H₁₂O₆ + O₂ + 6H₂O"),
 "28e177f7": dict(B="To denature the enzymes in the leaves"),
 "9be4cee9": dict(B="C₂H₅OH"),
 "3dffc6ae": dict(A="(i) - (a), (ii) - (c), (iii) - (b), (iv) - (d)"),
 "9e32d99a": dict(B="(a)"),
 "1eaa79db": dict(D="(i) only"),
 "11fb6132": dict(B="They have thick elastic walls, blood flows under low pressure; carry blood from the heart to various organs of the body"),
 "20d55a2c": dict(B="(i) and (iii)"),
 "3bfb1639": dict(D="(i) and (iii) only"),
 "7af99df3": dict(A="3Ps"),
 "7eef37ed": dict(C="Polluted air"),
 "ea9fdf51": dict(C="(ii), (vi) and (vii) only"),
 "cf3f97e6": dict(D="Diphenyl dichloro trichloroethyne"),
 "5b1d6de6": dict(A="Cytoplasm along with plasma membrane has come to lie on one side of cell wall."),
 "0d8cdd00": dict(A="(a)-(i), (b)-(iii), (c)-(ii), (d)-(iv)", C="(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)"),
 "4e1b5b4b": dict(B="(i) and (iv)"),
 "5a363ba1": dict(C="(ii), (iv) and (v) only"),
 "6c7cab7a": dict(B="(a) - (ii), (b) - (i), (c) - (iii), (d) - (iv)", C="(a) - (ii), (b) - (i), (c) - (iv), (d) - (iii)"),
 "73f9f112": dict(D="cuboidal epithelium"),
 "50b8b726": dict(A="(a) - (ii), (b) - (iv), (c) - (i), (d) - (iii)", B="(a) - (iv), (b) - (i), (c) - (iii), (d) - (ii)"),
 "e27a0df3": dict(A="(a) - (iii), (b) - (ii), (c) - (iv), (d) - (i)", B="(a) - (ii), (b) - (iv), (c) - (i), (d) - (iii)"),
 "e7cb2163": dict(B=r"\(\text{H}_2\text{S}_2\text{O}_5\)"),
 "def3369e": dict(B="Quick lime"),
 "83ec5fdc": dict(A=r"\(\text{NH}_4\text{OH}\), \(\text{CaCO}_3\), \(\text{NaCl}\)"),
 "db027c1e": dict(B="(iii) only"),
 "1ba11cb3": dict(C=r"\(2\text{NaOH} + \text{Zn} \to \text{Na}_2\text{ZnO}_2 + \text{H}_2\text{O}\)"),
 "2004ada3": dict(A=r"\(\text{Na}_2\text{CO}_3\), \(\text{CO}_2\), \(\text{H}_2\text{O}\), \(\text{O}_2\)"),
 "b4bb3689": dict(D="Clove oil and litmus solution."),
 "a0761317": dict(B=r"Changing into \(\text{CaCO}_3\)"),
 "f6881fa0": dict(A="(i) and (ii) only"),
 "8552149d": dict(A="It absorbs the gas."),
 "dea49ada": dict(D=r"\(\text{O}_2\) and \(\text{Fe(OH)}_3\) are formed."),
 "a78bbd49": dict(A="A - (ii), B - (i), C - (iv), D - (iii)", D="A - (iii), B - (ii), C - (iv), D - (i)"),
 "04e16502": dict(D="(i) - (d), (ii) - (a), (iii) - (c), (iv) - (b)"),
 "8e88eed6": dict(A=r"\(2\text{NaCl (aq)} + 2\text{H}_2\text{O (aq)} \to 2\text{NaOH (aq)} + \text{Cl}_2\text{ (g)} + \text{H}_2\text{ (g)}\)",
                  B=r"\(2\text{NaCl (aq)} + 2\text{H}_2\text{O (l)} \to 2\text{NaOH (aq)} + \text{Cl}_2\text{ (aq)} + \text{H}_2\text{ (aq)}\)",
                  C=r"\(2\text{NaCl (l)} + 2\text{H}_2\text{O (l)} \to 2\text{NaOH (l)} + \text{Cl}_2\text{ (g)} + \text{H}_2\text{ (g)}\)"),
 "22d0d9b4": dict(C="Dilute carbonate solution"),
 "7f3023e3": dict(A="(a) and (b) are incorrect", C="(a), (b) and (c) are incorrect"),
 "e3eb26e3": dict(B="I, III and IV only"),
 "588a6421": dict(D="(i) and (ii)"),
 "6597f062": dict(C=r"\(\text{C}_2\text{H}_6\text{OH}\)"),
 "df4c4f8a": dict(A="Transparent solution is formed"),
 "95671959": dict(A="X and Y were potassium hydroxide solution and nitric acid respectively and the yellow precipitate Z was potassium nitrate.",
                  C="X and Y were potassium chloride solution and water respectively. The yellow precipitate Z was of chloride ions."),
 "c98167d1": dict(B=r"Zn, \(\text{ZnSO}_4\), Fe"),
 "69c780a2": dict(D=r"\(\text{H}_2\text{S} + \text{Cl}_2 \to \text{S} + 2\text{HCl}\)"),
 "1dc766fc": dict(C="Boiling of water to give water vapour"),
 "7e41728c": dict(A=r"\(\text{PbSO}_4\), \(\text{Pb}_2\text{O}_3\) and \(\text{SO}_3\)",
                  D=r"\(\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}\), \(\text{Na}_2\text{SO}_4\) and \(\text{SO}_2\)"),
 "1856660f": dict(A="Statement (i), (ii) and (iii)", B="Statement (i) and (iii) only", C="Statement (i) only"),
 "32ddd1f6": dict(A="Temperature will rise only in beaker IV as redox reactions are exothermic."),
 "a5a4f37b": dict(A=r"\(\text{Pb(NO}_2)_2\) and \(\text{O}_2\)", C=r"PbO, \(\text{N}_2\text{O}\) and \(\text{O}_2\)", D=r"NO, PbO and \(\text{O}_2\)."),
 "c80ea260": dict(B="0.10g of NaCl + 99.90g of water"),
 "54943b06": dict(D="(a) and (b) are correct."),
 "d17231ad": dict(D="(ii) and (iv)."),
 "28e1adee": dict(D="1 - A, 2 - C, 3 - B, 4 - D."),
 "d5a005cf": dict(A="(a) - (ii), (b) - (iv), (c) - (i), (d) - (iii)"),
 "6722a4b4": dict(C="(a) - (ii), (b) - (iv), (c) - (i), (d) - (iii)", D="(a) - (iii), (b) - (ii), (c) - (iv), (d) - (i)."),
 "cb1786c7": dict(B="(a) - (iii), (b) - (ii), (c) - (iv), (d) - (i)", C="(a) - (ii), (b) - (iv), (c) - (i), (d) - (iii)"),
 "e6511b8b": dict(A="(A), (B), (C) and (D)"),
 "6cbc4a16": dict(D="(ii), (iii) and (iv)."),
 "bbb0e0a0": dict(C="Stone, Water, Ice"),
 "35ae37dd": dict(D="Propranolol"),
 "52245dd7": dict(D="A - Condensation, B - Vaporisation, C - Solidification, D - Fusion"),
 "fd096752": dict(B=r"Al and \(\text{Al}_3\text{O}_4\)"),
 "e749b58b": dict(D="C and D"),
 "0705d8e7": dict(C="(i) and (ii)"),
 "f80a6c6f": dict(C="Change to pink"),
 "bb60b20f": dict(A="(a) - (iii), (b) - (ii), (c) - (iv), (d) - (i)", D="(a) - (i), (b) - (iii), (c) - (ii), (d) - (iv)"),
 "21b98432": dict(D="1 - D, 2 - A, 3 - C, 4 - B"),
 "8965798a": dict(D="(a) and (c) are correct"),
 "dd6ae268": dict(C="(i) and (ii)"),
 "ad6ab2ca": dict(D=r"the neutrons have no effect on \(\alpha\)-particles."),
 "aa466307": dict(D="i and iv only"),
 "e6c93c71": dict(B=r"\(V_1 = V_2 > V_3\)", C=r"\(V_1 = V_2 = V_3\)"),
 "ef506457": dict(D="500 kJ/h"),
 "4296209b": dict(B=r"\(25\,\Omega\)", D=r"\(\frac{1}{5}\,\Omega\)"),
 "e63ed659": dict(C=r"\(\frac{1}{5}\) A"),
 "f83f0a26": dict(B="4 A"),
 "a5103339": dict(C=r"\(\frac{D}{4}\) and 4L"),
 "c71cd173": dict(D=r"\(\frac{1}{5}\,\Omega\)"),
 "95b68deb": dict(C="20C"),
 "19b5c391": dict(B=r"\(\frac{\text{Work done} \times \text{Time}}{\text{Current}}\)"),
 "33772319": dict(C=r"ohm-metre\(^3\)"),
 "32c45b33": dict(B="its shape"),
 "893a86a2": dict(B="A force is always acting on it"),
 "68a7a4ce": dict(B="1 - B, 2 - D, 3 - A, 4 - C", D="1 - D, 2 - A, 3 - C, 4 - B"),
 "2b845f36": dict(A="motion"),
 "dfaa2454": dict(C="B and C"),
 "62f02dcb": dict(D="B and C"),
 "33943d63": dict(D="will remain the same"),
 "8cc3b0c6": dict(C="Directly dependent on the radius if the planets under comparison are made of the same material."),
 "e2e88ff6": dict(C="density"),
 "38459227": dict(A="depending on density", B="depending on the position of the Sun"),
 "73b8128e": dict(C=r"\(\frac{10^5}{0.0050}\)"),
 "c951cb8f": dict(D=r"p \(\neq\) q"),
 "0b4533a4": dict(A="12 N"),
 "f5cce4f9": dict(D=r"p \(\neq\) q"),
 "08336e4a": dict(B="(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)"),
 "1a93d600": dict(B="(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)"),
 "11e5fd38": dict(B="1 - D, 2 - A, 3 - C, 4 - B"),
 "d8ee0b35": dict(B="Remains same"),
 "14368e27": dict(A="A and D"),
 "8b2e9422": dict(B=r"\(\frac{5}{2}\times10^8\) m/s", D=r"\(\frac{7}{3}\times10^8\) m/s"),
 "c3a62599": dict(D="at focus"),
 "4d1769f9": dict(C="The image of the upper half of the object will not be formed."),
 "53e47eda": dict(A="sulphuric acid"),
 "5a899e58": dict(A=r"\(\frac{5}{4}\)", C=r"\(\frac{7}{6}\)"),
 "5674fa5a": dict(B="upside-down"),
 "902f4380": dict(D="Convex mirror only"),
 "1753913b": dict(D=r"\(\frac{f_1+f_2}{f_1 \times f_2}\)"),
 "912d3038": dict(A="Both statements are wrong."),
 "9782709f": dict(C="B and D"),
 "093adb67": dict(C=r"\(\frac{4}{9}\)", D=r"\(\frac{9}{4}\)"),
 "661931bd": dict(B="to a position very far away from the screen"),
 "b4162ab6": dict(C="towards south"),
 "e4b1b70e": dict(B="A, B, C and D"),
 "0490b415": dict(C=r"\(\frac{L}{v} + \frac{2}{v}\left(\frac{1}{\alpha} + \frac{1}{\beta}\right)\)"),
 "3e8b1fdc": dict(D=r"\(2\sqrt{2} : 3\pi\)"),
 "cd3bf524": dict(B="Displacement", D="Distance"),
 "f84bfa00": dict(C="Bats"),
 "3b2fb104": dict(D=r"\(10^5\) times"),
 "e0d20e49": dict(B="2 Hz - 20 kHz", C="20 Hz - 20 MHz"),
 "0906a5ef": dict(A="speed"),
 "1fe7babc": dict(A="1 - B, 2 - D, 3 - A, 4 - C", D="1 - C, 2 - B, 3 - D, 4 - A"),
 "90ec3b34": dict(B="Both Statement A and Statement B"),
 "b94d355e": dict(B="Only statement (B)"),
 "008bff5d": dict(B="Only (iii)"),
 "65ee6460": dict(D=r"\(\lambda y < \lambda v < \lambda r\)"),
 "bddc49dc": dict(D="2.414"),
 "a921f4f6": dict(A="Refraction, dispersion and scattering."),
 "d1fd1b14": dict(A="Only energy transformation takes place"),
 "9279cf44": dict(D=r"\(\frac{mg^2}{2}\)"),
 "b8fdbb52": dict(B=r"\(\frac{mgh}{4}\)"),
 "4da07658": dict(D="1 - B, 2 - D, 3 - A, 4 - C"),
 "8bb3a371": dict(D="1 - A, 2 - C, 3 - B, 4 - D"),
 "e1cc2da0": dict(A="newton, metre"),
 "18de269e": dict(A="can't say"),
 "a304dc9e": dict(B="Both statements are false"),
 "44f45d2a": dict(C="Statement A and Statement B"),
 "a7597784": dict(B="the same force acts on each face of the cuboid."),
 "9e946e03": dict(B="Boiling tube, beaker, thermometer, burner, cork with one hole, stand with clamp, wire gauze"),
}

STATEMENTS = None  # stem edit: drop the numbered list (our own copy of the options)
F = {
 # --- the answer was wrong, or its options were ---
 "b2b98368": dict(answer="B", optionText=dict(A="Rain water, distilled water", B="Rain water, potable water", C="Distilled water, potable water"),
  solution=r"""Water conducts electricity only when it has ions dissolved in it.
Rain water dissolves gases such as carbon dioxide and sulphur dioxide from the air. These form weak acids, which give ions.
Potable (drinking) water has dissolved salts, which also give ions.
Distilled water has almost no ions, so it does not conduct.
So the answer is (B) Rain water, potable water."""),
 "76f86ce7": dict(answer="B", optionText=dict(B="1 - D, 2 - A, 3 - C, 4 - B", C="1 - B, 2 - D, 3 - A, 4 - C", D="1 - C, 2 - B, 3 - D, 4 - A"),
  solution=r"""The human ear hears 20 Hz to 20,000 Hz, so (1) audible range matches (D).
Infrasonic sound is below 20 Hz, so (2) matches (A).
Ultrasonic sound is above 20,000 Hz, so (3) matches (C).
Supersonic means faster than sound in air, so (4) matches (B).
So the answer is (B) 1 - D, 2 - A, 3 - C, 4 - B."""),
 "7ed66c7e": dict(answer="B", optionText=dict(A="1 - A, 2 - C, 3 - B, 4 - D", B="1 - C, 2 - B, 3 - D, 4 - A"), stem=[("(1) W,", "(1) Work,")],
  solution=r"""The unit of work is the joule, so (1) matches (C).
The unit of power is the watt, so (2) matches (B).
Energy used is often measured in kilowatt hour, so (3) matches (D).
The unit of force is the newton, so (4) matches (A).
So the answer is (B) 1 - C, 2 - B, 3 - D, 4 - A."""),
 "d353d86b": dict(answer="B", optionText=dict(A="(i) - (b), (ii) - (d), (iii) - (a), (iv) - (c)"),
  solution=r"""Genes are the units of inheritance, so (i) matches (a).
Mendel's factors control the expression of traits, so (ii) matches (c).
Fossils are impressions of past organisms, so (iii) matches (b).
Sex chromosomes decide the sex of an individual, so (iv) matches (d).
So the answer is (B) (i) - (a), (ii) - (c), (iii) - (b), (iv) - (d)."""),
 "a613b030": dict(optionText=dict(C="(a) - (iii), (b) - (ii), (c) - (iv), (d) - (i)", D="(a) - (iv), (b) - (i), (c) - (iii), (d) - (ii)"),
  solution=r"""Friction is the force which opposes motion, so (a) matches (iv).
Limiting friction is the force just sufficient to start moving the object, so (b) matches (i).
Sliding friction acts when one object slides over another, so (c) matches (iii).
Rolling friction acts when one object rolls over another, so (d) matches (ii).
So the answer is (D) (a) - (iv), (b) - (i), (c) - (iii), (d) - (ii)."""),
 "949d7ed7": dict(answer="D", stem=[("| (2) Copper | (B) Co |", "| (2) Copper | (B) Cu |"), ("| (3) Sulphur | (C) Cu |", "| (3) Sulphur | (C) Co |")],
  optionText=dict(A="1 - B, 2 - D, 3 - A, 4 - C", B="1 - D, 2 - A, 3 - C, 4 - B"),
  solution=r"""Cobalt is Co, so (1) matches (C).
Copper is Cu, so (2) matches (B).
Sulphur is S, so (3) matches (D).
Sodium is Na, so (4) matches (A).
So the answer is (D) 1 - C, 2 - B, 3 - D, 4 - A."""),
 "44ac4b76": dict(stem=[("(b) Backward push (c) Recoil of shoe worn out", "(b) Backward jerk (c) Sole of shoe worn out"), ("(iv) Force", "(iv) Friction")],
  optionText=dict(B="(a) - (i), (b) - (iii), (c) - (ii), (d) - (iv)", C="(a) - (iii), (b) - (ii), (c) - (iv), (d) - (i)"),
  solution=r"""The horse pushes the ground back and the ground pushes the horse forward, so (a) is Newton's 3rd law, (iii).
A passenger jerks backward when a bus starts suddenly because the body tends to stay at rest. This is the law of inertia, so (b) matches (ii).
The sole of a shoe wears out because of friction, so (c) matches (iv).
A gun recoils so that the total momentum stays the same, so (d) matches (i).
So the answer is (C) (a) - (iii), (b) - (ii), (c) - (iv), (d) - (i)."""),
 "c06d62ea": dict(stem=[("(2) Backward push", "(2) Backward jerk")],
  optionText=dict(A="1 - D, 2 - A, 3 - C, 4 - B", B="1 - B, 2 - D, 3 - A, 4 - C", C="1 - A, 2 - C, 3 - B, 4 - D", D="1 - C, 2 - B, 3 - D, 4 - A"),
  solution=r"""The horse pushes the ground back and the ground pushes the horse forward, so (1) matches (B), Newton's III law of motion.
A passenger jerks backward when a bus starts suddenly because the body tends to stay at rest, so (2) matches (D), the law of inertia.
The sole of a shoe wears out because of friction, so (3) matches (A).
A gun recoils so that the total momentum stays the same, so (4) matches (C).
So the answer is (B) 1 - B, 2 - D, 3 - A, 4 - C."""),
 "83569687": dict(answer="A", optionText=dict(D="RER helps in the synthesis of proteins."),
  solution=r"""SER in the liver cells of vertebrates helps to make poisons and drugs harmless, so B is correct.
ER works as a channel that carries materials from one part of the cell to another, so C is correct.
RER has ribosomes on its surface, and ribosomes make proteins, so D is correct.
No statement is incorrect.
So the answer is (A) None of these."""),
 "4b5d2eda": dict(answer="B", stem=[("Find the correct statement:", "Find the incorrect statement:")],
  solution=r"""Prokaryotic cells divide by fission or budding, so A is correct.
Cytosol stores chemicals such as amino acids, glucose, vitamins and ions, so C is correct.
Blue-green algae are also called cyanobacteria, so D is correct.
Plant cells are usually larger than animal cells, so B is the incorrect statement.
So the answer is (B) Plant cells are smaller than animal cells."""),
 "d26b621e": dict(answer="C", stem=STATEMENTS, optionText=dict(A="Atoms of the same element may have different masses.", B="Atoms of different elements may have same masses."),
  solution=r"""Isotopes are atoms of the same element with different masses, for example carbon-12 and carbon-14. So A is correct.
Isobars are atoms of different elements with the same mass number, for example argon-40 and calcium-40. So B is correct.
Atoms are made up of electrons, protons and neutrons. So D is correct.
No statement is incorrect.
So the answer is (C) None of these."""),
 "e8952590": dict(answer="C",
  stem=[(r"contains both X and \(X + Y \rightarrow P\), X and Y cannot", r"contains both X and Y. \(X + Y \rightarrow P\). X and Y cannot"), ("the species X, Y, and P are incorrect?", "the species X, Y and P are correct?"), ("3. (i), (ii) and (iv)", "3. X and Y are elements")],
  optionText=dict(B="(ii), (iii) and (iv)"),
  solution=r"""X and Y cannot be broken down into simpler substances by chemical reactions, so they are elements. Statement 3 is correct and statement 2 is wrong.
P is formed when two elements combine chemically, so it is a compound. Statement 1 is correct.
A compound always has a fixed composition. Statement 4 is correct.
So the answer is (C) (i), (iii) and (iv)."""),
 "6029776a": dict(answer="D", stem=STATEMENTS, optionText=dict(A="Residue left and clear filtrate in all", B="No residue and clear filtrate in all the test tubes", C="Translucent filtrate in all",
   D="A clear filtrate and no residue in A, translucent filtrate and no residue in B, solid particles as residue and clear filtrate in C."),
  solution=r"""A is a true solution. Its particles are very small and pass through the filter paper, so there is no residue and the filtrate is clear.
B is a colloid. Its particles also pass through the filter paper, so there is no residue, but the filtrate is translucent.
C is a suspension. The sand stays on the filter paper as residue and the filtrate is clear.
So the answer is (D) A clear filtrate and no residue in A, translucent filtrate and no residue in B, solid particles as residue and clear filtrate in C."""),
 "36fe737b": dict(answer="A", stem=STATEMENTS, optionText=dict(A="temperature becomes constant", B="whole of the ice gets melted", C="temperature starts rising", D="ice starts melting"),
  solution=r"""While ice melts, the heat given is used to change its state, so the temperature stays constant. This constant temperature is the melting point.
When the ice has only just started to melt, the thermometer may not have settled yet.
After all the ice has melted, the temperature starts to rise, so a reading taken then is too late.
So the answer is (A) temperature becomes constant."""),
 "0313115e": dict(optionText=dict(D=r"\(212^\circ\text{C}\)"),
  solution=r"""At normal atmospheric pressure water boils at \(100^\circ\text{C}\), which is \(212^\circ\text{F}\).
\(0^\circ\text{C}\) is the melting point of ice.
So the answer is (B) \(100^\circ\text{C}\)."""),
 "27318066": dict(optionText=dict(A="It detaches from the parent body as soon as it is produced."),
  solution=r"""In Hydra, cells divide again and again at one place and form an outgrowth called a bud. So B and C are true.
The bud stays attached while it grows its own mouth and tentacles. It separates only when it is fully mature and then lives as a new individual, so D is true.
It does not leave the parent as soon as it is produced, so A is not true.
So the answer is (A) It detaches from the parent body as soon as it is produced."""),
 "cc96e64c": dict(optionText=dict(C="(ii) and (iv)", D="(ii) and (iii)"),
  solution=r"""The main thinking part of the brain is the fore brain, so statement 1 is false.
The fore brain has the centres of hearing, smell, memory and sight, so statement 2 is true.
The medulla in the hind brain controls salivation, vomiting and blood pressure, so statement 3 is true.
The cerebellum does control posture and balance, so statement 4 is false.
So the answer is (D) (ii) and (iii)."""),
 "202be757": dict(optionText=dict(B="Carbon dioxide is released during the process."),
  solution=r"""In photosynthesis chlorophyll absorbs solar energy, carbon dioxide is absorbed and used to make glucose, and oxygen is released.
Carbon dioxide is used up, not released.
So the answer is (B) Carbon dioxide is released during the process."""),
 "d6202722": dict(optionText=dict(B="a fungi, Rhizopus"),
  solution=r"""Rhizopus (bread mould) is a fungus. It releases digestive enzymes on its food, breaks the food down outside its body and then absorbs it.
Tapeworm and Cuscuta take food from a living host, and Rhizobium lives in root nodules and fixes nitrogen.
So the answer is (B) a fungi, Rhizopus."""),
 "ae4bb82b": dict(optionText=dict(A="II, I, V, VI, III, IV", B="III, II, V, I, VI, IV", C="V, I, II, III, IV, VI", D="I, III, II, IV, V, VI"),
  solution=r"""First the plant is de-starched (III), so that any starch found later was made during the experiment.
A part of the leaf is covered with black paper (II) and the plant is kept in sunlight for four hours (V).
Then the leaf is plucked (I), the black paper is removed (VI) and the leaf is tested for starch (IV).
So the answer is (B) III, II, V, I, VI, IV."""),
 "70f0a499": dict(stem=[("2. Put a drop of glycerine on the slide.", "2. Place a drop of glycerine on the slide."), ("4. Place the stained peel of the glycerine.", "4. Place the stained peel on the glycerine."), ("5. Place the coverslip over the peel.", "5. Remove the extra stain by washing with water.\n6. Place the coverslip over the peel.")],
  optionText=dict(A="A, B, C, D, E, F", B="A, B, D, C, E, F", C="A, C, E, B, D, F", D="A, C, D, B, E, F"),
  solution=r"""Letters A to F stand for steps 1 to 6.
The peel is pulled out (A) and stained in safranin (C).
The extra stain is washed off with water (E).
A drop of glycerine is placed on the slide (B), the stained peel is placed on it (D), and the coverslip is put on last (F).
So the answer is (C) A, C, E, B, D, F."""),
 "3b6f9dc2": dict(answer="C", optionText=dict(C="Initial velocity of the object"),
  solution=r"""Work done is \(W = Fs\cos\theta\).
It depends on the force applied, the displacement and the angle between them.
The initial velocity of the object is not in this formula.
So the answer is (C) Initial velocity of the object."""),
 "f709462c": dict(answer="B", optionText=dict(B="reverberation time has to be decreased"),
  solution=r"""In a big hall sound is reflected again and again from the walls and ceiling, so it lasts for some time. This is reverberation.
Too much reverberation makes speech unclear.
Absorbent materials such as curtains and compressed fibreboard absorb sound, so the sound dies out sooner.
So the answer is (B) reverberation time has to be decreased."""),
 "a7254098": dict(answer="B", optionText=dict(B=r"a = constant \(\neq\) 0"),
  solution=r"""The slope of a v-t graph gives the acceleration.
A straight line has the same slope everywhere, so the acceleration is constant.
The line is inclined to the time axis, so its slope is not zero.
So the answer is (B) a = constant \(\neq\) 0."""),
 "7ef8ae40": dict(answer="C", optionText=dict(C="A and B", D="A, B, C and D"),
  solution=r"""Letters A to D stand for statements 1 to 4.
Fuse wire is an alloy of tin and lead, so A is correct.
A switch is always put in the live wire, so that the appliance is cut off from the supply when it is off. B is correct.
Alternating current changes direction again and again, so C is wrong.
A larger current gives a stronger magnetic field, so D is wrong.
So the answer is (C) A and B."""),
 "d703241b": dict(stem=[("density 0.85 g/cc", "density 0.60 g/cc")],
  solution=r"""Each liquid fills half the tank, so each is 1 m deep.
Pressure due to water \(= h\rho g = 1 \times 1000 \times 10 = 1.0 \times 10^{4}\ N\ m^{-2}\).
Pressure due to oil \(= 1 \times 600 \times 10 = 0.6 \times 10^{4}\ N\ m^{-2}\).
Total pressure at the bottom \(= 1.6 \times 10^{4}\ N\ m^{-2}\).
So the answer is (A) \(1.6 \times 10^{4}\ N\ m^{-2}\)."""),
 "8ad23764": dict(answer="D", optionText=dict(A=r"\(^{222}_{88}Ra\)", D=r"\(^{3}_{1}H\)"),
  solution=r"""Neutrons n = mass number - atomic number, and protons p = atomic number.
\(^{222}_{88}Ra\): \(\frac{134}{88} = 1.52\)
\(^{235}_{92}U\): \(\frac{143}{92} = 1.55\)
\(^{14}_{6}C\): \(\frac{8}{6} = 1.33\)
\(^{3}_{1}H\): \(\frac{2}{1} = 2\)
So the answer is (D) \(^{3}_{1}H\)."""),
 "2fccf8f4": dict(optionText=dict(B="1 and 3", C="1, 3 and 4", D="1, 2 and 3"),
  solution=r"""Sunlight bends when it enters a raindrop (refraction) and splits into its colours (dispersion).
It is then reflected inside the drop (total internal reflection) and bends again when it comes out.
Absorption has no part in it.
So the answer is (C) 1, 3 and 4."""),
 "e610fe37": dict(answer="D", optionText=dict(A="on the wall adjacent to the window", B="on the same wall as the window", C="only on the table as per the laboratory arrangement", D="near the wall opposite to the window"),
  solution=r"""Light from distant objects comes in through the window.
A concave mirror sends this light back towards the window side, and the image forms at its focus, a short distance in front of the mirror.
So the mirror must face the window from across the room.
So the answer is (D) near the wall opposite to the window."""),
 "35950829": dict(optionText=dict(D=r"\(1.0 \times 10^{8}\) m s\(^{-1}\)"),
  solution=r"""All the light from X is reflected at Y and reaches Z, so there is total internal reflection at Y.
The ray XY makes an angle of \(45^\circ\) with the normal OY, because OX = OY and the angle at O is \(90^\circ\).
For total internal reflection \(n \sin 45^\circ \ge 1\), so \(n \ge \sqrt{2}\).
Speed in glass \(v = \frac{c}{n} \le \frac{3 \times 10^{8}}{\sqrt{2}} = 2.1 \times 10^{8}\) m s\(^{-1}\).
Only \(2.4 \times 10^{8}\) m s\(^{-1}\) is more than this.
So the answer is (A) \(2.4 \times 10^{8}\) m s\(^{-1}\)."""),
 "0a0ab72e": dict(answer="B", stem=[("the laboratory window on the screen", "the laboratory window grill on the screen"), ("the student now needs to hold the screen:", "the student will now need to move the screen:")],
  optionText=dict(A="very close to the lens", B="slightly nearer to the lens", C="very far away from the lens"),
  solution=r"""The tree is much farther from the lens than the window grill.
For a convex lens, when the object moves farther away, the real image moves closer to the focus, that is, nearer to the lens.
The window grill was already far compared with the focal length, so the image moves only a little.
So the answer is (B) slightly nearer to the lens."""),
 "7ae6dcbc": dict(stem=STATEMENTS, optionText=dict(A="Atoms aggregate in large numbers to form the matter that we can see, feel or touch.", B="Atoms are always neutral in nature.", C="Atoms are the basic units from which molecules and ions are formed.", D="Atoms are not able to exist independently."),
  solution=r"""Atoms join in very large numbers to make the matter we see and touch, so A is true.
An atom has as many electrons as protons, so it is neutral and B is true.
Molecules and ions are formed from atoms, so C is true.
Atoms of some elements, such as helium and neon, do exist independently, so D is not true.
So the answer is (D) Atoms are not able to exist independently."""),
 "c0d6b7e0": dict(optionText=dict(B="Nucleoid is present inside the nucleoplasm of eukaryotic nucleus.", D="Enzymes packed in Lysosomes are made through RER (rough endoplasmic reticulum)."),
  solution=r"""RER makes proteins and SER makes lipids, so A has them the wrong way round.
A nucleoid is found in prokaryotic cells, which have no proper nucleus, so B is wrong.
ER helps to build the plasma membrane, not to destroy it, so C is wrong.
The digestive enzymes in lysosomes are proteins made on the RER, so D is correct.
So the answer is (D) Enzymes packed in Lysosomes are made through RER (rough endoplasmic reticulum)."""),
 "c282eb21": dict(optionText=dict(C="tendons"),
  solution=r"""The brain, the spinal cord and the nerves are all made of nervous tissue, which carries messages.
Tendons join muscles to bones and are made of connective tissue.
So the answer is (C) tendons."""),
 "d11c84b2": dict(optionText=dict(B="Chrysemys picta"),
  solution=r"""In most animals sex is fixed by genes. In some reptiles, such as the painted turtle Chrysemys picta, the temperature of the egg decides the sex of the embryo.
Ailuropoda (giant panda), Drosophila melanogaster (fruit fly) and Pavo cristatus (peafowl) have sex fixed by genes.
So the answer is (B) Chrysemys picta."""),
 "e43f55ec": dict(optionText=dict(B="Car Q is moving with a constant acceleration from 0 to 40 seconds", D="The velocity of car P is increasing at a decreasing rate from 40 s to 45 s in the same direction"),
  solution=r"""Check each option against the graph.
(A) The area under each graph up to 20 s gives the distance. For P it is \(\frac{1}{2}(10)(50) + (10)(50) = 750\) m. For Q it is \(\frac{1}{2}(20)(50) = 500\) m. So P is ahead of Q at 20 s, not behind.
(B) The velocity of Q rises at a constant rate only up to time \(t\), which is before 40 s. After that it is constant.
(C) After time \(t\) the velocity of Q is constant, so its acceleration is zero.
(D) From 40 s to 45 s the curve of P rises but becomes flatter, so its velocity increases at a decreasing rate. This is correct.
So the answer is (D) The velocity of car P is increasing at a decreasing rate from 40 s to 45 s in the same direction."""),
 "5000d01d": dict(optionText=dict(A="Magnetic lines of force are far away from each other at the poles."),
  solution=r"""The magnetic field is strongest at the poles, so the lines of force are closest together there. Option A says the opposite, so it is incorrect.
Lines of force are closed curves: outside the magnet they go from the North Pole to the South Pole, and inside it from South to North. So B holds, and D describes their direction outside the magnet.
Two lines never cross, because a compass needle cannot point in two directions at one place. So C holds.
So the answer is (A) Magnetic lines of force are far away from each other at the poles."""),
 "e96ef0fa": dict(answer="A", optionText=dict(C="A and C"),
  solution=r"""A fuse is always connected in the live wire, so A is correct.
It is put at the start of the circuit, before the appliances, so B is not correct.
A thinner wire has more resistance and melts at a smaller current, so its current capacity is less. C is not correct.
The fuse must melt before the current crosses the safe maximum, so D is correct.
So the answer is (A) B and C."""),
 "596a9d37": dict(optionText=dict(A="None of these"),
  solution=r"""Time period \(T = \frac{1}{f} = \frac{1}{100} = 0.01\) s, so one full wave must take 0.01 s. The amplitude must be 5 cm.
In C the curve is a smooth wave, its highest point is 5 cm and one full wave ends at 0.01 s.
B does not show an amplitude of 5 cm or a time period of 0.01 s. D has straight lines and sharp corners, so it is not this kind of wave.
So the answer is (C)."""),
 "04b339ea": dict(answer="B", optionText=dict(A="(iii) and (iv)"),
  solution=r"""Bread mould makes a very large number of tiny spores, which spread through the air and land on the bread.
A spore grows only where it finds moisture and food, and bread gives both.
The branched hyphae and the round sporangia are parts of the mould's body. They are not the reason for its rapid spread.
So the answer is (B) (i) and (ii)."""),
 "804c41e4": dict(answer="A", optionText=dict(A="I only", C="II, III and IV only"),
  solution=r"""Rapid formation of bubbles in the bulk of a heated liquid is boiling. Evaporation takes place only at the surface. So statement 1 is incorrect.
Diffusion is the mixing of substances due to the motion of their particles, so statement 2 is correct.
Forces between particles are stronger in water than in petrol, so petrol evaporates faster. Statement 3 is correct.
The latent heat of vaporisation is generally more than the latent heat of fusion, because the particles must be fully separated. Statement 4 is correct.
So the answer is (A) I only."""),
 "65ead929": dict(optionText=dict(A=r"\(3.2 \times 10^{-1}\ m\)", D=r"\(3.6 \times 10^{-2}\ m\)"),
  solution=r"""The highest frequency we can hear is 20,000 Hz.
The wavelength at this frequency is \(\lambda = \frac{v}{f} = \frac{340}{20000} = 1.7 \times 10^{-2}\) m.
The insect's sound has a higher frequency, so its wavelength must be less than \(1.7 \times 10^{-2}\) m.
Only \(1.4 \times 10^{-2}\) m is less than this.
So the answer is (B) \(1.4 \times 10^{-2}\ m\)."""),
 # --- keys that were wrong; the print and our options agree ---
 "76ac9edf": dict(answer="D", solution=r"""Most plants take nitrogen from the soil, dissolved in water.
They absorb it as nitrates and nitrites, and also as organic compounds such as urea.
They cannot absorb proteins through their roots, and they cannot use nitrogen gas from the air directly.
So the answer is (D) (ii) and (iii)."""),
 "49cc6aa4": dict(answer="A", solution=r"""In fishes the heart has only two chambers and receives only deoxygenated blood. It pumps this blood to the gills.
The blood gets oxygen in the gills and goes straight to the body, without coming back to the heart.
In amphibians and reptiles, oxygenated blood from the lungs does return to the heart and is pumped to the body.
So the answer is (A) Pisces only."""),
 "285ece23": dict(answer="C", solution=r"""Milk of magnesia is a mild base with a pH of about 10. It turns pH paper blue, so its row is correct.
Lemon juice has a pH of about 2 and turns pH paper red.
Gastric juice is strongly acidic, with a pH of about 1, not 6.
Pure water has a pH of 7, but it turns pH paper green, not yellow.
So the answer is (C) Milk of magnesia."""),
 "d7721043": dict(answer="B", solution=r"""Soda lime is made by adding a hot, concentrated solution of \(\text{NaOH}\) to quick lime, \(\text{CaO}\).
In school textbooks the ratio of \(\text{NaOH}\) to \(\text{CaO}\) is given as 3 : 1.
\(\text{CaO}\) keeps the mixture dry, so that \(\text{NaOH}\) does not absorb moisture from the air.
So the answer is (B) 3 : 1."""),
 "c6214384": dict(answer="D", solution=r"""Hydrogen and oxygen are both gases, so both are written with (g).
They react at a high temperature, far above the boiling point of water, so the water formed is steam, which is also a gas.
So the answer is (D) \(2\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \to 2\text{H}_2\text{O(g)}\)."""),
 "f41e04c1": dict(answer="D", optionText=dict(B="They are not reactive than hydrogen."), solution=r"""To set hydrogen free from an acid, electrons must be given to the \(\text{H}^+\) ions.
Metals lose electrons easily, so they can do this.
Non-metals accept electrons and do not give them, so they cannot replace hydrogen.
So the answer is (D) Non-metal being acceptors of electrons."""),
 "71cbaae7": dict(answer="C", solution=r"""The question asks only for the acceleration due to the shell itself.
At any point inside a uniform spherical shell, the pulls from all its parts cancel each other.
Other masses, inside or outside, add their own pull but do not change this.
So the answer is (C) zero always."""),
 "fc4c854f": dict(answer="B", stem=[("If she is also made available with", "She can do her experiment if she is also made available with")],
  solution=r"""Light from a distant object forms a sharp image at the focus of the convex lens.
She needs a screen to catch this image and a scale to measure the distance from the lens to the screen, which is the focal length.
A lamp is not needed, because the distant object gives the light.
So the answer is (B) a scale and a screen."""),
 "39758536": dict(answer="C", solution=r"""The principal axis passes through the centre of curvature, so it meets the mirror at \(90^\circ\).
A ray along this axis has an angle of incidence of \(0^\circ\), so its angle of reflection is also \(0^\circ\).
It goes back along the same line.
So the answer is (C) retrace its path along the principal axis."""),
 "91137eba": dict(answer="A", solution=r"""In this experiment the source of sound is kept at the open end of a long, narrow tube.
The tube guides the sound along its own axis to the reflecting surface.
The angle of incidence is then the angle between the axis of the tube and the normal to the surface.
So the answer is (A) axis of tube."""),
 "9a895b6c": dict(answer="A", solution=r"""For two plane mirrors at an angle \(\theta\), a ray reflected once from each turns through \(360^\circ - 2\theta\).
\(360^\circ - 2\theta = 200^\circ\), so \(\theta = 80^\circ\).
\(\frac{360^\circ}{\theta} = \frac{360^\circ}{80^\circ} = 4.5\).
When this is not a whole number, the number of images is its whole part, which is 4.
So the answer is (A) 4."""),
 "fba65bd2": dict(answer="D", solution=r"""The two resistors are in parallel, so each terminal of one is joined to a terminal of the other.
The voltmeter is connected across the same two points.
The rest of the circuit, such as the ammeter or the key, is also joined at these points.
So each terminal is connected to the other resistor, the voltmeter and one more component.
So the answer is (D) at least three more components in the circuit."""),
 "aea5da7f": dict(answer="B", stem=[("Which of the following is incorrect?", "Which of the following is correct?")],
  solution=r"""X (2, 8) has a full outer shell, so it is a noble gas, not a metal.
Y (2, 8, 7) has 7 outer electrons and gains one, so it is a non-metal.
Z (2, 8, 2) has 2 outer electrons and loses them, so it is a metal.
So the answer is (B) Y is a non - metal and Z is a metal."""),
 "748574ad": dict(answer="D", stem=[(r"3. \((20^\circ, 80^\circ, 80^\circ)\)", r"3. \((20^\circ, 50^\circ, 80^\circ)\)")],
  solution=r"""The angle of incidence should be between \(30^\circ\) and \(60^\circ\). If it is too small the bending is hard to measure, and if it is too large the emergent ray is faint.
The two pins should be 5 cm to 8 cm apart, so that the direction of the ray is clear.
Only student B has angles of \(30^\circ\), \(45^\circ\), \(60^\circ\) and a distance of 6 cm.
So the answer is (D) B."""),
 "828eb64b": dict(stem=[("formed by a convex mirror is virtual, erect, and magnitude.", "formed by a concave mirror is virtual, erect and magnified.")],
  solution=r"""A concave mirror forms a virtual, erect and magnified image only when the object is very close to it, between the pole and the focus.
At the focus the image is at infinity. Beyond the focus the image is real and inverted.
So the answer is (A) between pole and focus."""),
 "dc080027": dict(answer="B", stem="brackets", solution=r"""At the start the passenger is on the Earth, so the weight is \(60 \times 10 = 600\) N.
On Mars the weight is \(60 \times 4 = 240\) N.
On the way, the Earth pulls back and Mars pulls forward. At one point the two pulls are equal, so the net force is zero.
The graph must fall from 600 N to zero and then rise to 240 N. Only curve R does this.
So the answer is (B) R."""),
 # --- stems that did not match the print ---
 "83b05c75": dict(answer="D", stem=[("Brass is a solid solution with gun powder is one.", "Brass is a solution while gun powder is not.")],
  solution=r"""Brass is a uniform mixture of copper and zinc, so it is a solid solution. Gun powder is a mixture of solids whose particles can be seen separately, so it is not a solution. Statement A is true.
Air is a uniform mixture of gases, so it is a solution. Statement B is true.
So the answer is (D) Both Statement A and B."""),
 "d3d5f640": dict(answer="D", stem=[("the train moves with constant acceleration.", "the train moves with constant velocity.")], optionText=dict(D="Both (i) and (ii) are correct"),
  solution=r"""(i) Acceleration is the slope of the graph. It is steepest from 0.75 h to 1.00 h, where the speed rises by 30 km/h in 0.25 h: \(\frac{30}{0.25} = 120\ \text{km/h}^2\). This is correct.
(ii) The distance from 0.75 h to 1 h is the area under the graph: \(\frac{1}{2}(20 + 50) \times 0.25 = 8.75\) km. This is correct.
(iii) From 0 to 0.5 h the speed rises from 0 to 20 km/h, so the velocity is not constant. This is wrong.
So the answer is (D) Both (i) and (ii) are correct."""),
 "9a4a1d17": dict(answer="B", stem=[("The magnetic field lines produced by a long straight current-carrying conductor are drawn over the horizontal plane ABCD, with the conductor passing perpendicularly through the plane at point O. The lines are:", "If the key in the arrangement shown in the figure is taken out (the circuit is made open) and magnetic field lines are drawn over the horizontal plane ABCD, the lines are:")],
  solution=r"""When the key is taken out, no current flows, so the conductor has no magnetic field.
Only the Earth's magnetic field is left.
Over a small area the Earth's field is uniform, so its lines are straight and parallel.
So the answer is (B) straight lines parallel to each other."""),
 "048de87d": dict(stem=[("Two cars are moving with uniform acceleration have velocities", "A body moving with uniform acceleration has velocities"), ("The velocity midway between A and B is", "Then the velocity midway between A and B is")]),
 "118a4490": dict(stem=[("If vibrating source of light makes", "If the vibrating source of sound makes")], optionText=dict(B="2 m, 3 m and 14 Hz", D="1 m, 5 m and 20 Hz")),
 "76b130cd": dict(stem=[("is directly proportional than light intensity.", "is directly proportional to the relative humidity.")], optionText=dict(C="(i) and (iv) only"),
  solution=r"""When the air is more humid, less water evaporates from the leaves, so the rate of transpiration falls. Statement 1 is wrong.
Evaporation of water cools the plant, so statement 2 is correct.
At a very low temperature the stomata close and transpiration becomes slow, so statement 3 is correct.
Loss of water from the leaves pulls water up through the xylem, so statement 4 is correct.
So the answer is (D) (ii), (iii) and (iv) only."""),
 "d2349272": dict(stem=[("1. Flowers are always bisexual", "1. They possess both stamen and pistil")], optionText=dict(D="(i), (iii) and (iv)"),
  solution=r"""Unisexual flowers have either only stamens or only pistils, so statement 1 is false and statement 2 is true.
The male and female parts are on different flowers, so pollen has to come from another flower. Statement 3 is true.
A flower with only stamens has no pistil, so it cannot form a fruit. Statement 4 is true.
So the answer is (B) (ii), (iii) and (iv)."""),
 "170abab4": dict(stem=[("the genetic drifts of these slides showing:", "the correct observations are:")]),
 "22a2db8a": dict(stem=[("A student weighed 108 raisings and designated the weight as A. After 2 hours, she removed the raising wiped them dry", "A student weighed 108 raisins and designated the weight as A. She then soaked them in 50 ml distilled water in a beaker. After 2 hours, she removed the raisins, wiped them dry")]),
 "d3853035": dict(stem=[(r"established that their \(\alpha\)-particles are as heavy as a hydrogen atom", r"established that the \(\alpha\)-particles are four times as heavy as a hydrogen atom")], optionText=dict(D="(ii) and (iii)"),
  solution=r"""Statement 1 is right: Rutherford took the nucleus to be positively charged.
Statement 2 is wrong: the \(\alpha\)-particle is four times as heavy as a hydrogen atom, but this was not something Rutherford's model established.
Statement 3 is right: electrons move around the nucleus as planets move around the Sun.
Statement 4 is wrong: the results of the scattering experiment did not agree with Thomson's model.
So the answer is (C) (i) and (iii)."""),
 "fc94be2d": dict(stem=[("3. They travel at the speed of light.", "3. They travel at the speed of sound.")],
  solution=r"""\(\beta\)-particles are fast-moving electrons, so (a) is true.
Electrons are negative, so they are deflected towards the positive electrode: (b) is true and (d) is false.
They move far faster than sound: (c) is false.
So the answer is (B) (a) and (b) are correct."""),
 "e74b4d2d": dict(stem=[("He puts three drops of coloured paper on one side", "He pastes small strips of coloured paper on one side")]),
 "cde7094a": dict(stem=[("identical in shape and size are made to slide on a horizontal surface.", "identical in shape and size are acted upon by equal forces which cause them to slide on a horizontal surface.")],
  solution=r"""The force on both blocks is the same, so \(m_1 a_1 = m_2 a_2\).
\(\frac{m_2}{m_1} = \frac{a_1}{a_2} = \frac{1}{10}\)
So the answer is (C) 1 : 10."""),
 "0d76133e": dict(stem=[("After that, he can observe that:", "After that, he lays it flat. In these two cases:")]),
 "8df0bf59": dict(stem=[("After few hours an iodine test was performed on them.", "After some time, they both were kept in bright sunlight for a few hours and then an iodine test was performed on them.")]),
 "6557a31d": dict(stem=[("Statement 2: It can be upright as it is the highest at producer level", "Statement 2: The available energy is the highest at producer level")]),
 "58634322": dict(solution=r"""Cell theory says that all organisms are made up of cells and that new cells come from cells already present. So statements 1 and 3 are correct.
Statement 2 is incorrect: bacteria are made up of prokaryotic cells.
Statement 4 is incorrect: animal cells have no cell wall, and their outermost covering is the plasma membrane.
So the answer is (A) B and D."""),
 "edf157bd": dict(stem=[("(1) Heredity\n(2) Genetics\n(3) Variation\n(4) Evolution\n(A) Units of inheritance\n(B) Impressions of past organism\n(C) Differences among the individual of same species\n(D) Branch of science deals with heredity and variation\n(E) Formation of new organism by modifications in pre existing ones",
   "(1) Transmission of characters from parent to offspring\n(2) Differences among the individuals of same species\n(3) Branch of science that deals with heredity and variation\n(4) Development of new organism by modifications in pre existing ones\n(A) Hereditary\n(B) Genetics\n(C) Variation\n(D) Evolution")],
  solution=r"""Passing characters from parent to offspring is heredity, so (1) matches (A).
Differences among individuals of the same species are called variation, so (2) matches (C).
The branch of science that studies heredity and variation is genetics, so (3) matches (B).
New organisms developing by changes in older ones is evolution, so (4) matches (D).
So the answer is (D) 1 - A, 2 - C, 3 - B, 4 - D."""),
 # --- the solution spoke about the old option ---
 "cbfbc69d": dict(stem=[("vertical height 'h'", "vertical height 'd'")], optionText=dict(A=r"\(\frac{mg}{d}\)", B=r"\(\frac{md}{g}\)", D=r"\(\frac{mg^2}{2}\)"),
  solution=r"""The gravitational potential energy of a mass \(m\) at a height \(d\) is \(mgd\).
When the stone falls through the height \(d\), it loses this much energy.
So the answer is (C) \(mgd\)."""),
 "0d33636f": dict(optionText=dict(B=r"\(\text{FeO} + \text{H}_2\text{O} + \text{SO}_2\)"), solutionEdit=[("option B has hydrogen, which are not formed.", "option B has FeO, which are not formed.")]),
 "78f70e59": dict(optionText=dict(B="It contributes to the mass of the atom."), solutionEdit=[("Neutrons are neutral particles with no charge, so options B and C are true.", "Neutrons add to the mass of the atom and have no charge, so options B and C are true.")]),
 "c7e2044b": dict(optionText=dict(D="It is observed only in roots and not in stems."), solutionEdit=[("and it is a response to a stimulus, so options B and D are wrong.", "and it is seen in stems as well as in roots, so options B and D are wrong.")]),
 "872145be": dict(optionText=dict(A=r"\(\dfrac{2\mu_0 I}{r}\)", C=r"\(\dfrac{\mu_0 I}{r}\)"), solutionEdit=[("Option C is the formula for a straight wire, and options A and D do not match the coil formula.", "Options A, C and D do not match this formula.")]),
 "aa45805d": dict(optionText=dict(A="i and iii only", B="ii, iii and iv only"),
  solution=r"""In \(\text{CO}_2\), 12 g of carbon combines with 32 g of oxygen, so 1 g of carbon must give \(\frac{44}{12} = 3.67\) g of \(\text{CO}_2\).
Experiment (i): \(\frac{11}{3} = 3.67\). This fits the law.
Experiment (ii): \(\frac{4.2}{1.2} = 3.5\). This does not fit.
Experiment (iii): \(\frac{11}{4.5} = 2.44\). This does not fit.
Experiment (iv): \(\frac{30.3}{4} = 7.6\). This does not fit.
So the answer is (B) ii, iii and iv only."""),
}


def manifest(live):
    Q = {q["id"][:8]: q for q in live}
    norm = lambda t: re.sub(r"[\s.]|\\,|\\ ", "", t).lower()
    rows = []
    assert not set(O) & set(F), set(O) & set(F)
    for i8, c in [*((k, dict(optionText=v)) for k, v in O.items()), *F.items()]:
        q = Q[i8]; r = dict(id=q["id"]); now = {o["label"]: o for o in q["options"]}
        key = c.get("answer") or next(l for l, o in now.items() if o["is_correct"])
        opts = {l: t for l, t in c.get("optionText", {}).items() if t != now[l]["text"]}
        assert opts or "optionText" not in c, ("nothing to change", i8)
        assert i8 in F or key not in opts, ("key text", i8)
        text = {l: opts.get(l, o["text"]) for l, o in now.items()}
        filled = [norm(t) for l, t in text.items() if t and not now[l].get("image_url")]
        if len(set(filled)) != len(filled): print("!! two options alike", i8, text)
        if opts: r["optionText"] = opts
        if c.get("answer"):
            assert not now[key]["is_correct"], ("already the key", i8); r["answer"] = key
        if "stem" in c:
            s = c["stem"]
            if s is None: m = re.search(r"\n1\. [\s\S]*$", q["text"]); s = [(m.group(0), "")]
            if s == "brackets": s = [(p, "") for p in q["text"].split("\n\n") if p.startswith("(The ") and p.endswith(")")]; assert len(s) == 1, i8
            for a, _ in s: assert q["text"].count(a) == 1, ("stem", i8, a, q["text"])
            r["stripText"] = [dict(remove=a, **({"with": b} if b else {})) for a, b in s]
        sol = c.get("solution")
        if "solutionEdit" in c:
            sol = q["solution"]
            for a, b in c["solutionEdit"]: assert sol.count(a) == 1, ("solution", i8, sol); sol = sol.replace(a, b)
        if sol: r["solution"] = sol
        final = sol or q["solution"] or ""
        said = re.findall(r"(?:the answer is \(|Matches option )([A-D])", final)
        if final and (not said or said[-1] != key): print("!! solution says", said, "key", key, i8)
        if sol and text[key] and norm(text[key]) not in norm(sol.split("\n")[-1]): print("!! last line", i8, sol.split("\n")[-1], "<>", text[key])
        r["note"] = "Compared with the printed worksheet, 2027-01-02"
        rows.append(r)
    return rows


if __name__ == "__main__":
    rows = manifest(json.load(open(sys.argv[1], encoding="utf8")))
    H = os.path.dirname(os.path.abspath(__file__))
    for n, part in enumerate((rows[:150], rows[150:]), 1):
        json.dump(dict(batch=f"foundation-options-{n}", figures={}, rows=part), open(f"{H}/manifest/foundation-options-{n}.json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=1)
        print(n, len(part))
    print("answers", sum("answer" in r for r in rows), "solutions", sum("solution" in r for r in rows), "stems", sum("stripText" in r for r in rows), "option edits", sum(len(r.get("optionText", {})) for r in rows))
