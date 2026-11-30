# Install

## What you need

- macOS or Linux.
- [Claude Code](https://docs.claude.com/en/docs/claude-code/overview).
- `ffmpeg`, Python 3.10 or newer, Node.js 22 or newer. On macOS with Homebrew:

  ```sh
  brew install ffmpeg python node
  ```

- About 400 MB of free disk for the headless Chrome that renders the frames (downloaded once), plus about 50 MB per draft.

## Three steps

1. **Get the repo**

   ```sh
   git clone https://github.com/anaonchain/tangem-video-explainer-skill.git
   ```

2. **Copy the skill into Claude Code's skills folder**

   ```sh
   mkdir -p ~/.claude/skills && cp -R tangem-video-explainer-skill/skills/tangem-video-explainer ~/.claude/skills/
   ```

   For one project only, copy it to `<project>/.claude/skills/` instead.

3. **Restart Claude Code** and type `/tangem-video-explainer` followed by your topic. On the first run Claude runs `setup.sh`, which checks your tools and downloads the renderer's Chrome. If something is missing it tells you the install command and asks before installing.

## Optional

- **Graphik LC.** The Tangem presets use it when it is installed on your machine and fall back to the bundled Archivo and Golos Text otherwise. Tangem staff: install Graphik LC (the Latin + Cyrillic cut) from the company's licensed font library. It is licensed to Tangem only; do not share the files.
- **Voiceover.** Run `~/.claude/skills/tangem-video-explainer/scripts/setup.sh --voice` once (about 1 GB more) for a free local voice. The Tangem default is captions only.

## Update

```sh
cd tangem-video-explainer-skill && git pull
rm -rf ~/.claude/skills/tangem-video-explainer
cp -R skills/tangem-video-explainer ~/.claude/skills/
```
