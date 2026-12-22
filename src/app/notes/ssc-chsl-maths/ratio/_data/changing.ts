import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RA_CHANGING_NOTE: SubtopicNote = {
  subtopicName: "Combining and Changing Ratios",
  title: "Combining and Changing Ratios",
  oneLineDefinition:
    "Two ratios that share a term join into one once that term is made the same in both, and a ratio whose terms each change is rebuilt from the new amounts.",
  whyItMatters:
    "Eight questions, seven of them from the 2025 shifts and only one MODERATE. Five join two ratios through a common term, two change each term by a percentage, and one works back from the sums of pairs to the terms themselves.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrach-chain",
      name: "Linking two ratios by their shared term",
      intuition:
        "A : B and B : C both describe B, but usually with two different numbers. Scale each ratio until B carries the same number in both, and the three terms line up in one ratio.",
      definition:
        "- **Make the shared term equal:** take the LCM of its two values and scale each ratio to it.\n" +
        "- If the shared term already has the same value in both, simply write the three terms side by side.\n" +
        "- **Only the outer pair wanted:** multiply the fractions, \\(\\frac{a}{c} = \\frac{a}{b} \\times \\frac{b}{c}\\).\n" +
        "- **Four terms:** join link by link, A to B, then B to C, then C to D.\n" +
        "- After joining, a total is shared over the sum of the joined terms.\n" +
        "- **Fast route:** for \\(A : B = p : q\\) and \\(B : C = r : s\\), write \\(A : B : C = pr : qr : qs\\) at once, then cut by the HCF. It always works, even when the LCM is not obvious.",
      formula: {
        label: "Joining two ratios",
        latex: "A : B = p : q,\\; B : C = r : s \\;\\Rightarrow\\; A : B : C = pr : qr : qs",
      },
      authoredExample: {
        prompt: "P : Q = 5 : 6 and Q : R = 4 : 9. Find P : Q : R.",
        steps: [
          "Using \\(pr : qr : qs\\): \\(5 \\times 4 : 6 \\times 4 : 6 \\times 9 = 20 : 24 : 54\\).",
          "Divide by 2: \\(10 : 12 : 27\\).",
          "Check: \\(10 : 12 = 5 : 6\\) and \\(12 : 27 = 4 : 9\\).",
        ],
        answer: "\\(10 : 12 : 27\\)",
      },
      selfCheckExample: {
        prompt: "x : y = 2 : 7 and y : z = 3 : 5. Find x : z.",
        steps: ["\\(\\frac{x}{z} = \\frac{2}{7} \\times \\frac{3}{5} = \\frac{6}{35}\\)."],
        answer: "\\(6 : 35\\)",
      },
      practiceSet: [
        { prompt: "A : B = 3 : 2 and B : C = 4 : 5. Find A : B : C.", answer: "\\(12 : 8 : 10 = 6 : 4 : 5\\)" },
        {
          prompt: "₹3,400 is shared among A, B and C so that A : B = 1 : 2 and B : C = 3 : 4. Find C's share.",
          answer: "A : B : C = 3 : 6 : 8, so C gets \\(\\frac{8}{17} \\times 3400\\), which is ₹1,600",
        },
        { prompt: "p : q = 4 : 3, q : r = 6 : 5 and r : s = 2 : 7. Find p : s.", answer: "\\(\\frac{4}{3} \\times \\frac{6}{5} \\times \\frac{2}{7} = \\frac{16}{35}\\), so \\(16 : 35\\)" },
      ],
      pyqExampleId: "075aa26a-b434-462c-b799-bb143d9dfad9",
      traps: [
        {
          title: "Writing the terms side by side when the shared term differs",
          body:
            "A : B = 3 : 4 and B : C = 6 : 7 do not give 3 : 4 : 7. B must be 12 in both, which gives \\(9 : 12 : 14\\).",
        },
        {
          title: "Sharing a total over only two of the terms",
          body:
            "Once three terms are joined, a total is divided by all three of them added. Dividing by the sum of one original pair gives a share of the wrong size.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrach-percent",
      name: "A ratio after each term changes",
      intuition:
        "Treat the ratio terms as real amounts. Apply each change to its own term, then write the new amounts as a ratio and cut it down.",
      definition:
        "- **A rise of p%:** multiply that term by \\(1 + \\frac{p}{100}\\). **A fall of p%:** multiply by \\(1 - \\frac{p}{100}\\).\n" +
        "- **Pass and fail:** if \\(f\\%\\) fail, \\((100 - f)\\%\\) pass. Use the passing share when passes are asked.\n" +
        "- An equal percentage change to every term leaves the ratio as it was.\n" +
        "- Clear decimals at the end by multiplying every term by 10 or 100, then divide by the HCF.\n" +
        "- **A fixed number added or removed** (not a percentage): write the amounts as \\(ak\\) and \\(bk\\), add or remove the number, and set the result equal to the new ratio to find \\(k\\).\n" +
        "- **Fast route:** multiply each term by its own multiplier: 3 : 5 with rises of 20% and 10% becomes \\(3.6 : 5.5 = 36 : 55\\). Safe when each change is a percentage of its own term; it fails when a fixed number of items is added.",
      formula: {
        label: "Each term times its own multiplier",
        latex: "a : b \\;\\to\\; a\\left(1 + \\frac{p}{100}\\right) : b\\left(1 + \\frac{q}{100}\\right)",
      },
      authoredExample: {
        prompt: "Men and women in a club are in the ratio 7 : 4. Next year the men rise by 10% and the women by 25%. Find the new ratio of men to women.",
        steps: [
          "Men: \\(7 \\times 1.1 = 7.7\\). Women: \\(4 \\times 1.25 = 5\\).",
          "\\(7.7 : 5\\). Multiply by 10: \\(77 : 50\\).",
        ],
        answer: "\\(77 : 50\\)",
      },
      selfCheckExample: {
        prompt: "A shop sells pens and pencils in the ratio 5 : 6. Pen sales fall by 20% and pencil sales rise by 50%. Find the new ratio of pens to pencils sold.",
        steps: ["Pens: \\(5 \\times 0.8 = 4\\). Pencils: \\(6 \\times 1.5 = 9\\).", "New ratio \\(4 : 9\\)."],
        answer: "\\(4 : 9\\)",
      },
      practiceSet: [
        { prompt: "Two salaries are in the ratio 4 : 5. Both rise by 10%. Find the new ratio.", answer: "\\(4 : 5\\), unchanged" },
        {
          prompt: "Boys and girls in a school are in the ratio 3 : 2. If 30% of the boys and 10% of the girls are absent, find the ratio of boys present to girls present.",
          answer: "\\(2.1 : 1.8 = 7 : 6\\)",
        },
        {
          prompt: "Two numbers are in the ratio 2 : 3. When 4 is added to each, the ratio becomes 3 : 4. Find the numbers.",
          answer: "8 and 12",
        },
      ],
      pyqExampleId: "924189f2-94cf-4e53-b641-b28232559a37",
      traps: [
        {
          title: "Using the failing share when passes are asked",
          body:
            "If 25% of a group fail, the number who pass is 75% of it. Multiplying by 0.25 answers the opposite question, and that ratio is usually printed too.",
        },
        {
          title: "Stopping at a decimal ratio",
          body:
            "\\(3.6 : 5.5\\) is right but will be printed as \\(36 : 55\\). Clear the decimals and cut by the HCF before matching options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrach-sums",
      name: "From the sums of pairs back to the terms",
      intuition:
        "When the sums x + y, y + z and z + x are known, adding all three counts every number twice. Half of that grand sum is x + y + z, and each number is what is left after taking away the pair that leaves it out.",
      definition:
        "- Treat the ratio of the pair sums as the sums themselves. The unit cancels at the end.\n" +
        "- Add the three: \\(2(x + y + z)\\) = the sum of the three given values.\n" +
        "- Halve it to get \\(x + y + z\\).\n" +
        "- \\(x = (x + y + z) - (y + z)\\), and the same for \\(y\\) and \\(z\\).\n" +
        "- **Fast route:** if the half is a fraction, double every pair sum first so that all the values stay whole numbers.\n" +
        "- Check by adding the answers back in pairs.",
      formula: {
        label: "Total from the pair sums",
        latex: "x + y + z = \\frac{(x + y) + (y + z) + (z + x)}{2}",
      },
      authoredExample: {
        prompt: "(a + b) : (b + c) : (c + a) = 5 : 8 : 9. Find a : b : c.",
        steps: [
          "Take \\(a + b = 5\\), \\(b + c = 8\\), \\(c + a = 9\\). The sum is 22, so \\(a + b + c = 11\\).",
          "\\(a = 11 - 8 = 3\\), \\(b = 11 - 9 = 2\\), \\(c = 11 - 5 = 6\\).",
          "Check: \\(3 + 2 = 5\\), \\(2 + 6 = 8\\), \\(6 + 3 = 9\\).",
        ],
        answer: "\\(3 : 2 : 6\\)",
      },
      selfCheckExample: {
        prompt: "(p + q) : (q + r) : (r + p) = 6 : 7 : 9. Find p : q : r.",
        steps: [
          "The sum \\(6 + 7 + 9 = 22\\), so \\(p + q + r = 11\\).",
          "\\(p = 11 - 7 = 4\\), \\(q = 11 - 9 = 2\\), \\(r = 11 - 6 = 5\\).",
        ],
        answer: "\\(4 : 2 : 5\\)",
      },
      practiceSet: [
        { prompt: "If x + y = 10, y + z = 12 and z + x = 14, find x + y + z.", answer: "18" },
        { prompt: "If x + y = 10, y + z = 12 and z + x = 14, find y.", answer: "\\(18 - 14 = 4\\)" },
        { prompt: "(a + b) : (b + c) : (c + a) = 3 : 4 : 5. Find a : b : c.", answer: "\\(2 : 1 : 3\\)" },
      ],
      pyqExampleId: "5f148ee0-3c9c-429f-bbfe-769f85afe627",
      traps: [
        {
          title: "Forgetting to halve the grand sum",
          body:
            "The three pair sums include every number twice. Subtracting a pair from the full sum of 22, instead of from 11, makes every term 11 too large.",
        },
      ],
    },
  ],
};
