import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_TOUCHING_NOTE: SubtopicNote = {
  subtopicName: "Touching Circles",
  title: "Touching Circles",
  oneLineDefinition:
    "Two circles in one plane that meet a line in only one common point touch each other; the point of contact lies on the line joining their centres, and the centres are the sum or the difference of the radii apart.",
  whyItMatters:
    "21 questions on this page, eight of them from board papers. The distance between the centres of two touching circles is a one-mark item that came in 2017, 2018, 2020, 2024 (twice), 2025 and 2026, and 2020 also set three circles touching each other. The textbook adds proofs that radii to the point of contact are parallel.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-centre-distance",
      name: "Distance between the centres",
      intuition:
        "Touching circles meet at one point, and that point lies on the line of centres. Outside each other, the two radii lie end to end; one inside the other, they overlap.",
      definition:
        "- If two circles in the same plane meet a line in only one point, they are **touching circles**, and the line is their **common tangent**.\n" +
        "- **Touching externally** (one outside the other): distance between the centres \\(=\\) **sum** of the radii.\n" +
        "- **Touching internally** (one inside the other): distance between the centres \\(=\\) **difference** of the radii.\n" +
        "- If a question says only that the circles touch, both answers are possible.\n" +
        "- To draw touching circles, first mark the two centres at that distance, then draw each circle with its own radius.",
      formula: {
        label: "Distance d between the centres (r₁ > r₂)",
        latex: "d = r_1 + r_2 \\ \\text{(externally)}, \\qquad d = r_1 - r_2 \\ \\text{(internally)}",
      },
      authoredExample: {
        prompt:
          "Two circles of radii 6.4 cm and 2.5 cm touch each other. Find the distance between their centres if they touch (i) externally (ii) internally.",
        steps: [
          "(i) Externally: \\(d = 6.4 + 2.5 = 8.9\\) cm.",
          "(ii) Internally: \\(d = 6.4 - 2.5 = 3.9\\) cm.",
        ],
        answer: "(i) 8.9 cm (ii) 3.9 cm",
      },
      selfCheckExample: {
        prompt:
          "Two circles touch internally and their centres are 3.6 cm apart. The bigger circle has radius 6 cm. Find the radius of the smaller circle.",
        steps: [
          "Internally: \\(d = r_1 - r_2\\), so \\(3.6 = 6 - r_2\\).",
          "\\(r_2 = 6 - 3.6 = 2.4\\) cm.",
        ],
        answer: "2.4 cm",
      },
      practiceSet: [
        { prompt: "Circles of radii 7 cm and 2.5 cm touch each other externally. Find the distance between their centres.", answer: "9.5 cm" },
        { prompt: "Circles of radii 6 cm and 4.5 cm touch each other internally. Find the distance between their centres.", answer: "1.5 cm" },
        { prompt: "Two circles intersect so that each passes through the centre of the other, and their centres are 9 cm apart. Find the radius of each.", answer: "9 cm" },
      ],
      pyqExampleId: "665647b5-fab2-4b8c-b136-3de30a9657c9",
      traps: [
        {
          title: "Adding the radii for internal contact",
          body: "Internally means one circle lies inside the other, so subtract. Board MCQs always offer both the sum and the difference, so decide which kind of contact it is before choosing.",
        },
        {
          title: "One answer when the kind of contact is not given",
          body: "If the question says only 'touch each other', the distance can be the sum or the difference. The textbook's own MCQ takes both as its answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-three-circles",
      name: "Three circles touching each other",
      intuition:
        "When three circles touch each other externally, each side of the triangle of centres is the sum of two radii. Adding all three sides counts every radius twice.",
      definition:
        "- Circles with centres A, B, C touch each other externally, so \\(r_A + r_B = AB\\), \\(r_B + r_C = BC\\), \\(r_C + r_A = CA\\).\n" +
        "- Adding: \\(2(r_A + r_B + r_C) = AB + BC + CA\\). Halve it to get the sum of the radii.\n" +
        "- Subtract each side from that sum: the side AB leaves \\(r_C\\), and so on.\n" +
        "- Three equal circles of radius \\(r\\) touching each other have their centres at the vertices of an equilateral triangle of side \\(2r\\).",
      formula: {
        label: "Sum of the three radii",
        latex: "r_A + r_B + r_C = \\tfrac{1}{2}(AB + BC + CA)",
      },
      authoredExample: {
        prompt:
          "Circles with centres A, B and C touch each other externally. If \\(AB = 13\\) cm, \\(BC = 15\\) cm and \\(CA = 14\\) cm, find the radius of each circle.",
        steps: [
          "\\(r_A + r_B = 13\\), \\(r_B + r_C = 15\\), \\(r_C + r_A = 14\\).",
          "Adding: \\(2(r_A + r_B + r_C) = 42\\), so \\(r_A + r_B + r_C = 21\\).",
          "\\(r_C = 21 - 13 = 8\\), \\(r_A = 21 - 15 = 6\\), \\(r_B = 21 - 14 = 7\\).",
        ],
        answer: "Radii 6 cm (A), 7 cm (B) and 8 cm (C)",
      },
      selfCheckExample: {
        prompt:
          "Three circles, each of radius 3.5 cm, touch one another externally. What triangle do their centres form?",
        steps: [
          "Each pair touches externally, so each pair of centres is \\(3.5 + 3.5 = 7\\) cm apart.",
        ],
        answer: "An equilateral triangle of side 7 cm",
      },
      practiceSet: [
        { prompt: "Circles with centres A, B, C touch each other externally, with \\(AB = 5\\) cm, \\(BC = 6\\) cm and \\(CA = 7\\) cm. Find the radii.", answer: "Radii 3 cm (A), 2 cm (B) and 4 cm (C)" },
        { prompt: "Circles with centres A and B have radii 2 cm and 3 cm, and a circle with centre C and radius 1 cm touches both. All touch externally. Find the sides of \\(\\triangle ABC\\).", answer: "AB = 5 cm, BC = 4 cm, CA = 3 cm" },
      ],
      pyqExampleId: "e0730522-1c1f-4e20-a5fa-cc1bb1215576",
      traps: [
        {
          title: "Forgetting to halve the total",
          body: "Adding the three equations gives twice the sum of the radii. Halve it before subtracting a side, or every radius comes out too big.",
        },
        {
          title: "Drawing the circles before the centres",
          body: "To draw three touching circles, first draw the triangle of centres with sides equal to the sums of the radii, then draw each circle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-contact-line",
      name: "The point of contact lies on the line of centres",
      intuition:
        "The point where two circles touch sits exactly on the line through their centres. That one fact lines up the radii and makes angle chasing possible.",
      definition:
        "- **Theorem of touching circles:** if two circles touch each other, their point of contact lies on the line joining their centres.\n" +
        "- So with centres P and Q and point of contact R, the points P, R, Q are **collinear**.\n" +
        "- A line through R meeting the circles again at A and B gives two isosceles triangles, \\(\\triangle PAR\\) and \\(\\triangle QBR\\), each with two radii as sides.\n" +
        "- **External contact:** \\(\\angle PRA\\) and \\(\\angle QRB\\) are vertically opposite, so \\(\\angle PAR = \\angle QBR\\). These are alternate angles, so seg AP \\(\\parallel\\) seg BQ.\n" +
        "- **Internal contact:** ray RP and ray RQ are the same ray, so the two base angles at R are the same angle. Then the radii to A and B are parallel by corresponding angles.\n" +
        "- A common tangent at the point of contact is perpendicular to the line of centres, since it is perpendicular to both radii there.",
      formula: {
        label: "Circles with centres P and Q touching at R",
        latex: "P,\\ R,\\ Q \\ \\text{are collinear}",
      },
      authoredExample: {
        prompt:
          "Circles with centres P and Q touch externally at R. A line through R meets the circles again at A and B. If \\(\\angle PAR = 40^\\circ\\), find \\(\\angle PRA\\), \\(\\angle QRB\\), \\(\\angle QBR\\) and \\(\\angle RQB\\).",
        steps: [
          "PA = PR (radii), so \\(\\angle PRA = \\angle PAR = 40^\\circ\\) ..... isosceles triangle theorem.",
          "P, R, Q are collinear (theorem of touching circles) and A, R, B are collinear, so \\(\\angle QRB = \\angle PRA = 40^\\circ\\) ..... vertically opposite angles.",
          "QR = QB (radii), so \\(\\angle QBR = 40^\\circ\\).",
          "\\(\\angle RQB = 180^\\circ - 40^\\circ - 40^\\circ = 100^\\circ\\).",
        ],
        answer: "∠PRA = ∠QRB = ∠QBR = 40°, ∠RQB = 100°",
      },
      selfCheckExample: {
        prompt:
          "Circles with centres X and Y have radii 7 cm and 3 cm and touch internally at Z. Find XY, and say whether X, Y and Z lie on one line.",
        steps: [
          "Internally: \\(XY = 7 - 3 = 4\\) cm.",
          "By the theorem of touching circles, the point of contact Z lies on line XY.",
        ],
        answer: "XY = 4 cm; yes, X, Y and Z are collinear",
      },
      practiceSet: [
        { prompt: "Two circles touch at T. On which line does T lie?", answer: "On the line joining the two centres" },
        { prompt: "Circles with centres A and B and radii 2 cm and 8 cm touch externally. A common tangent touches them at C and D. Find CD.", answer: "8 cm (AB = 10, difference of radii 6, so CD² = 100 − 36 = 64)" },
        { prompt: "Circles with centres P and Q touch externally at R, a line through R meets them at A and B, and \\(\\angle APR = 120^\\circ\\). Find \\(\\angle BQR\\).", answer: "120°, since the two isosceles triangles have equal base angles of 30°" },
      ],
      pyqExampleId: "f2702b46-72af-4e22-acdf-2cc0e04bdcb4",
      traps: [
        {
          title: "Vertically opposite angles without the collinear step",
          body: "Write 'P, R, Q are collinear: theorem of touching circles' first. The vertically opposite angles at R exist only because of it.",
        },
        {
          title: "Parallel radii from the wrong pair of angles",
          body: "For external contact the equal angles at A and B are alternate angles; for internal contact they are corresponding angles. Name the right test for the figure you have.",
        },
      ],
    },
  ],
};
