"""Foundation: the last questions whose print was faulty or whose answer was in doubt, settled by
judgement (owner, 2027-01-02: "take your best judgement call for those 34"), plus the questions with
numbered statements whose options are single letters ("(A)", "C"), lettered like the other 71.
Writes manifest/foundation-judged.json for attach.ts. The reasons are in FOUNDATION_ANSWERS_IN_DOUBT.md.
usage: foundation_judged.py <rows.json>"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
L = "ABCDEF"
K = r"\(\text{%s}\)"
# id: key (None = unchanged), sol, text [(old, new)], opt {label: text}
J = {
 "eaa6ec10": dict(text=[("(b) Spinal cord", "(b) Posture and balance")], sol="The cerebrum is the largest part of the brain, so (i) goes with (d).\nThe cranial meninges cover and protect the brain, so (ii) goes with (a).\nThe olfactory lobe is a part of the forebrain, so (iii) goes with (c).\nThe cerebellum controls posture and balance, so (iv) goes with (b).\nSo the answer is (C) (i)–(d), (ii)–(a), (iii)–(c), (iv)–(b)."),
 "f23ed72c": dict(sol="Nissl's granules are found in the cell body and dendrites of a neuron, not in the axon. Statement A is false.\nCytokinins promote cell division and help to break seed dormancy, and they can promote flowering in some plants. Statement B is true.\nSo the answer is (C) Statement B is true, A is false."),
 "8f0ff4d5": dict(key="D", sol="While the follicle matures in the ovary, the lining of the uterus grows thick again so that it can receive the zygote. This is statement (B).\nThe lining breaks down and leaves as bleeding only later, when the egg is not fertilised. So statement (A) does not happen side by side with the maturation.\nSo the answer is (D) (B)."),
 "f8fce68e": dict(sol="Sieve tubes have perforated end walls called sieve plates.\nVessels have perforated end walls, so they form a continuous pipe.\nTracheids pass water through the pits in their walls.\nCompanion cells are living parenchyma cells with thin walls that have no perforations.\nSo the answer is (A) Companion cells."),
 "e2acb012": dict(opt=dict(D="It is present at the tips of roots and stems."), sol="Apical meristem lies at the tips of roots and stems and makes them longer.\nIt comes straight from the cells of the embryo, so it is a primary meristem.\nIt is not a secondary meristem, so statement A is the incorrect one.\nSo the answer is (A) It constitutes secondary meristem."),
 "99f4aed3": dict(sol="Parenchyma stores food in plants, so (a) goes with (iii).\nPhloem conducts prepared food, so (b) goes with (ii).\nThe stomach wall has muscular tissue and the heart is an organ, so (c) goes with (i) and (d) goes with (iv).\nNo other option has both (a) with (iii) and (b) with (ii).\nSo the answer is (B) (a) - (iii), (b) - (ii), (c) - (i), (d) - (iv)."),
 "760f4dac": dict(sol="In petroleum refining, petrol and kerosene are washed with sulphuric acid.\nThe acid removes sulphur compounds and other unwanted compounds.\nSo the answer is (D) "+r"\(\text{H}_2\text{SO}_4\)."),
 "9a9601c4": dict(text=[(K % "NaOH"+" is an example of a", K % "NaOH"+" is a base that dissolves in water. Which term best describes it?")], sol="A base that dissolves in water is called an alkali.\nSodium hydroxide dissolves in water and gives "+r"\(\text{OH}^-\)"+" ions, so it is an alkali.\nSo the answer is (B) alkali."),
 "2317780f": dict(sol="Kinetic energy in terms of momentum is \\(K = \\frac{p^2}{2m}\\). For the same \\(p\\), the smaller mass has the larger kinetic energy. Statement 1 is true.\n\\(K = \\frac{1}{2}mv^2\\), so kinetic energy varies as the square of the velocity. Statement 2 is true.\nFor the same momentum the lighter body moves faster. Because kinetic energy depends on the square of the velocity, the higher speed more than makes up for the smaller mass. So statement 2 explains statement 1.\nSo the answer is (A)."),
 "1775cfcb": dict(text=[("(a) Potassium Bromide and chlorine gas", "(a) Potassium chloride and bromine"), ("an aqueous solution of Potassium chloride and bromine", "an aqueous solution of Potassium bromide and chlorine")], sol="Sodium chloride and silver nitrate give a white precipitate of silver chloride. Barium chloride and sodium sulphate give a white precipitate of barium sulphate. So (i) and (iii) go with (c) and (d).\nCopper is less reactive than iron, so it does not react with iron sulphate. The solution stays light green, so (ii) goes with (b).\nChlorine is more reactive than bromine, so it displaces bromine from potassium bromide and gives potassium chloride and bromine. So (iv) goes with (a).\nSo the answer is (A) (i)-(c), (ii)-(b), (iii)-(d), (iv)-(a)."),
 "ab089f7e": dict(key="C", text=[("is incorrect?", "is correct?")], sol="\\(Fe_2O_3\\) loses oxygen and becomes \\(Fe\\), so \\(Fe_2O_3\\) is reduced.\n\\(Al\\) gains oxygen and becomes \\(Al_2O_3\\), so \\(Al\\) is oxidised.\n\\(Al_2O_3\\) and \\(Fe\\) are products, so they are not the ones oxidised or reduced here.\nSo the answer is (C) \\(Fe_2O_3\\) is getting reduced."),
 "769ae5e0": dict(opt=dict(C="Iron articles should be kept in moist air"), sol="Iron rusts when both air and moisture reach it.\nA plastic cover, oil or grease, and paint all keep air and moisture away, so these methods prevent rusting.\nMoist air makes iron rust faster, so keeping iron in moist air is the incorrect method.\nSo the answer is (C) Iron articles should be kept in moist air."),
 "d3a29c86": dict(sol="Colloidal particles are between 1 nm and 1000 nm wide. They are too small for the naked eye or a simple microscope.\nA powerful microscope, such as an ultramicroscope or an electron microscope, can show them.\nSo the answer is (A) visible with a powerful microscope."),
 "09feabbe": dict(opt=dict(A=r"Mixing \(\text{BaCl}_2\) and \(\text{Na}_2\text{SO}_4\)"), sol="Barium chloride and sodium sulphate form a white precipitate of barium sulphate, a new substance.\nAmmonia and hydrogen chloride form ammonium chloride, a new substance.\nBurning magnesium forms magnesium oxide, a new substance.\nSalt only dissolves in water. No new substance forms, and the salt comes back when the water evaporates.\nSo the answer is (D) Adding NaCl to water."),
 "e8e867d3": dict(key="B", text=[("in a colloidal system dispersion medium is a gas.", "in a colloidal system the dispersion medium can be a gas.")], sol="The dispersion medium of a colloid can be a solid, a liquid or a gas. In fog and smoke it is a gas. So statement (A) is incorrect and statement (C) is correct.\nColloidal particles pass through filter paper, so no residue is left. Statement (B) is correct.\nA colloid is a heterogeneous mixture. Statement (D) is correct.\nSo the answer is (B) (A)."),
 "b6c8493c": dict(text=[("its melting point (M.P.) is below the room temperature.", "its melting point is below the room temperature and its boiling point is above it.")], sol="A substance is a liquid at room temperature when it has already melted but has not yet boiled. So statement A is true.\nA solid melts and its liquid freezes at the same temperature, so statement B is false.\nSo the answer is (D) Statement A."),
 "812e5bf0": dict(opt=dict(A="the full nuclear charge of the target atom is partially screened by its electrons."), sol="An alpha particle that is turned through a very small angle passes far from the nucleus.\nAt that distance some of the electrons of the atom lie between it and the nucleus, so it does not feel the full nuclear charge.\nRutherford's formula uses the full nuclear charge, so it fails at very small angles.\nSo the answer is (A) the full nuclear charge of the target atom is partially screened by its electrons."),
 "b5041812": dict(key="A", sol="When current flows for a long time, the resistor gets hot and its resistance \\(R\\) changes.\nA change in \\(R\\) changes the current, so the ammeter reading changes.\nIt also changes the potential difference across the resistor, so the voltmeter reading changes.\nSo the answer is (A) All of these."),
 "1623565f": dict(text=[("The magnetic field produces a current in a straight wire that has no poles.", "The magnetic field produced by a current in a straight wire has no poles.")], sol="The field lines around a straight wire carrying current are closed circles around the wire. They do not start or end anywhere, so there are no poles. Statement A is true.\nLike poles repel and unlike poles attract. Statement B is true.\nSo the answer is (C) Both the statement A and B are true."),
 "934c6270": dict(text=[("(A) Virtual image, inverted and large", "(A) Real image, inverted and large"), ("(D) Real image, negative focal length, negative power.", "(D) Real image, negative focal length.")], sol="A plane mirror gives a virtual, erect image of the same size, so 1 goes with B.\nA concave mirror can give a real image and its focal length is negative, so 2 goes with D.\nA convex lens can give a real, inverted and large image, so 3 goes with A.\nA convex mirror gives a virtual image and its focal length is positive, so 4 goes with C.\nSo the answer is (D) 1 - B, 2 - D, 3 - A, 4 - C."),
 "a8e69b37": dict(key="D", sol="When the two faces are parallel, the bending at the first face is exactly undone at the second face, so \\(e = i\\).\nWhen the faces are not parallel, the slab acts like a prism. The angle \\(e\\) then depends on the angle between the faces and on how much the medium bends light, that is on its refractive index.\nIt can be larger or smaller than \\(i\\), so neither \\(e > i\\) nor \\(e < i\\) is always true.\nSo the answer is (D) depends on the refractive index of the medium."),
 "7a3e090f": dict(opt=dict(C="strength of the current flowing through it"), sol="The field inside a solenoid grows with the number of turns, with the strength of the current, and with a soft iron core.\nReversing the current only reverses the direction of the field. Its strength stays the same.\nSo the answer is (A) direction of the current flowing through it."),
 "7ce1d5a5": dict(opt=dict(C="kinetic energy"), sol="The magnetic force on a moving proton acts at right angles to its velocity.\nSuch a force changes the direction of motion but not the speed. So the speed and the kinetic energy stay the same, and the mass does not change.\nMomentum has a direction, so it changes when the direction of motion changes.\nSo the answer is (A) momentum."),
 "95fb380e": dict(opt=dict(C="Current and distance of the point from the wire"), sol="The magnetic field of a long straight wire is stronger when the current is larger.\nIt is weaker when the point is farther from the wire.\nSo it depends on both the current and the distance of the point from the wire.\nSo the answer is (C) Current and distance of the point from the wire."),
 "f0e78e51": dict(key="B", sol="A narrow tube sends the sound in one clear direction, so the 2 cm tube (B) is better than the 10 cm tube.\nA hard and smooth plate reflects sound well, while rough wood absorbs and scatters it. So the polished metal plate (X) is better.\nSo the answer is (B) B, X."),
 "9590527b": dict(key="A", sol="Let the first kinetic energy be \\(K = \\frac{1}{2}mv^2\\).\nAt three times the speed it becomes \\(\\frac{1}{2}m(3v)^2 = 9K\\).\nThe change is \\(9K - K = 8K\\).\nSo the answer is (A) 8 times."),
 "9147a3dd": dict(text=[("(iv) Erg.", "(iv) Joule.")], sol="1 N m is called 1 joule, so (a) goes with (iv).\nIn free fall, potential energy changes into kinetic energy, and the loss of one is equal to the gain of the other. So (b) goes with (i).\nThe weight on the donkey's back acts down and the donkey moves forward, so no work is done against gravity. So (c) goes with (iii).\nThe engine pulls the train along its motion, so work is done. So (d) goes with (ii).\nSo the answer is (B) (a) - (iv), (b) - (i), (c) - (iii), (d) - (ii)."),
 "e7acd15a": dict(text=[("(D) Erg.", "(D) Joule.")], sol="1 N m is called 1 joule, so 1 goes with D.\nIn free fall, potential energy changes into kinetic energy, and the loss of one is equal to the gain of the other. So 2 goes with A.\nThe weight on the donkey's back acts down and the donkey moves forward, so no work is done against gravity. So 3 goes with C.\nThe engine pulls the train along its motion, so work is done. So 4 goes with B.\nSo the answer is (D) 1 - D, 2 - A, 3 - C, 4 - B."),
 "cf619098": dict(text=[("The combined weight of the sinker and cork is ______ than the weight of the sinker alone.", "When both are fully under water, the combined weight of the sinker and cork is ______ than the weight of the sinker alone.")], sol="Under water, the upward push on the cork is greater than the weight of the cork.\nSo the cork pulls the sinker up, and the two together weigh less than the sinker alone.\nSo the answer is (A) less."),
 "4bca846f": dict(key="A", sol="Chromosomes carry the genes, which are the hereditary factors. Statement (A) is correct.\nThe wing of a bird and the wing of a bat do the same work but are built differently, so as wings they are analogous organs. Statement (B) is wrong.\nHaldane suggested that life came from simple inorganic molecules, not organic ones. Statement (C) is wrong.\nA child who gets the X chromosome from the father is a girl. Statement (D) is wrong.\nSo the answer is (A) (A)."),
}
for i in ("2688e605", "5110e5d3"):
    J[i] = dict(opt=dict(A="Straight wire carrying current"), sol="The right hand thumb rule gives the direction of the magnetic field around a current. It is used for a straight wire and for a solenoid.\nA right-handed set of x, y and z axes is also set with the right hand.\nThe force that turns a D.C. motor is found with Fleming's left hand rule.\nSo the answer is (D) D.C. motor.")
# Solution lines of the lettered questions that explained "the option (B) stands for statement 2".
FIX = {
 "08559355": [("That is the suggestion labelled C, and the alternative whose text reads C is the first one. Matches option A.", "That is suggestion C.\nSo the answer is (A) C.")],
 "0f6a8708": [("This is statement 1, which is (A).", "This is statement (A).")],
 "14e26c7d": [("which is statement (ii).", "which is statement (B)."), ("Matches option B.", "\nSo the answer is (B) (B).")],
 "170abab4": [("The first statement records", "Statement (A) records"), ("Matches option B.", "\nSo the answer is (B) (A).")],
 "1f1a9371": [("In the options, the label (B) stands for statement 2.\n", "")],
 "278b0b11": [("In the options, (A) stands for pair 1.\n", "")],
 "2a53339d": [("Only statement 1 is correct, and that is option (A) in the list.", "Only statement (A) is correct.")],
 "5d640cb4": [("1 is incorrect", "A is incorrect"), ("\n2 is", "\nB is"), ("\n3 is", "\nC is"), ("\n4 is", "\nD is"), ("So statement 1, which is labelled A in the options, is the incorrect one.", "So statement A is the incorrect one.")],
 "72dd123f": [("In the options, statement 1 is labelled A, so the incorrect statement is option A.\n", "")],
 "73324a15": [(" Statement 2 is the second statement, and in the option letters it is (B).", "")],
 "77e5a8a6": [(", 3 is wrong", ", (C) is wrong"), ("and 4 is wrong", "and (D) is wrong"), ("Statement 2 is the second one, which is the option (B).\n", "")],
 "7d00057e": [("So the incorrect statement is 1, which is (A).\n", "")],
 "8943d362": [("Taking statements 1 to 4 as (a) to (d), that is as students A to D, statement 3 is the one that is C.\n", ""), ("So the answer is (C), statement 3 is correct.", "So the answer is (C) (C).")],
 "946842fe": [("So the incorrect statement is 1.\n", "")],
 "959d7c83": [("Taking statements 1 to 4 as A to D, setup A", "Setup A")],
 "ab6b11fd": [("Taking statements 1 to 4 as A to D, only statement 1, which is letter A, is correct.\n", "")],
 "c37bcbcf": [("Only statement 1 is correct, which is letter A in the options.", "Only statement A is correct.")],
 "c925dea3": [("Check each numbered statement.", "Check each statement."), ("Taking statements 1 to 4 as (a) to (d), statements (a), (b) and (c) are all incorrect, so the option that says all of these is the answer. In the options it is written as D (All of these), which is labelled A.", "Statements A, B and C are all incorrect, so D (All of these) is the one to pick.")],
 "d904e8b5": [("Only statement 1 is incorrect, which is option (A) in the list.", "Only statement A is incorrect.")],
 "ddae6531": [("That is statement 1, which is (A).", "That is statement (A).")],
 "e511e59f": [(" In the options, (B) stands for statement 2.", "")],
 "ee92c235": [("Taking statements 1 to 4 as (a) to (d), check each one.\n", "Check each statement.\n"), ("The incorrect statement is 1, that is (a), and the option that names it is (A).\n", "")],
 "eea9a34f": [("So statement 1 is correct, which is (A).", "So statement (A) is correct.")],
 "f8327331": [("The incorrect statement is 1, which is (A).\n", "")],
}


def sub1(s, pairs, who):
    for a, b in pairs:
        assert s.count(a) == 1, (who, s.count(a), a)
        s = s.replace(a, b)
    return s


def letter(q):
    """Stem with "1. 2. 3." turned into the letters the options use, and the marker style."""
    t = q["text"]
    opts = list(q["options"].values())
    if not (re.search(r"\n1\. ", t) and re.search(r"\n2\. ", t) and any(re.fullmatch(r"(only )?\(?[A-F]\)?( only| \(All of these\))?\.?", o) for o in opts)): return t, None
    paren = any("(A)" in o or "(B)" in o for o in opts)
    mark = (lambda d: f"({L[int(d) - 1]})") if paren else (lambda d: L[int(d) - 1])
    n = 0
    while f"\n{n + 1}. " in t:
        assert t.count(f"\n{n + 1}. ") == 1
        n += 1
        t = t.replace(f"\n{n}. ", "\n" + mark(n) + (" " if paren else ". "))
    used = {c for o in opts for c in re.findall(r"\b[A-F]\b", o)}
    assert used <= set(L[:n]), (q["id"], n, used)
    return t, mark


def main():
    rows, seen = [], set()
    for q in json.load(open(sys.argv[1], encoding="utf8")):
        i8 = q["id"][:8]; seen.add(i8); j = J.get(i8, {})
        t, mark = letter(q)
        t = sub1(t, j.get("text", []), i8)
        r = {"id": q["id"], "note": "settled by judgement" if j else "statements lettered as the options name them"}
        if t != q["text"]: r["stripText"] = [{"remove": q["text"], "with": t}]
        s = j.get("sol")
        if s is None and q["solution"]:
            s = sub1(q["solution"], FIX.get(i8, []), i8)
            if mark:
                s = re.sub(r"([Ss]tatements?|[Pp]airs?) ((?:[1-6](?:, | and |, and )?)+)(?![\d.]\d)", lambda m: m[1] + " " + re.sub(r"\d", lambda d: mark(d[0]), m[2]), s)
            s = s.replace(" \n", "\n")
        if s is not None and s != q["solution"]: r["solution"] = s
        if "opt" in j: r["optionText"] = j["opt"]
        key = j.get("key") or q["key"]
        if "key" in j:
            assert j["key"] != q["key"], i8
            r["answer"] = j["key"]
        final = {**q["options"], **j.get("opt", {})}
        if s:
            last = s.split("\n")[-1]
            if i8 != "0bba26c1":
                assert last.startswith(f"So the answer is ({key})"), (i8, key, last)
                rest = last[len(f"So the answer is ({key})"):].strip()
                assert rest in ("", ".") or rest.rstrip(".") == final[key].rstrip("."), (i8, rest, final[key])
        assert len(set(final.values())) == 4, i8
        if len(r) > 2: rows.append(r)
    assert not set(J) - seen, set(J) - seen
    json.dump({"batch": "foundation-judged", "figures": {}, "rows": rows}, open(os.path.join(HERE, "manifest", "foundation-judged.json"), "w", encoding="utf8", newline="\n"), indent=1, ensure_ascii=False)
    print(len(rows), "rows,", sum("solution" in r for r in rows), "solutions,", sum("answer" in r for r in rows), "answers changed")


main()
