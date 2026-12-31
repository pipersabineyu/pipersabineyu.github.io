# Claude Lenses · local review

This is an independent speculative product. The draft, data, methods and authors are illustrative. The prototype runs locally with scripted feedback. No Claude account or network request is needed to review a draft.

## Preview

From the root of the review worktree, use Node 22 and npm ci. Run npm run build, then node reels/lenses/preview.cjs. Visit http://127.0.0.1:4137/work/claude-lenses. The preview serves only the static out directory on loopback and resolves the two top-level Next prefetch filenames locally. No site deployment is involved.

## Workspace film · 55 seconds

The current composition lives in workflow/session.js. It draws the Artifact, anchored review, spreadsheet, tracked edits and team workspace in a continuous timeline. The interaction is scripted. All examples are fictional. The rendering script uses Chrome WebCodecs, Playwright, sharp and FFmpeg. PLAYWRIGHT_PATH and FFMPEG_PATH can override the default installations.

    node reels/lenses/workflow/render.mjs --proof
    node reels/lenses/workflow/render.mjs --mobile --proof
    node reels/lenses/workflow/render.mjs
    node reels/lenses/workflow/render.mjs --mobile

This writes staged proofs, masters, posters and web cuts under build/workflow and build/workflow/mobile. Check both cuts before copying highlight.mp4 and poster.webp to public/media/claude-lenses. Use the -mobile suffix before the extension for the portrait files. Rebuild the static preview after promotion.

The 54-second cut is preserved on checkpoint/lenses-before-workflow at 560ffa0. The 33-second original remains on checkpoint/lenses-before-redesign at 9ac65c7. To restore only the prior reel, revert the workspace film commit in the review worktree.

## Legacy film · 54 seconds

The following commands overwrite the embedded web files with the previous version.

The animation uses Chrome Canvas at 60 fps. Install Chrome, Playwright, sharp and FFmpeg. PLAYWRIGHT_PATH can point at an external Playwright installation and FFMPEG_PATH can point at the encoder. Run these commands from the worktree root.

    node reels/lenses/render.mjs --proof
    node reels/lenses/render.mjs --mobile --proof
    node reels/lenses/render.mjs
    node reels/lenses/render.mjs --mobile

The last two commands regenerate the web cuts and posters under public/media/claude-lenses. Masters, contact sheets and generated sound effects go to build/lenses and build/lenses/mobile. Rebuild the preview after rendering. The timebase in motion.js uses seconds and half-frame increments of a 30 fps storyboard. Keep the total length, static frame holds, poster and interaction cues in render.mjs aligned when retiming. The final wordmark must match frame zero.

- src/lib/lenses.js holds the shared fictional review content.
- model.js, portrait.js and motion.js draw both layouts. The shots array controls transitions.
- render.mjs synthesizes the original tactile sounds and encodes both quality levels.
- src/app/work/claude-lenses contains the chapter layout, prototype state and Margin viewer.

## Checks

Run node reels/lenses/verify.mjs against the local preview. PREVIEW can override the origin. It uses Chrome with Playwright, checks the live video element and loop, and tests review controls, chapter navigation and device interactions. Screenshots are written to build/lenses. Browser checks do not establish participant outcomes.

## Recovery

The original worktree remains on portfolio-redesign. Its tracked baseline, including both original videos, is checkpoint/lenses-before-redesign. Review changes are isolated on review/lenses-2027. To undo the change in the review worktree, revert the workspace film commit first and then revert b7aa8d3. Do not reset the original worktree.
