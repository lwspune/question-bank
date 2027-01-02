# School computers that make the lesson videos

A lesson's voice, timing and pictures are made and checked on the owner's side. Drawing the video then needs 10 to 40 minutes of a computer and nothing else, so the school's desktops do it (migration 0410).

## Adding a computer

1. On the computer open **www.pyqvault.com/video-generation**. It shows a code and a number.
2. Scan the code with a phone signed in as superadmin, check the number, tap **Add**.
3. The computer downloads `PYQ Vault videos.cmd`. Open it once. From then on it starts with Windows.

When the owner is not there: **Dashboard → Video computers → Make links instead**. One link works on one computer.

## Putting lessons on the list

A lesson on the list goes **live by itself**. Add one only after its pictures and voice were checked.

```sh
npm run video:work -- program --from=<engine folder>                          # after a change to the engine or boot.mjs
npm run video:work -- lessons vectors dot-product projection --from=<engine folder>
```

Both are a dry run until `--apply`; `--target=test` writes to the test project. Run from the main checkout. `<engine folder>` holds `engine/`, `vtt.mjs`, `node_modules/` and `work/<lesson>/timed.json` + `narration.wav`.

## How it works

| Part | Where |
|---|---|
| The list and its rules (who gets which lesson, 30 silent minutes, 3 failures) | `supabase/migrations/0410_video_computers.sql` |
| The file a computer downloads | `src/lib/videoComputers/starter.ts` |
| The program it then runs, over and over | `boot.mjs` here. It updates itself before every lesson |
| The computer's calls | `src/app/api/video-computers/route.ts` |
| The dashboard's calls | `src/app/api/admin/video-computers/route.ts` |

On the computer everything sits in `%LOCALAPPDATA%\PYQVaultVideos`, plus one file in the Windows user's Startup folder. To take it off a computer: switch its link off on the dashboard, then delete both.

- **A video goes live only when** it is as long as the lesson, has picture (1920 x 1080) and sound, and plays to its end. Also, the lesson's text must not have changed since its voice was made.
- **`node.exe` is fetched once** and never updated by itself: it cannot replace itself while running.
- **A computer that wipes itself at every restart** (Deep Freeze and the like, common in school labs) loses the program each time. It must be excluded from the wipe, or the file opened again with a new link.
