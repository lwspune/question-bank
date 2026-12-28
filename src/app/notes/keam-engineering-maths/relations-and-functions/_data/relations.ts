import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_RF_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Cartesian Products and Relations",
  title: "Cartesian Products and Relations",
  oneLineDefinition:
    "Ordered pairs from two sets, how many there are, and a relation as any chosen set of those pairs, with its domain and range.",
  whyItMatters:
    "9 questions, eight of them from 2025 and 2026. Most only count: elements of a product, subsets of it, or pairs common to A × B and B × A. The rest ask you to list the pairs of a relation and read off its range.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemrf-product",
      name: "Counting the elements of a Cartesian product",
      visualizationSlug: "sets-cartesian-grid",
      intuition:
        "To build a pair \\((a,b)\\) you pick \\(a\\) from \\(A\\) and then \\(b\\) from \\(B\\). The two choices are independent, so the counts multiply. For a pair to lie in both \\(A\\times B\\) and \\(B\\times A\\), each entry must belong to both sets, so only the common elements can be used.",
      definition:
        "- \\(A\\times B\\) is the set of all pairs \\((a,b)\\) with \\(a\\in A\\) and \\(b\\in B\\).\n" +
        "- \\(n(A\\times B)=n(A)\\,n(B)\\).\n" +
        "- \\((A\\times B)\\cap(B\\times A)=(A\\cap B)\\times(A\\cap B)\\). If \\(A\\) and \\(B\\) share \\(k\\) elements, this has \\(k^2\\) pairs.\n" +
        "- Given \\(n(A\\times B)\\), \\(n(B\\times C)\\) and \\(n(C\\times A)\\), multiply all three: the product is \\((abc)^2\\), where \\(a,b,c\\) are the three sizes.",
      formula: {
        label: "Pairs common to A × B and B × A",
        latex: "n\\big[(A\\times B)\\cap(B\\times A)\\big]=\\big[n(A\\cap B)\\big]^2",
      },
      authoredExample: {
        prompt:
          "Three finite sets satisfy \\(n(A\\times B)=12\\), \\(n(B\\times C)=20\\) and \\(n(C\\times A)=15\\). Find \\(n(B)\\).",
        steps: [
          "Let the sizes be \\(a,b,c\\). Then \\(ab=12\\), \\(bc=20\\), \\(ca=15\\).",
          "Multiply: \\((abc)^2=12\\times20\\times15=3600\\), so \\(abc=60\\).",
          "Divide by the product that leaves out \\(b\\): \\(b=\\dfrac{abc}{ca}=\\dfrac{60}{15}=4\\).",
        ],
        answer: "\\(n(B)=4\\)",
      },
      selfCheckExample: {
        prompt:
          "\\(A=\\{2,4,6,8,10\\}\\) and \\(B=\\{4,5,6,7,8\\}\\). How many pairs lie in both \\(A\\times B\\) and \\(B\\times A\\)?",
        steps: ["\\(A\\cap B=\\{4,6,8\\}\\) has 3 elements.", "The common part has \\(3^2=9\\) pairs."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "\\(n(A)=6\\) and \\(n(B)=5\\). Find \\(n(A\\times B)\\).", answer: "30" },
        { prompt: "\\(n(A\\times B)=42\\) and \\(n(B)=7\\). Find \\(n(A)\\).", answer: "6" },
        { prompt: "Two sets have 7 elements in common. How many pairs do \\(A\\times B\\) and \\(B\\times A\\) share?", answer: "49" },
        { prompt: "\\(A\\) and \\(B\\) have no common element. How many pairs do \\(A\\times B\\) and \\(B\\times A\\) share?", answer: "0" },
      ],
      pyqExampleId: "c15e597a-3f71-4f8a-bc35-e293687ad15d",
      traps: [
        {
          title: "Square the common elements, do not double them",
          body: "With \\(k\\) common elements, each of the two places in the pair has \\(k\\) choices, so the count is \\(k^2\\). The value \\(2k\\) has been printed as a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-subsets",
      name: "Counting relations and subsets of a product",
      intuition:
        "A relation from \\(A\\) to \\(B\\) is any set of pairs you like, so each pair is either in or out. With \\(mn\\) pairs that gives two choices, \\(mn\\) times over.",
      definition:
        "- A **relation** from \\(A\\) to \\(B\\) is any subset of \\(A\\times B\\).\n" +
        "- If \\(n(A)=m\\) and \\(n(B)=n\\), there are \\(2^{mn}\\) relations from \\(A\\) to \\(B\\). This includes the empty relation.\n" +
        "- \\(A\\times B\\) has \\(\\binom{mn}{r}\\) subsets with exactly \\(r\\) pairs.\n" +
        "- For \"at least \\(r\\)\", subtract the smaller subsets from \\(2^{mn}\\).",
      formula: {
        label: "Number of relations from A to B",
        latex: "2^{\\,n(A)\\,n(B)}",
      },
      authoredExample: {
        prompt:
          "\\(A\\) has 5 elements and \\(B\\) has 1 element. How many subsets of \\(A\\times B\\) have at least two pairs?",
        steps: [
          "\\(A\\times B\\) has \\(5\\times1=5\\) pairs, so it has \\(2^5=32\\) subsets.",
          "Subsets with fewer than two pairs: \\(\\binom50+\\binom51=1+5=6\\).",
          "Subtract: \\(32-6=26\\).",
        ],
        answer: "26",
      },
      selfCheckExample: {
        prompt: "There are 512 relations from \\(A\\) to \\(B\\), and \\(n(A)=3\\). Find \\(n(B)\\).",
        steps: ["\\(2^{3n(B)}=512=2^9\\).", "So \\(3n(B)=9\\)."],
        answer: "\\(n(B)=3\\)",
      },
      practiceSet: [
        { prompt: "How many relations are there from a set of 2 elements to a set of 4 elements?", answer: "\\(2^8=256\\)" },
        { prompt: "How many relations are there on a set of 3 elements?", answer: "\\(2^9=512\\)" },
        { prompt: "A product set has 4 pairs. How many of its subsets have exactly 2 pairs?", answer: "\\(\\binom42=6\\)" },
        { prompt: "A product set has 4 pairs. How many of its subsets are non-empty?", answer: "15" },
      ],
      pyqExampleId: "b61e6b7e-2442-430f-9b9b-9ad032082fcd",
      traps: [
        {
          title: "Relations are not mappings",
          body: "\\(2^{mn}\\) counts relations. Mappings from \\(A\\) to \\(B\\) are counted by \\(n^m\\), because each element of \\(A\\) must get exactly one image.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-listing",
      name: "Listing a relation, its domain and its range",
      intuition:
        "When the sets are small or the rule is tight, write out the pairs. The first entries form the domain and the second entries form the range. The set the variables come from (\\(\\mathbb{N}\\) or \\(\\mathbb{Z}\\)) decides where the list stops.",
      definition:
        "- **Domain:** all first entries. **Range:** all second entries.\n" +
        "- For a rule such as \\(ax+by=c\\) over \\(\\mathbb{N}\\), run through the variable with the larger coefficient. Its list is the shorter one.\n" +
        "- For a rule with squares over \\(\\mathbb{Z}\\), bound one variable by putting the other square equal to 0, then check that each value really occurs.\n" +
        "- **Composite relation:** \\((a,c)\\in R\\circ R\\) when some \\(b\\) gives \\((a,b)\\in R\\) and \\((b,c)\\in R\\).",
      authoredExample: {
        prompt: "\\(R=\\{(x,y):x,y\\in\\mathbb{N},\\ 2x+5y=24\\}\\). Find the range of \\(R\\).",
        steps: [
          "Run through \\(y\\). Since \\(5y<24\\), \\(y\\) can only be 1, 2, 3 or 4.",
          "\\(2x=24-5y\\) must be even, so \\(y\\) must be even.",
          "\\(y=2\\) gives \\(x=7\\), and \\(y=4\\) gives \\(x=2\\).",
          "So \\(R=\\{(7,2),(2,4)\\}\\).",
        ],
        answer: "Range \\(=\\{2,4\\}\\)",
      },
      selfCheckExample: {
        prompt: "\\(R=\\{(x,y):x,y\\in\\mathbb{Z},\\ 2x^2+y^2\\le5\\}\\). Find the domain of \\(R\\).",
        steps: [
          "The domain holds the values of \\(x\\). With \\(y=0\\), \\(2x^2\\le5\\), so \\(x^2\\le2\\).",
          "The integers that fit are \\(-1,0,1\\), and each occurs with \\(y=0\\).",
        ],
        answer: "\\(\\{-1,0,1\\}\\)",
      },
      practiceSet: [
        { prompt: "\\(R=\\{(1,4),(2,4),(3,5)\\}\\). Write its range.", answer: "\\(\\{4,5\\}\\)" },
        { prompt: "\\(x+4y=9\\) with \\(x,y\\in\\mathbb{N}\\). List the pairs \\((x,y)\\).", answer: "\\((5,1),(1,2)\\)" },
        { prompt: "\\(R=\\{(1,5),(5,6)\\}\\). Find \\(R\\circ R\\).", answer: "\\(\\{(1,6)\\}\\)" },
        {
          prompt: "\\(A=\\{1,2,3\\}\\), \\(B=\\{4,5\\}\\). How many pairs \\((a,b)\\in A\\times B\\) have \\(a+b\\) even?",
          answer: "3",
          method: "\\((1,5),(3,5),(2,4)\\)",
        },
      ],
      pyqExampleId: "eafeeb22-00e4-4ba5-86d8-8b7c3e6d723d",
      traps: [
        {
          title: "Zero is not a natural number here",
          body: "KEAM's \\(\\mathbb{N}\\) starts at 1. A pair such as \\((9,0)\\) or \\((0,3)\\) must be left out, or the range gains an extra element.",
        },
        {
          title: "Range means the second entries",
          body: "Under exam pressure it is easy to list the \\(x\\) values. Write the pairs first, then circle the second entry of each.",
        },
      ],
    },
  ],
};
