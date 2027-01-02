"""Foundation: statements numbered 1, 2, 3... while the options say "A and B" (owner, 2027-01-02).
Letters the statements in the stem the way the options write them ("A." or "(A)") and makes each
solution name them by the same letters. Writes manifest/foundation-letters.json for attach.ts.
usage: foundation_letters.py <rows.json>   (id, text, solution, options of the 71 questions)"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
L = "ABCDEF"
let = lambda d: L[int(d) - 1]
NUMS = r"[1-6](?:(?:, | and |, and )[1-6])*(?![\d.]\d|\w)"
WORD = r"(?:[Ss]tatements?|[Ii]tems?|[Ss]teps?|[Pp]airs?)"
# Whole-sentence rewrites, where the old line translated numbers into letters. (old, new)
FIX = {
 "0834241e": [("The correct pair, statements 1 and 4, is option (B), written as A and D.", "So the answer is (B) A and D.")],
 "0a6940d7": [("The two correct statements are 1 (damage to immune system) and 3 (skin cancer), which the options write as A and C.\nSo the answer is (A) statements 1 and 3, written as A and C.", "The two correct statements are A (damage to immune system) and C (skin cancer).\nSo the answer is (A) A and C.")],
 "181ce3c8": [("(statement 1, option A)", "(statement A)"), ("(statement 3, option C)", "(statement C)"), ("(statement 4, option D)", "(statement D)"), ("So the true statements are 1, 3 and 4, which the options call A, C and D.\n", "So the true statements are A, C and D.\n")],
 "20817701": [("The correct statements are 2, 3 and 4, which is option (D), written as B, C and D.", "The correct statements are B, C and D.\nSo the answer is (D) B, C and D.")],
 "25000cc1": [("The incorrect statements are 2 and 3, which is option (C) B and C.", "The incorrect statements are B and C.")],
 "2a36c87a": [("The incorrect statements are 1, 2 and 3, which is option (A), written as A, B and C.", "The incorrect statements are A, B and C.\nSo the answer is (A) A, B and C.")],
 "2b372e3e": [("So 1, 2 and 3 (A, B and C) are correct.", "So A, B and C are correct.")],
 "31709e38": [("combination reaction (1)", "combination reaction (A)"), ("exothermic reaction (2)", "exothermic reaction (B)"), ("not endothermic (3)", "not endothermic (C)"), ("oxidation reaction (4)", "oxidation reaction (D)"), ("So 1 and 2 are correct.", "So A and B are correct.")],
 "319df5cd": [("So statements 2 and 3 are correct, which are the options B and C in the list.", "So statements B and C are correct.")],
 "4f9f8e4c": [("The correct statements are 2 and 4.", "The correct statements are B and D.")],
 "69e08ae4": [("Taking statements 1 to 4 as (a) to (d), that is A to D, check each one.\n", "Check each statement.\n"), ("The incorrect statements are 1 and 4, which are A and D.", "The incorrect statements are A and D.")],
 "6af3963f": [("So statements 1, 2 and 4 are correct, which is (A), (B) and (D).", "So statements (A), (B) and (D) are correct.")],
 "6b0ceee1": [("Read the steps as numbers 1 to 4, with A = 1, B = 2, C = 3 and D = 4.\n", ""), ("The order is 1, 4, 2, 3, which is A, D, B, C.", "The order is A, D, B, C.")],
 "6b8c559a": [("So items 3 and 4 are correct, which is option C (C and D).", "So items C and D are correct.")],
 "6d7d2548": [("\n1 is wrong", "\nA is wrong"), ("\n2 is right", "\nB is right"), ("\n3 is wrong", "\nC is wrong"), ("\n4 is right", "\nD is right")],
 "70f0a499": [("Letters A to F stand for steps 1 to 6.\n", "")],
 "7ef8ae40": [("Letters A to D stand for statements 1 to 4.\n", "")],
 "7ffa9bcd": [("airtight (1)", "airtight (A)"), ("gas well (3)", "gas well (C)"), ("so (2) is wrong", "so (B) is wrong"), ("so (4) is wrong", "so (D) is wrong"), ("So (1) and (3) are right, which are options A and C.", "So A and C are right.")],
 "84309a52": [("The incorrect formulas are statements 2 and 3, named B and C in the options.", "The incorrect formulas are B and C.")],
 "86d3e694": [("The statements that are not true are 3 and 4, named C and D in the options.", "The statements that are not true are C and D.")],
 "90034aa1": [("The correct statements are 1 and 4, which are the pair printed as A and D in the options.", "The correct statements are A and D.")],
 "90795123": [("The options name the four statements by letter: A is 1, B is 2, C is 3 and D is 4.\n", ""), ("Statements 1 and 2 are correct, which is A and B.", "Statements A and B are correct.")],
 "931ca9ce": [("So items 1, 3 and 4 are terrestrial. The options name the items by letters, with A for item 1, so the correct option gives items 1, 3 and 4 (A, C and D).", "So items A, C and D are terrestrial.")],
 "9329a0b7": [("Taking statements 1 to 4 as A to D, the correct pair is A and B.", "The correct pair is A and B.")],
 "9390293f": [("The correct statements are 1, 2 and 4, which are the ones printed as A, B and D in the options.", "The correct statements are A, B and D.")],
 "95aac1b5": [("Taking statements 1 to 4 as A to D, the steps in order are 3, 4, 2, 1.", "Put the steps in order."), ("(3, which is C)", "(C)"), ("(4, which is D)", "(D)"), ("(2, which is B)", "(B)"), ("(1, which is A)", "(A)")],
 "9782709f": [("Taking statements 1 to 4 as A to D, all four statements are true.", "All four statements are true.")],
 "a0fa8541": [("Propane (1)", "Propane (A)"), ("Propanol (2)", "Propanol (B)"), ("ethanol (4)", "ethanol (D)"), ("Ethanoic acid (3)", "Ethanoic acid (C)"), ("(B) B and D, that is statements 2 and 4.", "(B) B and D.")],
 "a26cfc79": [("Taking the items as A to D: A is", "A is")],
 "ba90fd1f": [("Taking statements 1 to 4 as A to D, a real image", "A real image"), ("That is statements A and B, which are 1 and 2.", "That is statements A and B.")],
 "bf9d5471": [("Taking statements 1 to 4 as (A) to (D), each property is checked in turn.", "Each property is checked in turn.")],
 "d0f378c7": [("(A) A and B, that is, pairs 1 and 2.", "(A) A and B.")],
 "d1b6cdad": [("Statements 3 and 4 are the true ones, and option (D) names them as C and D.", "Statements C and D are the true ones.")],
 "d8dc4f7b": [("Statements 1 and 3 are the correct ones, which is the option that reads (A) and (C) is correct.", "Statements (A) and (C) are the correct ones.")],
 "d927e709": [("The incorrect statements are 2 and 3, which is the option (B) and (C) is incorrect.", "The incorrect statements are (B) and (C).")],
 "dfaa2454": [("Taking statements 1 to 4 as A to D, check each one.", "Check each statement."), ("So the incorrect statements are 1 and 3, that is A and C.", "So the incorrect statements are A and C.")],
 "e6511b8b": [("(C) (B) and (D), that is statements 2 and 4.", "(C) (B) and (D).")],
 "e749b58b": [("Statements 1, 2 and 3 are correct, and option (B) names them as A, B and C.", "Statements A, B and C are correct.")],
 "e84ca575": [("\n(1) ", "\n(A) "), ("\n(2) ", "\n(B) "), ("\n(3) ", "\n(C) ")],
 "f149984d": [("So statements 1 and 2 are right, which is the option 'A and B'.", "So statements A and B are right.")],
 "ffd3b7a0": [("1: solubility of", "(A) Solubility of"), ("\n2: solubility is", "\n(B) Solubility is"), ("\n3: the solubility", "\n(C) The solubility"), ("\n4: it decreases", "\n(D) It decreases")],
}
STEM = {"a26cfc79": [(" (here A, B, C, D refer to items 1, 2, 3, 4 respectively):", ":")]}


def sub1(s, pairs, who):
    for a, b in pairs:
        assert s.count(a) == 1, (who, s.count(a), a)
        s = s.replace(a, b)
    return s


def main():
    rows = []
    for q in json.load(open(sys.argv[1], encoding="utf8")):
        i8, old = q["id"][:8], q["text"]
        paren = any(re.match(r"(only )?\([A-F]\)", o["text"]) for o in q["options"])
        mark = (lambda d: f"({let(d)}) ") if paren else (lambda d: f"{let(d)}. ")
        t, n = old, 0
        while m := re.search(rf"(^|\s){n + 1}\. ", t[(pos := 0 if n == 0 else pos):]):
            a = pos + m.start() + len(m.group(1)); b = pos + m.end()
            t = t[:a] + mark(n + 1) + t[b:]; pos = a + 2; n += 1
        t = sub1(t, STEM.get(i8, []), i8)
        r = {"id": q["id"], "stripText": [{"remove": old, "with": t}], "note": f"{n} statements lettered as the options name them"}
        used = {c for o in q["options"] for c in re.findall(r"\b[A-F]\b", o["text"])}
        assert used <= set(L[:n]), (i8, n, used)
        s = q["solution"]
        if s:
            new = sub1(s, FIX.get(i8, []), i8)
            new = re.sub(rf"({WORD}) ({NUMS})", lambda m: m[1] + " " + re.sub(r"\d", lambda d: let(d[0]), m[2]), new)
            new = re.sub(r"(^|\n)([1-6])\. ", lambda m: m[1] + mark(m[2]), new)
            if new != s: r["solution"] = new
        rows.append(r)
    json.dump({"batch": "foundation-letters", "figures": {}, "rows": rows}, open(os.path.join(HERE, "manifest", "foundation-letters.json"), "w", encoding="utf8", newline="\n"), indent=1, ensure_ascii=False)
    print(len(rows), "stems,", sum("solution" in r for r in rows), "solutions")


main()
