import type { LessonPicture } from "../types";
import { columns } from "../figures";
import { bars, fits, rupees, split, withAnswer } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const after = (picture?: LessonPicture) => picture && withAnswer(picture);
const round = (n: number) => +n.toFixed(2);

/** The sum, then its interest: one box for each year (or whatever each part is). */
function grown(sum: number, ...interest: number[]) {
  const all = round(interest.reduce((a, b) => a + b, sum));
  return bars([`amount ${rupees(all)}`, [sum, ...interest].map((n, i): [number, string] => [n, fits(n, all, `${i ? "+" : ""}${rupees(n)}`)])]);
}
const yearly = (sum: number, each: number, years: number) => grown(sum, ...Array.from({ length: years }, () => each));

/** The sum as one box, repeated: how many times it is after so long. */
const times = (...rows: [string, number][]) =>
  bars(
    ...rows.map(([name, n]): [string, [number, string][]] => {
      const most = Math.max(...rows.map((x) => x[1]));
      const whole = Array.from({ length: Math.floor(n + 1e-9) }, (_, i): [number, string] => [1, fits(1, most, i ? "+1" : "sum")]);
      const rest = round(n - whole.length);
      return [name, rest > 0 ? [...whole, [rest, ""]] : whole];
    }),
  );

/** The amount at each moment, one column each. */
const stages = (...list: [string, number, string?][]) => columns(...list.map(([name, n, says]): [string, [number, string][]] => [name, [[n, says ?? rupees(n)]]]));
/** Compound interest: the amount at the start and after each period. */
const growth = (sum: number, factor: number, periods: number, each = "year") =>
  stages(...Array.from({ length: periods + 1 }, (_, i): [string, number, string] => {
    const now = sum * factor ** i;
    return [i ? `${each} ${i}` : "start", now, rupees(Math.round(now))];
  }));

/** Two years' interest: the second year earns the same again, and interest on the first year's. */
const extra = (first: number, more: number, each = "year") =>
  bars([`interest, ${each} 1`, [[first, rupees(first)]]], [`interest, ${each} 2: ${rupees(round(first + more))}`, [[first, rupees(first)], [more, fits(more, first + more, rupees(more))]]]);

/** A loan: each year it grows, then a payment comes off the top. */
function owed(loan: number, factor: number, ...paid: number[]) {
  let left = loan;
  return columns(
    ["loan", [[loan, rupees(loan)]]],
    ...paid.map((pay, i): [string, [number, string][]] => {
      const due = left * factor;
      left = Math.max(0, due - pay);
      return [`year ${i + 1}`, left > 1 ? [[left, left > loan / 6 ? "left" : ""], [pay, "paid"]] : [[due, rupees(Math.round(due))]]];
    }),
  );
}

