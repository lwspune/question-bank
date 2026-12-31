import { figure, numberLine, numbers, ring, squareCut, squares, tiles, tree, words, box } from "../figures";
import { pinwheel, sharedPrimes, swapDigits, twos } from "../numberFigures";
import { bars, beats, equalParts, split, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const upTo = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `${from + i}`);
const isPrime = (n: number) => n > 1 && !upTo(2, Math.floor(Math.sqrt(n))).some((d) => Number(d) >= 2 && Number(d) < n && n % Number(d) === 0);
const digits = (n: string, mark?: (value: string, at: number) => boolean) => numbers(n.split(""), mark);
const sieve = (from: number, to: number) => numbers(upTo(from, to), (n) => isPrime(Number(n)));
const fives = (from: number, to: number) => numbers(upTo(from, to), (n) => Number(n) % 5 === 0);
/** Every divisor in a table: the powers of one prime across, of the other down. */
const divisors = (across: number[], down: number[]) => squares({ across: across.map(String), down: down.map(String), inside: (a, d) => `${across[a] * down[d]}` });
const pile = (...parts: number[]) => bars(split("in all", ...parts.map((n): [number, string] => [n, `${n}`])));

/** Two numbers side by side, one short of the next multiple: 17 is 18 less 1. */
const oneShort = (n: number, by: number) =>
  figure(
    `${n} is one less than ${by}: on division by ${by} it leaves ${n}, or minus 1.`,
    112,
    box(20, 10, 460, 40, { fill: 0 }), words(250, 30, `${n}`),
    box(480, 10, 26, 40, { dashed: true, step: 1 }),
    box(20, 62, 486, 40, { fill: 1, step: 2 }), words(263, 82, `${by}`, { step: 2 }),
    words(516, 30, "−1", { side: "start", step: 1 }),
  );

