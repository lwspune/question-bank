import { areaGrid, parabola, polyCurve } from "../algebraFigures";
import { numbers } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const cubic = (c: number[], roots: number[], from: number, to: number) => polyCurve(c, roots, { from, to });
/** Factors side by side, the shared ones marked. */
const factors = (list: string[], shared: string[] = [], across = list.length) => numbers(list, (v) => shared.includes(v), across);

/** CDS Polynomials. From /notes/cds-maths/polynomials and the past questions. */
export const CDS_POLYNOMIALS = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Polynomials", slug: "cds-polynomials" },
  [
    {
      title: "Factors and zeros",
      goal: "Test a factor by putting one number into the polynomial.",
      recall: [
        ask("Put it in", "What is $x^2 - 5x + 6$ at $x = 2$?", "0.", undefined, after(parabola(1, -5, 6, { from: 0, to: 5 }))),
        ask("Zero", "Which number makes $x - 3$ equal to 0?", "3."),
      ],
      basic: [
        ask("Factor test", "Is $x - 1$ a factor of $x^3 - 2x^2 - 5x + 6$?", "Yes. At x = 1 it is 1 − 2 − 5 + 6 = 0.", undefined, after(cubic([1, -2, -5, 6], [-2, 1, 3], -3, 4))),
        idea("The factor theorem", r`(x-a)\ \text{is a factor} \iff f(a) = 0`, [r`For $x + a$ put $x = -a$.`, r`$x - 1$ is a factor when the coefficients add to 0.`, "A factor of both must be a zero of both."], cubic([1, -2, -5, 6], [-2, 1, 3], -3, 4)),
        q("a34e7ed9-371e-4958-8238-38c119c12acb", after(cubic([3, 4, 0, -7], [1], -2, 2)), { faster: r`At $x = 1$: $3 + 4 - 7 = 0$.` }),
        q("8bedf4f1-ced1-40f7-b7e8-6670b45ef4a5", after(parabola(1, -7, -44, { from: -6, to: 13 })), { trap: "x + 4 means put x = −4." }),
        q("8566f5a1-7dba-4379-b810-c86cb03c5666", after(cubic([1, -7, 14, -98], [7], 0, 8)), { faster: r`At $x = 7$: $6 \times 5 \times 3 = 90$.` }),
      ],
      build: [
        ask("Two factors", "$x - 1$ and $x - 4$ are factors of $x^2 - 5x + k$. Find k.", "4.", undefined, after(parabola(1, -5, 4, { from: 0, to: 5 }))),
        idea("Unknown coefficients", r`(x-\alpha)(x-\beta)\mid f \iff f(\alpha)=f(\beta)=0`, ["Factorise the given factor first.", "Put each root in.", "Solve the two equations."]),
        q("5e67da33-c3ec-4a9f-8fd0-48c4f5e82a62", after(cubic([4, 12, -1, -3], [-3, -0.5, 0.5], -3.5, 1.2)), { faster: r`Group: $4x^2(x+3) - (x+3)$, so both brackets divide it.` }),
        q("1783fbcf-f1cb-4b1a-b5dc-74c82e201123", after(factors(["x = 1: first is 0", "x = 1: second is 0"], [], 1)), { trap: "A factor of one is not a factor of both. Test both.", faster: "For x = 1 both sets of coefficients add to 0." }),
        q("a011c87d-3b71-4e07-ae52-0fa0b52f1790", after(cubic([1, 4, -11, -30], [-5, -2, 3], -6, 4)), { faster: "The zeros must add to −4. Only one option does." }),
      ],
      exam: [
        q("ef2d2e4c-965e-4652-8781-d19260389486", { faster: "Put x = −2 in each. Only the first gives 0." }),
        q("6600c93d-7adf-495f-929c-891696a24424", after(cubic([1, 0, -17, 0, 16], [-4, -1, 1, 4], -4.5, 4.5)), { faster: r`Roots 1 and 4 give $x^2 = 1, 16$. So $p = 17$, $q = 16$.` }),
        q("af5f295e-7193-499f-b623-11349e784cba", after(cubic([1, 4, 1, -6], [-3, -2, 1], -4, 2)), { trap: "x + 2 means put x = −2." }),
        q("c792ddf2-80b2-45d1-9948-459ee5b85e14", after(cubic([1, 0, -10, 0, 9], [-3, -1, 1, 3], -3.5, 3.5)), { trap: "p = −10 and q = 9, so p − q is −19." }),
        challenge("78fc7f67-b496-4176-b38c-7fceebead9c2", { faster: r`Put $x = 1$ and $x = -1$. Both give 0, so $a + c + e = b + d = 0$.` }),
      ],
      close: [
        wrong("The wrong sign", r`$x + 3$ is a factor, so $f(3) = 0$`, r`Put $x = -3$: $f(-3) = 0$.`, cubic([1, 3, 4, 12], [-3], -4, 2)),
        recap("Factor test: put the root in.", "x + a means put −a.", "Coefficients add to 0: x − 1 divides.", "Two factors give two equations."),
        ...homework("23e3edfa-3c1f-4224-a9db-2c0d3ca4fe22", "5093e854-7a5d-4d88-b729-c4cc76455a1f", "1d115e57-2506-4de8-bf28-e99a0e7c972a"),
      ],
    },
    {
      title: "Remainders and zeros",
      goal: "Find a remainder without long division.",
      recall: [
        ask("Divide numbers", "What is the remainder when 17 is divided by 5?", "2.", undefined, after(numbers(["5", "5", "5", "2"], (v) => v === "2"))),
        ask("Put it in", "What is $x^3 - 1$ at $x = 2$?", "7.", undefined, after(cubic([1, 0, 0, -1], [1], -1.5, 2.2))),
      ],
      basic: [
        ask("Remainder by x − 2", "$x^3 - 1$ divided by $x - 2$ leaves what?", "7, the value at x = 2.", undefined, after(cubic([1, 0, 0, -1], [1], -1.5, 2.2))),
        idea("The remainder theorem", r`f(x) \div (x-a):\ \text{remainder} = f(a)`, [r`By $x + a$ use $f(-a)$.`, r`By $ax - b$ use $f(\frac ba)$.`, "A given remainder is one equation."], cubic([1, 0, 0, -1], [1], -1.5, 2.2)),
        q("10f56c31-37bc-4135-932f-121326d3e266", { trap: "x + 3 means put x = −3, not 3.", faster: r`$-135 + 45 + 18 + 9 = -63$.` }),
        q("7c1ff856-838d-496d-9a1a-0dfb8f06133c", after(cubic([1, 3, 4, 12], [-3], -4, 2)), { faster: r`Put $x = -3$: $k - 12 = 0$.` }),
        q("e666ddf1-113e-44f2-b13c-d6c5e383f67b", { trap: "The remainder is −7, not 0.", faster: r`$f(-1) = k - 14 = -7$.` }),
      ],
      build: [
        ask("Two letters", "$x^2$ divided by $(x - 1)(x - 2)$ leaves $px + q$. Find it.", "3x − 2.", undefined, after(parabola(1, -3, 2, { from: 0, to: 3 }))),
        idea("Divide by two brackets", r`p\alpha+q = f(\alpha), \quad p\beta+q = f(\beta)`, ["The remainder is linear, px + q.", "Put each root of the divisor in.", r`For $x^2 + 1$ replace every $x^2$ by $-1$.`]),
        q("018e1347-300e-435b-a0c5-c3eb243233b5", { trap: "ax − b = 0 gives x = b/a, not a/b." }),
        q("36a227e7-bdc0-4812-921d-4c6d94a8c2d7", after(factors(["24", "−8", "−26", "+10", "= 0"])), { faster: "Put x = 2y: 24 − 8 − 26 + 10 = 0." }),
        q("7ee8216a-d440-4b74-a9db-1077a9a05b67", { faster: "3 − x gives 2 at x = 1 and 1 at x = 2. No other option does." }),
        q("e8a49262-e208-4778-941b-c2afa04b3808", { faster: r`$x^2 = -1$, so $x^6 = (-1)^3 = -1$.` }),
      ],
      exam: [
        q("7b6cb274-bd52-4854-a35f-d5aea2de8569", { faster: r`Put $x = \alpha$. Only the third option gives $f(\alpha)$.` }),
        q("4fed9ce6-1da4-402c-9244-cc7c340e6a81", { faster: r`It is $(1-x)(1-x^n)$, and $1 - x^n$ also has the factor $1 - x$.` }),
        q("b5576bd0-fdf6-416f-a020-f54ec5b680f5", after(cubic([1, 3, -6, -8], [-4, -1, 2], -5, 3)), { faster: r`$p(2) = 0$ gives $a = 8$. Then divide by $x - 2$.` }),
        challenge("40f465f1-0904-423e-9b50-45675578e9d9", { faster: r`It is $x^{4k}(1+x^2)(1+x^4)$, so both divide it.` }),
      ],
      close: [
        wrong("Remainder as a number", r`By a quadratic the remainder is a number`, "It is usually linear, like 3 − x.", cubic([1, 0, 0, -1], [1], -1.5, 2.2)),
        recap("By x − a the remainder is f(a).", "By x + a it is f(−a).", "By two brackets: a linear remainder.", "xⁿ − aⁿ always has the factor x − a."),
        ...homework("6dd02741-9c56-4edb-9201-6cb4f8c38a9c", "397d25fc-5f04-42a9-a73c-3f0913db0fde", "2f9d0aba-ca90-4413-8cb9-97ecc5eaeba5", "533d35bd-c79c-40f4-89e0-97bf2399d2d5"),
      ],
    },
    {
      title: "HCF of polynomials",
      goal: "Factorise, then take what is common at the lowest power.",
      recall: [
        ask("Numbers first", "What is the HCF of 12 and 18?", "6.", undefined, after(factors(["12 = 2×2×3", "18 = 2×3×3", "HCF = 2×3"], ["HCF = 2×3"], 1))),
        ask("Factorise", "Factorise $x^2 - 5x + 6$.", "(x − 2)(x − 3).", undefined, after(parabola(1, -5, 6, { from: 0, to: 5 }))),
      ],
      basic: [
        ask("Same factors", "HCF of $(x+1)^3$ and $(x+1)^2(x-1)$?", r`$(x+1)^2$.`, undefined, after(factors(["(x+1)³", "(x+1)²(x−1)", "HCF = (x+1)²"], ["HCF = (x+1)²"], 1))),
        idea("HCF", r`\text{HCF} = \text{common factors, lowest power}`, ["Factorise each one fully.", "Keep only what is in all of them.", "Test a root to check an option."], factors(["(x+1)³", "(x+1)²(x−1)", "HCF = (x+1)²"], ["HCF = (x+1)²"], 1)),
        q("fd786b80-dbfc-42b4-90b5-67f2f1a1d925", after(cubic([1, 0, -19, 30], [-5, 2, 3], -6, 4)), { faster: "x = 2 and x = 3 make both zero." }),
        q("388fc43e-4e14-40b7-8a08-6381a3f62e31", { faster: r`$x^8+x^4+1 = (x^4+x^2+1)(x^4-x^2+1)$.` }),
        q("59f85683-476e-45e6-a5e0-60d1b44352dd", after(factors(["x+1", "x+1", "x+1", "x−1", "x−1", "x−1"], ["x+1"], 3)), { trap: "Lowest power: both have (x + 1) three times." }),
      ],
      build: [
        ask("Test a root", "Do $x^2 - 4$ and $x^2 - 3x + 2$ share $x - 2$?", "Yes. Both are 0 at x = 2.", undefined, after(parabola(1, -3, 2, { from: 0, to: 4 }))),
        idea("A linear HCF", r`(x-k)\ \text{divides both} \Rightarrow f(k)=0,\ g(k)=0`, [r`For HCF $x + k$ put $x = -k$.`, "Two equations: subtract them.", "The HCF divides the LCM too."]),
        q("948c1055-947c-4f1f-bf2b-360f6ea569e5", after(factors(["x−y", "x−2y", "x+4y", "x+y", "x−2y", "x+2y"], ["x−2y"], 3)), { faster: "At x = 2y both are 0." }),
        q("723addad-8214-45d9-a582-c0b9c556a8e0", { faster: "At x = 5y all three are 0." }),
        q("54545b05-1dc9-4bc4-b188-dc204264f03d", after(parabola(1, 5, 6, { from: -6, to: 0 })), { trap: "x + k has root −k. Sign matters." }),
        q("b7a1f370-94c3-43d7-86d7-f0d33f5c0bb3", after(parabola(1, -1, -20, { from: -6, to: 7 })), { faster: "Put x = 5 in both to get p and q." }),
      ],
      exam: [
        q("caa90c4c-66cf-42a5-a752-eaf19e16c41a", { trap: r`The first is $(a^2+a+1)^2$, so the HCF can have a square.` }),
        q("39cf0be4-78e0-4540-893c-39b765faa1a5", { trap: "Do not stop at x² + y². (x − y) is common too." }),
        q("d566b14a-577e-4743-9728-06a58f8b470e", after(parabola(1, 1, -2, { from: -3, to: 2 })), { faster: "x − 1 must divide g and x + 2 must divide f." }),
        challenge("3729d83b-3848-4d86-a343-96c35d2e7ec8", { faster: "At x + y = 1 both are 0." }),
      ],
      close: [
        wrong("Highest power", r`HCF of $(x+1)^3$ and $(x+1)^2$ is $(x+1)^3$`, r`HCF takes the lowest power: $(x+1)^2$.`, factors(["(x+1)³", "(x+1)²", "HCF = (x+1)²"], ["HCF = (x+1)²"], 1)),
        recap("Factorise first.", "HCF: common, lowest power.", "A root of the HCF zeroes both.", "Check options by one value."),
        ...homework("4a292d5d-8e64-4863-b086-b5b3904116c9", "479b640d-cc90-4e50-8daa-5f6a7d331639", "c7f53e79-55cc-4f7e-8f4d-536855a625ee"),
      ],
    },
    {
      title: "LCM and factorising",
      goal: "Build the LCM, and use HCF × LCM = product.",
      recall: [
        ask("Numbers", "LCM of 12 and 18?", "36.", undefined, after(factors(["2", "2", "3", "3"], [], 4))),
        ask("Product", "For 12 and 18, what is HCF × LCM?", "6 × 36 = 216 = 12 × 18.", undefined, after(factors(["6", "× 36", "= 216"], [], 3))),
      ],
      basic: [
        ask("Every factor", "LCM of $(x+1)^2(x+2)$ and $(x+1)(x+3)$?", r`$(x+1)^2(x+2)(x+3)$.`, undefined, after(factors(["(x+1)²(x+2)", "(x+1)(x+3)", "LCM = (x+1)²(x+2)(x+3)"], ["LCM = (x+1)²(x+2)(x+3)"], 1))),
        idea("LCM and HCF", r`p \cdot q = \text{HCF} \times \text{LCM}`, ["LCM: every factor, highest power.", "True for two polynomials only.", "So q = HCF × LCM ÷ p."], factors(["x+1", "x+1", "x+2", "x+3"], [], 4)),
        q("4e875dde-ff9c-4464-adfe-cd36708b4515", after(factors(["(x+1)³", "(x+4)", "(x²+x+1)"], [], 3)), { trap: "Take (x + 1) three times, not once or twice." }),
        q("6dcc87b3-b1ec-43b5-a8c2-38ed20f6ad97", { trap: "The x in x(x + 2)² must be in the LCM too." }),
        q("f828d370-d1ed-4862-adcc-adf920311140", { faster: r`$x^6 - y^6 = (x^3+y^3)(x^3-y^3)$, and it holds the first one.` }),
        q("ebb22d5d-4856-4cc9-8cd9-d4a9ad31e792", after(factors(["p²", "× LCM", "= (x+y+z)p³"], [], 3)), { faster: r`LCM = $(x+y+z)p^3 \div p^2$.` }),
      ],
      build: [
        ask("Missing one", "HCF is $x+1$, LCM is $(x+1)(x+2)(x+3)$, one is $(x+1)(x+2)$. The other?", "(x + 1)(x + 3).", undefined, after(factors(["x+1", "x+2", "x+1", "x+3"], ["x+1"], 2))),
        q("9ccd3b7b-d61b-4415-8377-dcfddd071db4", after(factors(["x+3", "x−7", "x−5"], ["x+3"], 3)), { faster: "Other = HCF × LCM ÷ given one." }),
        q("b15ab513-fdce-414b-bca0-f7ed4321e5a5", { faster: r`At $x = 1$ the other must be $4 \times 24 \div 12 = 8$.` }),
        q("9c28efce-d384-4a44-886c-cb51923a02af", { trap: r`$q$ is $(x^2-x+1)^2$, so that factor comes twice.` }),
        q("38c3ca7d-d16e-4cf0-afaf-4fdd5ac05360", { trap: "The powers of x and y go to the highest: x³y²." }),
      ],
      exam: [
        idea("Pair the brackets", r`x(x+5)\cdot(x+2)(x+3) = t(t+6),\ \ t = x^2+5x`, ["Pair so the middle terms match.", "Put t for the common part.", "Factorise, then go back."], areaGrid([[3, "x"], [3, "3"]], [[3, "x"], [2, "2"]], [["x²", "3x"], ["2x", "6"]])),
        q("2235a436-dcc9-4c70-a341-5d9ebb37bf6b", { faster: "At x = 0 the value is −72. Only the third option gives −72." }),
        q("9c423c5a-87f3-4b97-a0b0-8f13bd777e1a", { faster: r`At $x = 1$, $k^2 = 1$. Only the first option gives $\pm 1$.` }),
        challenge("c1503b2f-0d0b-4371-91bf-f1df1ad7fd39", { faster: "The cubic is (x − 1)(x + k)². So the other is HCF × LCM ÷ cubic = (x + k)(x − 6)." }),
      ],
      close: [
        wrong("Three polynomials", r`$p\,q\,r = \text{HCF} \times \text{LCM}$`, "That is true for two polynomials only.", factors(["p", "q", "HCF", "LCM"], [], 4)),
        recap("LCM: all factors, highest power.", "HCF × LCM = product of two.", "Pair brackets to factorise.", "A value of x tests options fast."),
        ...homework("9b66cce3-c4e7-46f3-80d1-c0d407898983", "25aae3de-06c1-40c7-8842-08667ea67d14", "a52b2574-3022-486f-a9df-4ca0982d591c", "1049039f-339c-4e13-abb8-f82b76e51311"),
      ],
    },
  ],
);