/** AFCAT Simple and Compound Interest. From /notes/afcat-maths/interest, shortened. */
export const AFCAT_INTEREST = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Simple and Compound Interest", slug: "afcat-interest" },
  [
    {
      title: "Simple interest: the same every year",
      goal: "Find the interest, the amount, the sum, the rate or the time.",
      recall: [
        ask("Per cent of", "What is 9% of ₹10,000?", "₹900."),
        ask("Months to years", "What part of a year is 8 months?", r`$\frac{8}{12} = \frac23$.`),
      ],
      basic: [
        ask("Rent for money", "You borrow ₹10,000. The rent is 9% a year. How much do you return after 2 years?", "₹11,800.", undefined, after(yearly(10000, 900, 2))),
        idea("Simple interest", r`SI = \dfrac{P \times R \times T}{100}`, ["P is the sum, R the rate a year, T the years.", "Every year adds the same interest.", "Amount = P + SI."], yearly(1000, 200, 3)),
        q("0e015e2b-21e4-4758-8aa3-1d6a8296a26a", after(yearly(10000, 900, 2))),
        q("106075c9-a587-4022-8b4b-c7f5381b4316", after(grown(1600, 120, 120, 120, 60))),
        q("15454b7f-2767-4f8e-9c7f-f0ca833f79a8", after(grown(10000, 600))),
        q("0dbc14da-8dc8-4d85-86c4-dc1e950ae613", after(bars(["₹8,000 for 3 years", [[960, "₹960"], [960, "₹960"], [960, "₹960"]]], ["₹6,000 for 2 years", [[600, "₹600"], [600, "₹600"]]]))),
      ],
      build: [
        ask("Go backwards", "₹2,000 becomes ₹3,200 in 6 years. How much interest is that each year?", "₹200. That is 10% of ₹2,000.", undefined, after(yearly(2000, 200, 6))),
        idea("Find what is missing", r`R = \dfrac{100 \times SI}{P \times T}`, ["First take away: SI = amount − P.", r`$T = \frac{100 \times SI}{P \times R}$ and $P = \frac{100 \times SI}{R \times T}$.`, "Or say it as a per cent of the sum: 5% for 4 years is 20%."]),
        q("20628017-d435-4fb9-87d0-6272314c47f0", after(yearly(2000, 200, 6))),
        q("2b542d30-8b1b-44da-a07e-55d76929fa89", after(yearly(25000, 1500, 4))),
        q("02cd908a-68d1-458f-b69f-fc4c04191425", after(yearly(8000, 840, 2))),
        q("2702636d-9535-44ac-882d-8665db6e5f52", after(yearly(7500, 375, 4))),
        q("42ecb9ae-6ef3-403e-a332-c21b337dbdc9", after(yearly(4000, 320, 7))),
      ],
      exam: [
        ask("All in per cents", "4% a year for 8 years. The interest is what per cent of the sum?", "32%. So 68% of the sum is still more than the interest.", undefined, after(bars(["sum 100%", [[32, "interest 32"], [68, "68 more"]]]))),
        q("5eec35fb-9cba-4cdd-96d0-ca172a4a17a8", after(bars(["sum ₹500", [[160, "SI ₹160"], [340, "₹340"]]]))),
        q("32d33323-b0d4-4b1e-a9f0-9d4df9e42ab2", after(bars(["interest: 30% of the sum", [[12, "3 × 4%"], [8, "4 × 2%"], [10, "2 × 5%"]]]))),
        q("2f9ded76-71f5-47d2-b384-2c5277ab5351", after(grown(25000, 5625))),
        q("c434f0b9-1788-47ae-8ce1-bc1d42bf6a2a", after(bars(["7 quarters of 1%", [1, 2, 3, 4, 5, 6, 7].map((): [number, string] => [1, "₹160"])]))),
        q("ce6c7033-a823-44ff-9ffd-76643e5f3288", after(bars(["a year, 365 days", [[146, "146 days"], [219, "219"]]]))),
        challenge("782b83b2-9ffa-4eb9-b172-073f6bf99812"),
      ],
      close: [
        wrong("Time must be in years", r`₹10,000 at 9% for 8 months: $10000 \times 9 \times 8 \div 100$`, r`$T = \frac{8}{12}$, so SI = ₹600`, bars(["9% for 12 months", [[600, "8 months ₹600"], [300, "₹300"]]])),
        recap("SI = PRT ÷ 100.", "The same interest every year.", "Amount = sum + interest.", "Months: divide by 12. Quarter rate: 4 in a year."),
        ...homework("24e0aef9-ad95-4830-a4d1-064a23de9de8", "9113787c-8a3d-4c74-b2f3-441f2d8dfed8", "34012c87-3521-43cc-9288-d2a1424b09b7", "2f828938-9966-4a13-8f14-dd763e3e926c", "5b46c5ac-0da2-4812-9d03-00c9507227e2", "35e82e93-85d6-4db3-a559-e7960cf0ad33"),
      ],
    },
    {
      title: "Two amounts, one sum",
      goal: "Use the amounts of two different years to find the sum, the rate and any other year.",
      recall: [
        ask("Take away", "An amount is ₹1,180. The interest in it is ₹180. What is the sum?", "₹1,000.", undefined, after(grown(1000, 180))),
        ask("Find the rate", "₹600 earns ₹60 a year. What rate?", "10%.", undefined, after(yearly(600, 60, 1))),
      ],
      basic: [
        ask("One year apart", "A sum is ₹850 after 3 years and ₹925 after 4 years. What is one year's interest?", "₹75.", undefined, after(bars(["3 years", [[850, "₹850"]]], ["4 years", [[850, "₹850"], [75, "75"]]]))),
        idea("The gap is interest", r`\text{one year} = \dfrac{A_2 - A_1}{T_2 - T_1}`, ["The sum is the same, so the gap is only interest.", "Take the years of interest off: that is the sum.", "Then find the rate on the sum."], yearly(600, 60, 7)),
        q("b36d4c0a-5237-4b94-a90b-235cde6adef9", after(yearly(625, 75, 4))),
        q("e569af54-0cee-4d05-8ade-3fb03f8a38cb", after(yearly(600, 60, 7))),
        q("bdae9e43-3e76-4b81-90d5-28fa26565c7d", after(yearly(1080, 90, 3))),
        q("0c64129a-2168-48ef-b88b-4fca081badf8", after(yearly(1936, 242, 3))),
      ],
      build: [
        worked("Three years apart", "₹2,240 after 2 years and ₹2,600 after 5 years. Find the sum.", ["Gap: $2600 - 2240 = 360$ for 3 years.", "One year: ₹120.", "Two years: ₹240.", "Sum: $2240 - 240$."], "₹2,000.", yearly(2000, 120, 5)),
        q("4496debb-1aa9-4d5d-9fc0-c411c67f4f77", after(yearly(2450, 150, 7))),
        q("456bef03-5d91-4e6c-9bce-d0fa916f3e50", after(yearly(12000, 750, 7))),
        q("e6db6970-f63a-425c-9832-790272590a76", after(yearly(975, 195, 5))),
        q("4c9a2de0-2707-470e-a7e4-e2f97155d8a0", after(yearly(8520, 426, 6))),
      ],
      exam: [
        ask("Change the rate", "The interest is ₹1,200 in 4 years. The rate goes up to 1.5 times. What is the interest in 5 years?", "₹2,250. One year was ₹300, now it is ₹450.", undefined, after(bars(["4 years", [[300, "₹300"], [300, "₹300"], [300, "₹300"], [300, "₹300"]]], ["5 years, 1.5 times", [[450, "₹450"], [450, "₹450"], [450, "₹450"], [450, "₹450"], [450, "₹450"]]]))),
        q("233b3e15-0a04-4bfe-8c59-d10b1ec2d88d", after(yearly(6000, 450, 5))),
        q("f5b6a25d-4402-498b-9272-70a01551d1ef", after(grown(5000, 1200, 1800))),
        q("59c2f308-0691-465c-85e3-00feecbf17ed", after(yearly(6240, 480, 6))),
        q("b18a73b5-99cb-41ab-91f8-0f587a618704", after(grown(4000, 1000, 400, 800))),
        q("83b3a602-af62-4d26-92d1-108648233014", after(yearly(10000, 500, 8))),
        challenge("104bd120-0329-4abf-9ca0-1d6969a357f4", after(yearly(1102.5, 94.5, 7))),
      ],
      close: [
        wrong("The base is the sum", "₹850 then ₹925: rate = 75 on 850", "Sum = $850 - 225 = 625$, so the rate is 12%", yearly(625, 75, 4)),
        recap("Two amounts: the gap is interest.", "Divide by the years between them.", "Take interest off to get the sum.", "The rate is always on the sum."),
        ...homework("4cbd1438-6cec-4200-9419-2357a9b51e9a", "230e2ccf-e458-483e-8e9d-f28604e31c81", "46ba6476-80f0-4bbd-928f-75b2404f3cc9", "6fa8c79e-b1a1-4c98-88fe-54eac5137470", "b852867d-d60b-47d6-8808-cc27d0ab0a7d", "eb7e94ed-3b5d-4b0a-84cc-2dcaf8c8fc6b"),
      ],
    },
    {
      title: "Change the rate, or split the money",
      goal: "Compare two interests, and find how a sum was divided.",
      recall: [
        ask("Points", "8% for 5 years. The interest is what per cent of the sum?", "40%."),
        ask("Share", "Split ₹6,000 in the ratio 2 : 1.", "₹4,000 and ₹2,000.", undefined, after(bars(split("₹6,000", [4000, "₹4,000"], [2000, "₹2,000"])))),
      ],
      basic: [
        ask("Only the extra matters", "The rate goes up by 4% for 3 years. How much more interest, as a per cent of the sum?", "12% of the sum.", undefined, after(bars(["old rate", [[15, "old interest"]]], ["new rate", [[15, "old interest"], [12, "12% more"]]]))),
        idea("Difference of two interests", r`D = \dfrac{P \,(R_1 T_1 - R_2 T_2)}{100}`, ["Work out RT for each.", "Take away.", "The gap is that per cent of the sum."]),
        q("6fd18eb9-e8c3-4dbf-aad2-aa30171b8692", after(bars(split("sum ₹5,000", [12, "₹600"], [88, "88%"])))),
        q("fdb39739-f676-456d-899d-02f304f7811b", after(bars(["4 years", [[30, "30%"]]], ["5 years", [[30, "30%"], [7.5, "₹150"]]]))),
        q("0f43c4cb-81d3-4018-9e9e-73c48b00d40c", after(bars(["at 6%", [[3600, "₹3,600"]]], ["at 8%", [[3600, "₹3,600"], [1200, "+₹1,200"]]]))),
        q("30d0787c-e31c-424d-89b5-a7153195995d", after(bars(["at 5%", [[1200, "₹1,200"]]], ["at 7%", [[1200, "₹1,200"], [480, "+₹480"]]]))),
      ],
      build: [
        ask("Same interest", "₹900 at 6% earns as much as ₹540 at 5% for 4 years. Does ₹900 need more time or less?", "Less: 2 years.", undefined, after(bars(["₹900", [[54, "₹54"], [54, "₹54"]]], ["₹540", [[27, "₹27"], [27, "₹27"], [27, "₹27"], [27, "₹27"]]]))),
        idea("Equal interests", r`P_1 R_1 T_1 = P_2 R_2 T_2`, ["The 100 cancels.", "Changed only one thing? Scale by that one.", "Interest 540 at 9% is 720 at 12%."]),
        q("84aad400-d8dd-43f0-ae86-6b44e3b18787", after(bars(["₹900", [[54, "₹54"], [54, "₹54"]]], ["₹540", [[27, "₹27"], [27, "₹27"], [27, "₹27"], [27, "₹27"]]]))),
        q("8286babe-dd61-427e-a0cf-3967f129b56f", after(bars(["₹1,800, 8 years", [[864, "₹864"]]], ["₹2,400, 10 years", [[864, "₹864"]]]))),
        q("6e868039-2b92-46d3-87f6-9fc552da7801", after(bars(["at 9%", [[540, "₹540"]]], ["at 12%", [[540, "₹540"], [180, "+₹180"]]]))),
        q("76d80500-d97d-46ac-b88c-e9438f57011d", after(bars(["before", [[600, "₹600"]]], ["after", [[1440, "₹1,440"]]]))),
      ],
      exam: [
        worked("Two parts", "₹12,000, part at 10% and part at 15%. Interest in 2 years is ₹3,000. Find the part at 10%.", ["All at 10%: ₹2,400.", "Short by ₹600.", "Moving money to 15% adds 5% for 2 years, 10%.", "So ₹6,000 is at 15%."], "₹6,000 at 10%.", bars(["interest", [[2400, "all at 10%: ₹2,400"], [600, "₹600"]]])),
        q("d82879a6-4924-48ec-99cc-bbf2085d91fd", after(bars(split("₹10,000", [6000, "at 8%: ₹6,000"], [4000, "at 6%"])))),
        q("f2c0f355-0eff-4e36-86bc-391364791ed9", after(bars(split("₹6,000", [4000, "first ₹4,000"], [2000, "₹2,000"])))),
        q("09f1e733-610f-4d78-8288-8bceb129b372", after(bars(["6% for 4 years", [[24, "24%"]]], ["4% for 5 years", [[20, "20%"], [4, "₹240"]]]))),
        q("83d0580c-3415-4063-9bbf-f28ea7fad915", after(bars(["before", [[360, "₹360"]]], ["after", [[600, "₹600"]]]))),
        q("50888e7a-bd75-4b3d-b3ef-459cee9d96c8", after(bars(["8% for 15 months", [[8, "8%"], [2, "₹90"]]], ["12% for 8 months", [[8, "8%"]]]))),
        challenge("eae88de1-8d32-4464-98da-d07597608f13", after(bars(["3 parts at 8%", [[48, "48"]]], ["4 parts at 10%", [[48, "48"], [32, "₹160"]]]))),
      ],
      close: [
        wrong("Count the years", "4% more for 3 years = 4% of the sum", "$4 \\times 3 = 12$% of the sum", bars(["extra", [[4, "4%"], [4, "4%"], [4, "4%"]]])),
        recap("Compare with R × T.", "The gap is a per cent of the sum.", "Equal interests: PRT = PRT.", "Two parts: pretend all is at the low rate."),
        ...homework("1443e59c-af48-4c57-a037-6d08d599ff01", "26f986ca-d93e-4ea4-9bc4-4a6f592d1acc", "2aaa24ff-9dcb-45dd-9629-adddeb5ab904", "b638966a-d83b-450a-88b0-aa7fc9187261", "d270f368-035a-42ee-bb35-8cdf0cd735f0", "976f9254-e111-4d04-9fbf-fb59c8220a6f"),
      ],
    },
    {
      title: "Double, triple, n times at simple interest",
      goal: "Find how long, or at what rate, a sum grows to so many times itself.",
      recall: [
        ask("Double", "A sum doubles. The interest is what per cent of the sum?", "100%.", undefined, after(times(["start", 1], ["double", 2]))),
        ask("Triple", "A sum becomes 3 times. How many sums of interest is that?", "2.", undefined, after(times(["start", 1], ["3 times", 3]))),
      ],
      basic: [
        ask("How fast?", "A sum doubles in 10 years. What rate is that?", "10%. It earns 100% in 10 years.", undefined, after(times(["start", 1], ["10 years", 2]))),
        idea("n times", r`R \times T = 100\,(n - 1)`, ["Becoming n times needs n − 1 sums of interest.", "The first box is your own money.", "40% more means RT = 40."], times(["start", 1], ["n = 4", 4])),
        q("3744d21a-740b-4f90-bd86-c0b51ada20f0", after(times(["start", 1], ["10 years", 2]))),
        q("3a36068d-82c1-4455-bfed-3eea8fabd21e", after(times(["start", 1], ["12 years", 4]))),
        q("e13b255e-215f-4847-9947-e83e7842e76a", after(bars(["sum + 40%", [[100, "sum"], ...[1, 2, 3, 4, 5, 6, 7, 8].map((): [number, string] => [5, ""])]]))),
        q("2fb3e713-2248-4f4b-902b-4bb2b3696ab5", after(bars(["sum, and its interest", [[8, "sum"], [3, "3 eighths"]]]))),
      ],
      build: [
        ask("Double, then triple", "It doubles in 10 years. Does it take 15 or 20 years to become 3 times?", "20 years. One more sum of interest takes 10 more years.", undefined, after(times(["10 years", 2], ["20 years", 3]))),
        idea("Same time for each box", r`\dfrac{T_2}{T_1} = \dfrac{n_2 - 1}{n_1 - 1}`, ["Count the boxes of interest, not the times.", "2 times: 1 box. 3 times: 2. 7 times: 6.", "Time goes with the boxes."], times(["9 years", 3], ["27 years", 7])),
        q("86118c21-2e99-45c6-a836-1728cc4997a8", after(times(["10 years", 2], ["20 years", 3]))),
        q("b1045c0f-4d7f-416b-be65-1382c4ff8495", after(times(["8 years", 1.5], ["16 years", 2]))),
        q("5ef66d21-9e37-4355-8bcb-c3fe9bb32306", after(times(["9 years", 3], ["27 years", 7]))),
        q("5b7a461b-606b-4b73-8adb-d824a21b2ab3", after(times(["15 years", 4], ["30 years", 7]))),
      ],
      exam: [
        ask("With a part", "A sum becomes 2.5 times in 6 years. What does it earn each year?", "0.25 of the sum.", undefined, after(times(["6 years", 2.5]))),
        q("524e2787-463f-4804-94c0-b7233e7c70de", after(times(["6 years", 2.5], ["12 years", 4]))),
        q("babd5202-c50f-4498-b429-97c2a65737df", after(times(["8 years", 2], ["32 years", 5]))),
        q("e2c3a531-983f-448c-914e-54a9fc2679c7", after(times(["8 years", 3], ["20 years", 6]))),
        q("000e7299-ca1e-4b1a-ac97-a9637a195c2a", after(times(["8 years", 7 / 3], ["12 years", 3]))),
        q("668dea8c-1d72-415a-9e5f-c51b6f025438", after(times(["1.5 years", 1.125], ["6 years", 1.5]))),
        challenge("e34bdb9e-131d-4d15-942b-4bee83ba7352", after(times(["13 years", 3.6], ["21 years", 5.2]))),
      ],
      close: [
        wrong("Do not scale the times", "2 times in 10 years, so 4 times in 20 years", "1 box in 10 years, so 3 boxes in 30 years", times(["10 years", 2], ["30 years", 4])),
        recap("n times needs n − 1 sums of interest.", "RT = 100(n − 1).", "Time goes with the boxes of interest."),
        ...homework("408ca123-effd-4093-9750-229b0f01ecde", "07487ed1-7e1f-40ea-b9b3-52781cb361d5", "041ec63a-6994-4e25-a0eb-e8fac96e8336", "2c69ead7-5686-4ae0-8405-e6ceffda822a", "4c16a4b2-87ac-476c-a1b6-7631b701aff9", "c0b57e78-f783-42b9-824a-17833694219a"),
      ],
    },
    {
      title: "Compound interest: interest on interest",
      goal: "Find the amount, the interest or the sum when interest is added every year.",
      recall: [
        ask("Up 10%", "What do you multiply by to add 10%? To add it twice?", "1.1, then $1.1^2 = 1.21$."),
        ask("Know these", "What are $1.1^3$ and $1.05^2$?", "1.331 and 1.1025."),
      ],
      basic: [
        ask("Year 2", "₹1,000 at 10%. Year 1 adds ₹100. Now you have ₹1,100. What does year 2 add?", "₹110. The interest earns too.", undefined, after(bars(["start", [[1000, "₹1,000"]]], ["year 1", [[1000, "₹1,000"], [100, "100"]]], ["year 2", [[1100, "₹1,100"], [110, "110"]]]))),
        idea("Multiply every year", r`A = P\left(1 + \dfrac{R}{100}\right)^{T}`, ["Each year multiplies by the same number.", "CI = A − P.", "2 years at 10%: 21%. 3 years at 10%: 33.1%."], growth(1000, 1.2, 3)),
        q("620e9cf2-50e7-46d4-a8dd-687eaa5c4852", after(growth(20000, 1.1, 2))),
        q("133f0418-5760-41c7-98a5-5435a74629a5", after(growth(3000, 1.12, 2))),
        q("4d07629a-dfb8-4d78-8f4a-ed5e801e4edd", after(growth(2500, 1.04, 2))),
        q("4ee3d7b1-634b-420d-a20d-e72c946bb95f", after(growth(12000, 1.05, 3))),
      ],
      build: [
        ask("Going down", "A ₹1,20,000 car loses 5% of its value each year. What do you multiply by?", "0.95 every year.", undefined, after(stages(["new", 120000, "120000"], ["year 1", 114000, "114000"], ["year 2", 108300, "108300"], ["year 3", 102885, "102885"]))),
        idea("Going back", r`P = \dfrac{A}{\left(1 + \frac{R}{100}\right)^{T}}`, ["Amount to sum: divide.", "Given only the CI? It is a per cent of the sum.", "8% for 2 years: 16.64% of the sum."]),
        q("7470f8e7-3fc1-40f4-bc7d-56a8e9223404", after(growth(4000, 1.05, 3))),
        q("0df475ff-2d5d-4fbf-8c25-d320878dccd6", after(stages(["new", 120000, "120000"], ["year 1", 114000, "114000"], ["year 2", 108300, "108300"], ["year 3", 102885, "102885"]))),
        q("05ea7ef8-2ec7-4089-a24e-b0e9d307c448", after(growth(11000, 1.1, 3))),
        q("4fb915b8-8c3d-46c8-ac6e-5d96902db0df", after(growth(10000, 1.08, 2))),
      ],
      exam: [
        ask("Interest of one year", "₹12,000 at 20%. What are the interests of years 1, 2 and 3?", "₹2,400, ₹2,880 and ₹3,456.", undefined, after(stages(["year 1", 2400], ["year 2", 2880], ["year 3", 3456]))),
        q("179dcd9e-e4d3-4d55-9e33-0102201a1d88", after(stages(["year 1", 2400], ["year 2", 2880], ["year 3", 3456]))),
        q("5edbefca-77d7-4a2b-8df2-73c73ff9adf3", after(stages(["year 1", 3000], ["year 2", 3600], ["year 3", 4320]))),
        q("26e3249f-327d-4448-b47a-c83ecfac65bc", after(stages(["year 1", 1200], ["year 2", 1440]))),
        q("0799d044-2888-4811-9de2-a38bbad013d8", after(growth(156.25, 1.04, 2))),
        q("478ec3a0-7ef9-4176-b4c1-3db30742d523", after(bars(["CI, 1 year", [[1600, "₹1,600"]]], ["SI, 2 years", [[1800, "₹1,800"], [1800, "₹1,800"]]]))),
        challenge("b33012c8-48d4-4127-b989-de480ee5e53a", after(stages(["start", 18000], ["year 2", 21780], ["+ 6 months", 22869]))),
      ],
      close: [
        wrong("Do not add the per cents", "10% for 2 years is 20%", r`$1.1 \times 1.1 = 1.21$, so it is 21%`, bars(["start", [[1000, "₹1,000"]]], ["year 1", [[1000, "₹1,000"], [100, "100"]]], ["year 2", [[1100, "₹1,100"], [110, "110"]]])),
        recap("Each year multiplies.", "CI = amount − sum.", "Going back: divide.", "One year's interest is on that year's start."),
        ...homework("17a14388-dad2-4b01-8a9b-edb208760416", "4b339978-41b0-41ac-98df-bb00945ca8e3", "1e102848-2ad5-40a2-b860-aaa9c4116228", "388a19b6-e383-4e55-af1b-a7640137cdcf", "4973257c-1d5f-4592-8248-2634115a32da", "2ec3b426-59d2-4e83-a7cc-b99428634fab"),
      ],
    },
    {
      title: "Compound interest: find the rate or the time",
      goal: "Read the yearly multiplier from two amounts.",
      recall: [
        ask("Square roots", "What is the square root of 1.21? Of 1.44?", "1.1 and 1.2."),
        ask("Which power?", "1.331 is 1.1 to what power?", "3."),
      ],
      basic: [
        ask("Rate from two years", "₹3,600 becomes ₹4,356 in 2 years. By how many times did it grow in all?", "1.21 times. So 1.1 times each year.", undefined, after(growth(3600, 1.1, 2))),
        idea("Divide, then take the root", r`\left(1 + \dfrac{R}{100}\right)^{2} = \dfrac{A}{P}`, ["Amount ÷ sum first.", "Two years: square root. Three years: cube root.", "Know 1.05², 1.08², 1.12², 1.1³."], growth(3600, 1.1, 2)),
        q("19299c80-63f0-4ff8-9ec7-ac96e7b21acf", after(growth(3600, 1.1, 2))),
        q("3c0877e5-d1e7-4e75-bde0-40ddff295e1b", after(growth(6000, 1.05, 2))),
        q("161763e9-3ec8-4d2c-8f1e-c0cd3746a558", after(growth(6250, 1.08, 2))),
        q("645d1ceb-c5eb-406f-85ba-c354c29420dd", after(growth(7500, 1.12, 2))),
      ],
      build: [
        ask("How many years?", "₹2,000 becomes ₹2,662 at 10%. How many years?", "3: $2662 \\div 2000 = 1.331 = 1.1^3$.", undefined, after(growth(2000, 1.1, 3))),
        q("7159b175-057b-40ce-9def-8b95858c7167", after(growth(2000, 1.1, 3))),
        q("4424ed70-594e-4154-8f9f-d3d5124201b1", after(growth(30000, 1.07, 2))),
        q("5f523bbe-d954-431d-84ec-b8502de47e9f", after(growth(1200, 1.1, 2))),
        idea("Two years in a row", r`1 + \dfrac{R}{100} = \dfrac{A_3}{A_2}`, ["Next year ÷ this year is the multiplier.", "The base is the earlier amount.", "Then divide back to the sum."], growth(10000, 1.1, 3)),
        q("18236753-48bd-4e7f-80f8-57444d913255", after(growth(10000, 1.1, 4))),
      ],
      exam: [
        ask("From 2 and 3 years", "₹2,916 after 2 years, ₹3,149.28 after 3. What is the rate?", "8%: ₹233.28 on ₹2,916.", undefined, after(growth(2500, 1.08, 3))),
        q("2ca2544f-9db4-45ef-bb6c-2a6cc7fcf30e", after(growth(2500, 1.08, 3))),
        q("61e7d22f-55e1-4d53-b032-3956a44e9556", after(growth(5000, 1.08, 3))),
        q("8ddd5ab9-f1db-4750-99aa-0e2aca15b53f", after(growth(5000, 1.08, 3))),
        q("7b62e832-23ab-4602-9cb6-867a5df418aa", after(stages(["year 1", 8000], ["year 2", 9200]))),
        q("4e37cd9a-51ad-4f15-90b7-3eedcfee7532", after(growth(9000, 1.1, 3))),
        challenge("e2f57096-18ac-4b80-bc71-acc5f8791fd6", after(bars(["at 10%", [[1331, "₹1,331"]]], ["at 9%", [[1295.029, "₹1,295.03"]]]))),
      ],
      close: [
        wrong("Take the root", "21% in 2 years, so 10.5% a year", r`$\sqrt{1.21} = 1.1$, so 10% a year`, growth(1000, 1.1, 2)),
        recap("Amount ÷ sum = multiplier.", "Then the root for the years.", "Next amount ÷ this amount gives the rate."),
        ...homework("761bec61-dfd9-4f6a-bd23-d0ecd229de51", "af1ab0b5-22f8-4c8e-a7c3-2fb68ccc5d38", "46c1570f-3105-4742-8e7c-fa0263407545", "410a69bb-dcc6-4df4-9938-16045aa8dd1e", "1c9e8d73-1605-4c7c-be6f-c28b3bf8b101", "739f1b04-f220-4809-bfa5-965f473e990e"),
      ],
    },
    {
      title: "Double, triple, n times at compound interest",
      goal: "Multiply for each block of years.",
      recall: [
        ask("Powers of 2", "Write 8, 16 and 32 as powers of 2.", "$2^3$, $2^4$, $2^5$."),
        ask("Powers", "Write 125, 81 and 343 as powers.", "$5^3$, $3^4$, $7^3$."),
      ],
      basic: [
        ask("Double again", "A sum doubles in 5 years at compound interest. After 10 years, is it 3 times or 4 times?", "4 times. It doubles again.", undefined, after(stages(["start", 1, "1"], ["5 years", 2, "2"], ["10 years", 4, "4"]))),
        idea("Every block multiplies", r`n \text{ times in } T \;\Rightarrow\; n^{k} \text{ times in } kT`, ["Doubles in 5 years: 4 times in 10, 8 times in 15.", "Write the target as a power.", "The power counts the blocks."], stages(["start", 1, "1"], ["5 y", 2, "2"], ["10 y", 4, "4"], ["15 y", 8, "8"])),
        q("c957843b-06fa-43fe-af8f-7b5262dde4f1", after(stages(["start", 1, "1"], ["5 years", 2, "2"], ["10 years", 4, "4"]))),
        q("cd3df86c-d555-4e56-b86d-c6720a23f007", after(stages(["start", 1, "1"], ["6 years", 2, "2"], ["12 years", 4, "4"]))),
        q("209e835d-4e13-4cdd-bc32-cc2ece529ca5", after(stages(["0", 1, "1"], ["5 y", 2, "2"], ["10 y", 4, "4"], ["15 y", 8, "8"], ["20 y", 16, "16"]))),
        q("6b677a3b-fac1-445a-9d12-f909a8ea9329", after(stages(["start", 1, "1"], ["10 years", 5, "5"], ["20 years", 25, "25"]))),
      ],
      build: [
        ask("Find the small block", "8 times in 9 years. How long does it take to double?", "3 years, because $8 = 2^3$.", undefined, after(stages(["start", 1, "1"], ["3 y", 2, "2"], ["6 y", 4, "4"], ["9 y", 8, "8"]))),
        q("133169c4-3920-4b2c-b69a-94a6eafbe51c", after(stages(["4 years", 5, "5"], ["8 years", 25, "25"], ["12 years", 125, "125"]))),
        q("288e8ca3-f437-4b98-b477-8f4153ff022d", after(stages(["3 y", 2, "2"], ["6 y", 4, "4"], ["9 y", 8, "8"], ["12 y", 16, "16"], ["15 y", 32, "32"]))),
        q("316d7bae-a45f-4055-8a9d-77c702e06243", after(stages(["7 years", 7, "7"], ["14 years", 49, "49"], ["21 years", 343, "343"]))),
        q("e19cb703-a5a1-4f1a-95e5-7a7f2c74933d", after(stages(["9 y", 8, "8"], ["12 y", 16, "16"], ["15 y", 32, "32"], ["18 y", 64, "64"]))),
      ],
      exam: [
        ask("Rate from times", "A sum becomes 27 times in 3 years. What does each year multiply by?", "3. The rate is 200%, not 300%.", undefined, after(stages(["start", 1, "1"], ["year 1", 3, "3"], ["year 2", 9, "9"], ["year 3", 27, "27"]))),
        q("fa0a37b2-3458-4733-add9-24261e73eea5", after(stages(["start", 1, "1"], ["year 1", 3, "3"], ["year 2", 9, "9"], ["year 3", 27, "27"]))),
        q("45039b0f-dbed-4feb-9f5e-fcc6f7925b98", after(stages(["start", 1, "1"], ["year 1", 3, "3"], ["year 2", 9, "9"]))),
        q("eb8884c9-ef11-4a31-beea-5dc83a5a0493", after(stages(["start", 1, "1"], ["6 y", 2.5, "2.5"], ["12 y", 6.25, "6.25"], ["18 y", 15.625, "15.6"]))),
        q("7d875a01-ff07-406b-b570-351705eeb05b", after(bars(["amount: 4 parts", [[1, "sum"], [3, "interest 3"]]]))),
        q("a36cff5c-74e2-482c-bce3-f6c5840be36f", after(stages(["start", 10000], ["2 y", 20000], ["4 y", 40000], ["6 y", 80000]))),
        challenge("13af2dbd-d1aa-4980-b5c2-78228aae9a62", after(stages(["start", 10000], ["year 1", 20000], ["year 2", 40000], ["year 3", 80000]))),
      ],
      close: [
        wrong("Simple adds, compound multiplies", "Doubles in 5 years, so 3 times in 10 years", "Doubles twice: 4 times in 10 years", stages(["start", 1, "1"], ["5 years", 2, "2"], ["10 years", 4, "4"])),
        recap("Each block of years multiplies.", "Write the target as a power.", "Multiplier 3 means a rate of 200%."),
        ...homework("0a33b12e-f598-4639-afcb-9f94db5a7cdf", "55b8c53f-cb80-4a84-bca2-ec0aa5bea00e", "9e6693da-6b73-42c3-a8c7-4209c163bd8f", "f3d67c8f-9b5a-4b1d-9bc1-d456261cb968", "004c5408-a98a-4aca-afef-baf5425e563c", "77d86c59-e4ac-4eec-876b-9b91f9a6e850"),
      ],
    },
    {
      title: "Compound minus simple interest",
      goal: "Use the small gap between CI and SI to find the sum or the rate.",
      recall: [
        ask("Both ways", "₹1,000 at 10% for 2 years. SI? CI?", "₹200 and ₹210.", undefined, after(extra(100, 10))),
        ask("Small squares", "What is $0.04^2$?", "0.0016."),
      ],
      basic: [
        ask("Where does the gap come from?", "Year 1 is the same for both. Why is CI more in year 2?", "It also earns interest on the year 1 interest.", undefined, after(extra(100, 10))),
        idea("The gap for 2 years", r`CI - SI = P\left(\dfrac{R}{100}\right)^{2}`, ["Year 1 interest earns R% in year 2.", "At 4%: 0.0016 of the sum.", "At 10%: 1% of the sum."], extra(1000, 200)),
        q("4b5f0d88-8f38-4d36-8b75-4a8a2094ccd3", after(extra(200, 8))),
        q("849281c9-0a6c-4f77-b372-cd6590713902", after(extra(25, 1))),
        q("1788f7cb-306e-4014-aabb-4194eed5a97f", after(extra(800, 80))),
        q("206afdef-794e-4c93-a184-60462d989303", after(extra(1200, 96))),
      ],
      build: [
        ask("Rate from the gap", "SI for 2 years is ₹50. CI is ₹52. Year 1 interest was ₹25. What rate gives ₹2 on ₹25?", "8%.", undefined, after(extra(25, 2))),
        q("1762d87d-ce70-4667-9530-39ebb072bb3c", after(extra(25, 2))),
        q("775e5cf3-c1ef-417e-baba-6fd07021490d", after(extra(300, 15))),
        q("15840808-d91b-49ff-856d-bcd11a3908b6", after(extra(2400, 360))),
        q("27a7a6eb-3d6d-4256-906e-3fd543c06f8c", after(extra(2000, 160))),
      ],
      exam: [
        idea("The gap for 3 years", r`CI - SI = P\,r^{2}(3 + r)`, [r`Here $r = \frac{R}{100}$.`, "At 10%: 0.01 × 3.1 = 3.1% of the sum.", "Or find both and take away."]),
        q("4c5d805f-16fc-4493-91ac-84067fc7fb9a", after(bars(["simple", [[15000, "₹15,000"]]], ["compound", [[15000, "₹15,000"], [1550, ""]]]))),
        q("3c85c2ce-33b9-4487-a732-05b7b8b1abc1", after(extra(1100, 110))),
        q("b7303083-f37f-4629-8e0f-86c8fba51f06", after(extra(400, 32))),
        q("52a45cc3-7c10-4a8b-99bb-f9c62ecd6f2e", after(extra(400, 20))),
        q("561ed0c1-9bb0-4623-8e2a-e56ec4e4111a", after(extra(125, 15.625))),
        challenge("d7d1c4ea-edad-4b2f-87f2-a7b347b55e63", after(bars(split("₹25,000", [15000, "at 8%: ₹15,000"], [10000, "at 10%"])))),
      ],
      close: [
        wrong("The rate is on one year's interest", "SI ₹600, CI ₹615: 15 on 600 = 2.5%", "15 on one year's ₹300 = 5%", extra(300, 15)),
        recap("2 years: the gap is P × r².", "It is the interest on year 1 interest.", "Gap ÷ one year's SI gives the rate.", "3 years: find both, or P r²(3 + r)."),
        ...homework("83920d61-bcdf-4cff-90c7-0fcc19dc7f74", "8b992d76-4f6e-4842-952f-dc3a81113a7f", "08e1519a-6e98-433b-93a3-f405a05a1854", "157172eb-85fe-4132-a25b-254ba2b17dd8", "17abcaf3-6e27-4ea4-9b68-73d7b81ede3e", "9ebb706f-4f64-40d4-a90f-20b6777fe662"),
      ],
    },
    {
      title: "Half-yearly and quarterly",
      goal: "Change the rate and the number of steps when interest is added more often.",
      recall: [
        ask("Parts of a year", "How many quarters are there in 9 months?", "3."),
        ask("Square", "What is $1.06^2$?", "1.1236."),
      ],
      basic: [
        ask("Twice a year", "10% a year, added every half year. What is added each time?", "5%, two times. That is 10.25% in all.", undefined, after(growth(10000, 1.05, 2, "half"))),
        idea("Smaller steps, more of them", r`A = P\left(1 + \dfrac{R}{200}\right)^{2T}`, ["Half-yearly: half the rate, twice the steps.", "Quarterly: a quarter of the rate, 4 times the steps.", "Monthly: divide by 12."], growth(10000, 1.05, 2, "half")),
        q("06b28deb-36e9-4472-a078-85e10c1fae9c", after(growth(15000, 1.05, 2, "half"))),
        q("3d40e44a-1065-40a6-b461-09607004cbc7", after(growth(3000, 1.06, 2, "half"))),
        q("3c94c8aa-91e6-45d7-bd43-4dd54e36cd46", after(growth(8000, 1.05, 3, "half"))),
        q("02a7185c-ec8f-48c9-a159-7d0fb4df696f", after(growth(25000, 1.06, 3, "half"))),
      ],
      build: [
        ask("Real yearly rate", "8% a year, added half-yearly. ₹100 becomes what in one year?", "₹108.16. The real rate is 8.16%.", undefined, after(bars(["₹100 in a year", [[100, "₹100"], [8, ""], [0.16, ""]]]))),
        idea("Effective rate", r`(1 + r)^{k} - 1`, ["r is the rate for one step.", "k is the steps in a year.", "It is a little more than the named rate."]),
        q("327ccd42-3bfd-453e-bc52-7be6d134b589"),
        q("b03d075b-2ed3-41db-9a7c-d919dba95691", after(growth(100, 1.075, 2, "half"))),
        q("bfecc20f-3a08-4e9d-9296-f4e37447be22", after(growth(31250, 1.04, 3, "quarter"))),
        q("cf934425-3430-4e2b-9488-daca43da9c0a", after(growth(16000, 1.05, 3, "half"))),
      ],
      exam: [
        ask("Count the steps", "2 years, half-yearly, at 16%. How many steps, and how much each?", "4 steps of 8%.", undefined, after(growth(10000, 1.08, 4, "half"))),
        q("6d66870a-8efa-47f7-9112-40e5c9ea5a35", after(growth(10000, 1.08, 4, "half"))),
        q("b10aacf8-0cdf-4070-8710-8ea16324124f", after(growth(800, 1.05, 3, "half"))),
        q("480af5bf-a9e3-4a65-bdf0-37f27cfd1165", after(extra(540, 16.2, "half"))),
        q("44c63937-23d2-4dad-910c-ef2f32da8b77", after(bars(["X, yearly", [[14980, "₹14,980"]]], ["Y, half-yearly", [[14929.42, "₹14,929.42"]]]))),
        q("8d2032c0-8606-407a-88f7-b567efb85df6", after(bars(["yearly", [[44, "44%"]]], ["half-yearly", [[44, "44%"], [2.41, ""]]]))),
        challenge("34b2efb1-e914-4cb6-884f-9342bc356b51"),
      ],
      close: [
        wrong("Change both", "10% half-yearly for 1 year: $1.05$ once", "$1.05$ twice: 10.25%", growth(10000, 1.05, 2, "half")),
        recap("Half-yearly: rate ÷ 2, steps × 2.", "Quarterly: rate ÷ 4, steps × 4.", "More often means a little more interest."),
        ...homework("ac7157c1-87df-439c-a805-3185ba635c14", "95324136-792c-4121-ad31-cec45cee6a1e", "90e9b76f-ba4d-4238-bfb6-df7bc433e046", "730a8ad7-5d3a-4bbc-a03e-3c925fd13aa8", "84e6adad-c9d6-4eb6-88e9-48314841d69d", "28bdccbc-4d1b-448d-a0e2-07d7ab6e4c91"),
      ],
    },
    {
      title: "Paying a loan back in parts",
      goal: "Find a loan or its equal yearly payments.",
      recall: [
        ask("Worth today", "₹1,100 comes after one year. The rate is 10%. What is it worth today?", "₹1,000.", undefined, after(stages(["today", 1000], ["year 1", 1100]))),
        ask("After two years", "₹1,210 comes after 2 years at 10%. Worth today?", "₹1,000.", undefined, after(growth(1000, 1.1, 2))),
      ],
      basic: [
        ask("Pay, then it grows", "You owe ₹1,000 at 10%. You pay ₹600 after a year. What do you owe then?", "₹500: 1,100 less 600.", undefined, after(owed(1000, 1.1, 600, 550))),
        idea("Bring every payment to today", r`L = \dfrac{x}{R} + \dfrac{x}{R^{2}} + \dots \qquad R = 1 + \dfrac{r}{100}`, ["Divide the first payment once.", "Divide the second twice.", "They add up to the loan."], bars(["loan ₹4,050", [[2175, "1st ₹2,175"], [1875, "2nd ₹1,875"]]])),
        q("71e7de1f-7b1b-4e65-a441-8c1de7c58957", after(bars(["loan ₹4,050", [[2175, "1st ₹2,175"], [1875, "2nd ₹1,875"]]]))),
        q("e2327177-c658-4cca-8424-891f2122c044", after(bars(["loan ₹5,880", [[3080, "1st ₹3,080"], [2800, "2nd ₹2,800"]]]))),
        q("dedf1cd1-75ad-4480-be7b-1d78f5a7d9d7", after(bars(["loan ₹11,000", [[6000, "1st ₹6,000"], [5000, "2nd ₹5,000"]]]))),
        q("907293f7-1243-4bba-b753-2123be930acc", after(bars(["loan ₹9,247", [[4464, "1st ₹4,464"], [4783, "2nd ₹4,783"]]]))),
      ],
      build: [
        worked("Follow the balance", "₹18,500 at 15%. ₹8,000 is paid after year 1. What clears it after year 2?", [r`Year 1: $18500 \times 1.15 = 21275$.`, "Pay 8,000: 13,275 is left.", r`Year 2: $13275 \times 1.15$.`], "About ₹15,266.", owed(18500, 1.15, 8000, 15266)),
        q("e51a10f9-d840-4128-8c0b-8a20042b6521", after(owed(50000, 1.12, 20000, 25000, 17158))),
        q("6dd7a535-325b-4c0e-91e8-c536762de690", after(owed(16000, 1.13, 5000, 6000, 9922))),
        q("93e77a45-5af9-4141-9a65-71b5e24dd681", after(bars(["loan ₹632", [[250, "₹250"], [208.33, "₹208.3"], [173.6, "₹173.6"]]]))),
        q("b1833c3c-1f6d-4531-b983-88b68f3c877a", after(owed(36410, 1.1, 14641, 14641, 14641))),
      ],
      exam: [
        ask("Total interest", "Three payments of ₹2,848 clear a loan of ₹6,000. How much interest is that?", "₹2,544.", undefined, after(bars(["paid in all", [[6000, "loan ₹6,000"], [2544, "₹2,544"]]]))),
        q("1bd13282-8882-4454-ae5f-56ea16b06a22", after(bars(["paid in all", [[6000, "loan ₹6,000"], [2545, "₹2,545"]]]))),
        q("9db79198-aeb2-41df-8ab5-90d5286f63d2", after(owed(24000, 1.125, 14294, 14294))),
        q("3d55a3cd-09ee-45cd-b78c-848cc027bb66", after(bars(["loan", [[926, "₹926"], [1715, "₹1,715"], [2381, "₹2,381"]]]))),
        q("d1883518-f077-457b-8fb2-420f1cd542ba", after(bars(["cash", [[75300, "₹75,300"]]], ["in parts, worth today", [[25000, "₹25,000"], [25455, "₹25,455"], [23140, "₹23,140"]]]))),
        challenge("52f6078a-4fb2-4c4a-a264-7cb367597b5b"),
      ],
      close: [
        wrong("Later money is worth less", "₹2,523 paid twice: loan ₹5,046", "₹2,175 + ₹1,875 = ₹4,050", bars(["loan ₹4,050", [[2175, "1st ₹2,175"], [1875, "2nd ₹1,875"]]])),
        recap("Divide each payment back to today.", "Or follow the balance year by year.", "Interest = all payments − loan.", "Half-yearly payments: half the rate."),
        ...homework("16b0a70f-5916-463d-8b8b-06145712a903", "216a3276-10b7-411b-bf5a-abfff06a548c", "540d0746-8a60-4be2-8f48-66d737533968", "e3698bc0-89f8-4462-ad64-0d69cd78e638", "509e5bbc-0ac7-461c-81ef-c06249bbcca6", "93e5f3df-d3ff-484a-aff8-f029005364a2"),
      ],
    },
  ],
);
