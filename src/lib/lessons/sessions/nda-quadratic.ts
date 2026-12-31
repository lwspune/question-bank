import { parabola, polyCurve } from "../algebraFigures";
import { graph, type Graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** The curve of ax² + bx + c: a dot wherever it meets the number line. */
const curve = (a: number, b: number, c: number, from: number, to: number) => parabola(a, b, c, { from, to });
const roots = (a: number, b: number, c: number, from: number, to: number) => after(curve(a, b, c, from, to));
const plot = (alt: string, from: number, to: number, low: number, high: number, curves: Graph["curves"], more: Partial<Graph> = {}) => graph(alt, { from, to, low, high, curves, ...more });

/** NDA Quadratic Equations. From the past questions, most asked types first. */
export const NDA_QUADRATIC = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Quadratic Equations", slug: "nda-quadratic" },
  [
    {
      title: "Nature of the roots",
      goal: "Tell if roots are real, equal or complex, and where they lie.",
      recall: [
        ask("Solve it", "Solve $x^2 - 6x + 9 = 0$.", "x = 3, twice.", undefined, roots(1, -6, 9, 0, 6)),
        ask("One real root?", "Does $x^2 + 4 = 0$ have a real root?", "No. A square is never −4.", undefined, after(curve(1, 0, 4, -3, 3))),
      ],
      basic: [
        ask("How often", "How many times does $y = x^2 - 2x + 3$ meet the number line?", "Never: (x − 1)² + 2 is at least 2.", undefined, after(curve(1, -2, 3, -2, 4))),
        idea("The discriminant", r`D = b^2 - 4ac`, ["D > 0: two different real roots.", "D = 0: two equal real roots.", "D < 0: two complex roots, the curve misses the line."], curve(1, -2, -3, -2, 4)),
        q("e519586a-bef7-4eb2-9632-10ffd4cec432", after(curve(1, 2, 1, -4, 2)), { trap: "Equal roots are real too, so k = 1 is allowed.", faster: "k = 1 gives (x + 1)² = 0, real roots. Only k ≤ 1 contains 1." }),
        q("6b0dc19d-28b0-48ba-91fa-d247e53e18f0", after(curve(1, 3, 2, -4, 1)), { faster: "m = 3 gives D = 1, real. Only m² ≥ 8 contains m² = 9." }),
        q("e0c5ceae-db2a-43c5-aaa6-f11703d5e171", after(curve(1, -4, 4, 0, 4)), { trap: "The constant is −log P, so D = 16 + 4 log P.", faster: "The least P is where the roots are equal: D = 0." }),
      ],
      build: [
        ask("Signs", "Both roots of $x^2 + 5x + 6 = 0$: positive or negative?", "Negative: −2 and −3.", undefined, roots(1, 5, 6, -5, 0)),
        idea("Signs of the roots", r`\alpha+\beta = -\tfrac ba,\quad \alpha\beta = \tfrac ca`, ["Product above 0: the two roots have the same sign.", "Then the sum tells which sign.", "Product below 0: one root of each sign."], curve(1, -1, -6, -3, 4)),
        q("73d8a748-a9ac-4458-99f4-6a9685abdbd1", after(curve(1, 3, 2, -4, 1)), { faster: "Try x² + 3x + 2 = 0: roots −1 and −2.", trap: "All of p, q, r positive: no positive x can give 0." }),
        q("161804c7-dd15-4176-9856-91e016e8a073", after(curve(1, -4, 6, -1, 5)), { trap: "Missing the x-axis is not 'cannot say': it means D < 0." }),
        q("95a7ebd7-e0e5-42a9-8361-6d2410fca532", after(curve(4, -12, 8, 0, 3)), { trap: "D is 16[(p − q)² + r²]: a sum of squares is never negative." }),
        q("cce0721e-fc39-4166-bba4-f53af1de9e8a", after(curve(3, -18, 35, 0, 6)), { trap: "Squares add to 0 only if each is 0. x cannot be 1, 3 and 5 at once." }),
      ],
      exam: [
        q("e9794f9e-e51e-43e0-9d05-17755ab39d67", after(curve(1, -4, 3, -0.5, 4.5)), { trap: "k = 4 gives the equal roots 2, 2. Count it.", faster: "k = x(4 − x). For real roots in (0, 5), k is above 0 and at most 4." }),
        q("1f747c2a-304e-4504-a794-a2952b563f4c", after(curve(3, -5, 1, -0.5, 2.5)), { faster: "f(0) f(1) = p(p − 2) is below 0 only between 0 and 2." }),
        challenge("9982905e-9f4b-4b5b-a5a1-e2a657479db0", { faster: "Take a = b = c = 1: x² + x + 1 = 0 has roots ω, ω². All three hold." }),
      ],
      close: [
        wrong("Real does not mean different", "Real roots: D > 0.", "Real roots: D ≥ 0. Equal roots count.", curve(1, -2, 1, -1, 3)),
        recap("D = b² − 4ac decides the nature.", "Real roots means D ≥ 0.", "Product and sum give the signs.", "Try one easy value in the options."),
        ...homework("2e4c835e-0c3a-4e10-96d4-8f33997c0266", "c9cfc374-a984-4809-a461-b044d8532f2a", "48e7c38f-adf3-4616-acc3-03285511c111", "4cbd66ba-2c35-40a8-b456-80efe894757e", "b763bb99-7f0e-4752-b7f9-365400f600ac", "e8f3d0c4-265c-4871-a8bd-24d6e38e4b4a"),
      ],
    },
    {
      title: "Sum and product of the roots",
      goal: "Answer questions on roots without solving the equation.",
      recall: [
        ask("Read them", "Sum and product of the roots of $x^2 - 7x + 10 = 0$?", "7 and 10.", undefined, roots(1, -7, 10, 0, 7)),
        ask("A square", "$a + b = 5$, $ab = 6$. Find $a^2 + b^2$.", "25 − 12 = 13.", undefined, roots(1, -5, 6, 0, 5)),
      ],
      basic: [
        ask("Build it", "Write the equation with roots 2 and 5.", r`$x^2 - 7x + 10 = 0$.`, undefined, roots(1, -7, 10, 0, 7)),
        idea("Roots and coefficients", r`x^2 - Sx + P = 0`, ["S is the sum of the roots, P the product.", r`$\alpha^2+\beta^2 = S^2 - 2P$.`, r`$\alpha^3+\beta^3 = S^3 - 3PS$.`], curve(1, -6, 8, 0, 6)),
        q("6f26711b-27af-473d-b5b9-dfb8150c4b83", after(curve(5, 26, 5, -6, 1)), { trap: "Reciprocal roots: product 1. Not sum 0." }),
        q("152ebac8-3f65-4fff-826e-a0e03f11cc67", after(curve(1, -30, 221, 10, 20)), { faster: "221 = 13 × 17 and 13 + 17 = 30. Add the two cubes." }),
        q("ad4c26c3-aeba-49ce-b9f9-209abc71b77e", { faster: "New sum −8/3 leaves only the two options with 3x² + 8x. New product 16/3 picks one." }),
      ],
      build: [
        ask("Gap", "Roots 9 and 4. What is the difference, and its square?", "5 and 25.", undefined, roots(1, -13, 36, 2, 11)),
        idea("Difference of the roots", r`(\alpha-\beta)^2 = S^2 - 4P`, ["The same as D ÷ a².", "A given gap turns into one equation.", "Then check the options."], curve(1, -15, 56, 5, 10)),
        q("1fbfab66-478b-4abf-bd40-6e6e7c02b801", after(curve(4, 0, -1, -1.2, 1.2)), { faster: "k = −1/5 gives 4x² − 1 = 0: roots ±1/2, gap 1." }),
        q("77926910-7f17-4aed-ac8c-581c7fba79f6", after(curve(1, -6, 6, 0, 6)), { faster: "Gap squared is k² − 4k. Only k = 6 gives 12." }),
        q("b3c82565-0ca3-4ac1-a18b-7359ac97277e", { faster: "Take roots 1, 1: p = −2, q = 1. Then m + n = −1. Only −3pq gives −1." }),
      ],
      exam: [
        q("2a5fee00-e618-4a04-a5d4-d478926df2c8", { trap: "p² + q² is S² − 2P, not S²." }),
        q("dca6297c-fb31-41fb-beab-a782a5a59d23", { trap: "Equal size, opposite sign needs sum 0 AND product below 0." }),
        q("f8491cd6-b9ea-4292-aa7a-ed331c39c835", { faster: "Try a = 1, b = 0, c = 2: only the first option gives x² − x = 0." }),
        challenge("3ef5ded4-948a-448b-b190-9d57772b6ab8", { faster: "Take p = 0, q = 4: roots ±2, and the sum is 9/12 + 1/4 = 1." }),
      ],
      close: [
        wrong("Forgetting the −2P", r`$\alpha^2+\beta^2 = (\alpha+\beta)^2$`, r`$\alpha^2+\beta^2 = (\alpha+\beta)^2 - 2\alpha\beta$.`, curve(1, -5, 6, 0, 5)),
        recap("Sum −b/a, product c/a.", "Squares: S² − 2P. Cubes: S³ − 3PS.", "Gap squared: S² − 4P.", "Test letters with small numbers."),
        ...homework("9f41517b-6d4b-4264-841a-cc52af6e1f35", "5e5715b7-41ef-4def-885e-55322e69d8c5", "d0f4cc14-cc1f-486e-b99c-836e0ca5e92b", "201ee26a-8327-4f49-99dc-9d26139343d8", "95079d62-efcb-4dea-8eb3-3a0590a6880c", "c17aae4f-8cf1-4131-8a10-1fc5aa699003"),
      ],
    },
    {
      title: "Roots you can see",
      goal: "Spot x = 1, cube roots of unity and roots in a ratio.",
      recall: [
        ask("Put 1", "What is $5x^2 - 7x + 2$ at $x = 1$?", "0, so 1 is a root.", undefined, roots(5, -7, 2, 0, 2)),
        ask("Cube roots", r`$x^2 + x + 1 = 0$. What is $x^3$?`, "1, as (x − 1)(x² + x + 1) = x³ − 1.", undefined, after(curve(1, 1, 1, -3, 2))),
      ],
      basic: [
        ask("Two roots", "Coefficients of $2x^2 - 5x + 3$ add to 0. Find both roots.", "1 and 3/2.", undefined, after(parabola(2, -5, 3, { from: 0, to: 2.5, says: ["1", "3/2"] }))),
        idea("Coefficients add to zero", r`a+b+c=0 \Rightarrow x = 1,\ \tfrac ca`, ["One root is 1.", "The other is the product, c/a.", "Equal roots then means c = a."], curve(5, -7, 2, 0, 2)),
        q("c950779c-6801-4568-988a-d0304b9194a8", roots(1, -3, 2, 0, 3), { faster: "p = 3, q = 1, r = 0 gives x² − 3x + 2 = 0: only 2 and 1 fit." }),
        q("0b7ec804-01a9-4ea4-be5a-65c437ff3584", after(curve(1, -2, 1, -1, 3)), { trap: "Equal roots: the other root is 1 too, so the product is 1." }),
        q("e8061d69-1d9d-4e80-9b86-e725572ee29c", after(curve(1, -2, 1, -1, 3)), { faster: "Same shape: put a², b², c² for a, b, c. HP again.", trap: "The answer is about a², b², c², not a, b, c." }),
      ],
      build: [
        ask("Next power", r`$\omega^3 = 1$. What is $\omega^{7}$?`, r`$\omega$.`),
        idea("Cube roots of unity", r`x^2+x+1=0:\ x = \omega,\ \omega^2`, [r`$\omega^3 = 1$, so reduce powers by 3.`, r`$1 + \omega + \omega^2 = 0$.`, r`Also from $x(x+1)+1 = 0$.`], curve(1, 1, 1, -3, 2)),
        q("0b373f1b-bac1-47e3-9632-b730be7e4f20", { trap: "The other root of x² + x + 1 = 0 is k², not −k." }),
        q("6a9b7d5f-826e-4c37-9060-139b8e6dff37", { faster: "Powers 199, 200, 201 leave 1, 2, 0: that is ω + ω² + 1 = 0." }),
        q("59dc0328-738f-4233-a62d-7755c5f71ae8", after(plot("A case that fits: n = 3 and m = 1.5, with p = −3.5.", 0, 4, -2, 4, [{ f: (x) => x * x - 3.5 * x + 1.5 }, { f: (x) => x * x - 3.5 * x + 3, dashed: true }], { dots: [[3, 0, "n"], [1.5, 0, "m"]] })), { trap: "Subtract the two equations. Adding them does not help." }),
      ],
      exam: [
        q("7bfb0aa7-0e2f-4ab3-9ec3-1e953433a2f5", after(curve(1, -3, 2, -1, 5)), { faster: "Try x² − 3x + 2 and x² − 6x + 8: D is 1 and 4, only b²/q² gives 1/4." }),
        q("25d219a4-100c-44dc-b8eb-f5d7741ba272", { trap: "In NDA practice, 30 in 100 chose None. Do not forget ω and ω²." }),
        q("04009a70-b539-4eb2-900e-7d8107d943b1", { trap: "αβ = 1 with α + β = −1 gives complex roots. They count too." }),
        challenge("99a7ced0-9e7d-48c3-9e18-eb231d74f8d2", { faster: "Integer coefficients: the factors are (x² − 2)(x² − 3)." }),
      ],
      close: [
        wrong("Only real roots counted", "Count only the equations with real roots.", "A quadratic with complex roots is still a quadratic. Count it.", curve(1, 1, 1, -3, 2)),
        recap("a + b + c = 0: roots 1 and c/a.", "x² + x + 1 = 0: roots ω, ω².", "Common root work: subtract.", "Same ratio: try small equations."),
        ...homework("f2b6b888-8586-45d4-b97f-8f0fc428edf9", "7a05d3af-f56f-430b-bbe4-ddee560bd328", "ee6a2093-d8a3-4801-985c-faa200bbefe8", "3bff1ae0-2bc4-4be3-bcae-6fcdaa5f38bd", "105894fc-e1ba-471d-8a72-b86ecc3a00c1", "8524bc72-0af6-4875-9881-a1dab18fa421"),
      ],
    },
    {
      title: "Hidden quadratics, greatest and least",
      goal: "Solve equations in |x| or x², and find the highest or lowest value.",
      recall: [
        ask("Size", "Which $x$ have $|x| = 2$?", "2 and −2.", undefined, after(plot("The graph of |x| meets the height 2 at x = −2 and x = 2.", -4, 4, 0, 4, [{ f: (x) => Math.abs(x) }], { level: [2] }))),
        ask("Factorise", "Solve $u^2 - 5u + 4 = 0$.", "u = 1 or 4.", undefined, roots(1, -5, 4, 0, 5)),
      ],
      basic: [
        ask("Four roots", r`How many real $x$ solve $|x|^2 - 3|x| + 2 = 0$?`, "Four: ±1 and ±2.", undefined, after(plot("The curve |x|² − 3|x| + 2 crosses the number line four times.", -3, 3, -1, 4, [{ f: (x) => x * x - 3 * Math.abs(x) + 2 }]))),
        idea("Put u = |x|", r`u = |x|,\ u \ge 0`, [r`$|x|^2 = x^2 = |x^2|$.`, "Solve for u, then keep only u ≥ 0.", "Each u above 0 gives two values of x."], plot("The curve |x|² − |x| − 2 is the same on both sides.", -4, 4, -3, 5, [{ f: (x) => x * x - Math.abs(x) - 2 }])),
        q("93bc03e2-b3d8-4443-ba07-32506193ecb1", after(plot("The curve x² + 9|x| + 20 stays above 0.", -3, 3, 0, 60, [{ f: (x) => x * x + 9 * Math.abs(x) + 20 }])), { trap: "u = −4 and −5 are not sizes, so they give no x.", faster: "Every term is 0 or more, so the left side is at least 20." }),
        q("fd387e4e-6b1f-4695-9ebe-dac22b672b5c", after(plot("The curve x² + |x| − 6 meets the number line at −2 and 2.", -4, 4, -7, 8, [{ f: (x) => x * x + Math.abs(x) - 6 }], { dots: [[-2, 0, "−2"], [2, 0, "2"]] })), { trap: "In NDA practice, 31 in 100 chose one real number. u = 2 gives x = ±2." }),
        q("acbaf37c-bdcd-4724-9f8f-d078eb591fc1", after(plot("The curve |1 − x| + x² meets the height 5 twice.", -3, 3, 0, 8, [{ f: (x) => Math.abs(1 - x) + x * x }], { level: [5] })), { trap: "Check each root lies in its own case." }),
        q("6a45f39e-fab7-4198-a92f-fd236407939f", after(plot("The curve |x² − x − 6| and the line x + 2 meet three times.", -3, 5, 0, 8, [{ f: (x) => Math.abs(x * x - x - 6) }, { f: (x) => x + 2 }], { dots: [[-2, 0, "−2"], [2, 4, "2"], [4, 6, "4"]] })), { faster: "x = 0 and x = 1 both fail. Only −2, 2, 4 is left." }),
      ],
      build: [
        ask("Hidden", r`What is $u$ in $x^4 - 5x^2 + 4 = 0$?`, r`$u = x^2$.`, undefined, after(polyCurve([1, 0, -5, 0, 4], [-2, -1, 1, 2], { from: -2.3, to: 2.3 }))),
        idea("Name the block", r`u = x^2,\ x^4,\ \sqrt{x}`, ["Turn it into a quadratic in u.", "x², x⁴ and √x are never negative.", "A squared root can add a false answer: check it."], polyCurve([1, 0, -5, 0, 4], [-2, -1, 1, 2], { from: -2.3, to: 2.3 })),
        q("62a6672d-1ca7-493e-8f55-528a3575b97c", after(polyCurve([1, 0, -10, 0, 9], [-3, -1, 1, 3], { from: -3.3, to: 3.3 })), { trap: "Add the sizes of the roots. The plain sum would be 0." }),
        q("260d63d0-72ef-4ed9-a58d-958f84d4c2f4", after(plot("5√x and x + 4 meet at x = 1 and x = 16.", 0, 18, 0, 24, [{ f: (x) => 5 * Math.sqrt(x) }, { f: (x) => x + 4 }], { dots: [[1, 5, "1"], [16, 20, "16"]] })), { trap: "Every term of √x + x + 1 is 0 or more, so it is never 0." }),
      ],
      exam: [
        q("9ce30270-c0a8-455b-bb9f-7681d2bcb640", after(curve(1, 2, 4, -4, 2)), { faster: "k = 2: x² + 2x + 4 is least at −1, value 3. Only 3k²/4 gives 3." }),
        q("3b9c02e1-10d7-4bf7-a844-f460f8bb6ccc", after(curve(-1, -1, 2, -3, 2)), { trap: "x² has a minus sign, so the value is a greatest one." }),
        q("4d1382ef-4e1e-4494-bd83-fb8887da4bb2", { trap: "The question asks for all roots, so the complex pair counts too.", faster: "Only x⁴ and x³ are needed: 2x⁴ − 24x³. So the sum is 24 ÷ 2 = 12." }),
        challenge("8595139a-0813-4aaa-a26d-a18af51126d2", { faster: "At k = ±3 the gap equals √5, so ±3 is out. 0 is out too." }),
      ],
      close: [
        wrong("Keeping a negative u", r`$u = |x|$: keep $u = -3$ as well.`, r`A size is never negative. Reject $u = -3$.`, plot("The graph of |x| never goes below the number line.", -4, 4, -1, 4, [{ f: (x) => Math.abs(x) }])),
        recap("Name the block u, solve, then go back to x.", "|x| and √x are never negative.", "Least value of x² + bx + c is at x = −b/2.", "Minus before x²: greatest value."),
        ...homework("9c82ebd5-b524-4a3c-97cb-337b2d88d51b", "6190dcb3-d82e-46d3-b921-46864327b4c3", "a52a52bb-5f12-4a79-9d08-7f429e2beecd", "bb42454d-28c4-4fa2-8ff6-00ac08864c66", "af8d3238-96cb-4cf2-8e35-32ebdd83d697", "01ec3259-7d26-4ce2-9aa8-ebcb6c627d69"),
      ],
    },
  ],
);
