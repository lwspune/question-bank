import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 1 Sets. Checked against the NCERT text (the
 * book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Sets",
  chapterSlug: "sets",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 1",
  keyPoints: [
    {
      term: "Set",
      text: "A set is a **well-defined** collection of objects: we can definitely decide whether a given object belongs to it. \"The five most renowned mathematicians\" is not well-defined. If \\(a\\) is an element of A we write \\(a \\in A\\).",
    },
    {
      term: "Standard sets",
      text: "N: natural numbers, Z: integers, Q: rational numbers, R: real numbers, T: irrational numbers, \\(T = \\{x : x \\in R \\text{ and } x \\notin Q\\}\\). \\(Z^+\\), \\(Q^+\\), \\(R^+\\) are the positive integers, rationals and reals.",
    },
    {
      term: "Roster and set-builder form",
      text: "**Roster form** lists the elements, separated by commas, inside braces: {2, 4, 6}. The order is immaterial and elements are not repeated. **Set-builder form** states a property shared by all elements and by nothing outside: \\(\\{x : x \\text{ is a natural number which divides } 42\\}\\).",
    },
    {
      term: "Empty set",
      text: "A set which does not contain any element is the empty set, null set or void set, written \\(\\phi\\) or { }. Example: \\(\\{x : 1 < x < 2,\\ x \\in N\\}\\).",
    },
    {
      term: "Finite and infinite sets",
      text: "A set which is empty or has a definite number of elements is **finite**; otherwise it is **infinite**. \\(n(S)\\) is the number of elements. Not every infinite set can be written in roster form (the real numbers cannot).",
    },
    {
      term: "Equal sets",
      text: "A and B are equal if they have **exactly the same elements**. A set does not change if elements are repeated: {1, 2, 3} = {2, 2, 1, 3, 3}.",
    },
    {
      term: "Subset",
      text: "A is a subset of B, \\(A \\subset B\\), if every element of A is also an element of B. Every set is a subset of itself, and \\(\\phi\\) is a subset of every set. \\(A = B\\) exactly when \\(A \\subset B\\) and \\(B \\subset A\\).",
    },
    {
      term: "Proper subset and singleton",
      text: "If \\(A \\subset B\\) and \\(A \\neq B\\), A is a **proper subset** of B and B is a superset of A. A set with only one element is a **singleton** set. \\(N \\subset Z \\subset Q \\subset R\\) and \\(T \\subset R\\).",
    },
    {
      term: "Intervals",
      text: "Open \\((a, b) = \\{y : a < y < b\\}\\) leaves out both end points; closed \\([a, b]\\) includes them; \\([a, b)\\) and \\((a, b]\\) include one. \\(b - a\\) is the length of each.",
    },
    {
      term: "Universal set and Venn diagrams",
      text: "The universal set U contains all the sets under discussion as subsets. It can vary: for the integers it can be Q or R. In a Venn diagram U is a rectangle and its subsets are circles.",
    },
    {
      term: "Union and intersection",
      text: "\\(A \\cup B\\) is the set of elements in A or in B. \\(A \\cap B\\) is the set of elements common to both. If \\(A \\cap B = \\phi\\), A and B are **disjoint**.",
    },
    {
      term: "Difference and complement",
      text: "\\(A - B = \\{x : x \\in A \\text{ and } x \\notin B\\}\\). The complement \\(A' = U - A\\) is the set of elements of U not in A. \\(A - B\\), \\(A \\cap B\\) and \\(B - A\\) are mutually disjoint.",
    },
  ],
  formulas: [
    {
      label: "Union, commutative and associative",
      latex: "A \\cup B = B \\cup A, \\quad (A \\cup B) \\cup C = A \\cup (B \\cup C)",
    },
    {
      label: "Union, identity, idempotent, law of U",
      latex: "A \\cup \\phi = A, \\quad A \\cup A = A, \\quad U \\cup A = U",
    },
    {
      label: "Intersection, commutative and associative",
      latex: "A \\cap B = B \\cap A, \\quad (A \\cap B) \\cap C = A \\cap (B \\cap C)",
    },
    {
      label: "Intersection, laws of empty set, U, idempotent",
      latex: "\\phi \\cap A = \\phi, \\quad U \\cap A = A, \\quad A \\cap A = A",
    },
    {
      label: "Distributive law",
      latex: "A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)",
    },
    { label: "Difference", latex: "A - B = \\{x : x \\in A \\text{ and } x \\notin B\\}" },
    { label: "Complement", latex: "A' = \\{x : x \\in U \\text{ and } x \\notin A\\}" },
    { label: "Complement laws", latex: "A \\cup A' = U, \\quad A \\cap A' = \\phi" },
    { label: "De Morgan's laws", latex: "(A \\cup B)' = A' \\cap B', \\quad (A \\cap B)' = A' \\cup B'" },
    { label: "Double complement", latex: "(A')' = A" },
    { label: "Empty set and universal set", latex: "\\phi' = U, \\quad U' = \\phi" },
  ],
  derivations: [],
  diagrams: [
    {
      title: "Venn diagram of a subset",
      labels: ["Rectangle: universal set U", "Circle A inside U", "Circle B drawn inside circle A when B ⊂ A"],
    },
    {
      title: "Union and intersection",
      labels: [
        "Two overlapping circles A and B in U",
        "A ∪ B: both circles shaded",
        "A ∩ B: only the common region shaded",
        "Disjoint sets: circles that do not meet",
      ],
    },
    {
      title: "Difference and complement",
      labels: [
        "A − B: the part of A outside B shaded",
        "A′: everything in U outside circle A shaded",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Repeating elements",
      body: "In roster form an element is written once. {1, 1, 2} and {1, 2} are the same set.",
    },
    {
      title: "Empty set versus {φ}",
      body: "\\(\\phi\\) has no elements; \\(\\{\\phi\\}\\) has one element, so it is not empty. Likewise {0} is not empty.",
    },
    {
      title: "Element versus subset",
      body: "\\(\\in\\) links an element to a set; \\(\\subset\\) links a set to a set. For A = {1, 2}: \\(1 \\in A\\) and \\(\\{1\\} \\subset A\\), but not \\(1 \\subset A\\).",
    },
    {
      title: "Open and closed intervals",
      body: "\\((a, b)\\) excludes both end points and \\([a, b]\\) includes them. Check each end separately for \\([a, b)\\) and \\((a, b]\\).",
    },
    {
      title: "Order in a difference",
      body: "\\(A - B\\) and \\(B - A\\) are different sets (they are disjoint). Read the order.",
    },
  ],
};

export default sheet;
