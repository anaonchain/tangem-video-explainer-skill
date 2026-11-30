# Troubleshooting

**"missing: ffmpeg" (or python3, node) on the first run.** Install what it names (macOS: `brew install ffmpeg python node`) and ask again.

**"too old: node".** Install Node.js 22 or newer.

**"style font not found".** A font path in a custom `style.json` points at a file that is not there. Fix the path, or delete the line to use the preset's fonts.

**The headlines don't look like Graphik.** Graphik LC is not installed, so the bundled Archivo is used. Tangem staff: install Graphik LC from the company's licensed font library and render again.

**QA shows "outside the safe area (bottom edge)" for captions.** Expected: Tangem captions sit low, clear of the Reels and TikTok buttons. The check still passes (10/10). Any other element with that warning should move up.

**The draft is silent or very quiet.** The script says `Sound effects: off`, or it uses a non-Tangem style. Use `Style: tangem` and add cues under `## Sound`.

**Rendering stops with a disk space error.** HyperFrames needs about 1 GB free. Free some space and render again.

**The review page did not open.** Ask Claude to "start the review page again"; it runs `review.py` and gives you the local address.
