# Android apps, one per institute

Each app is the PYQ Vault website in its own window, with the institute's name and logo on the
phone. Website changes reach it by themselves. A new name or logo needs a new APK, installed over
the old one. The website inside is the same for everyone.

## A new institute

1. Ask the institute for its logo (PNG or JPG, 500 px or wider, plain background) and for its
   permission to use it: this repo is public. Save it as `logos/<slug>.png`.
2. Add a line to `apps.json`: slug, name (30 characters at most, the phone shows about 12), a new
   `packageId` (`com.pyqvault.<slug>`), `versionCode` 1.
3. Give it a class: create the institute at /superadmin and a batch for its app's students, press
   "create code" on the batch's roster, and add `slug: "<batch id>"` to `APP_CLASS` in
   `src/lib/institute/appStart.ts`. The app opens on `/app/open/<slug>`, which asks each student
   once to join that class (their tap, because teachers then see their results). Changing the
   class later needs a push, not a new APK.
4. `npm run app:build -- --app=<slug> --icon`, then look at the preview it names.
5. `npm run app:links`, `npx vitest run tests/institute-app.test.ts`, commit, push. Until the push
   is live the app shows an address bar on top.
6. `npm run app:build -- --app=<slug>` writes `Downloads/<name>.apk`. Try it on a phone first.

A new APK for an app students already have: raise its `versionCode` by 1 and do step 6.

## Never

- Never change a `packageId` students have. The phone treats it as a different app.
- Never commit the signing key. It is in `~/.pyqvault-android/keys`, with a backup in
  `C:\Vilas\PYQVault\App-signing-key-BACKUP`. One key signs every app; lose it and no installed
  app can be updated.

## The workshop folder (`~/.pyqvault-android`)

`keys/`, `jdk/` (Temurin 17) and `bw/` (`npm i @bubblewrap/core`, 1.28.1). Also needed: Android SDK
build-tools 36.0.0, and Python with Pillow. Each build downloads Gradle, needs 2 GB free, and
deletes its own files afterwards.
