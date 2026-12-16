import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_IE_TALENTED_NOTE: SubtopicNote = {
  subtopicName: "Talented, Creative and Specially Abled Learners",
  title: "Talented, Creative and Specially Abled Learners",
  oneLineDefinition:
    "Gifted children learn faster and in more depth, often in one area, and need challenge through acceleration or enrichment; creativity grows on open, real problems; and every learner's needs are cognitive, social and emotional.",
  whyItMatters:
    "11 questions: five from Paper I and six from Paper II, asked in ten of the fifteen sittings, five of them in the February 2026 session. The papers ask what gifted children are really like (fast and deep learners, gifted in one area or more, not perfect in everything), how to teach them (acceleration, keeping them engaged, caring for social and emotional needs), how creativity is nurtured, and how lessons are adapted for specially abled learners.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetieta-gifted",
      name: "Who gifted children are",
      intuition:
        "A gifted child is a fast, deep learner in some area, not a perfect child in every area.",
      definition:
        "- **Gifted** children show a **high degree of mental ability**, often in a **specific domain** such as mathematics, music, language or art, and may be gifted in more than one kind of intelligence.\n" +
        "- They **learn at a faster pace** and understand **in greater depth** than most classmates, and they **absorb information quickly and accurately**. They are usually **curious** and **imaginative**, and often independent learners.\n" +
        "- They are **not** sure to excel in every academic, social and emotional area, and they are not always happy, popular or well adjusted. Giftedness is about ability, not about physical growth.\n" +
        "- A child can be gifted **and** have a disability: such a child is called **twice exceptional**.\n" +
        "- **Creativity** is the ability to produce **novel, original** ideas and solutions, often by **divergent thinking** (finding many different answers to one problem). It is related to giftedness but is not the same thing.\n" +
        "- Gifted potential has to be **nurtured**; without challenge, a gifted child can lose interest.",
      table: {
        columns: ["Statement about gifted children", "Verdict"],
        rows: [
          {
            cells: ["They learn at a faster pace and in greater depth", "True"],
            pyqExampleId: "7e236ba8-9ae5-43a1-a558-ff18ae8130b6",
            noteAmber: "Paper II, August 2023: depth of understanding and pace of learning set them apart.",
          },
          {
            cells: ["They absorb information quickly and accurately", "True"],
            pyqExampleId: "8e50ae35-ccd4-481a-8d14-de33966ffa57",
            noteAmber: "Paper II, 1 March 2026: quick and accurate learning, not excellence in every area.",
          },
          {
            cells: ["They certainly excel in all academic, social and emotional areas", "False: their abilities are often uneven"],
            pyqExampleId: "3422b64d-b182-48e4-9921-284806c446d9",
            noteAmber: "Paper I, July 2024: 'certainly', 'always' and 'free from' make the other options false.",
          },
          {
            cells: ["They have little curiosity and poor imagination", "False: curiosity and imagination are usually high"],
            pyqExampleId: "1455b1c5-acfc-4f4a-bcd2-bd470c2586f9",
            noteAmber: "Paper II, 7 February 2026: the statement that is not correct.",
          },
          { cells: ["They cannot have a learning disability", "False: a child can be twice exceptional"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Pooja, Class 6, solves maths puzzles meant for Class 9 but writes slowly and avoids group work. A colleague says she cannot be gifted because she is weak in writing and quiet with classmates. Is the colleague right?",
        steps: [
          "Giftedness is often in one domain; Pooja's ability in maths is far ahead of her age.",
          "Gifted children need not excel in every area or be socially at ease, and a gifted child can also have a learning difficulty.",
        ],
        answer: "No. She can be gifted in maths while weaker in writing and social skills",
      },
      practiceSet: [
        { prompt: "What is a 'twice exceptional' child?", answer: "A gifted child who also has a disability." },
        {
          prompt: "Finding many different, original answers to one problem is a mark of which ability?",
          answer: "Creativity (divergent thinking).",
        },
        { prompt: "Does giftedness show itself in faster physical growth?", answer: "No. Giftedness is about ability, not physical development." },
        { prompt: "Can a child be gifted in more than one kind of intelligence?", answer: "Yes." },
      ],
      pyqExampleId: "f595f550-0894-48b3-94da-9e7bac3d19df",
      traps: [
        {
          title: "'Always', 'certainly' and 'all areas' mark the wrong option",
          body: "Gifted children are not always happy, not certain to excel everywhere and not free from learning difficulties. Options with these absolute words overstate the case.",
        },
        {
          title: "Gifted is not the same as creative",
          body: "High mental ability in a domain describes giftedness; producing novel, original solutions describes creativity. The papers set one as a distractor for the other.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetieta-teaching",
      name: "Teaching gifted, creative and specially abled learners",
      intuition:
        "Keep a gifted or creative child stretched and interested, and look after the whole child, not just the mind.",
      definition:
        "- **Acceleration** moves a gifted child through the curriculum **faster** than usual, for example by skipping a grade or starting advanced content early.\n" +
        "- **Enrichment** keeps the child at grade level but adds **depth and breadth**: projects, open-ended problems, research and extra topics.\n" +
        "- Keep gifted and creative children **engaged and interested** with challenging, open tasks. Very detailed, explicit instructions leave no room for their own ideas.\n" +
        "- Cater to their **cognitive, social and emotional** needs together. Do not promise them higher grades or set them against their peers.\n" +
        "- **Creativity grows** when children get **practical problems and issues to think about and reflect on**, questions with many possible answers, and freedom to try ideas without fear of being wrong. Creative children need intellectual stimulation.\n" +
        "- **Specially abled learners** in the same class: the teacher adapts the curriculum for equity, for example audio material, text-to-speech software and extra time for a child who is visually challenged. Adaptations give access; they do not lower the standard, and every child can learn in a mainstream class with the right support.",
      table: {
        columns: ["Approach", "What it means"],
        rows: [
          {
            cells: ["Acceleration", "Moving through the curriculum faster: grade skipping, early advanced content"],
            pyqExampleId: "bd37bb6a-4ba9-4b1d-8daa-a06f5520d654",
            noteAmber: "Paper I, August 2023: moving at an unusually rapid pace is acceleration.",
          },
          { cells: ["Enrichment", "Same grade, more depth and breadth through projects and open problems"] },
          {
            cells: ["Engagement", "Challenging, open-ended work that keeps interest alive"],
            pyqExampleId: "b4b98009-3ec4-4c8c-8ecc-c974ea50a2af",
            noteAmber: "Paper II, 15 December 2024: keep talented and creative children engaged and interested.",
          },
          {
            cells: ["Nurturing creativity", "Practical problems and issues for thought and reflection"],
            pyqExampleId: "eb431cee-f2bf-4085-a6f9-fdb307acc776",
            noteAmber: "Paper I, 8 February 2026: assertion and reason on nurturing creativity.",
          },
          {
            cells: ["Adapting for specially abled learners", "Audio, text-to-speech, extra time; the standard kept meaningful"],
            pyqExampleId: "e8f36443-dfb4-47d3-b61f-5db553ebbcc8",
            noteAmber: "Paper II, 1 March 2026: adaptations for students who are visually challenged.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Imran, Class 4, finishes the fractions worksheet in five minutes and then disturbs others. The school does not want him to skip to Class 5. What can the teacher do?",
        steps: [
          "Skipping a class (acceleration) is ruled out, so keep him at grade level.",
          "Add depth instead: an open problem such as sharing three rotis fairly among four friends in different ways, or a small fractions project to present.",
        ],
        answer: "Enrichment: deeper, open-ended work at his grade level",
      },
      practiceSet: [
        {
          prompt: "A Class 3 child is moved to the Class 5 maths lessons. Acceleration or enrichment?",
          answer: "Acceleration.",
        },
        {
          prompt: "Why are very detailed, step-by-step instructions a poor fit for creative children?",
          answer: "They leave no room for original ideas; open tasks suit them better.",
        },
        {
          prompt: "Should adaptations for a specially abled child lower the standard expected?",
          answer: "No. They give the child access to learning while keeping expectations meaningful.",
        },
        {
          prompt: "Give one way to nurture creativity in a class.",
          answer: "Pose real, open-ended problems with many possible answers and time to reflect on them.",
        },
      ],
      pyqExampleId: "e69b5781-4f96-4b31-8c1a-3120c857af6a",
      traps: [
        {
          title: "Acceleration is speed, enrichment is depth",
          body: "Moving faster through the curriculum is acceleration. Staying at grade level with richer work is enrichment. Differentiated instruction and immersion are different ideas.",
        },
        {
          title: "Not grades, not competition",
          body: "Making sure gifted children get higher grades than their peers, or ranking them, is never the right way to meet their needs.",
        },
        {
          title: "The whole child, not one part",
          body: "An option that puts cognitive needs above emotional needs, or names only one or two kinds of need, is incomplete. Teachers cater to cognitive, social and emotional needs together.",
        },
      ],
    },
  ],
};
