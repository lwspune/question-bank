import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TW_MANDAYS_NOTE: SubtopicNote = {
  subtopicName: "Man-Days and Man-Hours",
  title: "Man-Days and Man-Hours",
  oneLineDefinition:
    "A job or a store of food is a fixed number of man-days (or man-hours, or machine-hours), so more people means fewer days, and output grows with people times hours.",
  whyItMatters:
    "Eleven questions in the bank, all EASY. Eight are the same provisions question with new numbers (100 men, some leave, how long does the food last), and three put workers, hours a day, days and output into one rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtwmd-provisions",
      name: "Provisions: men times days stays fixed",
      intuition:
        "A store of food holds a set number of meals. If fewer people eat from it, the same meals last longer, in exactly the ratio by which the group shrank.",
      definition:
        "- The food is \\(M_1 \\times D_1\\) man-days. The new group of \\(M_2\\) people makes it last \\(D_2 = \\frac{M_1 D_1}{M_2}\\) days.\n" +
        "- \\(M_2\\) is the number who **remain** (or the new total after people join), never the number who left.\n" +
        "- **Partway:** if people leave after some days, first find the man-days still in store, \\(M_1 \\times\\) (days left), then divide by the new group.\n" +
        "- **Fast route:** men and days are in inverse ratio. Half the men, twice the days; men fall from 4 to 3, days rise from 3 to 4.",
      formula: {
        label: "Fixed store of man-days",
        latex: "M_1 D_1 = M_2 D_2",
        symbols: [
          { symbol: "\\(M_1, M_2\\)", meaning: "people eating before and after the change" },
          { symbol: "\\(D_1, D_2\\)", meaning: "days the food lasts for each group" },
        ],
      },
      authoredExample: {
        prompt: "A camp has food for 80 soldiers for 30 days. If 20 soldiers leave at the start, how many days will the food last for the rest?",
        steps: [
          "The food is \\(80 \\times 30 = 2400\\) man-days.",
          "\\(80 - 20 = 60\\) soldiers remain, so it lasts \\(2400 \\div 60 = 40\\) days.",
          "Fast route: the men fall in the ratio 4 : 3, so the days rise in the ratio 3 : 4, and \\(30 \\times \\frac{4}{3} = 40\\).",
        ],
        answer: "40 days",
      },
      selfCheckExample: {
        prompt: "A hostel has food for 120 students for 45 days. If 30 more students join at the start, how many days will the food last?",
        steps: [
          "The food is \\(120 \\times 45 = 5400\\) man-days.",
          "The group is now 150, so the food lasts \\(5400 \\div 150 = 36\\) days.",
        ],
        answer: "36 days",
      },
      practiceSet: [
        { prompt: "60 men have food for 18 days. If 20 men leave at the start, how many days will the food last for the rest?", answer: "27 days" },
        { prompt: "200 workers have food for 15 days. If 50 more workers join at the start, how many days will the food last?", answer: "12 days" },
        { prompt: "A store of food lasts 90 people for 16 days. For how many people would it last 24 days?", answer: "60 people" },
        {
          prompt: "90 men have food for 40 days. After 10 days, 30 men leave. How many more days will the food last for the rest?",
          answer: "45 days",
          method: "\\(90 \\times 30 = 2700\\) man-days are left after 10 days, and \\(2700 \\div 60 = 45\\).",
        },
      ],
      pyqExampleId: "c95cc549-af31-43e1-85e3-9733e9b672e1",
      traps: [
        {
          title: "Dividing by the men who left",
          body:
            "When 40 of 100 men leave, the food is shared by the 60 who stay. Dividing the man-days by 40 answers a question nobody asked, and that wrong value is often printed.",
        },
        {
          title: "Forgetting the days already eaten",
          body:
            "If people leave partway, the man-days already used are gone. Multiply the original group by the days still left, not by the full number of days.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtwmd-hours",
      name: "Workers, hours, days and output in one rule",
      intuition:
        "Each worker turns out the same amount of work in an hour. So the output of a team is workers times hours a day times days times that one-hour amount, and two teams can be compared through it.",
      definition:
        "- \\(\\frac{M_1 H_1 D_1}{W_1} = \\frac{M_2 H_2 D_2}{W_2}\\): the effort per piece of work is the same for both teams.\n" +
        "- \\(M\\) workers (or machines), \\(H\\) hours a day, \\(D\\) days, \\(W\\) the work done (pieces, pages, the same job counted as 1).\n" +
        "- **One-unit route:** find the work one worker does in one hour, \\(\\frac{W_1}{M_1 H_1 D_1}\\), then multiply by the new team's workers, hours and days.\n" +
        "- More work needs more effort, so \\(W\\) sits under the effort, not beside it. When a stem gives total hours, not hours a day, leave out \\(D\\).",
      formula: {
        label: "Effort per piece of work",
        latex: "\\frac{M_1 H_1 D_1}{W_1} = \\frac{M_2 H_2 D_2}{W_2}",
        symbols: [
          { symbol: "M", meaning: "workers or machines" },
          { symbol: "H", meaning: "hours worked each day" },
          { symbol: "D", meaning: "days" },
          { symbol: "W", meaning: "work done" },
        ],
      },
      authoredExample: {
        prompt: "12 workers working 8 hours a day build a wall in 10 days. How many days will 20 workers working 6 hours a day take to build the same wall?",
        steps: [
          "The wall needs \\(12 \\times 8 \\times 10 = 960\\) man-hours.",
          "The new team gives \\(20 \\times 6 = 120\\) man-hours a day.",
          "Days \\(= 960 \\div 120 = 8\\).",
        ],
        answer: "8 days",
      },
      selfCheckExample: {
        prompt: "5 machines make 300 bottles in 4 hours. How many bottles will 8 machines make in 3 hours?",
        steps: [
          "One machine makes \\(\\frac{300}{5 \\times 4} = 15\\) bottles an hour.",
          "8 machines in 3 hours make \\(8 \\times 3 \\times 15 = 360\\) bottles.",
        ],
        answer: "360 bottles",
      },
      practiceSet: [
        { prompt: "4 tailors stitch 36 shirts in 3 days. How many shirts will 6 tailors stitch in 5 days?", answer: "90 shirts" },
        {
          prompt: "10 men working 9 hours a day finish a job in 12 days. How many hours a day must 15 men work to finish it in 8 days?",
          answer: "9 hours",
          method: "\\(10 \\times 9 \\times 12 = 1080\\) man-hours, and \\(1080 \\div (15 \\times 8) = 9\\).",
        },
        { prompt: "6 painters paint 4 rooms in 2 days. How many painters are needed to paint 10 rooms in 3 days?", answer: "10 painters" },
        { prompt: "8 pumps empty 3 tanks in 6 hours. How many hours will 12 pumps take to empty 6 tanks?", answer: "8 hours" },
      ],
      pyqExampleId: "b354c298-e452-4f11-bf9f-2566ddd50d2c",
      traps: [
        {
          title: "Putting the output on the wrong side",
          body:
            "Doubling the work doubles the effort needed, so the work goes under the effort in the rule. Writing \\(M_1 H_1 D_1 W_1 = M_2 H_2 D_2 W_2\\) gives answers that shrink when the job grows.",
        },
        {
          title: "Dropping the hours a day",
          body:
            "12 men for 10 days at 7 hours a day is not the same effort as 12 men for 10 days at 5 hours a day. When hours a day change between the two teams, they must be in the product.",
        },
      ],
    },
  ],
};
