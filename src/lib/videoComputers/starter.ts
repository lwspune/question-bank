import { isHash } from "./pair";

export const STARTER_NAME = "PYQ Vault videos.cmd";

/**
 * The small file a school computer downloads and double-clicks, once. It fetches the program into
 * the Windows user's own folder (no administrator needed) and starts it; the program does the rest,
 * and from then on starts with Windows. Only Windows' own
 * curl and tar (Windows 10 since 1803, and 11), by full path: a computer may have others.
 *
 * Everything put into it is checked first: the file is a list of commands.
 */
export function starterFile(origin: string, key: string): string {
  if (!/^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(origin) || !isHash(key)) throw new Error("starter file: bad address or key");
  return `@echo off
title PYQ Vault videos
set "SITE=${origin}"
set "KEY=${key}"
set "DIR=%LOCALAPPDATA%\\PYQVaultVideos"
set "WIN=%SystemRoot%\\System32"
echo.
echo Setting up PYQ Vault videos. Please leave this window open.
echo.
if not exist "%DIR%" mkdir "%DIR%"
cd /d "%DIR%" || goto failed
if exist node.exe goto boot
"%WIN%\\curl.exe" -fL --progress-bar --retry 3 -H "x-computer-key: %KEY%" -o node.zip "%SITE%/api/video-computers?file=node.zip" || goto failed
"%WIN%\\tar.exe" -xf node.zip || (del node.exe & goto failed)
del node.zip
:boot
"%WIN%\\curl.exe" -fsSL --retry 3 -H "x-computer-key: %KEY%" -o boot.mjs "%SITE%/api/video-computers?file=boot.mjs" || goto failed
"%DIR%\\node.exe" boot.mjs install "%SITE%" "%KEY%" || goto failed
"%DIR%\\run.cmd"
:failed
echo.
echo It did not work. Check the internet and open this file again.
echo If it still fails, send a photo of this window.
echo.
pause
`.replace(/\n/g, "\r\n");
}
