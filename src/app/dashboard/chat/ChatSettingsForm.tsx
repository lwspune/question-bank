"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PER_DAY_RANGE, PER_HOUR_RANGE, PREMIUM_PER_HOUR_RANGE, type ChatSettings } from "@/lib/chat/settings";
import { parseStudentBriefMode, type StudentBriefMode } from "@/lib/chat/studentBrief";
import { parseComeBackMode, type ComeBackMode } from "@/lib/chat/comeBack";

/**
 * V's settings (migration 0158): the AI switch, messages per person per hour,
 * and AI answers per day for the whole site. Saved through
 * /api/admin/chat-settings; the next typed question uses them.
 */
export default function ChatSettingsForm({ initial }: { initial: ChatSettings }) {
  const [aiEnabled, setAiEnabled] = useState(initial.aiEnabled);
  const [explainEnabled, setExplainEnabled] = useState(initial.explainEnabled);
  const [planEnabled, setPlanEnabled] = useState(initial.planEnabled);
  const [progressEnabled, setProgressEnabled] = useState(initial.progressEnabled);
  const [followUpFree, setFollowUpFree] = useState(initial.followUpFree);
  const [tryFirst, setTryFirst] = useState(initial.tryFirst);
  const [askFirst, setAskFirst] = useState(initial.askFirst);
  const [rememberSlip, setRememberSlip] = useState(initial.rememberSlip);
  const [photoEnabled, setPhotoEnabled] = useState(initial.photoEnabled);
  const [noticedCard, setNoticedCard] = useState(initial.noticedCard);
  const [askHowCard, setAskHowCard] = useState(initial.askHowCard);
  const [checkAsItGoes, setCheckAsItGoes] = useState(initial.checkAsItGoes);
  const [stepByStep, setStepByStep] = useState(initial.stepByStep);
  const [basicsCheck, setBasicsCheck] = useState(initial.basicsCheck);
  const [knowsScreen, setKnowsScreen] = useState(initial.knowsScreen);
  const [studyLesson, setStudyLesson] = useState(initial.studyLesson);
  const [featurePreviews, setFeaturePreviews] = useState(initial.featurePreviews);
  const [studentBrief, setStudentBrief] = useState<StudentBriefMode>(initial.studentBrief);
  const [comeBack, setComeBack] = useState<ComeBackMode>(initial.comeBack);
  const [perHour, setPerHour] = useState(String(initial.perPersonPerHour));
  const [premiumPerHour, setPremiumPerHour] = useState(String(initial.premiumPerPersonPerHour));
  const [perDay, setPerDay] = useState(String(initial.aiAnswersPerDay));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/chat-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          aiEnabled,
          explainEnabled,
          planEnabled,
          progressEnabled,
          followUpFree,
          tryFirst,
          askFirst,
          rememberSlip,
          photoEnabled,
          noticedCard,
          askHowCard,
          checkAsItGoes,
          stepByStep,
          basicsCheck,
          knowsScreen,
          studyLesson,
          featurePreviews,
          studentBrief,
          comeBack,
          perPersonPerHour: Number(perHour),
          premiumPerPersonPerHour: Number(premiumPerHour),
          aiAnswersPerDay: Number(perDay),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; settings?: ChatSettings };
      if (!res.ok || json.error || !json.settings) {
        const msg = json.error ?? "Could not save V's settings";
        setError(msg);
        toast.error(msg);
        return;
      }
      setAiEnabled(json.settings.aiEnabled);
      setExplainEnabled(json.settings.explainEnabled);
      setPlanEnabled(json.settings.planEnabled);
      setProgressEnabled(json.settings.progressEnabled);
      setFollowUpFree(json.settings.followUpFree);
      setTryFirst(json.settings.tryFirst);
      setAskFirst(json.settings.askFirst);
      setRememberSlip(json.settings.rememberSlip);
      setPhotoEnabled(json.settings.photoEnabled);
      setNoticedCard(json.settings.noticedCard);
      setAskHowCard(json.settings.askHowCard);
      setCheckAsItGoes(json.settings.checkAsItGoes);
      setStepByStep(json.settings.stepByStep);
      setBasicsCheck(json.settings.basicsCheck);
      setKnowsScreen(json.settings.knowsScreen);
      setStudyLesson(json.settings.studyLesson);
      setFeaturePreviews(json.settings.featurePreviews);
      setStudentBrief(json.settings.studentBrief);
      setComeBack(json.settings.comeBack);
      setPerHour(String(json.settings.perPersonPerHour));
      setPremiumPerHour(String(json.settings.premiumPerPersonPerHour));
      setPerDay(String(json.settings.aiAnswersPerDay));
      toast.success("V's settings saved");
    } catch {
      setError("Network error");
      toast.error("Could not save V's settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-4 p-4">
      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={aiEnabled}
          onChange={(e) => setAiEnabled(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Answer typed questions with AI
          <span className="block text-xs text-muted-foreground">
            Off: V gives the fixed reply (&ldquo;Let me get back to your question later&rdquo;).
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={explainEnabled}
          onChange={(e) => setExplainEnabled(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Explain questions (&ldquo;Ask V&rdquo; on question cards)
          <span className="block text-xs text-muted-foreground">
            V explains a question from its stored solution, and each explanation counts as one free answer. Needs the
            AI switch on. Off: the Ask V buttons are hidden.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={planEnabled}
          onChange={(e) => setPlanEnabled(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Plan the week (when a student types &ldquo;plan my week&rdquo;)
          <span className="block text-xs text-muted-foreground">
            V saves a 7-day plan from the student&apos;s weak chapters, due drill and the exam&apos;s biggest chapters, shown
            as a card inside V that ticks itself. Needs the AI switch on. Off: V does not make plans.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={progressEnabled}
          onChange={(e) => setProgressEnabled(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          &ldquo;How&apos;s my progress&rdquo; button in V
          <span className="block text-xs text-muted-foreground">
            A card of the student&apos;s own numbers: this week&apos;s answers, mistakes fixed, exam covered, mocks, chapters
            and notes read. Uses no AI, so it works with the AI switch off. Off: the button is hidden.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={followUpFree}
          onChange={(e) => setFollowUpFree(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Free follow-up after an explanation
          <span className="block text-xs text-muted-foreground">
            The first question from &ldquo;Next question&rdquo; that a student answers after V explains a question uses none of
            the day&apos;s free answers (one per explanation per day). Off: it counts like any answer. Either way V links the
            follow-up to the explanation, for the weekly count.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={tryFirst}
          onChange={(e) => setTryFirst(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          &ldquo;Try it first&rdquo; before an explanation
          <span className="block text-xs text-muted-foreground">
            When a student taps Ask V on a question they have not answered, V first offers Give me a hint, Let me try first
            and Just explain, once per question per chat. The offer itself uses no message. Needs explanations on. Off: V
            explains straight away.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={askFirst}
          onChange={(e) => setAskFirst(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          &ldquo;How did you get it?&rdquo; after a wrong answer
          <span className="block text-xs text-muted-foreground">
            When a student taps Ask V on a question they got wrong (mock reviews too), V first asks how they worked it out,
            with I guessed and Just explain one tap away, once per question per chat. V then names the step that went wrong
            and explains from it. The question itself uses no message. Needs explanations on. Off: V explains straight away.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={rememberSlip}
          onChange={(e) => setRememberSlip(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          V remembers the slip
          <span className="block text-xs text-muted-foreground">
            After &ldquo;How did you get it?&rdquo;, V keeps the step that went wrong for that topic. On a later wrong
            answer in the same topic, Ask V opens with it (&ldquo;Last week, in Conical Pendulum, you used ... Is it the
            same thing here?&rdquo;) with Yes, same, No, something else, Just explain and Forget this. It stops after a
            right answer in the topic (practice or a mock) or 30 days. Needs the ask-first question on. Off: nothing is
            kept or shown.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={photoEnabled}
          onChange={(e) => setPhotoEnabled(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Photo questions
          <span className="block text-xs text-muted-foreground">
            A signed-in student can send V a photo of a question (5 an hour, under 2 MB). V reads it and looks for it in
            the bank: a match is offered to confirm, and with none V explains the idea and offers one of our questions on
            it. V never works out the photo&apos;s own question. Photos are kept 30 days, then only the text. About
            $0.0003 a read. Needs explanations on. Off: no camera button.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={noticedCard}
          onChange={(e) => setNoticedCard(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          What V noticed (card on Home)
          <span className="block text-xs text-muted-foreground">
            A card on a student&apos;s Home with up to 3 lines: a slip V kept that they have not fixed yet, the same slip
            marked Fixed for 7 days after a right answer in its topic, and Getting better when they fixed 2 or more past
            mistakes in one chapter in 14 days. Each line has Why? with the proof. No AI call. Off: no card and no read.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={askHowCard}
          onChange={(e) => setAskHowCard(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          How did you get it? (on the card)
          <span className="block text-xs text-muted-foreground">
            After a signed-in student&apos;s wrong first answer on a bank question card, the solution waits and the card
            asks how they got it: Calculation error, Guessed, Didn&apos;t know (no AI call, opens the solution with a
            line), a box with Send to V (V&apos;s reply shows on the card), and Show solution. Each working V reads is
            one AI answer. Needs explanations on. Off: the solution opens by itself as before.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={checkAsItGoes}
          onChange={(e) => setCheckAsItGoes(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Check as it goes (in V&apos;s explanations)
          <span className="block text-xs text-muted-foreground">
            When V explains a question in 3 or more steps, or gives a hint, it adds one short check with three choices.
            The next steps wait until the student picks or skips. A wrong pick goes on their Review list. Signed-in
            students only. No extra AI call: the check is part of the same answer. Needs explanations on.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={stepByStep}
          onChange={(e) => setStepByStep(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Step by step (on question cards)
          <span className="block text-xs text-muted-foreground">
            Where a question has stored steps (HSC 12 and CBSE 12 Physics, Chemistry, Maths; all of MHT-CET), its solution opens on
            them, one step at a time, with quick checks that hold the next step. Students can switch to Animated or
            Still. Every pick is stored; a signed-in student&apos;s wrong pick goes on their Review list. Signed out too.
            No AI call.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={basicsCheck}
          onChange={(e) => setBasicsCheck(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Check the basics (in V&apos;s chat, and Back to basics on Home)
          <span className="block text-xs text-muted-foreground">
            After &quot;How did you get it?&quot; V offers a signed-in student 3 quick questions on the ideas behind the
            question, names the topic to learn, then explains. Missed ideas are listed on Home until they are right on
            two different days. Only where a question has stored steps. After two Not now in a row V stops asking for a
            week. No extra AI call. Needs explanations, How did you get it? and Step by step on.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={knowsScreen}
          onChange={(e) => setKnowsScreen(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          V knows what is on the screen
          <span className="block text-xs text-muted-foreground">
            Opened within 3 minutes of an answer, V offers &quot;Ask about the question I just answered&quot;. A typed
            &quot;Why did I get it wrong?&quot; is answered about that question, an unclear message asks &quot;Is this
            what you are trying to look for?&quot;, and on a notes page V is told the topic it shows. Signed in only for
            questions. No extra AI call. Needs explanations on.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={studyLesson}
          onChange={(e) => setStudyLesson(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Study with V (a guided lesson on Home and in V)
          <span className="block text-xs text-muted-foreground">
            V picks a chapter where the student has 3 or more mistakes waiting and leads a 10 or 20 minute lesson: quick
            questions, the ideas they missed, practice, one old mistake again, and one question on a later day. On Home it
            takes the place of Start next. HSC 12, CBSE 12, MHT-CET, NDA and JEE Mains chapters with stored steps only.
            Practice counts toward the free daily questions. No AI call. Needs Step by step on.
          </span>
        </span>
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={featurePreviews}
          onChange={(e) => setFeaturePreviews(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span>
          Feature previews (Hint, Step by step, Fix your mistakes, Photo question, Learn)
          <span className="block text-xs text-muted-foreground">
            The first time a signed-in student meets one of these, a short moving preview opens under it with Got it.
            Once per account ever, never two on one visit, and half of accounts get none (the experiment). The
            &quot;How did you get it?&quot; box&apos;s preview follows that box&apos;s own switch. No AI call.
          </span>
        </span>
      </label>

      <div className="space-y-1.5">
        <Label htmlFor="v-student-brief">V knows the student</Label>
        <select
          id="v-student-brief"
          value={studentBrief}
          onChange={(e) => setStudentBrief(parseStudentBriefMode(e.target.value))}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-72"
        >
          <option value="off">Off</option>
          <option value="split">Half of students (experiment)</option>
          <option value="on">Every signed-in student</option>
        </select>
        <p className="text-xs text-muted-foreground">
          V gets a short summary of the student with every message: their exam and days left, their last 7 days, their
          weak and strong chapters, mistakes waiting, slips V noted and their week plan. Built from their own activity,
          no extra AI call. Half of students = the experiment v-student-brief, by account id.
        </p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="v-come-back">V comes back</Label>
        <select
          id="v-come-back"
          value={comeBack}
          onChange={(e) => setComeBack(parseComeBackMode(e.target.value))}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-72"
        >
          <option value="off">Off</option>
          <option value="split">Half of students (experiment)</option>
          <option value="on">Every signed-in student</option>
        </select>
        <p className="text-xs text-muted-foreground">
          A student who asked V about a question on an earlier day sees a bubble above V&apos;s button: &quot;Last time
          you asked me about a Vectors question. Want to try one like it?&quot; with Try one and Not now. Once a day at
          most, stops after 3 offers not taken. No AI call. Half of students = the experiment v-comes-back, by account
          id, drawn apart from the brief&apos;s half.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="v-per-hour">Messages per person per hour</Label>
          <Input
            id="v-per-hour"
            type="number"
            inputMode="numeric"
            min={PER_HOUR_RANGE.min}
            max={PER_HOUR_RANGE.max}
            step={1}
            value={perHour}
            onChange={(e) => setPerHour(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Signed in: per account. Signed out: per internet connection.
          </p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="v-premium-per-hour">Messages per hour, Premium Pass</Label>
          <Input
            id="v-premium-per-hour"
            type="number"
            inputMode="numeric"
            min={PREMIUM_PER_HOUR_RANGE.min}
            max={PREMIUM_PER_HOUR_RANGE.max}
            step={1}
            value={premiumPerHour}
            onChange={(e) => setPremiumPerHour(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Premium Pass holders go on to this limit; never below the one above. A free student at the limit is
            offered the pass; a Practice Pass holder only sees when to ask again.
          </p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="v-per-day">AI answers per day, whole site</Label>
          <Input
            id="v-per-day"
            type="number"
            inputMode="numeric"
            min={PER_DAY_RANGE.min}
            max={PER_DAY_RANGE.max}
            step={1}
            value={perDay}
            onChange={(e) => setPerDay(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Resets at midnight India time. After that, the fixed reply. About $0.0005 an answer.
          </p>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
