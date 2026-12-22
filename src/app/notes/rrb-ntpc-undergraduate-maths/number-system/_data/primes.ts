import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_NS_PRIMES_NOTE: SubtopicNote = {
  subtopicName: "Primes and Co-primes",
  title: "Primes and Co-primes",
  oneLineDefinition:
    "A prime is a number above 1 that only 1 and the number itself divide; two numbers are co-prime when no prime divides both, so their HCF is 1.",
  whyItMatters:
    "Eleven questions in the bank: six on primes (spotting one, or using the fact that 2 is the only even prime) and five on co-primes. The only HARD question in the chapter is here: three numbers with a fixed product, two pairs co-prime and one pair not. Every page after this one leans on a quick prime factorisation, so learn it here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrunspr-test",
      name: "Testing whether a number is prime",
      intuition:
        "If a number has a factor bigger than its square root, the matching factor is smaller than the square root. So a composite number always shows itself to some prime no bigger than its square root, and you never need to try beyond that.",
      definition:
        "- A **prime** is a number above 1 whose only factors are 1 and the number itself. So 1 is **not** prime, and 2 is the one even prime.\n" +
        "- The 25 primes below 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.\n" +
        "- **Full method:** to test \\(n\\), try each prime no bigger than \\(\\sqrt{n}\\). If every one leaves a remainder, \\(n\\) is prime.\n" +
        "- **Fast route:** every prime above 3 is one more or one less than a multiple of 6, so a number of the form 6k + 2, 6k + 3 or 6k + 4 is never a prime above 3. The form 6k ± 1 is only a filter: 25, 35, 49, 77 and 91 have it and are not prime.\n" +
        "- **Factorising a product:** try 2, 3, 5, 7, 11, 13 in order and divide out each one that fits.",
      formula: {
        label: "How far to test, and the shape of a prime above 3",
        latex: "p \\le \\sqrt{n} \\qquad p = 6k \\pm 1 \\;(p > 3)",
        symbols: [
          { symbol: "n", meaning: "the number being tested" },
          { symbol: "p", meaning: "a prime" },
        ],
      },
      authoredExample: {
        prompt: "Is 253 a prime number?",
        steps: [
          "\\(\\sqrt{253}\\) is a little under 16, so try the primes 2, 3, 5, 7, 11 and 13.",
          "253 is odd, \\(2 + 5 + 3 = 10\\) rules out 3, and the last digit 3 rules out 5.",
          "\\(253 \\div 7\\) leaves 1, but \\(253 = 11 \\times 23\\).",
        ],
        answer: "No: \\(253 = 11 \\times 23\\)",
      },
      selfCheckExample: {
        prompt: "Count the primes from 60 to 80.",
        steps: [
          "Odd numbers from 61 to 79 not ending in 5: 61, 63, 67, 69, 71, 73, 77, 79.",
          "63 and 69 are multiples of 3; \\(77 = 7 \\times 11\\).",
          "That leaves 61, 67, 71, 73 and 79.",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Is 1 a prime number?", answer: "No: a prime must be greater than 1" },
        { prompt: "Which is the only even prime number?", answer: "2" },
        {
          prompt: "Is 187 a prime number?",
          answer: "No: \\(187 = 11 \\times 17\\)",
          method: "\\(\\sqrt{187}\\) is under 14; trying the primes in order, 11 divides it.",
        },
        {
          prompt: "Write 1001 as a product of primes.",
          answer: "\\(7 \\times 11 \\times 13\\)",
          method: "\\(1001 \\div 7 = 143\\) and \\(143 = 11 \\times 13\\).",
        },
      ],
      pyqExampleId: "7a4e6636-6a04-4ae7-8ec4-f885a50a31d4",
      traps: [
        {
          title: "Counting 1 as a prime",
          body: "1 has a single factor, itself, so it falls outside both primes and composites. The first prime is 2.",
        },
        {
          title: "Calling 91 prime because it looks prime",
          body: "91 is odd, fails the tests for 3 and 5, and still equals \\(7 \\times 13\\). Run the test through every prime up to the square root before you decide.",
        },
        {
          title: "Reading 6k ± 1 as a guarantee",
          body: "Every prime above 3 has the form 6k ± 1, but the reverse is false: \\(25 = 6 \\times 4 + 1\\) is not prime. Use the form to rule numbers out, never to rule them in.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunspr-parity",
      name: "Odd and even primes: when one of them must be 2",
      intuition:
        "Every prime except 2 is odd, and two odd numbers always add or subtract to an even number. So when a sum or difference of two primes comes out odd, one of the two primes has to be 2. Many prime questions hide their only answer in that one even prime.",
      definition:
        "- Odd ± odd = even; odd ± even = odd.\n" +
        "- If \\(p + q\\) or \\(p - q\\) is odd, one of the primes is 2.\n" +
        "- If \\(a^2 + b\\) is an odd prime with \\(a\\) and \\(b\\) prime, then \\(a^2\\) and \\(b\\) have opposite parity, so \\(a = 2\\) or \\(b = 2\\).\n" +
        "- For an odd prime \\(p\\), the numbers \\(p - 1\\), \\(p + 1\\), \\(p^2 - 1\\) and \\(p^2 + 1\\) are all even.\n" +
        "- A difference of two squares factorises: \\(p^2 - q^2 = (p - q)(p + q)\\). Try each factor pair and keep only the pairs that give two primes.",
      formula: {
        label: "Difference of squares",
        latex: "p^2 - q^2 = (p - q)(p + q) \\qquad p^2 - 1 = (p - 1)(p + 1)",
      },
      authoredExample: {
        prompt: "Two prime numbers add up to 45. What is their product?",
        steps: [
          "45 is odd, so one of the primes is 2.",
          "The other is \\(45 - 2 = 43\\), which is prime.",
          "Product \\(= 2 \\times 43 = 86\\).",
        ],
        answer: "86",
      },
      selfCheckExample: {
        prompt: "p and q are primes with \\(p > q\\) and \\(p^2 - q^2 = 21\\). Find \\(p + q\\).",
        steps: [
          "\\((p - q)(p + q) = 21\\), so the pair is \\(1 \\times 21\\) or \\(3 \\times 7\\).",
          "\\(p - q = 1, p + q = 21\\) gives \\(p = 11, q = 10\\): 10 is not prime.",
          "\\(p - q = 3, p + q = 7\\) gives \\(p = 5, q = 2\\), both prime. Check: \\(25 - 4 = 21\\).",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "Can the sum of two odd primes be an odd number?", answer: "No: odd plus odd is always even" },
        { prompt: "The sum of two primes is 25. What are the two primes?", answer: "2 and 23" },
        {
          prompt: "If p is an odd prime, is \\(p^2 + 1\\) odd or even?",
          answer: "Even, so it is never prime",
          method: "\\(p^2\\) is odd, and odd plus 1 is even (and more than 2).",
        },
        {
          prompt: "What is the HCF of \\(p - 1\\) and \\(p + 1\\) when p is an odd prime?",
          answer: "2",
          method: "Both are even, and any common factor divides their difference, 2.",
        },
      ],
      pyqExampleId: "27ab7bfd-045e-42b7-8124-503f3321bfa2",
      traps: [
        {
          title: "Forgetting the prime 2",
          body: "When an answer needs an odd sum or an odd difference of two primes, the case with 2 is usually the only one that works. Try it first, not last.",
        },
        {
          title: "Keeping a factor pair without checking both numbers",
          body: "For \\((p - q)(p + q) = 21\\) the pair \\(1 \\times 21\\) gives \\(p = 11\\) and \\(q = 10\\). 10 is not prime, so that pair is dropped.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunspr-coprime",
      name: "Co-prime numbers",
      intuition:
        "Co-prime is about the pair, not about each number. 16 and 27 are both composite, yet they share no prime factor, so they are co-prime. Any factor two numbers share must also divide their difference, which makes the difference the quickest place to look.",
      definition:
        "- Two numbers are **co-prime** (relatively prime) when their HCF is 1.\n" +
        "- **Full method:** factorise both and look for a shared prime.\n" +
        "- **Fast route:** a common factor of \\(a\\) and \\(b\\) also divides \\(a - b\\). If the difference is 1, they are co-prime. Otherwise test only the primes of the difference: for 143 and 150 the difference is 7, and 7 does not divide 143, so they are co-prime.\n" +
        "- Always co-prime: two consecutive numbers, two consecutive odd numbers, and a prime with any number it does not divide.\n" +
        "- **Largest product for a fixed sum:** the product grows as the two numbers get closer. For an odd sum the middle pair is consecutive, so it is co-prime and gives the answer.",
      formula: {
        label: "The difference keeps the common factors",
        latex: "\\text{HCF}(a, b) = \\text{HCF}(a - b,\\, b)",
      },
      authoredExample: {
        prompt: "Are 221 and 247 co-prime?",
        steps: [
          "The difference is \\(247 - 221 = 26 = 2 \\times 13\\), so any common factor is 2 or 13.",
          "Both numbers are odd, so 2 is out.",
          "\\(221 = 13 \\times 17\\) and \\(247 = 13 \\times 19\\): they share 13.",
        ],
        answer: "No: their HCF is 13",
      },
      selfCheckExample: {
        prompt: "Are 143 and 150 co-prime?",
        steps: [
          "The difference is 7, so the only possible common factor is 7.",
          "\\(143 = 7 \\times 20 + 3\\), so 7 does not divide 143.",
        ],
        answer: "Yes: their HCF is 1",
      },
      practiceSet: [
        { prompt: "Are 8 and 15 co-prime?", answer: "Yes: \\(8 = 2^3\\) and \\(15 = 3 \\times 5\\) share no prime" },
        {
          prompt: "Are 51 and 85 co-prime?",
          answer: "No: both are multiples of 17",
          method: "\\(51 = 3 \\times 17\\) and \\(85 = 5 \\times 17\\).",
        },
        {
          prompt: "Two co-prime numbers add up to 31. What is their largest possible product?",
          answer: "240",
          method: "The middle pair 15 and 16 is consecutive, so co-prime: \\(15 \\times 16 = 240\\).",
        },
        { prompt: "Are 77 and 78 co-prime?", answer: "Yes: consecutive numbers are always co-prime" },
      ],
      pyqExampleId: "a6f649b4-c3a0-4a14-a2ec-29195ac567e6",
      traps: [
        {
          title: "Thinking co-primes must be primes",
          body: "16 and 27 are both composite but share no prime factor, so they are co-prime. Only the HCF of the pair matters.",
        },
        {
          title: "Missing a large shared prime",
          body: "161 and 207 look unrelated, but \\(161 = 7 \\times 23\\) and \\(207 = 9 \\times 23\\). Their difference, 46, contains 23, which is the clue.",
        },
        {
          title: "Taking the middle pair when the sum is even",
          body: "For a sum of 30, the pairs 15 and 15 and 14 and 16 share factors. The closest co-prime pair is 13 and 17, so the largest co-prime product is 221.",
        },
      ],
    },
  ],
};
