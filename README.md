# Our Story — 2026 to Forever

A static, mobile-friendly New Year 2027 gift. Everything runs in the browser:
no Python, Flask, database, login, admin page, or build process.

## Open on your computer

1. Extract the ZIP.
2. Open the `our-story-2027` folder.
3. Double-click `index.html`. Alternatively, open this folder in VS Code and run
   a local static server. With Python installed: `python -m http.server 8000`
   and open `http://localhost:8000`.
4. Click through the chapters. The voice note plays after completing the quiz.

## Publish to GitHub Pages

1. Create a GitHub repository (for example, `our-story-2027`).
2. For the usual free GitHub Pages setup, make it public. **Review the privacy
   note below before uploading.**
3. Upload the CONTENTS of the extracted project folder (not the ZIP itself).
   The `index.html` file, CSS, JS, .nojekyll, and `assets/` folder must all
   be in the repository root, preserving folder structure.
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, choose Deploy from a branch, select your
   main branch and the /(root) folder, and save.
6. Wait for the Pages deployment to finish. Open the exact URL GitHub
   displays and test it on a phone before sharing.

The link usually looks like
`https://YOUR-USERNAME.github.io/our-story-2027/` (example only).
There is no fixed expiry built into this project, but neither GitHub's
availability nor free hosting for seven years is guaranteed. Keep the ZIP
as a backup if possible. GitHub product settings may change.

## Updating an existing GitHub Pages site

Use the same GitHub repository and original local project folder. Copy the updated project contents over the original files (choose Replace), keeping the original hidden .git folder. Open CMD inside that original folder and run:

```cmd
git add .
git commit -m "Simplify New Year website"
git push origin main
```

The site URL stays the same; wait for the deployment and refresh the page.

## Media and music

- The 12 original WebP photos are in `assets/photos/01.webp` through `12.webp`.
  April and May are swapped as requested. The original special photo is
  `assets/photos/special.webp`.
- The original voice note is `assets/audio/sha-voice.ogg`; an MP3
  compatibility copy is also included.
- The music button opens the supplied YouTube song link in a new tab.
  No copyrighted song audio is downloaded, copied or embedded. The song
  itself is not included. Your device may pause external playback when
  another tab or the voice recording plays.

## Website chapters

Welcome → Our story → Memories (all 12 original photos) → Letters (10 Open When letters only) → Quiz → Surprise → Finale.

The separate Our Dreams chapter, monthly blessing envelopes, and promises section have been removed. The existing secret letters and voice note remain unchanged.

## Quiz rules

- All 10 questions must be answered; 10/10 alone unlocks the secret chapters.
- Every retry randomizes the four answer options.
- Failed submissions 1–9 show only the total score and a playful message.
- Starting at the 10th failed submission, the current incorrect question
  numbers and text are revealed, never the right answers.
- Only the failed submission count and unlocked flag are retained in localStorage on the same browser. There is no
  stored answer history, database, admin dashboard, or network tracking.
- The finale's replay button clears the quiz unlock and counter. Clearing
  browser data or switching devices also starts a new quiz.
- To edit the questions, captions, wishes, or letters, open `content.js`.

## Important privacy notice

GitHub Pages is static hosting. The quiz is a **playful visual gate only**,
not secure access control. Public GitHub Pages publishes the photos, voice
note, letters, and answer key as website files; anyone with the URL (or
repository access) may be able to inspect or download them even without
passing the quiz. The noindex tag is only a request to search engines;
it does not make the site private. Do not upload anything that you or your
partner would not want accessible publicly. The project does not include
any backend or secure authentication. Keep the ZIP private unless you are
comfortable with the public-hosting risk.

## Files

- index.html — page structure
- style.css — midnight blue and golden yellow responsive styling
- content.js — personalised text and the quiz
- app.js — navigation, quiz, photos, letters, gifts, and fireworks
- assets/ — original user media and local favicon
- .nojekyll — static GitHub Pages configuration
