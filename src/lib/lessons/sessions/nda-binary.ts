import { columns, numbers, squares } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];
/** The place values of a byte or less, with the ones that make n filled. */
const bits = (n: number, width = 8) => {
  const places = PLACES.slice(PLACES.length - width);
  return numbers(places.map(String), (_, i) => (n & places[i]) !== 0, width);
};
/** Binary rows under their place values, one row a number. */
const rows = (width: number, ...list: [string, number][]) =>
  squares({
    across: Array.from({ length: width }, (_, i) => `${2 ** (width - 1 - i)}`),
    down: list.map(([name]) => name),
    shade: (a, d) => (list[d][1] & (2 ** (width - 1 - a))) !== 0,
    inside: (a, d) => ((list[d][1] & (2 ** (width - 1 - a))) !== 0 ? "1" : "0"),
  });
const cols = (...values: [string, number][]) => columns(...values.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));

/** NDA Binary Numbers. From /notes/nda-maths/binary-numbers and the past questions. */
export const NDA_BINARY = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Binary Numbers", slug: "nda-binary" },
  [
    {
      title: "Convert, add, divide",
      goal: "Move between base 2 and base 10, then add and divide binary numbers.",
      recall: [
        ask("Powers of 2", "Say the powers of 2 from 1 to 128.", "1, 2, 4, 8, 16, 32, 64, 128.", undefined, after(numbers(PLACES.slice().reverse().map(String), () => true, 8))),
        ask("Make 13", "Which powers of 2 add to make 13?", "8 + 4 + 1.", undefined, after(bits(13, 4))),
      ],
      basic: [
        ask("Read it", "What is (1011)₂ in ordinary numbers?", "8 + 2 + 1 = 11.", undefined, after(bits(11, 4))),
        idea("Place values", r`(1011)_2 = 8 + 0 + 2 + 1 = 11`, ["Places grow leftward, starting with 1.", "Add only the places that hold a 1.", "To write a number, take the biggest power first.", "Divide by 2 again and again: read remainders from the bottom up."], bits(11)),
        q("cc63e49b-12e8-44a2-92ef-0e01cb6555ca", after(bits(175))),
        q("df057840-236b-4035-8c6c-88d4f07ab33b", { trap: "After the point the places are 1/2, 1/4, 1/8, 1/16." }, after(cols(["32", 32], ["16", 16], ["8", 8]))),
        q("f0eb1818-f218-4fab-a15c-59a90876333f", { faster: "31 is one less than 32, so it is five 1s." }, after(bits(31))),
        q("adc37248-f2da-4904-863e-6399eab24851", { faster: "Put c = 1, d = 0: 101100111000 is 2048 + 512 + 256 + 32 + 16 + 8." }),
      ],
      build: [
        worked("Carry the 1", "Add (1011)₂ and (0110)₂.", ["Right to left: 1 + 0 = 1.", "1 + 1 = 10: write 0, carry 1.", "Then 0 + 1 + carry = 10, then 1 + 0 + carry = 10."], "(10001)₂, which is 17.", after(rows(5, ["a", 11], ["b", 6], ["sum", 17]))),
        idea("Add and divide", r`1+1 = (10)_2, \qquad 1+1+1 = (11)_2`, ["Carry as in ordinary addition, but at 2.", "For division, changing to base 10 is usually quickest.", "Change the answer back to base 2 if the options are binary."], rows(5, ["a", 11], ["b", 6], ["sum", 17])),
        q("a6c8238a-447f-43e1-acee-359765a3468b", { faster: "365 + 35 = 400, which is 256 + 128 + 16." }),
        q("7c2ecaea-de4a-438e-b469-c9f8f0a50aea", { faster: "115 ÷ 23 = 5." }),
        q("6665d7a0-397d-48f7-9f6d-e43db11fa0a8", { trap: "The question asks remainder first, then quotient." }, after(cols(["number", 46], ["6 × 7", 42], ["left", 4]))),
      ],
      exam: [
        q("42f1bd5b-9990-4e90-aed8-84c92e8373c8", { faster: "The third number is 365 − 27 − 182 = 156, so x = 1 and y = 0." }, after(rows(9, ["a", 27], ["b", 182], ["c", 156]))),
        q("a6c135f7-a85b-48d6-95e8-e1c250acdcfb", { trap: "Check the whole sum: 1, 1, 0 gives 29 + 11 = 40, but 100000 is 32." }, after(rows(6, ["a", 21], ["b", 11], ["sum", 32]))),
        challenge("cd912bdb-d3b4-48c1-9c42-749f06868e45", { faster: "15 = 9 + 6, and when x = y + z the expression is 0." }, after(cols(["y", 9], ["z", 6], ["x", 15]))),
      ],
      close: [
        wrong("Reading upward", "Remainders of 13 read from the top: 1011", "Read from the bottom: 1101, which is 8 + 4 + 1.", bits(13, 4)),
        recap("Places are 1, 2, 4, 8 from the right.", "Carry at 2.", "Divide in base 10, answer in base 2.", "Unknown digits are only 0 or 1."),
        ...homework("06ea32b0-922b-4e84-b489-42f983c1e514", "27475b8d-f2e6-47cd-8c63-00a30208ceae", "313dc91a-6269-4186-bae7-7a72815510b0", "75ca3a83-15e1-4c00-8626-d5cad142d261", "85de8492-e190-497c-b6ac-831562e9c5da", "35dabfaf-9069-472a-aa1c-ebe4e292f968"),
      ],
    },
  ],
);
