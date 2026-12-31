import type { LessonPicture } from "../types";
import { areas, columns, cross } from "../figures";
import { bars, equalParts, withAnswer } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const after = (picture: LessonPicture) => withAnswer(picture);

/**
 * One glass at each moment, the two liquids stacked to scale: the one that stays is drawn first.
 * Three glasses leave no room beside them, so a long or thin label is cut to its number, or left out.
 */
const glasses = ([a, b]: [string, string], ...at: [when: string, a: number, b: number][]) => {
  const most = Math.max(...at.map(([, x, y]) => x + y));
  const says = (name: string, n: number) => {
    const full = `${name} ${n}`;
    const wide = at.length < 3 ? 12 : 10;
    if ((n / most) * 160 < 28) return at.length < 3 ? `${n}` : "";
    return full.length > wide ? `${n}` : full;
  };
  return columns(...at.map(([when, x, y]): [string, [number, string][]] => [when, [[x, says(a, x)], ...(y ? [[y, says(b, y)] as [number, string]] : [])]]));
};
const milk: [string, string] = ["milk", "water"];

/** 75 g at 30% sugar, then sugar added until it is 70%. */
const sweet = columns(["75 g", [[52.5, "water"], [22.5, ""]]], ["175 g", [[52.5, "water"], [122.5, "sugar"]]]);

