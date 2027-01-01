/**
 * The class slides as one tap-through page outside the site, for looking at on
 * a phone and for scripts/lessons/walk.ts. Same slide components, same words.
 *   npx tsx scripts/lessons/page.tsx <out folder> [slug prefix ...]
 * Writes index.html (every session's name) and one JSON file per session asked for.
 */
import React from "react";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createClient } from "@supabase/supabase-js";

// tsx compiles the site's JSX the classic way, and Node cannot read a stylesheet.
(globalThis as { React?: typeof React }).React = React;
(require as unknown as { extensions: Record<string, () => void> }).extensions[".css"] = () => {};

const [out, ...only] = process.argv.slice(2);
const BUTTON = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border hover:bg-accent disabled:opacity-40";
const icon = (d: string) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;

/** A chapter's sessions share one file: "cet-maths-circle-2" and "cet-maths-circle-opener" are in cet-maths-circle. */
const fileOf = (slug: string) => slug.replace(/-(\d+|opener)$/, "");

/** Each tap repeats most of the slide, so a part keeps only what changed: `a` letters stay from the front of the part before, `z` from its end. */
function changes(htmls: string[]) {
  return htmls.map((html, i) => {
    const was = i ? htmls[i - 1] : "";
    const most = Math.min(was.length, html.length);
    let a = 0;
    while (a < most && was[a] === html[a]) a++;
    let z = 0;
    while (z < most - a && was[was.length - 1 - z] === html[html.length - 1 - z]) z++;
    return { a, z, html: html.slice(a, html.length - z) };
  });
}

