import { numberLine, numbers, squares } from "../figures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
/** Each power of ten and how many digits it has. */
const tens = () => squares({ across: ["10", "100", "1000"], down: ["log", "digits"], inside: (a, d) => (d ? `${a + 2}` : `${a + 1}`), shade: (_, d) => d === 1 });
/** Lengths that add: the log of a product is the two logs end to end. */
const adds = () => bars(["log 6", [[0.778, "0.778"]]], ["log 2 + log 3", [[0.301, "0.301"], [0.477, "0.477"]]]);
/** A power of two against its log. */
const powers = (mark: number) =>
  squares({ across: ["1", "2", "3", "4"], down: ["2 to the"], inside: (a) => `${2 ** (a + 1)}`, shade: (a) => a === mark });
/** The log, its whole part, and what that gives. */
const read = (log: string, what: string, count: string) =>
  squares({ across: ["value"], down: ["log", what], inside: (_, d) => (d ? count : log), shade: (_, d) => d === 1 });
/** CDS Logarithms. From /notes/cds-maths/logarithms and the past questions. */
export const CDS_LOGARITHMS = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Logarithms", slug: "cds-logarithms" },
  [
    {
      title: "What a log is, and the three laws",
      goal: "Turn products and powers into sums, and find any log from log 2 and log 3.",
      recall: [
        ask("Powers", r`$2^? = 8$ and $10^? = 1000$.`, "3 and 3.", undefined, after(powers(2))),
        ask("Ten", r`What is $\sqrt{10} \times \sqrt{10}$?`, "10.", undefined, after(numberLine(0, 1, [0.5, "1/2"], [1, "1"]))),
      ],
      basic: [
        ask("Read it backwards", r`$\log_2 16$ means: 2 to what power is 16?`, "4.", undefined, after(powers(3))),
        idea("The meaning and the three laws", r`\log_b N = k \iff b^k = N`, [r`$\log ab = \log a + \log b$`, r`$\log \frac ab = \log a - \log b$`, r`$\log a^n = n \log a$`, "With no base written, take base 10."], adds()),
        q("d8d73420-7c85-4596-81ca-d30c8b0a74f4", { trap: "log x² is 2 log x, so the left side is 3 log x.", faster: r`Take $t = \log x$: $t + 2t = 2t + 1$, so $t = 1$.` }),
        q("33a921d2-3449-4d0f-9872-b23db2736b12", { faster: "Write every number with 2s and 5s. All together they make 10 to the 18." }),
        q("14cecc9f-53fe-408d-b652-0e6b5b21b9f3", after(bars(["log 8000", [[3.9031, "3.9031"]]], ["log 600", [[2.7782, "2.7782"]]])), { trap: "8000 is 8 × 1000: add 3. 600 is 6 × 100: add 2.", faster: "Whole parts 3 and 2 give 5, then add 0.9031 and 0.7782." }),
      ],
      build: [
        ask("Make a 5", r`$\log 2 = 0.301$. What is $\log 5$?`, "1 − 0.301 = 0.699, because 5 = 10 ÷ 2.", undefined, after(bars(["log 10", [[1, "1"]]], ["log 2 + log 5", [[0.301, "0.301"], [0.699, "0.699"]]]))),
        idea("Write in 2, 3 and 10", r`\log 5 = 1 - \log 2`, ["Break the number into primes.", "Write 5 as 10 ÷ 2.", "A bar over a number means only the whole part is negative."], adds()),
        q("3e2a88c3-3eed-47af-b503-19d4473f90b6", { trap: "32 is 2 to the 5, so take away 5 log 2, not 5 log 5.", faster: r`$31.25 = \frac{1000}{32}$, so $3 - 5\log 2$.` }),
        q("d3d68e97-d1af-47d0-a5f1-f7d370b6e3e7", after(numberLine(-1, 0, [-1, "−1"], [-0.0714, "−0.0714"])), { trap: "The bar is on 1 only: −1 + 0.9286. It is not −1.9286.", faster: "Base 100 halves the base 10 log." }),
        q("476f79a2-0dac-43c2-bac5-2272d01db6b0", { faster: r`$384 = 80 \times 216 \div 45$, so $p + r - q$.` }),
        q("33d428e6-6cd2-41d8-ba2c-f9b4e26d6d22", { trap: "y is x to the log x, so log y is (log x)², not 2 log x." }),
      ],
      exam: [
        q("838f4f97-9f40-4719-82f5-bc17d70b9d2d", { faster: r`$\log_{100} 10 = \frac12$, so statement 2 is false. $\log 50 = 1 + \log 5$ is not a fraction.` }),
        q("9a0d6940-c4e7-4577-9479-24425b5cbc98", { trap: "100001 − 4^x must be positive. Test each option in it.", faster: "Put x = 0: log 100000 is 5, and 5 ÷ 5 = 1." }),
        q("8ff1720e-4abf-4701-a523-31146048641b", { faster: r`$x^4 + y^4 = 14x^2y^2$ gives $x^2 + y^2 = 4xy$. Then both lines follow.` }),
        challenge("1ca137c6-a6a4-4350-87d4-228b28d7946c", { faster: "Call each fraction k. The three logs add to k times 0, so abc = 1." }),
      ],
      close: [
        wrong("A square root of a square", r`$\sqrt{(\log_{0.5} 4)^2} = -2$. In NDA, 33 in 100 students chose $-2$.`, r`$\log_{0.5} 4 = -2$, and the square root of $(-2)^2$ is 2.`, numberLine(-3, 3, [-2, "log"], [2, "root"])),
        recap("Product: add. Quotient: subtract.", "Power comes down in front.", "Write 5 as 10 ÷ 2.", "Check the log's number is positive."),
        ...homework("708d6f3e-2f2c-4e45-a2e9-911bb63bfdaf", "bad7e32a-5f03-4544-8fd5-8d8fb3f5d83b", "31de327c-fb35-4183-9427-1e0752655316", "d4299294-3bfa-4a5e-9d54-7a74524025a7"),
      ],
    },
    {
      title: "Count the digits and solve powers",
      goal: "Find how many digits a huge power has, and solve a power equation with logs.",
      recall: [
        ask("Digits", "How many digits has 1000? What is its log?", "4 digits, log 3.", undefined, after(tens())),
        ask("Law", r`$\log 2^{10}$, using $\log 2 = 0.301$?`, "10 × 0.301 = 3.01.", undefined, after(powers(3))),
      ],
      basic: [
        ask("How many digits?", r`$2^{10} = 1024$. Its log is 3.01. How many digits?`, "4, one more than the whole part.", undefined, after(numbers(["1", "0", "2", "4"]))),
        idea("Digits of a big number", r`\text{digits} = \lfloor \log_{10} N \rfloor + 1`, ["Find the log: power times log of the base.", "Keep only the whole part.", "Add 1."], tens()),
        q("dececcb4-da7a-4c57-8a3a-e652993e85da", after(read("14.31", "digits", "15")), { faster: "30 × 0.4771 = 14.3, so 15 digits." }),
        q("f8b5344f-f403-4fe8-8732-541e58f5742d", after(read("12.04", "digits", "13")), { trap: "12 is the whole part. Add 1 for the digits." }),
        q("d6de3c9a-9690-48fc-9f7a-9306d85df128", { faster: r`$54 = 2 \times 27$, so $\log 54 = 0.301 + 3 \times 0.477 = 1.732$.` }),
        q("5dabcd11-f951-4f65-82ef-f8a0250fe4a3", { trap: "108 = 4 × 27: two 2s and three 3s.", faster: "10 × 2.033 = 20.33, so 21 digits." }),
      ],
      build: [
        ask("Many zeros", r`$10^{-3} = 0.001$. How many zeros after the point?`, "2.", undefined, after(numbers(["0", ".", "0", "0", "1"], (_, i) => i === 2 || i === 3))),
        idea("Zeros after the point", r`\log N = -m.f \Rightarrow m \text{ zeros}`, ["Find the log. It is negative.", "The number sits between two powers of ten.", "The zeros are the whole part of the minus log.", "If the minus log is already whole, take 1 away."], numberLine(-4, 0, [-3, "0.001"], [-2, "0.01"], [-1, "0.1"])),
        q("72985b99-e55e-4d7a-93d2-e91d3412c089", after(read("−17.47", "zeros", "17")), { trap: "−17.47 gives 17 zeros, not 18: the first digit is in place 18.", faster: "25 × 0.699 = 17.47." }),
        q("03c5a95b-7674-42e1-92b7-e45170b0c9fd", after(read("−301.03", "zeros", "301")), { faster: r`$1000 \times 0.30103 = 301.03$.` }),
        q("acb6bdbc-653b-473c-bbcc-bad5506757c2", { trap: "60 = 2 × 3 × 10: add the logs before multiplying by 60.", faster: "60 × 1.778 = 106.68, so 107." }),
        q("4e53365b-368f-4133-bb46-49857c937089", { trap: r`$125 = 5^3$, so the power is 300, and $\log 5 = 0.699$.`, faster: "300 × 0.699 = 209.7, so 210." }),
      ],
      exam: [
        q("c69a5531-b8be-48bc-9b63-f35cbfa87aaf", after(bars(["7²⁵: 21.1", [[21.125, "22 digits"]]], ["8²³: 20.8", [[20.769, "21"]]], ["9²⁰: 19.1", [[19.08, "20"]]])), { faster: "Three logs: 21.1, 20.8, 19.1. Add 1 to each whole part." }),
        idea("Power equations", r`a^x = b \Rightarrow x \log a = \log b`, ["Take logs on both sides.", "The powers come down.", "Then solve like a normal equation."], numberLine(1, 2, [1.431, "x"])),
        q("491689b2-565d-4a65-af85-b243e5afaafc", { faster: r`$x - 3 = \frac{3\log 2}{1 - \log 2}$, so $x = \frac{3}{1 - \log 2}$.` }),
        worked("Take logs", r`$2^{x+1} = 20$`, [r`$(x+1)\log 2 = \log 20 = 1 + \log 2$.`, r`So $x \log 2 = 1$.`], r`$x = \frac{1}{\log 2}$`, bars(["log 20", [[1.301, "1.301"]]], ["log 10 + log 2", [[1, "1"], [0.301, "0.301"]]])),
        q("eba8c9a9-3af2-4018-bc56-99adbddaf1ac", { trap: "Do not forget the 1: x − 1 is the log, not x." }),
      ],
      close: [
        wrong("Forgot to add one", "log 2⁴⁰ = 12.04, so 12 digits", "13 digits: the whole part plus 1.", read("12.04", "digits", "13")),
        recap("Digits = whole part of log, then add 1.", "Zeros: whole part of the minus log.", "Power equation: take logs.", "Check the question asks digits or zeros."),
        ...homework("0a9a27b3-f47d-41b7-b950-12ce0f1c1826", "a55368f8-a9d0-47d5-927e-1a6742f487f7", "367ddf61-996c-4663-9d82-05bc089f583c", "6701b0d8-372e-47d8-80c4-6c48d968c0e8", "11c247c5-bc2a-4991-a6fb-c9923f898c36"),
      ],
    },
  ],
);
