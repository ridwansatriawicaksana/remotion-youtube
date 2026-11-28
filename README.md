# remotion-youtube

Remotion motion-graphic YouTube videos, rendered with GitHub Actions.

## What's here

- `src/` — Remotion compositions (`AmazonFall`, `OceanFall`, `JapanFall`, ...)
- `public/amazon/` — illustration images for the Amazon video
- `assets/` — voiceover WAV + SRT for the Amazon video

## Rendering

Pushing to `main` (or running the workflow manually from the Actions tab)
renders the `AmazonFall` composition (159.6s, 1920x1080, 30fps), mixes in the
voiceover, and publishes the MP4 as a build artifact and a GitHub Release.

## Note on assets

The images and voiceover are stored base64-encoded (`*.jpg.b64`,
`*.wav.b64`) because they were uploaded through the GitHub API, which only
transports UTF-8 text. The workflow decodes them before rendering. The
Amazon images were re-encoded from PNG to JPEG quality 85 at 1920x1080
(the video frames are JPEG anyway), so the visible difference in the final
video is negligible.