/** CDS Number System. From /notes/cds-maths/number-system, the past questions and the homework plan's counts. */
export const CDS_NUMBER_SYSTEM = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Number System", slug: "cds-number-system" },
  [
    {
      title: "Digits and place value",
      goal: "Turn a story about digits into 10a + b and solve it in two lines.",
      recall: [
        ask("Tens and ones", "Write 72 as tens and ones.", r`$7 \times 10 + 2$.`),
        ask("Reverse it", "Reverse 72. How much smaller is it?", r`$72 - 27 = 45$.`, undefined, after(swapDigits("72"))),
      ],
      basic: [
        ask("Try your own", "Take any two-digit number. Reverse it. Subtract the smaller from the bigger. Which table is your answer in?", "Always the table of 9.", undefined, swapDigits("83")),
        idea("A number and its reverse", r`(10a+b)-(10b+a) = 9(a-b) \qquad (10a+b)+(10b+a) = 11(a+b)`, ["The number with digits a and b is 10a + b.", "Difference: 9 times the gap of the digits.", "Sum: 11 times the sum of the digits."], swapDigits("83")),
        q("3cd9b22d-14ff-43ac-a74b-a26695c393bb", { trap: "18 is not the gap of the digits. It is 9 times the gap.", faster: r`$18 \div 9 = 2$. The sum 12 is not needed.` }),
        q("2d30b70f-5173-4909-b702-f9635ba8d546", after(swapDigits("85")), { faster: r`$27 \div 9 = 3$. Digits 3 apart that add to 13 are 8 and 5.` }),
        q("35fca229-fa51-46cd-a3e1-87f46d7d2e93", after(swapDigits("18")), { trap: "The number grows by 63, so its ones digit is the bigger one: 18, not 81.", faster: r`$63 \div 9 = 7$. Digits 7 apart with product 8 are 1 and 8.` }),
      ],
      build: [
        ask("Sum and gap", "A number and its reverse add to 55. What do the digits add to?", r`$55 \div 11 = 5$.`),
        q("8a9eb205-0c96-4924-b05c-472c2f2a4569", after(swapDigits("50")), { trap: r`The number is 50, and $5 \times 0 = 0$. Do not read it as 5.` }),
        q("ad9d62a2-c706-4cf9-a264-22d516e69e6e", after(swapDigits("45")), { faster: "A difference like this is a multiple of 9. Only one option is." }),
        q("4dba58e5-ef47-446b-a88f-17ee46964101", after(numbers(["12", "24", "36", "48"], () => true)), { trap: "b = 2a gives 12, 24, 36, 48. For a = 5, b would be 10, which is not a digit." }),
        q("d1c68c20-6bdd-4424-8872-d50a11e74059", { faster: r`Try 31, 62, 93. The last digit of $N \times R$ is 7 only for $93 \times 39$.` }),
      ],
      exam: [
        ask("Three digits", "Take 752. Reverse it and subtract. Is the answer a multiple of 99?", r`Yes: $752 - 257 = 495 = 99 \times 5$.`, undefined, swapDigits("752")),
        idea("Three-digit swaps", r`XYZ - ZYX = 99(X-Z) \qquad XYZ - YXZ = 90(X-Y)`, ["Ends change places: 99 times their gap.", "First two change places: 90 times their gap.", "XYZ + YZX + ZXY is 111 times the digit sum."], swapDigits("752")),
        q("bf67e831-db65-4af2-9dea-02dc039e23eb", after(swapDigits("321")), { faster: r`Try one: $321 - 123 = 198 = 99 \times 2$.` }),
        q("5ae49c76-6762-49f9-9fcf-67e9372312c1", { trap: "The pair 0 and 1 also has gap 1, but the digits here are not zero. So 8, not 9." }),
        q("6aa9ebdb-b127-4230-84b2-50c38654c7e0", after(tree(111)), { trap: r`$111 = 3 \times 37$ has only one 3. So 9 is not certain.` }),
        q("8dfb21d6-86dc-47f6-ad2f-50940436f467", after(tree(10101)), { faster: r`XYXYXY is $XY \times 10101$. Break up 10101 only.` }),
        q("3adc4e80-7702-47bc-b0fd-2dc297ad5b2d", { trap: "Statement 1 allows digit sum 9 or 18. One statement is not enough." }),
        challenge("e7156bae-0671-49fc-952f-4affdbbedca7", { faster: r`Add the two: $(a+b)^2 = 144$, so $a + b = 12$.` }),
      ],
      close: [
        wrong("Digits are not the number", "Digits a and b make the number a + b, or ab", "They make 10a + b. The digit sum is a + b."),
        recap("Number = 10a + b.", "Difference with the reverse: 9 × gap.", "Sum with the reverse: 11 × digit sum.", "Three digits: 99 × gap of the ends."),
        ...homework("33c302c9-a3d3-4157-9baa-31d74dc365be", "0fec679d-d1e1-488c-a45f-e469d034f9d1", "cc9f45cd-cb5a-4c00-847d-24f206237a8e", "10ebcbbb-4111-4e25-ad58-d93a584c3edd", "4b0de6be-50de-4590-9908-95331fca11e2", "ce8eca96-d1a9-4cc2-8363-406364dcd5f6"),
      ],
    },
    {
      title: "Divisibility and missing digits",
      goal: "Find a missing digit from a divisibility rule, and count every pair that fits.",
      recall: [
        ask("Digit sum", "Add the digits of 7263. Does 9 divide it?", "18, so yes.", undefined, after(digits("7263", () => true))),
        ask("Two tests", "Which two tests show that 12 divides a number?", "The tests for 3 and 4."),
      ],
      basic: [
        ask("Why nines?", "10, 100 and 1000 each leave what on division by 9?", r`1 each time: $1000 = 999 + 1$.`),
        idea("The digit sum rule", r`4572 \to 4+5+7+2 = 18`, ["Every 10, 100, 1000 leaves 1 on 9.", "So a number leaves the same on 9 as its digit sum.", "The same rule works for 3.", "Missing digit: lift the sum to a multiple of 9."], digits("4572", () => true)),
        q("3fd0b391-78f7-4edb-9c94-4b219954611f", { trap: "The smallest odd composite number is 9. 3, 5 and 7 are primes.", faster: "Strike out 9, 2 + 7 and 6 + 3. The rest add to 14, so P = 4." }),
        q("b2cdee20-dada-4ebd-accf-62d3d498aafb", after(numbers(["15", "33", "51", "69", "87"], () => true)), { trap: "A + B can be 6 or 15. Stopping at 6 gives only 3 pairs." }),
        q("04b208cf-31b1-4605-99ba-b6433937a8fc", after(numbers(["20", "11", "50", "41", "32", "23", "14"], () => true)), { trap: "X cannot be 0. Letting it be 0 adds two pairs and gives 9." }),
      ],
      build: [
        ask("Not enough", "18 passes the tests for 2 and 6. Does 12 divide it?", "No. 2 and 6 share a 2, so passing both only shows that 6 divides it."),
        idea("Break it into parts that share nothing", r`12 = 3 \times 4 \qquad 18 = 2 \times 9 \qquad 33 = 3 \times 11`, ["Test each part.", "The parts must have no common factor.", "36 is 4 and 9, not 6 and 6."]),
        q("1a16a65f-ff62-4649-9ed5-85f075be68fe", after(tree(111)), { faster: r`$555 = 5 \times 111$, $777 = 7 \times 111$ and $111 = 3 \times 37$. Odd + odd is even.` }),
        ask("Three at a time", r`$1001 = 7 \times 11 \times 13$. Take 2002002 in threes: 002, 002, 2. Add and subtract by turns from the right.`, "2 − 2 + 2 = 2.", undefined, after(tree(1001))),
        idea("Rules for 7, 11 and 13", r`86\,|\,086 \;\to\; 086 - 86 = 0`, ["Cut into threes from the right.", "Add and subtract the parts by turns.", "If 7, 11 or 13 divides the result, it divides the number.", "For 11 alone, do the same with single digits."]),
        q("f807f33e-886a-455a-8feb-bb0e163ec873", after(numbers(["4", "132", "83P", "759", "387"])), { trap: "Cut the threes from the right. From the left every part is wrong." }),
      ],
      exam: [
        q("0e1f1ac3-5264-437b-9b33-dbbb6ae998e8", after(numberLine(0, 9, [1, "1"], [4, "4"], [7, "7"])), { trap: "p is not 0, 3, 6, 9. The 5 moves the list to 1, 4, 7." }),
        q("027223d8-4345-4678-8823-989a6efa484b", after(numbers(["1", "2", "4", "8", "16"], () => true)), { trap: "1 and 16 count too. Leaving one out gives 4.", faster: "x divides the first two terms by itself. So only 16 matters." }),
        q("ba1d1307-9720-4f20-a458-025cb3aeba72", { faster: "16 divides 10000. So only the last four digits, 9100, matter." }),
        q("4c17bfed-6867-4f0e-a810-4541a63a4fef", after(numbers(["277425", "277875"], (n) => n === "277875")), { trap: "The last two digits can be 25 or 75. Each gives its own X." }),
        q("5ff665df-8365-46c8-8424-2c61f6897f2e", { trap: "A + B can be 9. Then one digit is odd and the other is even." }),
        challenge("46898044-4817-49bb-be00-41a6da58d71b", after(numbers(["168", "259", "861", "952"], () => true)), { faster: r`The difference is $99 \times$ gap of the ends. So 7 divides the gap: 1 and 8, or 2 and 9.` }),
      ],
      close: [
        wrong("The sum can jump by 9", "A + B must be 6, so there are 3 pairs", "A + B can be 6 or 6 + 9 = 15. Try both."),
        recap("9 and 3: digit sum.", "Parts must share nothing: 12 is 3 and 4.", "7, 11, 13: threes from the right.", "Missing digits: count every sum that fits."),
        ...homework("786228f9-1c79-49ba-85e7-de96ae14d545", "d84caa11-43e4-4b39-89ba-ff34929d098b", "66f84c30-0298-46d8-832c-2c866a91f1e7"),
      ],
    },
    {
      title: "Primes, odd and even",
      goal: "Test a prime fast, and use odd and even to finish a question in one line.",
      recall: [
        ask("Primes to 20", "How many primes are there up to 20?", "8.", undefined, after(sieve(1, 20))),
        ask("Odd and even", "Odd + odd? Odd × odd?", "Even. Odd.", undefined, after(twos(5, 3))),
      ],
      basic: [
        ask("How far?", "To check 97, which primes must you try?", "2, 3, 5, 7. The root of 97 is under 10."),
        idea("Prime or not", r`\text{try primes up to } \sqrt{n}`, ["25 primes are under 100.", "15 are under 50, 10 are above.", "1 is not a prime. 2 is the only even prime.", "91 and 87 look prime. 7 divides 91, 3 divides 87."], sieve(1, 100)),
        q("80bf8bcf-3024-4fdc-b71e-c2ccffbf2076", after(sieve(1, 100))),
        q("262ecee6-7bd3-449e-ac38-b1c8ac98cdbd", after(sieve(51, 100)), { trap: "Try 6 more than each prime. 67 and 73 also count, though 71 is between them." }),
        q("0b1f17b8-2db4-402b-a757-4370cda1b569", { faster: r`$437 = 21^2 - 2^2$ and $1073 = 33^2 - 4^2$. Both split.` }),
        q("8ba3c305-dfbe-4c87-a67e-36b4bb554c75", after(tree(26381)), { faster: r`Last digits rule out two options. $29 \times 17 \times 37$ is about 18,000: too small.` }),
      ],
      build: [
        ask("Two primes", "Two primes add to 45. Name them.", "2 and 43. An odd sum needs one even prime.", undefined, after(twos(4, 3))),
        idea("2 is the only even prime", r`\text{odd} + \text{odd} = \text{even}`, ["Two primes with an odd sum: one is 2.", "Three primes with an even sum: one is 2.", "Try 2 first when a line says always."], twos(5, 3)),
        q("10dcf016-4c41-4aa2-b881-fc6208b8c56c", after(bars(split("100", [2, ""], [31, "31"], [67, "67"]))), { faster: "Three primes, even total: one is 2. Then 98 and gap 36 give 67 and 31." }),
        q("c0cd5de3-f8a7-43a2-8651-65257cfc44d7", after(numbers(["3", "5", "7"], () => true)), { faster: "y = 2. Of x − 2, x, x + 2, one is in the table of 3. So it is 3 itself." }),
        q("e93311ed-91ae-4cea-81de-96e2e696e996", { trap: "2 is a prime. It makes the LCM even, and 2 with 3 gives 6 + 1 = 7." }),
        q("04269947-e7bd-4fc4-9b8d-6ca9b373dd90", { trap: "p + q even has two cases: both odd, or both even. They give different answers." }),
      ],
      exam: [
        q("48b7ee55-2fd8-45f7-a28b-ec839f1fc267", after(numberLine(-5, 5, [-4, "−4"], [0, "0"], [4, "4"])), { trap: "S = 2 needs exactly one odd number. Then the total is odd, not 200." }),
        q("014ad867-3d04-467c-b578-0a9d89b9e029", { trap: r`Test n = 1 and 2: $2 + 1 = 3$ and $2 \times 3 + 1 = 7$. Both are primes.` }),
        q("189e1ae7-ad38-4df7-9d76-df0da7b3e1c8", after(sharedPrimes(8, 9)), { trap: "Coprime does not mean prime. 8 and 9 are both composite and share nothing." }),
        ask("Can it be a fraction?", "Which is a fraction: 0.4545…, or 0.101001000…?", r`0.4545… is $\frac{5}{11}$. The other never repeats.`),
        idea("Stops, repeats, or neither", undefined, ["Stops or repeats: rational.", "Never stops, never repeats: irrational.", r`$\sqrt{16}$ is 4. Work out a root before you judge it.`]),
        q("65175e46-91f8-433d-b587-61a033eed819", { trap: r`$\sqrt{59049} = 243$. A root sign does not make it irrational.` }),
        q("d61024d5-330c-40fb-9df8-d1f1744af9b9", after(numberLine(0, 1, [0.9, "0.9"], [1, "1"])), { trap: "0.999… is exactly 1. The gap is 0.1, not 0.09." }),
        challenge("29bcdccb-ba5d-4b40-b407-b0a5a076ca08", { faster: r`Try only prime powers: 2, 3, 5, 7. $2^{11} - 1$ is over 2000.` }),
      ],
      close: [
        wrong("All primes are odd", "Primes are odd, so the sum of two primes is even", "2 is prime and even: 2 + 3 = 5."),
        recap("Test primes up to the root.", "25 primes under 100: 15 and 10.", "Odd sum of two primes: one is 2.", "Coprime means nothing shared."),
        ...homework("8b57a328-5b31-416b-bfb1-2ba42d0c7d9d", "9f7fb1d1-62fd-49b1-9eed-a31300354462", "85225565-02b0-4da3-826c-43f36a8ed6ed", "b8f35f2a-d994-40f7-849a-81fff739281b", "8403820d-e972-45f3-9480-2b85d9212986", "e748023f-2c86-46a9-a8f1-9479dc4ca022"),
      ],
    },
    {
      title: "Counting and adding divisors",
      goal: "Read the number and the sum of the divisors from the prime factors.",
      recall: [
        ask("Break it", "Write 72 as powers of primes.", r`$2^3 \times 3^2$.`, undefined, after(tree(72))),
        ask("List them", "List the divisors of 12.", "1, 2, 3, 4, 6, 12.", undefined, after(divisors([1, 2, 4], [1, 3]))),
      ],
      basic: [
        ask("Pick the powers", r`$36 = 2^2 \times 3^2$. How many choices for the power of 2? For 3?`, "3 and 3. So 9 divisors.", undefined, after(divisors([1, 2, 4], [1, 3, 9]))),
        idea("Count the divisors", r`p^a \times q^b \;\Rightarrow\; (a+1)(b+1)`, ["Add 1 to each power, then multiply.", "The extra 1 is for power 0.", "The count includes 1 and the number."], divisors([1, 2, 4], [1, 3, 9])),
        q("2c42ddfd-8ea7-4ab6-986f-f974d51647cd", after(divisors([1, 2, 4, 8], [1, 5, 25, 125])), { trap: "16 counts 1 and 1000 too. Take away 2." }),
        q("10675be7-8e57-4aa9-991a-1731c1821b89", { trap: "72 is there as an option. It still has 1 and the number in it." }),
        q("8df1ab56-1925-4753-9997-781212f0037b", { trap: "Do the subtraction first. Divisors of each cube tell you nothing.", faster: r`Take $8^3$ out: $8^3 (27 - 8 - 1) = 2^{10} \times 3^2$.` }),
      ],
      build: [
        ask("Add them", "Add the divisors of 8.", "1 + 2 + 4 + 8 = 15.", undefined, after(pile(1, 2, 4, 8))),
        idea("Sum of the divisors", r`(1+2+4)(1+3+9) = 7 \times 13 = 91`, ["Here 36 = 2² × 3².", "One bracket for each prime.", "Each bracket starts at 1.", "Multiply the brackets."], divisors([1, 2, 4], [1, 3, 9])),
        q("3f451b4f-5d77-4a70-baa3-a16fdf0c87b8", after(pile(1, 2, 4, 8, 16, 32, 64, 128, 256)), { trap: "255 stops at 128. 256 divides itself.", faster: r`Powers of 2 add to one less than the next: $512 - 1$.` }),
        q("21cc0e3d-83a8-4486-a69a-136a86c9a135", after(tree(360))),
        q("9edd697d-2b05-4fae-af89-855759e6aabf", { trap: "Even divisors need at least one 2: 12 choices, not 13.", faster: r`Odd: $15 \times 4 = 60$. Even: 12 times that.` }),
      ],
      exam: [
        ask("Odd counts", "Which numbers from 1 to 20 have an odd number of divisors?", "1, 4, 9, 16: the squares.", undefined, after(numbers(upTo(1, 20), (n) => Number.isInteger(Math.sqrt(Number(n)))))),
        idea("Divisors come in pairs", r`36: \; 1\cdot36,\; 2\cdot18,\; 3\cdot12,\; 4\cdot9,\; 6\cdot6`, ["Each divisor has a partner.", "In a square, the root is its own partner.", "So only squares have an odd count."]),
        q("3e76e6d8-3921-4a02-93b1-d5ad882f2926", { trap: "Not double, and not 15 squared. Double each power first, then add 1." }),
        q("a7d454bb-07fa-4374-a83f-f2088fa40c20", { faster: "30 has three primes. Each goes to a, b or c: 3 × 3 × 3." }),
        q("dc27a9b6-4608-47df-9266-c3e00dcdd984", after(tree(24)), { faster: "n = 1 gives 24, and 24 divides all the others. Count the divisors of 24." }),
        challenge("4df342b6-c185-47da-9e60-1455bb30f8da", { trap: r`$4^4 = 2^8 = 256$ is one 2 short. $6^6$ has only six 2s.` }),
      ],
      close: [
        wrong("Add 1 to each power", r`$2^3 \times 5^3$ has $3 \times 3 = 9$ divisors`, r`It has $4 \times 4 = 16$. Power 0 is a choice too.`),
        recap("Count: add 1 to each power, multiply.", "Sum: one bracket for each prime.", "Odd divisors: leave out the 2s.", "Read: with or without 1 and the number?"),
        ...homework("6a3b23c6-d7c1-4cda-8dc1-3becf3bf7f99", "8e2c1eb8-8647-4295-8968-4266e7eb4a32", "dc0971c4-263f-4be5-9f98-7e469782b6b5"),
      ],
    },
    {
      title: "Zeros at the end",
      goal: "Count the zeros of any product by counting its fives.",
      recall: [
        ask("Make a ten", "Which two primes make 10?", "2 and 5."),
        ask("Two fives", "How many 5s are in 25? In 75?", "Two in each.", undefined, after(tree(75))),
      ],
      basic: [
        ask("Count the zeros", r`How many zeros end $4 \times 25 \times 7$?`, "Two: it is 700.", undefined, after(tree(700))),
        idea("Each zero is one 2 and one 5", r`\text{zeros} = \text{the smaller of (2s, 5s)}`, ["Count the 2s. Count the 5s.", "Take the smaller.", "In a run from 1 up, the 5s are always fewer."], tree(700)),
        q("9e6a33da-1ad6-4a33-a1ff-6e3ef908bca4", { trap: "23 counts the 2s. There are only 20 fives." }),
        ask("Up to 25", "In 1 × 2 × 3 … × 25, how many numbers are in the table of 5?", "Five of them. And 25 has two 5s.", undefined, after(fives(1, 25))),
        idea("Fives in a run from 1 to n", r`\frac{n}{5} + \frac{n}{25} + \dots`, ["Divide by 5. Keep the whole part.", "Divide by 25 for the second 5s.", "Go on while the answer is not 0."], fives(1, 25)),
        q("66ef3ff9-660e-474d-9c17-3b96dc4652a5", after(fives(1, 25)), { trap: "5 is an option. It forgets that 25 gives two 5s." }),
      ],
      build: [
        q("db1db4e5-90b9-420e-a95c-2d128c41729e", after(fives(1, 29)), { faster: "29 ÷ 5 gives 5 and 29 ÷ 25 gives 1. So 6." }),
        q("b021bb52-9c13-4d3b-b48a-5f45952b77b8", { trap: r`24 zeros is $10^{24}$. The question has $100^n$, so halve it: 12.` }),
        q("e9aad018-3d25-4236-970e-429856cc861a", { trap: r`$25^{15}$ holds 30 fives, not 15. Counting 15 gives 50, which is an option.`, faster: "The 2s are plenty. Count only the 5s." }),
        q("9083a1fc-612a-4842-9c32-545cd6ca72f6", after(numbers(upTo(70, 79), (n) => Number(n) % 5 === 0)), { faster: "70 has one 5 and 75 has two. Three 5s make 1000." }),
      ],
      exam: [
        q("71fe481b-f513-464f-b739-8cc2e86ca36c", after(numbers(["3", "5", "7", "11", "13", "17", "19"], (n) => n === "5")), { trap: "There is a 5 but no 2, so no zero. Odd × 5 ends in 5." }),
        q("a0a6b695-333d-45d5-9181-05753f6b48e3", { trap: "Q ends in many zeros, but P ends in 5. So the sum ends in 5." }),
        q("9c23190c-f26b-4d7b-a30e-6240b4016219", after(fives(1, 50)), { trap: "235 counts one 5 in 25 and in 50. Each has two." }),
        ask("Powers of 25", "Write the last three digits of 25², 25³ and 25⁴.", "625 each time."),
        idea("Only the last digits matter", r`25^n \to \dots625 \quad (n \ge 2)`, ["For the last 3 digits, keep only 3 digits.", "Multiply those and drop the rest."], digits("15625", (_, i) => i >= 2)),
        q("f7538659-073a-4905-877b-55f3659beb72"),
        challenge("85683a48-6576-4821-b853-48ab389cde8d", { faster: r`Multiply $345 \times 789$ and read its last three digits.` }),
      ],
      close: [
        wrong("Count every 5", r`1 to 25 has 5 multiples of 5, so 5 zeros`, "25 has two 5s, so there are 6."),
        recap("Zero = one 2 and one 5.", "Take the smaller count.", "25, 50, 75 have two 5s.", "Power of 100? Halve the count of zeros."),
        ...homework("83da8885-8921-4f51-900d-4582811b34d4", "dd5f6431-706d-415b-b1b8-1b2745fac8ad", "6ec644bb-031b-4632-b6ce-ba64ea36dae7"),
      ],
    },
    {
      title: "HCF and LCM: the rules",
      goal: "Write two numbers as HCF times coprime parts and find them.",
      recall: [
        ask("HCF", "HCF of 12 and 18?", "6.", undefined, after(sharedPrimes(12, 18))),
        ask("LCM", "LCM of 12 and 18?", "36.", undefined, after(sharedPrimes(12, 18))),
      ],
      basic: [
        ask("Multiply", r`Work out $12 \times 18$ and $6 \times 36$.`, "216 both times.", undefined, after(sharedPrimes(12, 18))),
        idea("Product rule", r`\text{HCF} \times \text{LCM} = a \times b`, ["Middle part: HCF.", "All parts together: LCM.", "Works for two numbers only.", "The HCF always divides the LCM."], sharedPrimes(12, 18)),
        q("d6cc1271-4a4b-48cb-badc-2db3efc6bbfc", after(sharedPrimes(220, 924)), { faster: r`$p = 220 = 44 \times 5$. So $q = 4620 \div 5$.` }),
        q("38656146-2ce2-4375-9ecf-90524ba01abe", after(sharedPrimes(240, 420)), { faster: r`HCF 60, LCM 1680. $240 = 60 \times 4$, so the other is $1680 \div 4$.` }),
        q("09800e2e-38cd-41f0-b975-16855e9041ff", { faster: "The LCM is a multiple of the HCF. 80 is not in the table of 12." }),
      ],
      build: [
        ask("What is left?", "The HCF of two numbers is 6. Can they be 6 × 2 and 6 × 4?", "No. 2 and 4 share a 2, so the HCF would be 12."),
        idea("HCF times coprime parts", r`x = ha,\; y = hb \qquad \text{LCM} = hab \qquad xy = h^2ab`, ["a and b share nothing.", "From the product: divide by h twice.", "From the LCM: divide by h once.", "Write every coprime pair, then check."], equalParts(["12", 2, "6"], ["18", 3, "6"])),
        q("9f74890e-d092-4240-bef6-ccf14f063edf", after(sharedPrimes(85, 95)), { trap: "36 adds only 17 and 19. Multiply by the HCF, 5." }),
        q("d156389a-888a-44c7-aad4-442a34f0ae20", after(sharedPrimes(64, 112)), { trap: "28 is also 1 × 28. That gives 16, which is not over 60.", faster: r`$7168 \div 16^2 = 28 = 4 \times 7$. Sum $= 16 \times 11$.` }),
        q("c0112a10-dcb9-4bd6-9c9d-a2caea79e86e", after(sharedPrimes(231, 273)), { trap: "1 × 143 gives 21 itself. The numbers must be over 21." }),
        q("5a18853d-90c2-4052-b513-1354bb969820", { trap: "2 × 7 gives 45, which is an option. But 1 × 14 also fits." }),
      ],
      exam: [
        ask("Measure with one stick", r`What is the longest stick that measures both $\frac12$ m and $\frac34$ m exactly?`, r`$\frac14$ m.`, undefined, after(equalParts(["½ m", 2, "¼"], ["¾ m", 3, "¼"]))),
        idea("Fractions", r`\text{HCF} = \frac{\text{HCF of tops}}{\text{LCM of bottoms}} \qquad \text{LCM} = \frac{\text{LCM of tops}}{\text{HCF of bottoms}}`, ["First write each in lowest form.", "Decimals: make the places equal, then use whole numbers."], equalParts(["½ m", 2, "¼"], ["¾ m", 3, "¼"])),
        q("f1d66927-6393-4066-9f03-716024faf887", { trap: "For the LCM the bottoms take the HCF, not the LCM.", faster: r`The LCM is at least $\frac56$. Only one option is.` }),
        q("ebccb857-3d23-4501-81a2-8801769bd507", { trap: "Use 3600, 9 and 270. The decimal places must match first.", faster: "It must be a multiple of 3.6. 5.4 and 16.2 are not. Of the other two take the smaller, 10.8." }),
        q("36415d04-668d-45e8-b7f4-b845e420d8f2"),
        q("e453e6b3-7032-4e3b-aa1b-c820cfb25a1a", { trap: "With q = 10, p can be 15 or 30. So Statement II is not enough." }),
        challenge("962892b9-0d80-407f-a15e-896d6b1f8e88", { trap: "15 splits two ways: 1 × 15 and 3 × 5. Both pairs are used here." }),
      ],
      close: [
        wrong("Divide by the HCF twice", r`$xy = 7168$, HCF 16, so $ab = 7168 \div 16$`, r`Each number has a 16: $ab = 7168 \div 16 \div 16 = 28$`),
        recap("HCF × LCM = product of two numbers.", "Numbers are ha and hb, a and b coprime.", "The HCF divides the LCM.", "Write every pair, then test."),
        ...homework("75181a6c-e26e-4c33-98f8-db7dec1e5641", "c4494e31-7af6-4dde-a84f-52f89e59727c", "579d99f3-6959-4fe0-b928-2fbd6db67900", "811d71e4-311e-451a-8c4e-0a366348d675", "da99021b-b031-444e-98e9-24d6f8b7aad1"),
      ],
    },
    {
      title: "HCF and LCM at work",
      goal: "Decide between HCF and LCM, and find a number from the remainders it leaves.",
      recall: [
        ask("Quick HCF", "HCF of 36 and 60?", "12.", undefined, after(sharedPrimes(36, 60))),
        ask("Quick LCM", "LCM of 4 and 6?", "12.", undefined, after(beats(12, 4, 6))),
      ],
      basic: [
        ask("Square tiles", "A floor is 12 by 18. What is the largest square tile that fits with no cutting?", "6 by 6.", undefined, after(tiles(18, 12, 6))),
        idea("HCF or LCM?", undefined, ["Largest that fits into all: HCF.", "First time together: LCM.", "Fewest tiles means the largest tile."], tiles(18, 12, 6)),
        q("e6246195-2182-4aae-bccc-fdc1afd734af", after(tiles(3060, 2340, 180)), { trap: "The HCF, 180, is the side of the tile. The question asks how many tiles." }),
        q("25f6969f-3498-4f1a-96ec-b8b1477420ae", { faster: r`$133 = 7 \times 19$ and $209 = 11 \times 19$. So 1.9.` }),
        ask("Two bells", "One bell rings every 4 minutes, one every 6. When do they next ring together?", "After 12 minutes.", undefined, after(beats(12, 4, 6))),
        q("777b5874-6d52-4a69-8307-0225298a540b", after(beats(420, 20, 30, 35))),
        q("95db8e93-7887-402d-9d72-f548be0f0546", { trap: r`$72 \div 26\frac14$ is 2.7. Count only the full ones: 2.` }),
      ],
      build: [
        ask("Always 1 left", "A number over 1 leaves 1 on division by 2 and by 3. What is the smallest?", "7.", undefined, after(numberLine(0, 24, [1, "1"], [7, "7"], [13, "13"], [19, "19"]))),
        idea("Same remainder every time", r`N = k \times \text{LCM} + r`, ["Go to a multiple of the LCM, then add r.", "Smallest or largest: pick k to fit."], numberLine(0, 24, [1, "1"], [7, "7"], [13, "13"], [19, "19"])),
        q("0b79a604-037d-471c-a287-f009f888de83", { faster: "LCM 252, and 252 × 4 = 1008. Add 3." }),
        q("e1b0bedf-cd1b-48fb-bfe5-331d899e4ace", { faster: "Take 7 from each option. It must be even and in the table of 11 and 9." }),
        q("f583cb25-8fe8-43c1-9d4c-349635de2adc", { trap: "The LCM is 180. Do not stop at 185: 11 must divide it too." }),
        ask("Always one short", "A number leaves 1 on 2, 2 on 3 and 3 on 4. What is the smallest?", "11, one less than 12.", undefined, after(numberLine(0, 12, [11, "11"], [12, "12"]))),
        idea("Short by the same amount", r`N = k \times \text{LCM} - d`, ["Divisor minus remainder is the same each time.", "Go to a multiple of the LCM, then take d away."], numberLine(0, 12, [11, "11"], [12, "12"])),
      ],
      exam: [
        q("a6c6acda-7ff5-4b51-8894-920c76332e23", { trap: "99960 is the multiple of the LCM. Take away 4.", faster: "Add 4 to each option. 24 divides only 99960, so N is 99956." }),
        q("e22f4c7d-12d2-425b-a902-7766cbed9c67", after(numberLine(0, 100, [59, "59"]))),
        ask("Unknown remainder", "17 and 29 leave the same remainder. What must the divisor divide?", "Their gap, 12.", undefined, after(numberLine(15, 31, [17, "17"], [29, "29"]))),
        idea("Same remainder, not given", r`\text{HCF of the gaps}`, ["Subtract the numbers in pairs.", "The remainder goes away.", "Take the HCF of the gaps."], numberLine(15, 31, [17, "17"], [29, "29"])),
        q("d7bc1fb3-120c-4fbc-9c05-0e9c506ee817", { faster: "631 − 600 = 31, which is a prime. So N is 31." }),
        q("3b79f0b9-7821-430c-86c8-f677b0a90909", { faster: "44333 − 28200 = 16133 and 28200 − 12288 = 15912. Their gap is 221." }),
        q("a45ff5d5-0998-4540-b0fe-e401cf69cb13", { trap: r`$1764 = 42^2$ is a square, but 5 does not divide it.` }),
        challenge("8eff95d8-5c48-4fce-9f56-166553fc7c69", { trap: "The numbers are 10k and 10k + 10, so the LCM is 10k(k + 1). Only 20 and 60 have two digits." }),
      ],
      close: [
        wrong("HCF or LCM?", "Bells ring together after the HCF of the times", "The time must be a multiple of each: LCM. HCF is for cutting equal pieces."),
        recap("Largest piece: HCF. Together again: LCM.", "Same remainder r: k × LCM + r.", "Short by d: k × LCM − d.", "Remainder not given: HCF of the gaps."),
        ...homework("e37faeec-0a89-4e64-a3d0-41e8b5e7073c", "2b544c6f-ec1c-44ca-8f02-af0c5ad73a54", "6203c570-9474-4784-8b3a-a700f1061998", "67343f90-a8d9-477d-9f75-9a12516aa0da", "85fe8014-591b-4a40-ba95-54daeaa88284", "bea82625-6139-4e48-bb47-05e057a4a5cd"),
      ],
    },
    {
      title: "Unit digits",
      goal: "Find the last digit of any power, sum or product in seconds.",
      recall: [
        ask("Last digit", "What is the last digit of 7 × 7?", "9."),
        ask("Left over", "27 divided by 4 leaves what?", "3."),
      ],
      basic: [
        ask("Keep going", "Write the last digits of 7, 7², 7³, 7⁴, 7⁵.", "7, 9, 3, 1, 7. It comes round again.", undefined, after(ring(["7", "9", "3", "1"], "last digit of 7ⁿ"))),
        idea("The cycle of 4", r`\text{power} \div 4 \to \text{use the remainder}`, ["Remainder 1, 2, 3: that place in the cycle.", "Remainder 0: the fourth place.", "0, 1, 5, 6 never change.", "4: 4, 6. 9: 9, 1."], ring(["7", "9", "3", "1"], "last digit of 7ⁿ")),
        q("48b2f708-fa23-4364-9353-1b42ff1118bf", after(ring(["7", "9", "3", "1"], "last digit of 7ⁿ")), { faster: "Divide only the last two digits of the power by 4: 73 leaves 1." }),
        q("1307f67e-ef4d-4341-8993-93babdb894a0", after(ring(["7", "9", "3", "1"], "last digit of 7ⁿ")), { trap: "Remainder 0 is the fourth in the cycle, not the first." }),
      ],
      build: [
        ask("Subtract", "One number ends in 3. Take away a smaller one that ends in 7. How does the answer end?", "In 6: borrow a ten, 13 − 7."),
        q("6d798034-400e-467e-87a4-0cb1ed6d433b", after(ring(["7", "9", "3", "1"], "last digit of 27ⁿ")), { trap: "9 + 7 = 16. Write only the 6.", faster: "9 to an odd power ends in 9. 27⁹ is like 7¹." }),
        q("c3952335-2157-4a86-81be-3b6b02c5db3c", after(ring(["3", "9", "7", "1"], "last digit of 3ⁿ"))),
        q("fc917d03-a35c-4d4a-8451-9ad5695e8761", { faster: "Odd numbers with a 5 among them: the product ends in 5." }),
        q("c9686178-a8fa-48a4-8c17-aaead9bcbd4c", after(numbers(["1", "3", "7", "9"], (n) => n === "9")), { trap: "Odd digits 1, 3, 7 and 9 all end in 1 at power 100. You need both statements.", faster: "Over 5: 7 or 9. Table of 3: 3 or 9. Both: 9." }),
        q("af32049e-d70e-40c7-b341-c9081a9b6948", { trap: "174 leaves 2 on 4, so 17¹⁷⁴ ends in 9." }),
      ],
      exam: [
        q("340b7f86-1397-4f9e-8f49-3f5ad764705c", after(bars(split("last digits", [1, "1"], [2, "2"], [1, "1"]))), { faster: "On 5, only the last digit matters: 1 + 2 + 1 = 4." }),
        ask("All the endings", "How can 4ⁿ end? How can 9ⁿ end?", "4 or 6. 9 or 1.", undefined, after(ring(["4", "6"], "last digit of 4ⁿ"))),
        idea("List every ending", undefined, ["Same power n: go through n = 1, 2, 3, 4.", "Different powers: every mix is allowed.", "Odd and even cut the list in half."], ring(["2", "4", "8", "6"], "last digit of 2ⁿ")),
        q("a4d6b246-de3c-495e-a5bf-8001fa69e7b7", { trap: "The question wants the sum of the remainders, 0 + 4. It does not want how many." }),
        q("020ec3a5-6150-4d5c-a6a7-e427ebb9c163", after(numbers(upTo(0, 9), (n) => Number(n) % 2 === 0)), { faster: "1 + even + odd + even is even. There are only 5 even digits, and all come." }),
        challenge("24af4de6-0c5e-487a-8976-89028570aa6d", { faster: r`n is even, so $2^{2n+2}$ ends in 4 and $2^{4n}$ in 6. Then m = 1.` }),
      ],
      close: [
        wrong("Remainder 0", r`$7^{32}$: 32 leaves 0, so take the first, 7`, "Remainder 0 is the end of the cycle: 1."),
        recap("Only the last digit of the base matters.", "Divide the power by 4.", "Remainder 0: the fourth place.", "0, 1, 5, 6 stay the same."),
        ...homework("e87cac06-0519-44c0-93b9-479b05551356", "876212d2-0cab-42fd-8bfd-be65ba0fbd12", "49e7d156-7594-46ac-a7fe-20853a038ebd", "6ebf16cc-fc7e-4650-a5a1-393d653989f3"),
      ],
    },
    {
      title: "Remainders of big powers",
      goal: "Shrink the base, find the cycle, and read the remainder of a huge power.",
      recall: [
        ask("Small one", "100 divided by 9 leaves what?", "1."),
        ask("One short", "17 is how much less than 18?", "1.", undefined, after(oneShort(17, 18))),
      ],
      basic: [
        ask("Square it", "17 leaves −1 on 18. What does 17² leave?", r`$(-1)^2 = 1$. Check: $289 = 18 \times 16 + 1$.`, undefined, oneShort(17, 18)),
        idea("Shrink the base first", r`17 \to -1 \qquad 37 \to 1 \;(\text{on } 9)`, ["Use what the base leaves, not the base.", "1 stays 1 for every power.", "−1: even power 1, odd power −1.", "Never end with −1. Add the divisor."], oneShort(17, 18)),
        q("9f99dd41-6fd8-4e50-ab54-3fac01096bcf", after(oneShort(17, 18)), { trap: "17 is the answer for an odd power. 2020 is even." }),
        q("e6e3e710-591f-4ba4-87e7-742473ad46e9", { faster: "37 is 36 + 1. So it leaves 1 every time." }),
        q("79efec6d-8a1b-4596-a7f6-9ba334997215", { trap: "65 leaves −1 and 99 is odd. The answer is 11 − 1 = 10, not 1." }),
        q("ca0ac877-fa0b-43b6-a1e7-d2e0a50cfb91", { faster: r`$342 = 7^3 - 1$ and $344 = 7^3 + 1$. $84 = 3 \times 28$, so both leave 1.` }),
      ],
      build: [
        ask("Go round", "What do 2, 4, 8, 16, 32 leave on 7?", "2, 4, 1, 2, 4.", undefined, after(ring(["2", "4", "1"], "2ⁿ on 7"))),
        idea("Find the first power that leaves 1", r`2^3 = 8 \to 1 \text{ on } 7`, ["That power is the length of the cycle.", "Divide the big power by it.", "Use only what is left over."], ring(["2", "4", "1"], "2ⁿ on 7")),
        q("41833184-279a-49a5-8e50-f9acf8cefed3", after(ring(["2", "4", "1"], "2ⁿ on 7")), { trap: "Divide the power by 3, the cycle. Do not divide it by 7." }),
        q("87ae1c6e-fa1b-47c9-b82c-5fd4130077b3", after(ring(["3", "2", "6", "4", "5", "1"], "3ⁿ on 7"))),
        q("8d659d0f-c99c-408d-9707-543d54ede35c", after(ring(["3", "1"], "3ⁿ on 8")), { trap: "9 cannot be a remainder on 8. It must be under 8." }),
        q("f6d88109-63f5-4097-bace-82f7cde591a3", { trap: r`$255 = 3 \times 85$ and 85 is odd. So −1, which is 27, not 1.`, faster: r`$3^3 = 27$ is one short of 28.` }),
      ],
      exam: [
        q("1d03d9eb-43ca-4ed4-b4d7-a1b3bb7e89a5", after(ring(["7", "4", "1"], "7ⁿ on 9")), { faster: "4444 leaves 7 on 9, and 7³ leaves 1. 4444 is 1 more than a 3s multiple, so 7." }),
        q("e725de06-725e-4fcc-8dbe-5682c7c8b60f", { faster: "100 leaves 1 on 9. So 1 + 1 + x + 1 must be 9." }),
        q("752074f6-0f39-4ff5-8339-1a221c5fdae8", { faster: "On 4: 1, 0, −1, 0, 1. They add to 1." }),
        ask("Prime divisors", "What does 2⁴ leave on 5? What does 2⁶ leave on 7?", "1 and 1.", undefined, after(ring(["2", "4", "3", "1"], "2ⁿ on 5"))),
        idea("Fermat's rule", r`a^{\,p-1} \to 1 \text{ on } p`, ["p must be prime, and must not divide a.", r`$2^{12}$ on 13 leaves 1.`, "One power more brings the base back."], ring(["2", "4", "3", "1"], "2ⁿ on 5")),
        q("7816cc52-0e69-42f9-ab4d-4d93e78bd4bf", { trap: "Power 100 leaves 1. Power 101 leaves 2. Both have been asked." }),
        q("220221c4-e1d8-46f2-9cd3-349c6e3e8bc7", { trap: "2 − 3 = −1. A remainder cannot be negative, so add 6: 5, not 1." }),
        challenge("4ed7158f-bb3f-4894-80e9-844a6c12cfaf", { trap: "p leaves −1 on p + 1. What matters is n even or odd, not p." }),
      ],
      close: [
        wrong("Minus one is not one", r`$65^{99}$ leaves $-1$ on 11, so the answer is 1`, "Add the divisor: −1 + 11 = 10."),
        recap("Shrink the base first.", "−1: even power 1, odd power divisor − 1.", "Divide the power by the cycle.", "Prime p not dividing a: a to p − 1 leaves 1."),
        ...homework("e45d77d9-dc8e-4228-bf43-398f5075f17c", "87d0be07-277e-47e9-8f2b-60928017eb0f", "25a4d9e5-f00b-4449-b67a-7662e7f9a47d", "3fe791ac-c5bf-48cb-839e-8c3fa68f01df", "6affa335-1482-4c58-a1e3-5913348a0fc5", "de087bc6-e32e-4c35-a5e7-2d07f2175cfd"),
      ],
    },
    {
      title: "Factors of sums and differences of powers",
      goal: "See a factor of a long power expression without working it out.",
      recall: [
        ask("Two squares", "Work out 5² − 3². Does 5 + 3 divide it?", r`$16 = 2 \times 8$. Yes.`, undefined, after(squareCut(5, 3, "difference"))),
        ask("Take it out", r`$2^4 + 2^3 = 2^3 \times$ what?`, "3.", undefined, after(equalParts(["2⁴ + 2³", 3, "2³"]))),
      ],
      basic: [
        ask("Two terms", r`$4^{61} + 4^{62} = 4^{61} \times$ what?`, "5.", undefined, after(bars(split("5 of them", [1, "1"], [4, "4"])))),
        idea("Take out the smallest power", r`2^{30} + 2^{31} + 2^{32} = 2^{30}(1 + 2 + 4) = 2^{30} \times 7`, ["The smallest power goes outside.", "Add what is left inside.", "Break the inside into primes."], pile(1, 2, 4)),
        q("0942dc22-d8d5-4ba8-8132-ab59c936026a", after(tree(85))),
        q("99e6dd13-39a4-4b9a-8797-2bdc3a7f5521", after(tree(156)), { faster: r`$1 + 5 + 25 + 125 = 156 = 12 \times 13$.` }),
        q("cde1cf78-6b55-4b60-ba42-e95a6e5c04e6", { trap: "x is at least 1, so one more 3 is always there: 39, not 13." }),
        q("332003d5-81a1-4508-9e8a-e8b21867cd36", { trap: r`Make the bases the same first: $27^5 = 3^{15}$.`, faster: r`$3^{13}(9 + 1)$: 10 is visible.` }),
      ],
      build: [
        ask("Always 3?", "Work out 7² − 4² and 7³ − 4³. Does 7 − 4 divide both?", "33 and 279. Yes, 3 divides both.", undefined, after(squareCut(7, 4, "difference"))),
        idea("Which factor is certain?", r`a^n - b^n \qquad a^n + b^n`, ["aⁿ − bⁿ: a − b always.", "aⁿ − bⁿ: a + b too, if n is even.", "aⁿ + bⁿ: a + b, only if n is odd."], squareCut(7, 4, "difference")),
        q("1479cdc5-0a31-4be9-a832-bfd85d87a3fe", after(bars(split("84", [41, "41"], [43, "43"]))), { faster: "The power 43 is odd, so 41 + 43 = 84 divides it." }),
        q("b42a682f-805e-4b00-8f98-c9a6b095d879", { faster: "17 + 19 = 36, and 18 divides 36. 25 is odd, so 0." }),
        q("c3d85830-6b5a-4dc4-84a5-fb4a4e6a930a", { trap: "30 is even, so both 97 − 14 = 83 and 97 + 14 = 111 divide it." }),
        q("7429272c-d3e5-4939-a8a7-0150e37f6f1d", { trap: r`5 − 2 = 3 is wrong. The powers differ: write $25^n - 8^n$ first.` }),
      ],
      exam: [
        q("c33df10e-4e99-4804-9da0-6b316d008f8b", after(bars(["13 + 16", [[13, "13"], [16, "16"]]], ["14 + 15", [[14, "14"], [15, "15"]]])), { faster: "Pair them: 13 + 16 = 29 and 14 + 15 = 29. The power is odd." }),
        q("ae842fca-4122-44b8-a495-50ce2c5c1f9f", { trap: "A positive integer n can be even. Then 500 need not divide it." }),
        q("e56cae63-17b4-4ae2-bf4a-9e55cf2ce448", { trap: "107 − 76 = 31, but 61 comes from 107 + 76 = 183. The power is even, so it counts." }),
        q("89543641-6269-42c1-b3e1-f8a381c4fc95", { trap: r`$3^{79} \times 5$ is divided by 1, 3, 5 and 9. Do not forget 1.` }),
        q("7917120d-2e25-4bea-a509-e5040607e444", { faster: r`Write all as powers of 2. $1 + 4 + 16 + 64 + 256 = 341 = 11 \times 31$.` }),
        ask("Two of a kind", r`What is the HCF of $2^6 - 1$ and $2^4 - 1$?`, r`HCF of 63 and 15 is 3, which is $2^2 - 1$.`, undefined, after(sharedPrimes(63, 15))),
        idea("HCF of powers less 1", r`\text{HCF}(2^a - 1,\; 2^b - 1) = 2^{\text{HCF}(a,b)} - 1`, ["Take the HCF of the powers.", "It works for any base."], sharedPrimes(63, 15)),
        q("36c715f8-1d88-4484-b2b9-f11e83d657e8", after(sharedPrimes(35, 91)), { faster: r`HCF of 35 and 91 is 7. $2^7 - 1 = 127$.` }),
        challenge("cd4be0e3-b63e-4b73-8938-6e1d95c1ebc7", { trap: r`Take out 9 first. Then put it back: $9(3^9 - 1) = 3^{11} - 9$.` }),
      ],
      close: [
        wrong("Look at the power", r`$327^n + 173^n$ is always divisible by 500`, "Only when n is odd. For n = 2 it fails."),
        recap("Same base: take out the smallest power.", "aⁿ − bⁿ: a − b always, a + b if n is even.", "aⁿ + bⁿ: a + b if n is odd.", "Make bases or powers match first."),
        ...homework("45631257-4e29-41f1-afd0-b35f4fefbdc5", "a9ffe28d-2a50-4499-a760-6f09e1f9ad93", "da3b1069-2ea2-4362-83a6-deaa17222627"),
      ],
    },
    {
      title: "Squares and numbers in a row",
      goal: "Use 8n + 1, factor pairs and products in a row to settle a statement.",
      recall: [
        ask("Next square", "13² − 12² = ?", r`$25 = 1 \times 25$.`, undefined, after(squareCut(13, 12, "difference"))),
        ask("In a row", "Of any two numbers in a row, how many are even?", "Exactly one."),
      ],
      basic: [
        ask("Divide by 8", "Square 3, 5, 7 and 9. What does each leave on 8?", "1 each time.", undefined, after(pinwheel(5))),
        idea("Odd squares are 8n + 1", r`7^2 = 4 \times 12 + 1 = 8 \times 6 + 1`, ["Four equal rectangles and 1 left.", "Each rectangle is k × (k + 1), which is even.", "So 8 divides all but 1."], pinwheel(7)),
        q("57ee2f23-da21-45ae-b9b4-f06ad667cc67", after(pinwheel(5)), { faster: "Try N = 3: 9 leaves 1 on 8." }),
        q("81b335c6-8bc4-4478-9e24-a4e045d18657", after(pinwheel(3)), { trap: "Each square leaves 1 on 4. The two together leave 2, so 4 never divides." }),
        ask("Three in a row", "Multiply 4 × 5 × 6. Which of 2, 3 and 6 divide it?", "All of them. One number is in the table of 3.", undefined, after(numbers(["4", "5", "6"], (n) => n === "6"))),
        idea("Numbers in a row", r`2 \text{ in a row} \to 2 \quad 3 \to 6 \quad 5 \to 120`, ["k in a row: 1 × 2 × … × k divides their product.", "Break an expression into numbers in a row.", r`$n^3 - n = (n-1)\,n\,(n+1)$.`], numbers(upTo(1, 12), (n) => Number(n) % 3 === 0)),
        q("8ab6516b-190d-4843-a4de-60b6905345fc", { faster: r`$n^5 - 5n^3 + 4n$ is five numbers in a row: n − 2 to n + 2.` }),
      ],
      build: [
        q("6dc40831-92f1-4603-a1ba-86083c7c2805", { trap: "Try n = 2: 2 × 3 × 4 = 24. 48 does not divide it.", faster: r`24 always divides x, so $24^2 = 576$ divides $x^2$. And 144 divides 576.` }),
        ask("Factor pairs", "Write 35 as a product in every way.", "1 × 35 and 5 × 7.", undefined, after(squares({ across: ["1", "2", "3", "4", "5", "6", "7"], down: ["1", "2", "3", "4", "5"], shade: () => true, note: "5 × 7 = 35" }))),
        idea("Difference of two squares", r`m^2 - n^2 = (m-n)(m+n)`, ["List the factor pairs of the number.", "Both even, or both odd. A mixed pair fails.", "Half the sum is m. Half the gap is n."], squareCut(5, 2, "difference")),
        q("9ca86203-acc2-437f-9df1-b3a14dcb0742", after(squareCut(6, 1, "difference"))),
        q("b9390011-56d4-4d7e-86b5-c7b9f9647829", after(squareCut(9, 3, "difference")), { trap: "1 × 72, 3 × 24 and 8 × 9 mix odd and even. They give no whole numbers." }),
        q("8806193a-cb43-4026-80d2-b2d7cb2a28ba", { faster: "199 is prime, so 1 × 199: m = 100, n = 99." }),
      ],
      exam: [
        q("a44ce3ef-5c6f-4b55-bf10-3906aad2dd7a", after(squareCut(8, 4, "difference")), { trap: "1 × 48 and 3 × 16 mix odd and even. Only three pairs work." }),
        q("c2ce1576-c5e7-4974-a65b-4f4511e6e7da", { faster: r`$97^2 = 9409$. So take away 1.` }),
        q("234d9155-9205-4416-9869-f044ec48bb5d", after(numberLine(900, 1100, [961, "31²"], [1024, "32²"])), { trap: r`$1000$ is a cube, not a square. $31^2 = 961$, so go to $32^2$.` }),
        q("4a188dfd-c030-4bef-a34d-a6a7711b2533", { faster: "An even power of an odd number is an odd square, so it leaves 1 on 8. And 1 + 8 + 27 = 36 = 9 × 4." }),
        q("a25f1e62-16c8-4044-b560-93a975f292a7", { faster: r`Try n = 1: $24 + 1 = 25$. Try n = 2: $120 + 1 = 121$. Odd squares.` }),
        q("2ff6b1e6-80f2-4ed1-ba1b-89274d9fda48", { faster: "Take 1, 2 and c = 2: 1 + 4 + 4 = 9 = 3²." }),
        q("afbb108a-0455-4dcb-a50e-cfd1562e076f", after(bars(["5² + 6² + 7²", [[25, "25"], [36, "36"], [49, "49"]]])), { faster: r`110 is about $3 \times 36$, so the middle number is 6.` }),
        challenge("714e22f1-bf42-4455-adb8-b25729f75512", { trap: "n can be negative. The two values are −8 and −11." }),
      ],
      close: [
        wrong("Match the pair", r`$72 = 1 \times 72$, so there is a pair of squares`, "m = 36.5 is not whole. Both factors must be even, or both odd."),
        recap("Odd square = 8n + 1.", "k in a row: divisible by 1 × 2 × … × k.", "m² − n²: factor pairs, both even or both odd.", "Test a statement with small numbers first."),
        ...homework("38982266-22a5-466d-acbf-e7a2125f9a88", "4f74a5b8-cb53-49a9-b309-1fe241b522a7", "eb3dbf2d-8675-46ec-a92f-a89cc8f3e00e", "0894de80-e14b-46f7-b3d8-1c624cbaf204", "71f958e8-12b4-416d-85b4-5492cc022335"),
      ],
    },
  ],
);