/** AFCAT Mixture and Alligation. From /notes/afcat-maths/mixture-and-alligation, shortened. */
export const AFCAT_MIXTURE = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Mixture and Alligation", slug: "afcat-mixture" },
  [
    {
      title: "Adding to a mixture",
      goal: "Split a mixture into its two liquids, add one of them, and find the new ratio.",
      recall: [
        ask("Parts", "35 litres in the ratio 4 : 1. How big is one part?", "7 litres: 35 ÷ 5.", undefined, after(equalParts(["35 L", 5, "7"]))),
        ask("Simplest form", "Write 28 : 14 in simplest form.", "2 : 1."),
      ],
      basic: [
        ask("What stays?", "A can has 28 L of milk and 7 L of water. You pour in 7 L of water. How much milk is there now?", "Still 28 L. Only the water grew.", undefined, after(glasses(milk, ["before", 28, 7], ["after", 28, 14]))),
        idea("Split first, then add", r`\text{milk} = \dfrac{m}{m + w} \times \text{total}`, ["Find the litres of each liquid.", "Add only to the liquid you pour in.", "Write the new ratio in simplest form."], glasses(milk, ["before", 28, 7], ["after", 28, 14])),
        q("5fa37462-837f-4385-b68b-2ee62c61662d", after(glasses(milk, ["before", 28, 7], ["after", 28, 14]))),
        q("7197d480-4e53-4509-a980-a60c18ce4580", after(glasses(milk, ["before", 90, 0], ["after", 90, 30]))),
        q("3ba5e5d8-1f25-40f3-9292-0d910f9555d6", after(glasses(["water", "milk"], ["before", 10, 30], ["after", 10, 38]))),
        q("34cd4894-219e-4657-bc31-2f268ce3a60c", after(glasses(milk, ["before", 48, 12], ["after", 48, 27]))),
      ],
      build: [
        ask("Work backwards", "25 L of milk, 15 L of water. How much water makes it 5 : 4?", "5 L. One part is 25 ÷ 5 = 5, so water must be 20.", undefined, after(glasses(milk, ["before", 25, 15], ["after", 25, 20]))),
        idea("Hold the other liquid fixed", r`\text{water needed} = \dfrac{s}{r} \times \text{milk}`, [r`New ratio milk : water is $r : s$.`, "The milk sets the size of one part.", "Add = water needed − water now."], glasses(milk, ["before", 25, 15], ["after", 25, 20])),
        q("5c8349a5-ba84-4d28-84f6-7e0a7eb677f1", after(glasses(milk, ["before", 25, 15], ["after", 25, 20]))),
        q("4b070bf5-a7ff-4b88-a1b7-dbbaa0ab15a6", after(glasses(milk, ["before", 567, 162], ["after", 567, 243]))),
        q("4370a3ce-4fe5-45ef-9568-f8b02833e823", after(glasses(["juice", "water"], ["before", 20, 40], ["after", 20, 60]))),
        q("2ff9892d-ea78-44a0-bfea-fbdab770c76e", after(glasses(["water", "milk"], ["before", 18, 24], ["after", 18, 30]))),
        q("71eae706-80de-4151-9b3b-0d8b04d08594", after(glasses(milk, ["before", 60, 30], ["after", 60, 120]))),
      ],
      exam: [
        ask("Turn it round", "Milk : water is 9 L : 15 L. Reverse the ratio by adding milk. How much milk must there be?", "25 L: water 15 is now 3 parts, so milk is 5 parts.", undefined, after(glasses(["water", "milk"], ["before", 15, 9], ["after", 15, 25]))),
        q("150ebc8c-5076-4aa4-bc3c-6747f32d7353", after(glasses(["water", "milk"], ["before", 15, 9], ["after", 15, 25]))),
        q("7c406d1b-fdd8-450e-81e6-cf5464774d70", after(glasses(["alcohol", "water"], ["before", 15, 6], ["after", 15, 10]))),
        q("586b42ab-5247-4965-93d8-9daf1e963f97", after(glasses(milk, ["before", 60, 15], ["after", 60, 40]))),
        q("383f11dd-3cf3-4861-8f12-83f0bd88d35a", after(glasses(milk, ["before", 56, 24], ["after", 56, 40]))),
        q("1eac3167-3cf3-4ea0-a90d-3f0abac368a6", after(glasses(["second", "first"], ["before", 40, 56], ["after", 40, 80]))),
        challenge("ecfff4d0-67fb-4bdc-83c1-7038e0aed352", after(glasses(["Q", "P"], ["before", 54, 45], ["after", 54, 108]))),
      ],
      close: [
        wrong("The other liquid never changes", r`Add 7 L water to 28 : 7, so $35 : 14$`, r`Milk stays 28: $28 : 14 = 2 : 1$`, glasses(milk, ["before", 28, 7], ["after", 28, 14])),
        recap("Split the total by the ratio.", "One liquid grows. The other stays.", "The one that stays gives one part.", "Answer the litres added, not the new amount."),
        ...homework("2a3a553e-c4ec-4592-b508-90db8f59a198", "8e429e40-5065-420c-b3a1-164ee00558fa", "1eae5af4-2260-4421-abc7-23c3fcdf77f4", "2e310452-52d2-4660-bc7a-f1658bbeb292", "e1cf07b1-8972-4182-b03f-da55b94837d7"),
      ],
    },
    {
      title: "When the amounts are not given",
      goal: "Use only the two ratios and the litres added to find any amount in the mixture.",
      recall: [
        ask("One part", "4 parts are 20 litres. 9 parts?", "45 litres."),
        ask("Same first term", "Write 3 : 2 so that its first term is 9.", "9 : 6."),
      ],
      basic: [
        ask("How many parts came in?", "Milk : water was 5 : 2. 14 L of water makes it 5 : 4. How big is one part?", "7 L: the water grew by 2 parts.", undefined, after(equalParts(["milk", 5, "7"], ["water before", 2, "7"], ["water after", 4, "7"]))),
        idea("Count the extra parts", r`\text{one part} = \dfrac{\text{litres added}}{\text{extra parts}}`, ["The liquid that stays has the same number in both ratios.", "The other number grew. By how many parts?", "One part gives every amount."], equalParts(["milk", 5, "7"], ["water before", 2, "7"], ["water after", 4, "7"])),
        q("ec7eb51d-9631-4ea0-9a86-68427dca608d", after(equalParts(["milk", 5, "7"], ["water before", 2, "7"], ["water after", 4, "7"]))),
        q("3b19c716-b77c-4f83-8760-2b330ac4957b", after(equalParts(["sugar", 4, "5"], ["water before", 7, "5"], ["water after", 9, "5"]))),
        q("648f65a4-e9b1-42d5-ae77-3bf8ad405201", after(equalParts(["acid", 7, "5"], ["water before", 3, "5"], ["water after", 4, "5"]))),
        q("1147eaea-181e-4571-8af1-34a740d7c388", after(equalParts(["alcohol", 5, "4"], ["water before", 3, "4"], ["water after", 5, "4"]))),
      ],
      build: [
        ask("Make them match", "Water is added: 4 : 1 becomes 2 : 1. The milk is 4, then 2. Did milk go?", "No. Write 2 : 1 as 4 : 2. Now the water grew by 1 part.", undefined, after(equalParts(["milk", 4, "6"], ["water before", 1, "6"], ["water after", 2, "6"]))),
        idea("Match the liquid that stays", r`4 : 1 \to 2 : 1 \quad\Rightarrow\quad 4 : 1 \to 4 : 2`, ["Which liquid was not added?", "Multiply a ratio until its number is the same in both.", "Then count the extra parts."], equalParts(["milk", 4, "6"], ["water before", 1, "6"], ["water after", 2, "6"])),
        q("2664cdd9-c619-4081-b0f9-c4b4dec94784", after(equalParts(["milk", 4, "6"], ["water before", 1, "6"], ["water after", 2, "6"]))),
        q("0472eb5e-1ee4-4f2c-896e-d6f3b016cb51", after(equalParts(["water", 1, "10"], ["milk before", 4, "10"], ["milk after", 5, "10"]))),
        q("7db84188-50db-44f9-aa65-539f0ae0c73e", after(equalParts(["B", 3, "8"], ["A before", 5, "8"], ["A after", 7, "8"]))),
        q("26af0213-745e-461e-8d58-ae1d04d93510", after(equalParts(["water", 12, "5"], ["acid before", 3, "5"], ["acid after", 4, "5"]))),
        q("5c5af70a-d651-4053-a720-9654f7190c30", after(equalParts(["alcohol", 5, "4"], ["water before", 3, "4"], ["water after", 5, "4"]))),
      ],
      exam: [
        ask("Both numbers change", "9 : 4 becomes 3 : 2 when water is added. Match the milk.", "9 : 4 and 9 : 6. Two parts came in.", undefined, after(equalParts(["milk", 9, "5"], ["water before", 4, "5"], ["water after", 6, "5"]))),
        q("dd45f385-f87e-4968-aa6b-1c077336e007", after(equalParts(["milk", 9, "5"], ["water before", 4, "5"], ["water after", 6, "5"]))),
        q("945c62e0-7574-42ce-a2f2-a4fc33410985", after(equalParts(["water", 3, "5"], ["alcohol before", 7, "5"], ["alcohol after", 8, "5"]))),
        q("023bf78f-328b-4298-a51a-9bdbeeb2a5c2", after(equalParts(["milk", 5, "6"], ["water before", 3, "6"], ["water after", 4, "6"]))),
        q("352522ca-6a88-4cc7-91e7-669f0bc8b0e3", after(equalParts(["second", 4, "8"], ["first before", 7, "8"], ["first after", 8, "8"]))),
        challenge("f7c2705c-6cdf-437b-bc10-fd2b1930b2c8", after(equalParts(["milk", 6, "4"], ["water before", 4, "4"], ["water after", 9, "4"]))),
      ],
      close: [
        wrong("Match before you count", r`$3 : 2 \to 2 : 3$: one part came in`, r`$6 : 4 \to 6 : 9$: five parts came in`),
        recap("Same number for the liquid that stays.", "Extra parts = litres added.", "One part, then what is asked.", "Read: milk, water or the whole mixture?"),
        ...homework("574c46e7-5abf-467d-acea-c20eb1cc14e0", "d9358a46-bea0-4cbb-9ade-f2d7c2673a2a", "26944495-9635-4543-9384-bfb75ff1a0ad", "90b536c2-35ad-45ce-8385-7671804d9911", "eea7f135-8f50-4fec-8940-3acb93e46150", "94439a18-2ff2-4f5a-a86d-f1b44519885a"),
      ],
    },
    {
      title: "Percentage strength",
      goal: "Add water or the pure liquid to bring a mixture to a given per cent.",
      recall: [
        ask("Per cent of", "20% of 50 litres?", "10 litres."),
        ask("Find the whole", "30 litres is 60% of the can. How much in the can?", r`50 litres: $30 \div 0.6$.`, undefined, after(bars(["can", [[30, "60%: 30 L"], [20, "20 L"]]]))),
      ],
      basic: [
        ask("Thin it down", "40 L has 30 L of milk. Add water until milk is 60%. How big is the new total?", "50 L. The milk is still 30 L.", undefined, after(glasses(milk, ["before", 30, 10], ["after", 30, 20]))),
        idea("The liquid that stays gives the total", r`\text{new total} = \dfrac{\text{fixed litres}}{\text{its new share}}`, ["Water goes in: the milk stays.", "Milk ÷ its new per cent = new total.", "Add = new total − old total."], glasses(milk, ["before", 30, 10], ["after", 30, 20])),
        q("f9619683-41f9-4304-b9d4-36a5e88b5677", after(glasses(milk, ["before", 80, 0], ["after", 80, 20]))),
        q("971edf00-a20e-4c46-a95a-c7dc76741b62", after(glasses(["alcohol", "water"], ["before", 48, 0], ["after", 48, 144]))),
        q("2418aabf-5e05-42ee-89b2-7f6f4802da0a", after(glasses(milk, ["before", 30, 10], ["after", 30, 20]))),
        q("a3095ce3-5a98-48b6-acd9-b474e7264605", after(glasses(milk, ["before", 27, 18], ["after", 27, 27]))),
      ],
      build: [
        ask("Add the pure one", "A sugar solution is 30% sugar. You add sugar. What stays the same?", "The water. Work with its per cent.", undefined, after(sweet)),
        idea("Switch to the other liquid", r`\text{new total} = \dfrac{\text{other liquid}}{100\% - \text{target}\%}`, ["Sugar goes in: the water stays.", "Sugar 70% means water 30%.", "Then new total − old total."], sweet),
        q("c79ffb33-da8f-4b6d-bcb2-e430365c5385", after(sweet)),
        q("ce8ad7f8-ff6a-4e19-8f2c-52b3beefe45e", after(glasses(["pure", "impure"], ["before", 40, 10], ["after", 190, 10]))),
        q("45ee8e6f-7f7c-4f96-8332-f6e45cfcd7b3", after(glasses(["water", "acid"], ["before", 9, 1], ["after", 9, 3]))),
        q("a1974632-dbcc-4e09-bd9a-fb02e2815cee", after(glasses(["water", "juice"], ["before", 15, 35], ["after", 15, 60]))),
      ],
      exam: [
        ask("Which one is fixed?", "Juice is added until water is 25%. There are 18 L of water. New total?", r`72 L: $18 \div 0.25$.`, undefined, after(glasses(["water", "juice"], ["before", 18, 45], ["after", 18, 54]))),
        q("5b582ccb-3c27-4aad-8743-9e6d3fdddccc", after(glasses(["water", "juice"], ["before", 18, 45], ["after", 18, 54]))),
        q("000bca2c-e2e5-4dae-9e36-ba618bd49505", after(glasses(["water", "syrup"], ["before", 8, 6], ["after", 8, 12]))),
        q("16eece82-a2a3-4aef-8035-9ebf536bfdf7", after(glasses(["acid", "water"], ["before", 8, 2], ["after", 8, 7]))),
        q("9bf98f5c-c110-4cdd-b677-de895b473b16", after(glasses(["water", "juice"], ["before", 20, 80], ["after", 20, 105]))),
        q("5aa2ee9d-f3fa-426d-9098-3c9a95d82ad1", after(areas([["₹140", 40, 3.5, "40 L", "₹3.50"], ["₹140", 70, 2, "70 L", "₹2"]]))),
        challenge("55e9aad9-55d5-433f-a9b9-a801bd2407e8", after(glasses(milk, ["before", 21, 12], ["after", 21, 14]))),
      ],
      close: [
        wrong("Use the liquid that stays", r`Sugar 22.5 g, so $22.5 \div 0.7$`, r`Water 52.5 g, so $52.5 \div 0.3 = 175$ g`, sweet),
        recap("Ask first: which liquid stays?", "Its litres ÷ its new share = new total.", "Take away the old total.", "Pure one added: use 100% − target."),
        ...homework("052040e1-6358-49f9-8b8c-cc5144b9d550", "6678dbcb-c8c1-48ff-93bd-a220c2f314c4", "7b71c88b-8acc-4fc0-be4d-6891217d911a", "c371dc32-3f35-474b-94de-613a55c3a969", "c81cc15b-8a21-4284-91fa-9920332af99f", "e6f4723a-d6c3-4b24-a27c-33841bad05a3"),
      ],
    },
    {
      title: "Mean price and the cross",
      goal: "Find the price or strength of a mixture, and go backwards from it to the ratio.",
      recall: [
        ask("Total cost", "2 kg at ₹24 and 3 kg at ₹30. Total cost?", "₹138."),
        ask("A kg", "₹138 for 5 kg. What is that a kg?", "₹27.60."),
      ],
      basic: [
        ask("Closer to which?", "1 kg at ₹10 is mixed with 3 kg at ₹20. Is a kg worth ₹15, or more?", "More: ₹17.50. There is more of the dear one.", undefined, after(areas([["₹10", 1, 10, "1 kg", "₹10"], ["₹60", 3, 20, "3 kg", "₹20"]]))),
        idea("Mean price", r`\text{mean} = \dfrac{a\,p + b\,q}{a + b}`, ["Add up the money. Add up the kilos.", "Divide.", "The answer is between the two prices, nearer the one used more.", "The same works for per cent strength."], areas([["₹10", 1, 10, "1 kg", "₹10"], ["₹60", 3, 20, "3 kg", "₹20"]])),
        q("99536b2a-4458-4b3f-9a3d-279481b41fd6", after(areas([["₹48", 2, 24, "2 kg", "₹24"], ["₹90", 3, 30, "3 kg", "₹30"]]))),
        q("264c3044-cf0c-4995-b53a-63f65dce232f", after(areas([["₹45", 3, 15, "3 kg", "₹15"], ["₹50", 2, 25, "2 kg", "₹25"]]))),
        q("115b726b-c099-478e-ab8f-65d625fb7d25", after(areas([["₹40", 2, 20, "2", "₹20"], ["₹90", 3, 30, "3", "₹30"], ["₹200", 5, 40, "5", "₹40"]]))),
        q("16e19275-30a4-4199-bedb-e9718fe7eb12", after(glasses(milk, ["first", 21, 9], ["second", 11, 9]))),
      ],
      build: [
        ask("Go backwards", "Oil at ₹100 and oil at ₹150 make a mixture worth ₹130. Which oil is there more of?", "The ₹150 one: ₹130 is nearer to it.", undefined, after(cross(["cheap", 100], 130, ["dear", 150], "₹"))),
        idea("The cross", r`\dfrac{\text{cheap}}{\text{dear}} = \dfrac{\text{dear price} - \text{mean}}{\text{mean} - \text{cheap price}}`, ["Two prices on top, mean in the middle.", "Subtract along each line.", "Read the ratio below, left to right."], cross(["cheap", 100], 130, ["dear", 150], "₹")),
        q("02553b05-9e3c-4bcb-b28e-50769226d35d", after(cross(["cheap", 100], 130, ["dear", 150], "₹"))),
        q("cf27a5ff-7161-4e41-80ac-ff4398a89a7f", after(cross(["cheap", 18], 20, ["dear", 24], "₹"))),
        q("5b0378dc-01e0-4fc3-83e7-f8c5794e2781", after(cross(["first", 15], 21, ["second", 25], "%"))),
        q("a1115b30-b019-4295-bfdf-1ed65c4669d3", after(cross(["first", 30], 44, ["second", 50], "%"))),
      ],
      exam: [
        ask("From ratio to kilos", "Cheap : dear is 7 : 5. There are 15 kg of the dear one. How much of the cheap one?", "21 kg: one part is 3 kg.", undefined, after(equalParts(["cheap", 7, "3"], ["dear", 5, "3"]))),
        q("4cfe5bf5-2b68-4fb7-a863-aea03c5eefea", after(cross(["cheap", 14], 16.5, ["dear", 20], "₹"))),
        q("dc6183e6-6421-4336-8437-b4c8e0ade2e3", after(cross(["weak", 30], 40, ["strong", 50], "%"))),
        q("8e2bbaec-e31d-49f8-b835-69acc69d8d09", after(cross(["first", 400], 420, ["second", 500], "₹"))),
        q("41b6c8c7-c737-4314-bd40-45113cbdbd3d", after(glasses(milk, ["first", 3, 9], ["second", 8, 4], ["mixed", 11, 13]))),
        q("c833e82f-af0b-4f23-bd1b-7b9cdfa55520", after(glasses(["gold", "copper"], ["A", 14, 4], ["B", 7, 11], ["C", 21, 15]))),
        challenge("384cd9ae-31a0-407f-aa96-b177d91c22ce", after(cross(["A", 40], 60, ["B", 80], "%"))),
      ],
      close: [
        wrong("Each difference goes across", r`$130 - 100 = 30$, so cheap : dear $= 30 : 20$`, r`Cheap gets $150 - 130 = 20$: the ratio is $2 : 3$`, cross(["cheap", 100], 130, ["dear", 150], "₹")),
        recap("Mean = total money ÷ total kilos.", "Mean is nearer the one used more.", "The cross goes from mean to ratio.", "Then one part, then the amount."),
        ...homework("0c8b179f-66be-4417-b731-d116eee06a6c", "66057fc6-db7b-457e-801b-61c0a80e6e06", "bff7bf3b-9933-433f-9ba8-91fb72bffc88", "60afa5c6-2835-4666-afb1-d7e0f547dde7", "4154529d-0c16-4182-aca8-8ae77db3af3c", "60f78921-20fc-4ef6-8975-573d02dc1df0"),
      ],
    },
    {
      title: "Profit on mixtures",
      goal: "Find the gain when water is sold as milk, and use the cross on profit rates.",
      recall: [
        ask("Back to cost", "Sold at ₹15 with 25% profit. What did it cost?", r`₹12: $15 \div 1.25$.`),
        ask("The cross", "14 and 20 make 18. In what ratio?", "1 : 2.", undefined, after(cross(["low", 14], 18, ["high", 20]))),
      ],
      basic: [
        ask("Free water", "A man buys 4 L of milk, adds 1 L of water and sells all 5 L at the price he paid a litre. His gain?", "25%: 1 free litre on 4 paid ones.", undefined, after(bars(["paid for", [[4, "4 L milk"]]], ["sold", [[4, "4 L milk"], [1, "water"]]]))),
        idea("Sold at cost price, all gain is water", r`\text{gain \%} = \dfrac{\text{water}}{\text{milk}} \times 100`, ["Water costs nothing.", "Gain is on the milk he paid for.", "20% gain means water : milk is 20 : 100."], bars(["paid for", [[4, "4 L milk"]]], ["sold", [[4, "4 L milk"], [1, "water"]]])),
        q("89846039-583c-48f2-aabb-7c52e295bcfb", after(bars(["paid for", [[4, "1 L milk"]]], ["sold", [[4, "1 L milk"], [1, ""]]]))),
        q("a2577462-1477-4086-8009-7f1ede0c8132", after(bars(["paid for", [[5, "5 parts spirit"]]], ["sold", [[5, "5 parts spirit"], [1, ""]]]))),
        idea("Another price? Find the cost first", r`\text{cost} = \text{selling price} \times \dfrac{100}{100 + \text{gain}}`, ["Cost of one litre of the mixture is the mean.", "Water is ₹0, milk is its price.", "Then use the cross."], cross(["water", 0], 12, ["milk", 16], "₹")),
        q("387e180f-3ae9-4a24-8d5b-d03a8ef096b6", after(cross(["water", 0], 12, ["milk", 16], "₹"))),
      ],
      build: [
        ask("Two profit rates", "Half the sugar is sold at 10% profit and half at 20%. Profit on all of it?", "15%. If more goes at 10%, it is less."),
        idea("Profit rates mix like prices", r`\text{overall \%} = \text{mean of the rates}`, ["Weigh each rate by how much is sold at it.", "Given the overall rate: use the cross.", "The ratio is of the kilos, at the same cost a kilo."], cross(["at 10%", 10], 14, ["at 20%", 20], "%")),
        q("6714975e-1992-4dff-b521-4f3003ff33c7", after(areas([["", 40, 15, "40%", "15%"], ["", 60, 10, "60%", "10%"]]))),
        q("7b175b58-2784-4f98-833f-ca4c0acb86ec", after(cross(["at 10%", 10], 14, ["at 20%", 20], "%"))),
        q("63d9016c-b799-4c06-949f-31db4a9369cb", after(cross(["at 12%", 12], 15, ["at 19%", 19], "%"))),
        q("3db8e482-ade8-40a2-a7c9-65ca437edb68", after(bars(["cost", [[43, "₹43"]]], ["sold", [[43, "₹43"], [7, "+₹7"]]]))),
      ],
      exam: [
        worked("Price, profit and ratio", "Rice at ₹40 and ₹55 a kilo is mixed and sold at ₹60, a 20% profit. In what ratio?", [r`Cost of the mixture: $60 \div 1.2 = 50$.`, r`Cheap: $55 - 50 = 5$.`, r`Dear: $50 - 40 = 10$.`], "1 : 2", cross(["cheap", 40], 50, ["dear", 55], "₹")),
        q("f9d8fc0b-5773-459e-87a6-510ee6bfed9f", after(bars(["cost", [[168.75, "₹168.75"]]], ["sold for ₹180", [[168.75, "₹168.75"], [11.25, ""]]]))),
        ask("Heads and legs", "100 animals, 320 legs. Some have 2 legs, some 4. What is the mean?", "3.2 legs. Now it is a cross."),
        q("b69d3458-5fcf-4182-9f52-eaa9ae0c65a9", after(cross(["2 legs", 2], 3.2, ["4 legs", 4]))),
        q("3e146a7d-3f1b-4cc4-b490-97926ae68d47", after(cross(["second", 60], 75, ["first", 80], "%"))),
        q("8f3d6795-2b93-4d31-a8c0-d0f4b96f3986", after(areas([["₹20", 2, 10, "2", "₹10"], ["₹45", 3, 15, "3", "₹15"], ["₹80", 4, 20, "4", "₹20"]]))),
        challenge("06419344-283b-467c-ae74-b0a4ab049b21", after(areas([["₹24,000", 8, 3000, "8 men", "₹3000"], ["₹9000", 6, 1500, "6 women", "₹1500"]]))),
      ],
      close: [
        wrong("Take the profit off first", r`Milk ₹16, sold at ₹15: cross with mean 15`, r`Cost is $15 \div 1.25 = 12$: cross with mean 12`, cross(["water", 0], 12, ["milk", 16], "₹")),
        recap("Sold at cost: gain % = water ÷ milk.", "Else, selling price back to cost first.", "The cross uses cost, never selling price.", "It works for profit rates, legs and wages too."),
        ...homework("d20d23b4-be55-45ba-823b-575743fc1450", "3518dcb2-b687-4a33-a845-9fb439d07c55", "399fa707-5eaf-4bd9-b162-765e5082f97e", "a3f5c812-e206-4135-84b9-90dc8c9b40bb"),
      ],
    },
    {
      title: "Take out and replace",
      goal: "Follow a mixture when some is taken out and something else is poured in, once or many times.",
      recall: [
        ask("Fraction left", "4 L is taken from 40 L. What fraction is left?", r`$\frac{36}{40} = \frac{9}{10}$.`, undefined, after(bars(["40 L", [[36, "36 L left"], [4, ""]]]))),
        ask("Twice", r`$\frac45$ of $\frac45$?`, r`$\frac{16}{25}$, or 64%.`),
      ],
      basic: [
        ask("What leaves?", "20 L has 12 L of milk and 8 L of water. You take out 5 L of it. How much milk is left?", r`9 L. A quarter of each leaves.`, undefined, after(glasses(milk, ["before", 12, 8], ["5 L out", 9, 6]))),
        idea("Both leave in the same share", r`\text{left} = \text{before} \times \left(1 - \dfrac{x}{T}\right)`, [r`$x$ litres out of $T$.`, "Milk and water both shrink. The ratio stays.", "Then add what is poured in."], glasses(milk, ["before", 12, 8], ["5 L out", 9, 6], ["5 L milk in", 14, 6])),
        q("a0462822-d7e3-4da7-bd5b-849aa807f6d6", after(glasses(milk, ["before", 12.5, 7.5], ["4 L out", 10, 6], ["4 L milk in", 14, 6]))),
        q("93386959-c60e-4e23-8fad-94034ada7207", after(glasses(milk, ["before", 70, 30], ["20 L out", 56, 24], ["milk in", 76, 24]))),
        q("9dcf3847-2b9d-445f-a680-31b57e4fe1c8", after(glasses(["alcohol", "water"], ["before", 28, 20], ["after", 21, 27]))),
      ],
      build: [
        ask("Again and again", "40 L of milk. 4 L out, 4 L of water in. Then once more. Is 32 L of milk left?", "No, 32.4 L. The second 4 L is not all milk.", undefined, after(glasses(milk, ["start", 40, 0], ["once", 36, 4], ["twice", 32.4, 7.6]))),
        idea("Each round keeps the same fraction", r`\text{milk left} = V\left(1 - \dfrac{x}{V}\right)^{n}`, [r`$V$ litres of milk, $x$ out each time, $n$ rounds.`, "“Repeated once more”: 2 rounds.", "“Repeated two more times”: 3 rounds."], glasses(milk, ["start", 40, 0], ["once", 36, 4], ["twice", 32.4, 7.6])),
        q("6c8ea9a8-30d3-4b4b-ae21-d5e64a077dba", after(glasses(milk, ["start", 40, 0], ["once", 32, 8], ["twice", 25.6, 14.4]))),
        q("9dfcf54d-9bfa-4f36-88f3-89ef8ff5bdc4", after(columns(["start", [[40, "40"]]], ["once", [[36, "36"], [4, ""]]], ["twice", [[32.4, "32.4"], [7.6, ""]]], ["3 times", [[29.16, "29.16"], [10.84, ""]]]))),
        q("7c00f82c-3fe8-44ec-88a7-418bdaf724eb", after(glasses(milk, ["start", 120, 0], ["once", 90, 30], ["twice", 67.5, 52.5]))),
      ],
      exam: [
        ask("From the per cent", "Milk falls from 75% to 60% after one swap with water. What fraction of the milk stayed?", r`$\frac{60}{75} = \frac45$, so $\frac15$ was taken out.`, undefined, after(glasses(milk, ["before", 75, 25], ["after", 60, 40]))),
        q("1023d268-6f79-4e73-a67d-f28dc4103c45", after(glasses(milk, ["before", 187.5, 62.5], ["after", 150, 100]))),
        q("d996a693-0cbf-47cd-b88d-635eec4b66f3", after(glasses(milk, ["before", 24, 16], ["after", 12, 28]))),
        q("87f00b10-9046-4ac3-bec7-4826ec9bd386", after(glasses(["water", "alcohol"], ["before", 18, 30], ["after", 12, 36]))),
        challenge("31b1d5c6-ca0f-4f0a-b200-3958f910f470", after(glasses(["pure", "water"], ["before", 19.2, 20.8], ["after", 22.4, 17.6]))),
      ],
      close: [
        wrong("Not the same litres each time", r`$40 - 4 - 4 = 32$ L`, r`$40 \times 0.9 \times 0.9 = 32.4$ L`, glasses(milk, ["start", 40, 0], ["once", 36, 4], ["twice", 32.4, 7.6])),
        recap("A draw takes every liquid in its share.", "Water in: milk keeps the same fraction.", r`$n$ rounds: that fraction, $n$ times.`, "Count the rounds with care."),
        ...homework("7e0d9bb3-70c8-4df3-a235-33a4fa1b1214", "400984b0-deef-4877-9879-b5e25441128d", "4e4fa3a3-e8ab-44c9-90ff-aee73d46894f", "460bccae-ef73-4de3-9199-03e10b2b5331"),
      ],
    },
  ],
);
