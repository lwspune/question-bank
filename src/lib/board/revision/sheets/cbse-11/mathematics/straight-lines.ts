import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 9 Straight Lines. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Straight Lines",
  chapterSlug: "straight-lines",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 9",
  keyPoints: [
    {
      term: "Recap from earlier classes",
      text: "Distance \\(PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\); the section formula for internal division in the ratio m : n; the mid-point; the area of a triangle from its vertices. If that area is zero, the three points are **collinear**.",
    },
    {
      term: "Inclination",
      text: "The angle θ made by the line with the positive direction of the x-axis, measured anticlockwise. Lines parallel to the x-axis have inclination 0°; vertical lines 90°.",
    },
    {
      term: "Slope",
      text: "If θ is the inclination, \\(m = \\tan\\theta\\) is the slope or gradient (θ ≠ 90°). Through \\((x_1, y_1)\\) and \\((x_2, y_2)\\): \\(m = \\frac{y_2 - y_1}{x_2 - x_1}\\). A horizontal line has slope zero; a vertical line's slope is **undefined**.",
    },
    {
      term: "Parallel and perpendicular",
      text: "Two non-vertical lines are parallel if and only if their slopes are **equal**, and perpendicular if and only if the **product of their slopes is −1**.",
    },
    {
      term: "Angle between two lines",
      text: "The acute angle θ between lines of slopes \\(m_1\\) and \\(m_2\\) satisfies \\(\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1m_2}\\right|\\), \\(1 + m_1m_2 \\neq 0\\). The obtuse angle is \\(180^\\circ - \\theta\\).",
    },
    {
      term: "Collinearity by slopes",
      text: "Three points A, B and C are collinear if and only if slope of AB = slope of BC.",
    },
    {
      term: "Horizontal and vertical lines",
      text: "A horizontal line at distance a from the x-axis is \\(y = a\\) or \\(y = -a\\). A vertical line at distance b from the y-axis is \\(x = b\\) or \\(x = -b\\).",
    },
    {
      term: "Point-slope and two-point form",
      text: "Through \\((x_0, y_0)\\) with slope m: \\(y - y_0 = m(x - x_0)\\). Through two points: \\(y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1)\\).",
    },
    {
      term: "Slope-intercept and intercept form",
      text: "Slope m, y-intercept c: \\(y = mx + c\\). Slope m, x-intercept d: \\(y = m(x - d)\\). Intercepts a and b on the axes: \\(\\frac{x}{a} + \\frac{y}{b} = 1\\).",
    },
    {
      term: "General equation",
      text: "Any equation \\(Ax + By + C = 0\\), A and B not both zero, is the general equation of a line. Its slope is \\(-\\frac{A}{B}\\) (B ≠ 0).",
    },
    {
      term: "Distance of a point from a line",
      text: "The perpendicular distance of \\((x_1, y_1)\\) from \\(Ax + By + C = 0\\) is \\(d = \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}\\).",
    },
    {
      term: "Parallel lines",
      text: "Parallel lines have equal slopes, so they can be written \\(Ax + By + C_1 = 0\\) and \\(Ax + By + C_2 = 0\\); the distance between them is \\(\\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}\\).",
    },
  ],
  formulas: [
    { label: "Distance between two points", latex: "\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" },
    {
      label: "Section formula, internal m : n",
      latex: "\\left(\\frac{mx_2 + nx_1}{m + n}, \\frac{my_2 + ny_1}{m + n}\\right)",
    },
    {
      label: "Area of a triangle",
      latex: "\\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|",
    },
    { label: "Slope", latex: "m = \\tan\\theta = \\frac{y_2 - y_1}{x_2 - x_1}" },
    {
      label: "Angle between two lines",
      latex: "\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|",
    },
    { label: "Parallel and perpendicular", latex: "m_1 = m_2, \\qquad m_1 m_2 = -1" },
    { label: "Point-slope form", latex: "y - y_0 = m(x - x_0)" },
    { label: "Two-point form", latex: "y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1)" },
    { label: "Slope-intercept form", latex: "y = mx + c" },
    { label: "Intercept form", latex: "\\frac{x}{a} + \\frac{y}{b} = 1" },
    { label: "General form", latex: "Ax + By + C = 0" },
    {
      label: "Distance of a point from a line",
      latex: "d = \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}",
    },
    {
      label: "Distance between parallel lines",
      latex: "d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}",
    },
  ],
  derivations: [
    {
      title: "Slope from two points",
      steps: [
        "Let P(x₁, y₁) and Q(x₂, y₂) lie on a non-vertical line of inclination θ.",
        "Draw perpendiculars to the x-axis; in the right triangle formed, the vertical side is y₂ − y₁ and the horizontal side is x₂ − x₁.",
        "So tan θ = (y₂ − y₁)/(x₂ − x₁); the same result holds when θ is obtuse.",
      ],
    },
    {
      title: "Point-slope and slope-intercept forms",
      steps: [
        "A point P(x, y) lies on the line through P₀(x₀, y₀) with slope m exactly when the slope of P₀P is m.",
        "(y − y₀)/(x − x₀) = m, so y − y₀ = m(x − x₀).",
        "With P₀ = (0, c), the y-intercept: y − c = mx, so y = mx + c.",
      ],
    },
    {
      title: "Intercept form",
      steps: [
        "The line meets the x-axis at (a, 0) and the y-axis at (0, b).",
        "Two-point form: y − 0 = (b − 0)/(0 − a) · (x − a), so ay = −bx + ab.",
        "Divide by ab: x/a + y/b = 1.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Inclination and slope",
      labels: [
        "Line making angle θ with the positive x-axis, anticlockwise",
        "Points P(x₁, y₁) and Q(x₂, y₂) on the line",
        "Rise y₂ − y₁ over run x₂ − x₁",
        "Acute θ: positive slope; obtuse θ: negative slope",
      ],
    },
    {
      title: "Perpendicular distance",
      labels: [
        "Line Ax + By + C = 0 meeting the axes",
        "Point P(x₁, y₁) off the line",
        "Perpendicular PM from P to the line, length d",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Slope of a vertical line",
      body: "A vertical line has an **undefined** slope, not zero. A horizontal line has slope zero.",
    },
    {
      title: "Dropping the modulus",
      body: "In the distance formula and the angle formula keep \\(|\\ |\\): a distance cannot be negative, and the formula gives the **acute** angle.",
    },
    {
      title: "Parallel-lines distance with unequal coefficients",
      body: "Make the x and y coefficients **the same** in both equations before using \\(\\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}\\).",
    },
    {
      title: "Sign of the slope from Ax + By + C = 0",
      body: "The slope is \\(-\\frac{A}{B}\\), with the minus sign. For \\(3x - 4y + 10 = 0\\), m = 3/4.",
    },
    {
      title: "Order of points in the slope",
      body: "Subtract in the same order on top and bottom: \\(\\frac{y_2 - y_1}{x_2 - x_1}\\), never \\(\\frac{y_2 - y_1}{x_1 - x_2}\\).",
    },
  ],
};

export default sheet;
