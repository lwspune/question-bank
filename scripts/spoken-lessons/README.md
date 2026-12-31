# Spoken lessons

A lesson with a teacher's voice: it explains while the picture builds, stops to ask, and answers each wrong option
with its own spoken explanation. A trial since 2026-12-31. **Nothing here is on the site.** The first lesson, Moment of
Inertia (HSC Class 12, Rotational Dynamics), is a private page: https://claude.ai/artifact/LAoBbKh73wMWP4UJg38yJK

## Files

- `<lesson>/lesson.js`: the script. Each line has the words the voice says, the caption and the picture step; each
  option has its own spoken reply.
- `<lesson>/index.html`: the player, with this lesson's pictures (`P`) and board text (`B`) inside it.
- `<lesson>/samples.json` (optional): lines in another voice, already cut into clips.
- `generated-papers/spoken-lessons/<lesson>/` (not in git): `parts/` the recorded clips, `scores.json` what the checker
  heard, `page/` the finished lesson. **Keep `parts/`**: it is the slow part to make.

## Making or changing a lesson

From the repo root. `PARLER` is the Python of the voice model, set up in the Digital Marketing project
(`remotion/tools/parler-requirements.txt` there):
`PARLER=/c/Users/vilas/Downloads/Digital_Marketing_AI/remotion/.parler/Scripts/python`

1. `npx tsx scripts/spoken-lessons/prepare.ts <lesson>`: lists the clips, drops recordings whose words changed.
2. `$PARLER scripts/spoken-lessons/record.py <lesson>`: records what is missing, in the background. Safe to stop and
   restart. Clips it prints as `LISTEN` never passed the check: hear them, and reword the line if it sounds wrong.
3. `$PARLER scripts/spoken-lessons/join.py <lesson>`: one MP3 per line, and the talking time.
4. `node scripts/spoken-lessons/check.mjs <lesson> [width] [height] [dark]`: plays the whole lesson in Edge.
5. Listen to it yourself. No check can say whether the voice sounds natural.

Changed only the player or a caption? Steps 1 and 4.

## Writing for the voice

- Write maths as words: "half M R squared", "zero point five". The caption carries the symbols.
- Short sentences. A clip is at most 18 words, unless one sentence is longer.
- Start from the Learn lesson: its reasons for each wrong option become the spoken replies.
- Say which options are ours when the source question had none, or had others.

## Cost and limits

- Free and offline: Indic Parler-TTS (AI4Bharat, Apache 2.0), voice "Mary"; Hindi-English sample in "Divya".
- About 45 minutes of recording for this lesson (102 clips, 5.7 minutes of talking plus the replies).
- Memory is the limit on this laptop. Use `--batch=2`; six at a time ran out on long clips. Close heavy jobs first.
- Speech check pass mark 0.88. Formula lines score low even when clear, as the checker spells letters by sound.
