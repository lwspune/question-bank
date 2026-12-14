import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_LOCATION_NOTE: SubtopicNote = {
  subtopicName: "Location, Extent and Divisions",
  title: "Location, Extent and Divisions",
  oneLineDefinition:
    "Where Maharashtra lies, how large it is, which states and districts it touches, and how it is divided into divisions, districts and talukas.",
  whyItMatters:
    "Eighteen questions in the bank. Most ask for one figure (a latitude, an area) or one boundary (which district touches which). Learn the extent figures exactly and the borders district by district.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmlo-extent",
      name: "Latitude, area and extent",
      intuition:
        "Maharashtra is a wide state: it stretches further east to west than north to south, and lies wholly south of the Tropic of Cancer.",
      definition:
        "- Latitude (अक्षवृत्त): from **15° 44′ N** to **22° 6′ N**. Mumbai lies at about **18° 55′ N**.\n" +
        "- Area: **3,07,713 sq km**, that is **307.71 lakh hectares**, about **9.36%** of India.\n" +
        "- It is about **800 km** from east to west, and its north-south (latitudinal) extent is **smaller** than its east-west extent.\n" +
        "- The **Tropic of Cancer does not** pass through Maharashtra.",
      table: {
        columns: ["Fact", "Figure"],
        rows: [
          { cells: ["Latitude", "15° 44′ N to 22° 6′ N"], pyqExampleId: "c4ff5670-dbf3-40f0-a93b-a67aac197524" },
          { cells: ["Mumbai", "About 18° 55′ N"], pyqExampleId: "73fd745c-1d11-4472-b8dd-3073ba2fc95c" },
          { cells: ["Area", "3,07,713 sq km, 9.36% of India"], pyqExampleId: "23711416-585d-4141-a88f-9c3942f6e0b0" },
          { cells: ["Area in hectares", "307.71 lakh hectares"], pyqExampleId: "c0a54991-90cf-47c3-bdba-d5a301ba0119" },
          { cells: ["East-west length", "About 800 km"], pyqExampleId: "31ab3778-2788-4b97-b3e6-5918502f9b81" },
        ],
      },
      pyqExampleId: "23711416-585d-4141-a88f-9c3942f6e0b0",
      selfCheckExample: {
        prompt: "What is the area of Maharashtra, and what share of India is it?",
        steps: [
          "The state covers 3,07,713 sq km.",
          "That is about 9.36% of India's area.",
        ],
        answer: "3,07,713 sq km, about 9.36% of India.",
      },
      practiceSet: [
        { prompt: "Between which latitudes does Maharashtra lie?", answer: "15° 44′ N and 22° 6′ N" },
        { prompt: "Does the Tropic of Cancer pass through Maharashtra?", answer: "No" },
        { prompt: "Which is larger for Maharashtra, its north-south or its east-west extent?", answer: "Its east-west extent" },
      ],
      traps: [
        {
          title: "North, not south",
          body: "Options repeat **15° 44′** and **22° 6′** with **South**. Maharashtra is in the northern hemisphere: the latitudes are **North**.",
        },
        {
          title: "No Tropic of Cancer",
          body: "The Tropic runs at about 23.5° N, north of Maharashtra's **22° 6′ N** limit, so a statement that it crosses the state is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmlo-borders",
      name: "Borders and neighbours",
      intuition:
        "Boundary questions name a district and ask who its neighbours are; the trick is the one name that does not touch.",
      definition:
        "- **Seven** districts touch **Karnataka**: Sindhudurg, Kolhapur, Sangli, Solapur, Dharashiv (Osmanabad), Latur and Nanded.\n" +
        "- The districts on the **Telangana** border are Nanded, Yavatmal, Chandrapur and Gadchiroli; **Gondia** is not one of them.\n" +
        "- **Pune** touches **five** districts: Thane, Ahmednagar (Ahilyanagar), Solapur, Satara and Raigad.\n" +
        "- **Parbhani** does **not** touch Aurangabad (Chhatrapati Sambhajinagar).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Districts on the Karnataka border", "Seven"], pyqExampleId: "32b0e9de-c6f6-4b75-bad4-9991f1479efe" },
          { cells: ["Not on the Telangana border", "Gondia"], pyqExampleId: "c754d9b3-da7d-4b97-af05-9823df5e0311" },
          { cells: ["Districts around Pune", "Five"], pyqExampleId: "c872fac0-2fbf-477d-94f5-b2a716723168" },
          { cells: ["Not a neighbour of Parbhani", "Aurangabad"], pyqExampleId: "e39bed64-825b-4c0f-959f-d7bef6266e32" },
        ],
      },
      pyqExampleId: "32b0e9de-c6f6-4b75-bad4-9991f1479efe",
      selfCheckExample: {
        prompt: "How many districts does Pune district touch?",
        steps: [
          "Go round it: Thane and Ahmednagar to the north and east, Solapur to the south-east.",
          "Satara lies to the south and Raigad to the west.",
        ],
        answer: "Five.",
      },
      practiceSet: [
        { prompt: "How many districts of Maharashtra border Karnataka?", answer: "Seven" },
        { prompt: "Which of Chandrapur, Yavatmal, Gondia and Nanded does not border Telangana?", answer: "Gondia" },
        { prompt: "Does Parbhani district touch Aurangabad district?", answer: "No" },
      ],
      traps: [
        {
          title: "Gondia borders Chhattisgarh and Madhya Pradesh",
          body: "**Gondia** is in the far east, so it looks like a Telangana neighbour. Its borders are with **Madhya Pradesh** and **Chhattisgarh**.",
        },
        {
          title: "Count Karnataka's seven from the coast",
          body: "Start at **Sindhudurg** and go east: **Kolhapur, Sangli, Solapur, Dharashiv, Latur, Nanded**. Missing one gives the wrong option of six.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmlo-divisions",
      name: "Divisions, districts and talukas",
      intuition:
        "Maharashtra is run through administrative divisions (प्रशासकीय विभाग), each a group of districts, each district a group of talukas.",
      definition:
        "- In **1960** there were **four** divisions: Konkan, Pune, Aurangabad and Nagpur. Today there are **six**, with **Nashik** and **Amravati** added.\n" +
        "- By area, **Ahmednagar** (Ahilyanagar) is the **largest** district and **Mumbai City** the **smallest**.\n" +
        "- In the **Aurangabad** division, **Beed** is the largest district and **Hingoli** the smallest.\n" +
        "- **Junnar** is the northernmost taluka of the **Pune** division.\n" +
        "- Talukas the paper pairs: **Bhokar** (Nanded), **Bhokardan** (Jalna), **Sangrampur** (Buldhana), **Umarkhed** (Yavatmal).",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Divisions in 1960 and now", "Four and six"], pyqExampleId: "450da556-3608-46ef-9e08-6f211e989393" },
          { cells: ["Largest district by area", "Ahmednagar"], pyqExampleId: "04af537a-0d0b-4ad2-a097-ae756f0a462a" },
          { cells: ["Aurangabad division: largest, smallest", "Beed, Hingoli"], pyqExampleId: "6fc60b2b-82da-4df1-81c5-951442bc9b0d" },
          { cells: ["Northernmost taluka, Pune division", "Junnar"], pyqExampleId: "571f79c7-51ab-435d-aa57-9940c31ff012" },
          { cells: ["Bhokar, Bhokardan, Sangrampur, Umarkhed", "Nanded, Jalna, Buldhana, Yavatmal"], pyqExampleId: "ed748ba0-bae8-416a-a334-2439a2d8fb74" },
        ],
      },
      pyqExampleId: "450da556-3608-46ef-9e08-6f211e989393",
      selfCheckExample: {
        prompt: "How many administrative divisions did Maharashtra have in 1960, and how many now?",
        steps: [
          "In 1960 there were Konkan, Pune, Aurangabad and Nagpur.",
          "Nashik and Amravati were added later, making six.",
        ],
        answer: "Four in 1960, six now.",
      },
      practiceSet: [
        { prompt: "Which is the largest district of Maharashtra by area?", answer: "Ahmednagar (Ahilyanagar)" },
        { prompt: "Which is the smallest district of the Aurangabad division?", answer: "Hingoli" },
        { prompt: "In which district is the Umarkhed taluka?", answer: "Yavatmal" },
      ],
      traps: [
        {
          title: "Mumbai City, not Mumbai Suburban, is the smallest",
          body: "Both are small, but the statement that **Mumbai Suburban** is the smallest is false. The smallest district is **Mumbai City**.",
        },
        {
          title: "Bhokar and Bhokardan are in different districts",
          body: "The names look alike. **Bhokar** is in **Nanded**; **Bhokardan** is in **Jalna**.",
        },
      ],
    },
  ],
};
