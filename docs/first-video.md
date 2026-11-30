# Make your first video

## 1. Ask

In Claude Code, in the folder where you want the project:

```text
/tangem-video-explainer Make a 20-second vertical explainer: what a seed phrase is and why
you should never type it into a website. Use only public facts. Captions on, no voice.
```

## 2. What Claude does

1. Writes `script.md`: 6 to 9 beats of about 3 seconds, one sentence each, with the facts checked.
2. Builds `graphics/world.html` in the Tangem style, starting from the bundled example.
3. Renders a quick contact sheet, fixes framing problems, then renders a draft MP4.
4. Runs 10 automatic checks (size, frame rate, audio, length, black frames, motion, layout, contrast).
5. Asks a second agent to look at the frames with fresh eyes ("does any frame read as a slide?") and fixes what it finds.
6. Opens the review page in your browser.

## 3. Review

On the review page, play the draft, pause where something is wrong, and write a note on that frame. Press send. Claude reads your notes, changes the script or graphics, renders the next draft, and refreshes the page. Repeat until it is right.

## 4. Where the files are

```text
<project>/
  script.md          the beats, captions and sound cues
  graphics/world.html the animation
  media/ captures/   images and screenshots you added
  renders/<name>-vN.mp4 the drafts (the newest two are kept)
```

The MP4 in `renders/` is the file you share. Share only the MP4, never the project folder: its `hf/` folder holds copies of the fonts it used, and Graphik LC is licensed to Tangem only.

## Ask for changes in plain words

- "Make it snappier, under 20 seconds."
- "Use the light style."
- "16:9 for a deck."
- "Captions bigger" or "captions off".
- "Add a sound on the check mark."
- "Use this screenshot in beat 3" (drop the file in `media/`).
