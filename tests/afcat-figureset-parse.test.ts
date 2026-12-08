import { describe, expect, it } from "vitest";
import { parseFigureSetHtml, figureOptionTexts } from "../scripts/afcat/lib";

// The Cadetprep AFCAT Reasoning figure sets are Word "filtered HTML" pages:
// one <p> per line, the question's picture as an <img>, options "a) a", the key
// as "Ans: x", an empty "Exp:" and a dashed rule between questions.
const p = (s: string) => `<p class=MsoNormal><span style='font-family:"Verdana"'>${s}</span></p>\n`;
const img = (src: string) => `<p class=MsoNormal><span><img width=438 height=310 src="${src}"></span></p>\n`;

const figureQ = (n: number, stem: string, src: string, ans: string) =>
  p(`Q${n}. ${stem}`) + img(src) + p("a) a") + p("b) b") + p("c) c") + p("d) d") + p(`Ans: ${ans}`) + p("Exp:") + p("&nbsp;") + p("-----------") + p("&nbsp;");

describe("parseFigureSetHtml", () => {
  it("reads number, stem, picture, options and key", () => {
    const html = `<html><head><style>p {color:red}</style></head><body>${figureQ(1, "Find the odd one.", "Figure%20Set%201_files/image001.gif", "d")}${figureQ(2, "Find the odd one.", "Figure%20Set%201_files/image002.gif", "B")}</body></html>`;
    const { questions, errors } = parseFigureSetHtml(html);
    expect(errors).toEqual([]);
    expect(questions).toHaveLength(2);
    expect(questions[0]).toMatchObject({ n: 1, stem: "Find the odd one.", image: "Figure Set 1_files/image001.gif", options: ["a", "b", "c", "d"], key: "D", explanation: "" });
    expect(questions[1].key).toBe("B");
  });

  it("allows a question with no stem text (the picture is the question)", () => {
    const { questions, errors } = parseFigureSetHtml(`<body>${figureQ(1, "", "x_files/image001.gif", "a")}</body>`);
    expect(errors).toEqual([]);
    expect(questions[0].stem).toBe("");
    expect(questions[0].image).toBe("x_files/image001.gif");
  });

  it("keeps a text question with real options and no picture", () => {
    const html = `<body>${p("Q3. A cube of 3 cm side is divided into smaller cubes of side 1 cm. How many?")}${p("a) 6")}${p("b) 12")}${p("c) 18")}${p("d) 24")}${p("Ans: b")}${p("Exp:")}${p("-----------")}</body>`;
    const { questions, errors } = parseFigureSetHtml(html);
    expect(errors).toEqual([]);
    expect(questions[0]).toMatchObject({ n: 3, options: ["6", "12", "18", "24"], key: "B" });
    expect(questions[0].image).toBeUndefined();
  });

  it("inlines a Directions passage into each question it names, and only those", () => {
    const dir = p("Directions (Q.Nos. 6-7) Read the given information carefully and answer the questions that follow. <br> All the surfaces of a cube of side 15 cm are painted red.");
    const text = (n: number) => p(`Q${n}. How many cubes?`) + p("a) 8") + p("b) 24") + p("c) 36") + p("d) 54") + p("Ans: a") + p("Exp:") + p("-----------");
    const { questions, errors } = parseFigureSetHtml(`<body>${dir}${text(6)}${text(7)}${text(8)}</body>`);
    expect(errors).toEqual([]);
    expect(questions[0].stem).toBe("All the surfaces of a cube of side 15 cm are painted red.\n\nHow many cubes?");
    expect(questions[1].stem).toContain("painted red");
    expect(questions[2].stem).toBe("How many cubes?");
  });

  it("reports a question with a missing key, a missing option, two pictures or a numbering gap", () => {
    const bad =
      p("Q1. Odd one.") + img("a.gif") + p("a) a") + p("b) b") + p("c) c") + p("d) d") + p("Ans:") + p("-----------") +
      p("Q2. Odd one.") + img("b.gif") + p("a) a") + p("b) b") + p("c) c") + p("Ans: a") + p("-----------") +
      p("Q4. Odd one.") + img("c.gif") + img("d.gif") + p("a) a") + p("b) b") + p("c) c") + p("d) d") + p("Ans: a") + p("-----------");
    const { errors } = parseFigureSetHtml(`<body>${bad}</body>`);
    expect(errors.join(" | ")).toMatch(/Q1: no key/);
    expect(errors.join(" | ")).toMatch(/Q2: 3 options/);
    expect(errors.join(" | ")).toMatch(/Q4: 2 pictures/);
    expect(errors.join(" | ")).toMatch(/numbering gap after Q2/);
  });

  it("treats Word's raw line wraps inside a paragraph as spaces (a key split as 'Ans:\\r\\nd')", () => {
    const wrapped = `<p class=MsoNormal><span\r\nstyle='x'>Q1. Find the\r\nodd one.</span></p>\r\n\r\n${img("x.gif")}${p("a) a")}${p("b) b")}${p("c) c")}${p("d) d")}<p class=MsoNormal><span\r\nstyle='x'>Ans:\r\nd</span></p>\r\n${p("-----")}`;
    const { questions, errors } = parseFigureSetHtml(`<body>${wrapped}</body>`);
    expect(errors).toEqual([]);
    expect(questions[0]).toMatchObject({ stem: "Find the odd one.", key: "D" });
  });

  it("decodes Windows-1252 entities and collapses spaces", () => {
    const { questions } = parseFigureSetHtml(`<body>${p("Q1.&nbsp; Which   figure&#8217;s side?")}${img("x.png")}${p("a) a")}${p("b) b")}${p("c) c")}${p("d) d")}${p("Ans: c")}${p("-----")}</body>`);
    expect(questions[0].stem).toBe("Which figure’s side?");
  });
});

describe("figureOptionTexts", () => {
  it("turns the bare picture labels into 'Figure (a)' and says the order is locked", () => {
    expect(figureOptionTexts(["a", "b", "c", "d"])).toEqual({ options: ["Figure (a)", "Figure (b)", "Figure (c)", "Figure (d)"], lockOrder: true });
  });
  it("leaves real option text alone", () => {
    expect(figureOptionTexts(["3", "5", "7", "13"])).toEqual({ options: ["3", "5", "7", "13"], lockOrder: false });
    expect(figureOptionTexts(["DZ", "AD", "XD", "XA"])).toEqual({ options: ["DZ", "AD", "XD", "XA"], lockOrder: false });
  });
});
