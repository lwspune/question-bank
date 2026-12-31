import { parabola } from "../algebraFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** The curve of ax² + bx + c from one value of x to another: it meets the line at the roots. */
const curve = (a: number, b: number, c: number, from: number, to: number) => parabola(a, b, c, { from, to });
const roots = (a: number, b: number, c: number, from: number, to: number) => after(curve(a, b, c, from, to));

/** CDS Quadratic Equations. From /notes/cds-maths/quadratic-equations and the past questions. */
export const CDS_QUADRATIC = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Quadratic Equations", slug: "cds-quadratic" },
  [
    {
      title: "Solving and forming",
      goal: "Find the roots, and write an equation from its roots.",
      recall: [
        ask("Factorise", "Solve $x^2 - 5x + 6 = 0$.", "x = 2 or 3.", undefined, roots(1, -5, 6, 0, 5)),
        ask("Sign check", "Two numbers have sum 7 and product 12. What are they?", "3 and 4.", undefined, roots(1, -7, 12, 0, 7)),
      ],
      basic: [
        ask("From the roots", "Write an equation whose roots are 2 and 5.", r`$x^2 - 7x + 10 = 0$.`, undefined, roots(1, -7, 10, 0, 7)),
        idea("Roots and coefficients", r`x^2 - (\alpha+\beta)x + \alpha\beta = 0`, [r`Sum $= -\frac ba$, product $= \frac ca$.`, "The x term is MINUS the sum.", "Any multiple of the equation has the same roots."], curve(1, -5, 6, 0, 5)),
        q("0ec58193-1923-41dc-9d56-b859ebe6d1fe", roots(1, -2, -100, -14, 16), { trap: "Sum 2 gives −2x, not +2x." }),
        q("63b8af09-2a0b-4b79-8954-ed5c9eaf6d73", roots(1, -4, 4, 0, 4), { faster: r`$x^2 - sx + s = 0$ has sum s and product s for every s.` }),
        q("1ef885a5-6c8f-4621-b3cc-30f98db6ad8b", roots(1, -7, 6, 0, 8), { faster: "Aman's sum 7 is right. Alok's product 6 is right." }),
      ],
      build: [
        ask("Numbers add to zero", "What happens at $x = 1$ in $5x^2 - 7x + 2 = 0$?", "5 − 7 + 2 = 0, so 1 is a root.", undefined, roots(5, -7, 2, 0, 2)),
        idea("Coefficients add to zero", r`a+b+c=0 \Rightarrow x = 1,\ \tfrac ca`, [r`If $a - b + c = 0$, a root is $-1$.`, "The other root comes from the product."], curve(5, -7, 2, 0, 2)),
        q("3bc6cbb2-6089-479e-8c32-3c5f74987741", roots(1, -3, 2, 0, 3), { faster: "Put x = 1: it gives a + b + c = 0. So the roots are 1 and c/a." }),
        q("72856a0c-f8fe-404a-be2d-143c5381b1a0", roots(1.5, -2.5, 1, 0, 2), { trap: "The product is 2b over (a − b). Do not lose the 2.", faster: "x = 1 fits, so the other root is the product." }),
        q("71d36887-7e63-4aac-85e2-f28979ac2807", roots(6, -6, 0, -1, 2), { faster: "x = 1 fits. The product gives the other root." }),
      ],
      exam: [
        q("ab925a46-ce2b-4559-aaf8-1519ac7f327a", roots(1, 3, -70, -12, 9), { faster: r`Numbers near $\sqrt{294/4} \approx 8.6$: 7, 8, 9, 10.` }),
        q("bf2d2a0c-1718-433e-9748-39b59d0aac7b", roots(7, -34, -48, -2, 8), { faster: r`Sum 14 means 6 and 8: $\frac16 + \frac18 = \frac7{24}$.` }),
        q("8bb94127-7577-439e-bd9b-5ac4bffcc808", roots(1, 2, -80, -12, 10), { trap: "Price per metre goes DOWN when the cloth is longer.", faster: r`Try 8 m: $1250 - 1000 = 250$.` }),
        challenge("0d3c4f64-9604-4f92-b04e-47ca7d277e11", { faster: "x is about 1.37, so y is about 2.55. Only the first option is near 0." }),
      ],
      close: [
        wrong("The sign of the sum", r`Roots 2 and 3: $x^2 + 5x + 6 = 0$`, r`$x^2 - 5x + 6 = 0$. The x term is minus the sum.`, curve(1, -5, 6, 0, 5)),
        recap("Sum is −b/a, product is c/a.", "Numbers add to 0: x = 1 is a root.", "A constant mistake keeps the sum right.", "Check word problems with the options."),
        ...homework("0db28679-8cdd-4a1d-a4c4-4a46e68ad1c7", "12ee9ec1-090f-401b-843b-97dc55a6eebf", "738352d5-4c84-4781-bd50-3e417bc4c389", "8aeda5e1-a300-47c8-81c3-03c9880aae89", "8051c25f-4e0b-40cc-92a3-fee4ecb65d17"),
      ],
    },
    {
      title: "Sum and product in use",
      goal: "Find squares, cubes and reciprocals of the roots without solving.",
      recall: [
        ask("Read them", "For $x^2 - 7x + 10 = 0$, what are the sum and product?", "7 and 10.", undefined, roots(1, -7, 10, 0, 7)),
        ask("A square trick", "$a + b = 5$, $ab = 6$. What is $a^2 + b^2$?", "25 − 12 = 13.", undefined, roots(1, -5, 6, 0, 5)),
      ],
      basic: [
        ask("Without solving", "$x^2 - 6x + 4 = 0$. Find $\\alpha^2 + \\beta^2$.", "36 − 8 = 28.", undefined, roots(1, -6, 4, 0, 6)),
        idea("Squares and reciprocals", r`\alpha^2+\beta^2 = S^2 - 2P`, [r`$\frac1\alpha + \frac1\beta = \frac SP$.`, r`$(\alpha+1)(\beta+1) = P + S + 1$.`, r`$\alpha^3 + \beta^3 = S^3 - 3PS$.`], curve(1, -6, 4, 0, 6)),
        q("6460b5b5-7ea5-4968-bad6-9be84dc68190", roots(1, -3, 2, 0, 3), { faster: "Try roots 1 and 2: p = −3, q = 2, value 5. Only the first gives 5." }),
        q("5cca139b-3993-42d7-a481-a8df3a3556c3", roots(1, -14, 48, 4, 10), { faster: r`$S^2 - 2P = 196 - 2k = 100$.` }),
        q("206c360a-aa6c-4609-82ff-f76b59f5e098", roots(4, -16, 15, 0, 4), { trap: "Find a first from the given root 3/2." }),
        q("eb38531a-793d-4d2c-9780-e0b406621fb1", roots(1, -7, 1, -1, 8), { trap: r`Square twice: first 47, then $47^2 - 2$.` }),
      ],
      build: [
        ask("Roots are the letters", "$x^2 + px + q = 0$ has roots $p$ and $q$. Write sum and product.", r`$p + q = -p$ and $pq = q$.`, undefined, roots(1, 1, -2, -3, 2)),
        idea("Letters as roots", r`p+q=-p,\quad pq=q`, ["pq = q gives p = 1 only when q is not 0.", "Then p = 1 and q = −2.", "If q = 0, p = 0 too."], curve(1, 1, -2, -3, 2)),
        q("0885c413-c3bf-4221-92eb-27c6f4165272", roots(1, 1, -2, -3, 2), { trap: "Do not cancel q when q may be 0." }),
        q("11fe175c-e985-4937-96f4-5618bccf27aa", roots(1, 1, -2, -3, 2), { faster: "1 and −2 fit: x² + x − 2 has these roots." }),
        q("7f842878-f57a-41ac-8f97-090186207a72", roots(1, 1, -2, -3, 2), { trap: "p and q are not 0, so only p = 1, q = −2 is left." }),
      ],
      exam: [
        q("c6e8ed7f-7b3c-42ea-b5ee-017c4da66213", roots(1, -3, 2, 0, 3), { faster: r`Try $x^2 - 3x + 2$: value $-\frac32 = \frac{b}{ac}$.` }),
        q("ea694306-bfd7-4188-a75a-4be0cf0c4fc3", after(curve(1, -2, 2, 0, 2)), { trap: "S = sin²θ lies from 0 to 1. Look only there.", faster: r`$S^2 - 2P = (1 - s)^2 + 1$, where $s = \sin^2\theta$.` }),
        challenge("313b98a9-2583-4eb9-ad11-4fe37609af02", { faster: r`Put $n = 1$: $2(\alpha^3+\beta^3) = -2$. Only $-(n^3+1)$ gives $-2$.` }),
      ],
      close: [
        wrong("Forgetting the −2P", r`$\alpha^2+\beta^2 = (\alpha+\beta)^2$`, r`$\alpha^2+\beta^2 = (\alpha+\beta)^2 - 2\alpha\beta$.`, curve(1, -5, 6, 0, 5)),
        recap("Squares: S² − 2P.", "Cubes: S³ − 3PS.", "Reciprocals: S ÷ P.", "Never cancel a letter that may be 0."),
        ...homework("2e1dca6b-1234-4ee1-8ae2-8c6df3024f17", "a18f6a8d-0d68-41cf-a516-dcb2adf8bc3b", "c80dbc2d-11e9-4b59-a591-b0638c8b22fb", "f24e0de8-f521-4e27-8780-be9e7ff25124"),
      ],
    },
    {
      title: "Gap, ratio and common roots",
      goal: "Use the difference of roots, a ratio, or a root two equations share.",
      recall: [
        ask("Gap", "Roots 9 and 4. What is the difference, and its square?", "5 and 25.", undefined, roots(1, -13, 36, 2, 11)),
        ask("Both equations", "Is 2 a root of $x^2 - 5x + 6 = 0$ and of $x^2 - 3x + 2 = 0$?", "Yes, both become 0.", undefined, roots(1, -3, 2, 0, 4)),
      ],
      basic: [
        ask("Sum and gap", "Two roots add to 15 and differ by 1. What are they?", "8 and 7.", undefined, roots(1, -15, 56, 4, 11)),
        idea("Difference of roots", r`(\alpha-\beta)^2 = S^2 - 4P`, ["Gap d gives b² − 4ac = a²d².", "Put every term on one side first.", "A square gives ±."], curve(1, -15, 56, 4, 11)),
        q("33c115fb-70c9-4bcb-9207-91c86f206340", roots(1, -15, 56, 4, 11), { faster: "p − q = 1 and p + q = 15: 8 and 7, product 56." }),
        q("0d97f28d-fbf6-40a7-affc-142fc0128c9a", after(curve(1, -5, 0, -1, 6)), { trap: "The constant term is c − 5, not c." }),
        q("3728539f-f89d-45fe-865c-9da745acb285", roots(1, 2, -15, -7, 5), { faster: "3 and −5 have product −15 and differ by 8." }),
        q("01ca51e4-962e-41f2-95db-db76ee8adee8", roots(2, -40 / 3, 128 / 9, 0, 6), { trap: "The roots are 2p and p/2, so the gap is 3p/2.", faster: "3p/2 = 4, so p = 8/3." }),
      ],
      build: [
        ask("Ratio of roots", "Roots are in the ratio 3 : 2 and add to 10. What are they?", "6 and 4.", undefined, roots(1, -10, 24, 2, 8)),
        idea("Roots in a ratio", r`mn\,b^2 = (m+n)^2\,ac`, ["For 2 : 1 this is 2b² = 9ac.", "Reciprocal roots: c = a.", "Equal and opposite: b = 0."], curve(1, -10, 24, 2, 8)),
        q("6d1f88b5-367e-480b-a9eb-074a472bf8f4", roots(12, 5 * Math.sqrt(10), 5, -1.2, 0), { faster: r`Roots $3t, 2t$: $6t^2 = \frac5{12}$, and $m = 60|t|$.` }),
        q("ad071226-9d7f-4d27-a1e2-08243e0b8bf9", after(curve(1, -3, 2, 0, 3)), { trap: "One root twice the other means 2b² = 9ac." }),
        q("09be60aa-1c51-43db-a1b3-0f1d1dd34ff5", roots(1, -4, 3, 0, 4), { faster: "Take c = 1: equal roots, b² = 4a. Only the first option gives it." }),
      ],
      exam: [
        idea("A common root", r`f(x) - g(x) = 0`, ["Subtract the two equations.", "Solve what is left, then put it back.", "Drop a value the question rules out."]),
        q("34366577-f91b-49bb-844a-603879b97ffa", roots(1, -5, 6, 1, 5), { faster: "Subtract: 2x = α. Put x = α/2 back." }),
        q("6c4dd94a-d906-4af7-bd43-55ee00252698", roots(1, -3, 2, 0, 3), { faster: r`Subtract: $(p - q)(x - 1) = 0$, so $x = 1$ and $1 + p + q = 0$.` }),
        q("c2359ef0-9847-4b06-b493-19a8633c5db0", roots(1, 5, 6, -4, 0), { trap: "Both roots of x² + 5x + 6 can be shared, so two values of k." }),
        challenge("7ee95fb8-06cc-4612-9b39-56be0761b63f", roots(1, 0, -64, -10, 10), { trap: "Sum zero kills the x terms. It is x² = 64." }),
      ],
      close: [
        wrong("Only one common root", r`$x = -2$ only, so $k = \frac52$`, r`$x = -3$ works too: $k = \frac{10}{3}$. Give both.`, curve(1, 5, 6, -4, 0)),
        recap("Gap squared = S² − 4P.", "Ratio 2 : 1 means 2b² = 9ac.", "Common root: subtract.", "A squared condition gives ±."),
        ...homework("7a5f38b3-aba9-4532-9a4a-689e24ba444b", "c8e5130e-484b-4887-b380-bc45b8d190e9", "08c30ab7-4fb1-4aea-9314-06f289673dde", "2ee0762a-6935-4c65-a8a6-13097cf284d1"),
      ],
    },
    {
      title: "Nature of roots",
      goal: "Use b² − 4ac to know how many roots there are.",
      recall: [
        ask("Discriminant", "What is $b^2 - 4ac$ for $x^2 - 4x + 4$?", "0.", undefined, roots(1, -4, 4, 0, 4)),
        ask("Never zero", "Does $x^2 + 2x + 5 = 0$ have a real root?", "No. 4 − 20 is negative.", undefined, roots(1, 2, 5, -4, 2)),
      ],
      basic: [
        ask("How many roots?", "$x^2 - 2x - 3$, $x^2 - 2x + 1$, $x^2 - 2x + 3$: how many real roots?", "2, 1 and 0.", undefined, after(parabola(1, -2, -3, { from: -2, to: 4 }))),
        idea("The discriminant", r`D = b^2 - 4ac`, ["D > 0: two different real roots.", "D = 0: equal roots, x = −b/2a.", "D < 0: no real root."], curve(1, -2, -3, -2, 4)),
        q("8e66cb2b-fa0a-4df2-957f-eb83d2554be6", roots(2, -4, 2, -1, 3), { faster: r`Real roots: $16 - 8k \ge 0$.` }),
        q("4f807685-55eb-474e-b8dd-9955e62ca7c1", roots(1, -6, 9, 0, 6), { trap: "k = 4 gives x² − 2x + 5: no real root.", faster: "k = 0 and k = 8 both give squares." }),
        q("b6334259-700e-4a0c-843a-a0728834a412", roots(1, 6, 9, -6, 0), { trap: "6 is p. Equal roots need p² = 4k." }),
      ],
      build: [
        q("d14748f9-47d6-4910-a691-796852ffcbd9", roots(4, -24, 36, 0, 6), { trap: "k = 0 counts too: 4x² = 0 has equal roots." }),
        ask("Two pieces", "For which $k$ is $k^2 > 8$?", r`$k < -2\sqrt2$ or $k > 2\sqrt2$.`, undefined, roots(1, 0, -8, -5, 5)),
        q("8a0f5ddd-0854-42c0-be04-365612aac1df", roots(1, -4, 2, -1, 5), { trap: "k² > 8 has two sides, not one." }),
        q("073e78fd-7ae7-48f7-8be8-50d28ec08c0e", roots(1, -4, 4, 0, 4), { trap: r`$D \ge 0$ gives $\log N \ge -4$.` }),
        q("a36e9902-540c-446c-927c-9d3f3b6815d0", roots(-3, 0, -1, -2, 2), { faster: "k = 0 gives no real root. Only the second option has 0." }),
        q("0c02b51e-4699-49b0-9322-3c57d107af62", roots(4, 12, 9, -3, 0), { faster: r`$m = 4$ gives $(2x+3)^2$, and $m = 16$ gives $(4x+3)^2$.` }),
      ],
      exam: [
        idea("Positive for every x", r`a > 0 \ \text{and} \ b^2 - 4ac < 0`, ["Perfect square: b² = 4ac.", "A perfect square is 0 somewhere, so it is not always positive."], curve(1, 1, 2, -3, 2)),
        q("6b4fd333-7ab9-49ec-9659-f8d958005e65", after(curve(1, -2, 1, -1, 3)), { faster: "x = 1 is a root (coefficients add to 0), so both roots are 1." }),
        q("6c97f0fe-db09-4941-a6fe-91d972bab567", roots(36, 48, 16, -1.5, 0.5), { trap: "Both k = 6 and k = 2/3 make a square, so two values." }),
        challenge("7e772433-544f-40cb-87a8-fa7d4ea76189", { trap: "Use the SMALLEST cos²θ, at 45°, not the largest.", faster: r`$\cos^2\theta \ge 4p$ must hold at 45°, so $p \le \frac18$.` }),
      ],
      close: [
        wrong("One side only", r`$k^2 > 8$ so $k > 2\sqrt2$`, r`Also $k < -2\sqrt2$.`, curve(1, 0, -8, -5, 5)),
        recap("D tells the number of roots.", "Equal roots: D = 0.", "Always positive: a > 0 and D < 0.", "Check k = 0 before you drop it."),
        ...homework("c0158379-29c6-49a6-b4f9-cf23c7929397", "1c36e896-e826-42e7-ab75-44434a763591", "5c280eaa-9b21-4d64-9656-b19cfa3c9ac0", "dcb84380-7791-477c-87a8-8dd095d52e53"),
      ],
    },
    {
      title: "Greatest, least and new shapes",
      goal: "Find the top or bottom of a quadratic, and turn harder equations into quadratics.",
      recall: [
        ask("Lowest point", "What is the least value of $(x - 3)^2 + 2$?", "2, at x = 3.", undefined, roots(1, -6, 11, 0, 6)),
        ask("Complete it", "Write $x^2 - 6x + 11$ as a square plus a number.", r`$(x-3)^2 + 2$.`, undefined, roots(1, -6, 11, 0, 6)),
      ],
      basic: [
        ask("A number and its square", "When is $x + 4x^2$ the smallest?", r`At $x = -\frac18$.`, undefined, roots(4, 1, 0, -1, 1)),
        idea("Top and bottom", r`x = -\tfrac{b}{2a}, \qquad \text{value} = \tfrac{4ac-b^2}{4a}`, ["a > 0: least value.", "a < 0: greatest value."], curve(1, -6, 11, 0, 6)),
        q("b1bd1669-95a4-4ff5-8960-434fd7a94dfd", roots(-1, 1, 0, -0.5, 1.5), { faster: "The roots are 0 and 1. The top is halfway: 0.5." }),
        q("1149bd16-d536-4332-a64b-a8572038b4c9", roots(4, 1, 0, -0.75, 0.5), { trap: "The vertex is at −b/2a = −1/8, not −0.625." }),
        q("74114a3f-4942-4bd8-a164-4ee677e35602", roots(1, 1, 0, -2, 1), { faster: r`At $M = -0.5$: $-0.5 + 0.25 = -0.25$.` }),
        q("b9b266dd-d39d-4463-b816-83a04aa70410", roots(2, 5, 5, -3, 0.5), { faster: r`$\frac{4ac - b^2}{4a} = \frac{40 - 25}{8}$.` }),
        q("e7baae41-8b03-4b73-86a3-39200cc3bf18", roots(1, 5, 10, -5, 0), { trap: "15/4 is the least bottom. Turn it over for the fraction." }),
      ],
      build: [
        ask("Hidden quadratic", "$x^4 - 5x^2 + 4 = 0$. Put $u = x^2$. Solve.", r`$u = 1, 4$, so $x = \pm1, \pm2$.`, undefined, roots(1, -5, 4, 0, 5)),
        idea("Put t for the pattern", r`t = x - \tfrac1x \Rightarrow x^2 + \tfrac1{x^2} = t^2 + 2`, [r`With $t = x + \frac1x$: it is $t^2 - 2$.`, r`$u = x^2$ cannot be negative.`, "After squaring, test every root."]),
        q("b87ff3d7-26ff-4bb4-a7ef-53a5da213301", roots(6, -25, 24, 0, 4), { trap: r`$x^2 + \frac1{x^2}$ is $t^2 + 2$ here, so the $t$ equation is $6t^2 - 25t + 24$.` }),
        q("40f859d8-c41a-492f-80a5-26859f75dd30", roots(6, -25, 24, 0, 4), { trap: r`$x^2 + \frac1{x^2}$ is $t^2 + 2$, not $t^2 - 2$.` }),
      ],
      exam: [
        q("e1a505f6-62f7-41cb-abfa-3e3c9341420c", roots(1, -1, -1, -2, 3), { faster: r`$x^2 = \frac{1+\sqrt5}{2}$, so $2x^4 = 3 + \sqrt5$.` }),
        q("b5118f76-aaf9-4c8a-9f42-0b4f5fe6b4ab", roots(3, -10, 3, 0, 4), { faster: "p = 5, q = 3: roots 3 and 1/3. Lines 1 and 2 give 3. Line 3 gives 2." }),
        challenge("533b81e7-77f8-4dce-87d1-0e086f9895dc", roots(16, -64, 60, 0, 4), { faster: "f(1) > 0 and f(2) < 0 give 48 < λ < 64." }),
      ],
      close: [
        wrong("Bottom is not the value", r`Max of $\frac{1}{x^2+5x+10}$ is $\frac{15}{4}$`, r`The least bottom is $\frac{15}{4}$, so the max is $\frac4{15}$.`, curve(1, 5, 10, -5, 0)),
        recap("Vertex at x = −b/2a.", "Least value: (4ac − b²) ÷ 4a.", "For a fraction, turn the least bottom over.", "Substitute, then reject roots that do not fit."),
        ...homework("75916592-cfda-444c-beef-f817c323f5c3", "9f6d808b-1aa6-4359-afc6-506cd5be54ca", "bf6f7aaa-c04a-4faa-960f-f618098b9b3d", "8f304056-0f9c-4a01-98d1-97ec94b4fa5f", "d6def568-c57b-4310-b0da-d39242501e72"),
      ],
    },
  ],
);
