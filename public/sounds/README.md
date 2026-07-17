# Click sounds

Status:
- `click-blue.mp3` — ✅ real recorded click
- `click-red.mp3` — ✅ real recorded click
- `click-brown.mp3`, `click-black.mp3`, `click-silent-red.mp3` — still **empty placeholders**

The app tries to play whichever file matches the selected switch. Since these
placeholders contain no audio, playback fails silently and the app falls back
to a tiny synthesized "beep" (see `lib/useClickSound.ts`) so the demo never
feels broken.

## Replace with real sounds

1. Find or record short (≤150ms) mechanical-keyboard click samples — one per
   switch feel (clicky / tactile / linear) works well.
2. Export as `.mp3`.
3. Overwrite the matching file in this folder using the **same file name**.
4. Reload the app — no code changes required.