(async () => {
  const { default: LessonSlide } = await import("../../src/components/lessons/LessonSlide");
  const L = await import("../../src/lib/lessons/session");
  const { slideName } = await import("../../src/lib/lessons/slideName");
  const { STAGE_LABEL } = await import("../../src/lib/lessons/types");
  const { LESSON_OPENERS, LESSON_SESSIONS, sessionsByChapter } = await import("../../src/lib/lessons/registry");
  const { loadLessonQuestions } = await import("../../src/lib/lessons/questions");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const db = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  mkdirSync(`${out}/s`, { recursive: true });

  const files = new Map<string, Record<string, unknown>>();
  for (const s of [...LESSON_OPENERS, ...LESSON_SESSIONS].filter((x) => !only.length || only.some((p) => x.slug.startsWith(p)))) {
    const questions = new Map((await loadLessonQuestions(db, s)).map((q) => [q.questionId!, q]));
    const missing = L.bankQuestionIds(s).filter((id) => !questions.get(id)?.answer?.correctLabel);
    if (missing.length) throw new Error(`${s.slug}: not public, or no key: ${missing.join(", ")}`);
    const flat = L.flattenSession(s);
    const slides = flat.map(({ slide, stage }, index) => {
      const shows = Array.from({ length: L.presses(slide) + 1 }, (_, shown) => shown);
      const htmls = changes(shows.map((shown) => renderToStaticMarkup(<LessonSlide slide={slide} shown={shown} questions={questions} homeworkFrom={L.homeworkStart(flat, index)} supabaseUrl={url} />)));
      return {
        stage: `${STAGE_LABEL[stage.id]} · about ${stage.minutes} min`,
        name: slideName(slide, ("questionId" in slide && questions.get(slide.questionId)?.past) || null),
        parts: shows.map((shown) => ({ label: L.forwardLabel(flat, { index, shown }), ...htmls[shown] })),
      };
    });
    files.set(fileOf(s.slug), { ...files.get(fileOf(s.slug)), [s.slug]: { title: s.title, slides } });
  }
  for (const [name, sessions] of files) writeFileSync(`${out}/s/${name}.json`, JSON.stringify(sessions));

  execFileSync("npx", ["tailwindcss", "-i", "src/app/globals.css", "-o", `${out}/page.css`, "--minify", "--content", "./src/components/lessons/*.tsx,./src/components/math/*.tsx,./scripts/lessons/page.tsx"], { shell: true, stdio: "ignore" });
  const katex = JSON.parse(readFileSync("node_modules/katex/package.json", "utf8")).version;
  // A page made for one exam and subject names and lists only those.
  const { exam, subject } = [...LESSON_OPENERS, ...LESSON_SESSIONS].find((x) => x.slug.startsWith(only[0] ?? ""))!;
  const course = `${exam} ${["Physics", "Chemistry"].includes(subject) ? subject : "Maths"}`;
  const chapters = sessionsByChapter().filter((g) => g.exam === exam && g.subject === subject).map((g) => ({ name: g.chapter, sessions: [...(g.opener ? [g.opener] : []), ...g.sessions].map((s) => ({ slug: s.slug, n: s.number, title: s.title })) }));
  writeFileSync(
    `${out}/index.html`,
    `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${course} class slides</title>
<meta name="claude:search" content="One-hour ${course} classes as tap-through slides, by chapter. Pick a session, then each tap opens the next step, answer or slide. Pictures move to show the idea.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/${katex}/katex.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Source+Serif+4:wght@400;600&display=swap">
<link rel="stylesheet" href="page.css">
<style>:root{--font-sans:Inter;--font-serif:"Source Serif 4";--font-devanagari:serif;--deck-size:32px}html,body{height:100%}[hidden]{display:none!important}</style></head>
<body class="bg-card font-sans text-foreground antialiased">
<div id="home" class="mx-auto max-w-2xl px-4 py-6"><h1 class="text-2xl font-semibold">${course} class slides</h1><div id="chapters" class="mt-4 space-y-3"></div></div>
<div id="deck" hidden class="flex flex-col overflow-hidden bg-card" style="height:100dvh">
<div class="flex shrink-0 items-center gap-2 border-b px-3 py-2"><button id="menu" class="${BUTTON}" aria-label="Slide list" aria-expanded="false">${icon("M4 6h16M4 12h16M4 18h16")}</button>
<p class="min-w-0 flex-1 truncate text-sm" id="stage"></p><span class="shrink-0 text-xs text-muted-foreground" id="count"></span><button id="leave" class="${BUTTON}" aria-label="All sessions">${icon("M18 6 6 18M6 6l12 12")}</button></div>
<nav id="list" hidden aria-label="Slides" class="min-h-0 flex-1 overflow-y-auto bg-background px-2 py-3"></nav>
<main id="body" class="min-h-0 min-w-0 flex-1 overflow-y-auto px-5 py-5 font-serif text-lg leading-relaxed sm:px-10 sm:py-8 sm:text-[length:var(--deck-size)]"></main>
<div class="flex shrink-0 items-center justify-between gap-2 border-t px-3 py-2"><button id="back" class="${BUTTON}" aria-label="Back">${icon("m15 18-6-6 6-6")}</button>
<button id="next" class="h-11 min-w-44 rounded-md bg-brand px-6 text-sm font-semibold text-brand-foreground disabled:opacity-50"></button></div></div>
<script>{
const chapters=${JSON.stringify(chapters)};
const $=i=>document.getElementById(i);let slides=[],i=0,k=0,last=-1;
const dark=()=>{const t=document.documentElement.dataset.theme;document.documentElement.classList.toggle('dark',t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)};
dark();new MutationObserver(dark).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
for(const c of chapters){const d=document.createElement('details');d.className='rounded-lg border';d.open=chapters.length<3;const s=document.createElement('summary');s.className='cursor-pointer px-4 py-3 font-semibold';s.textContent=c.name+' ('+c.sessions.length+')';d.append(s);
for(const x of c.sessions){const a=document.createElement('a');a.href='#'+x.slug;a.className='block border-t px-4 py-3 text-sm hover:bg-accent';a.textContent=(x.n?x.n+'. ':'Chapter opener: ')+x.title;d.append(a)}$('chapters').append(d)}
const list=open=>{$('list').hidden=!open;$('body').hidden=open;$('menu').setAttribute('aria-expanded',open)};
// Keeps what did not change, so a picture is not started again by the next tap.
const patch=(o,n)=>{const a=[...o.childNodes],b=[...n.childNodes];b.forEach((y,j)=>{const x=a[j];if(!x)o.append(y);else if(x.isEqualNode(y));else if(x.nodeType===1&&y.nodeType===1&&x.tagName===y.tagName&&x.querySelector('[data-picture]')&&y.querySelector('[data-picture]')){x.className=y.className;patch(x,y)}else x.replaceWith(y)});a.slice(b.length).forEach(x=>x.remove())};
const draw=()=>{const s=slides[i],p=s.parts[k],t=document.createElement('template');t.innerHTML=p.html;if(last===i)patch($('body'),t.content);else $('body').replaceChildren(t.content);last=i;
list(false);$('body').scrollTop=k?$('body').scrollHeight:0;$('stage').textContent=s.stage;$('count').textContent=(i+1)+' / '+slides.length;$('next').textContent=p.label;
$('next').disabled=i===slides.length-1&&k===s.parts.length-1;$('back').disabled=!i&&!k};
const next=()=>{if(k<slides[i].parts.length-1)k++;else if(i<slides.length-1){i++;k=0}draw()};
const back=()=>{if(k)k--;else if(i){i--;k=slides[i].parts.length-1}draw()};
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-replay]');if(!b)return;const v=b.parentElement.querySelector('svg');v.replaceWith(v.cloneNode(true))});
$('next').onclick=next;$('back').onclick=back;$('menu').onclick=()=>list($('list').hidden);$('leave').onclick=()=>{location.hash='sessions'};
addEventListener('keydown',e=>{if($('deck').hidden)return;if(e.key==='ArrowRight'||e.key==='PageDown')next();if(e.key==='ArrowLeft'||e.key==='PageUp')back()});
const open=async()=>{const slug=location.hash.slice(1),known=chapters.some(c=>c.sessions.some(s=>s.slug===slug));$('home').hidden=known;$('deck').hidden=!known;if(!known)return;
slides=[];$('body').textContent='Opening…';const got=await fetch('s/'+slug.replace(/-(\\d+|opener)$/,'')+'.json').then(x=>x.ok?x.json():null).then(x=>x&&x[slug]).catch(()=>null);
if(!got){$('body').textContent='This session did not open. Check the connection and try again.';return}
slides=got.slides;for(const s of slides)s.parts.forEach((p,n)=>{const w=n?s.parts[n-1].html:'';p.html=w.slice(0,p.a)+p.html+w.slice(w.length-p.z)});i=0;k=0;last=-1;$('list').replaceChildren(...slides.map((s,n)=>{const b=document.createElement('button');b.className='flex w-full gap-2 rounded-md px-2 py-3 text-left text-sm hover:bg-accent';b.textContent=(n+1)+'.  '+s.name;b.onclick=()=>{i=n;k=0;draw()};return b}));draw()};
self.deckTo=n=>{i=n;k=slides[n].parts.length-1;draw()};self.deckLength=()=>slides.length;
addEventListener('hashchange',open);open();
}</script></body></html>`
  );
  console.log("page written:", out);
  process.exit(0);
})();
