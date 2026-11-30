# CSE Reviewer Hub – Promo Video (Remotion)

Self-contained video project. It does not touch the app repo and contains no admin screens, credentials, or private config.

- Output: `out/CSE-REVIEWER-HUB-PROMO.mp4` – 1920x1080, 30 fps, H.264, AAC, 85 s (2550 frames)
- Visuals: your 16 real screenshots of the student-facing site (status bar and browser chrome cropped off)
- Audio: original synthesized cinematic bed included; voice-over files are yours to add

## Render (requires internet once, for npm + Google Font Inter)

```bash
cd video-production
npm install
npm run start        # optional: live preview in Remotion Studio
npm run render       # -> out/CSE-REVIEWER-HUB-PROMO.mp4
npm run verify       # ffprobe/blackdetect/freezedetect + out/contact.jpg
```
Needs Node 18+ and a Chrome/Chromium (Remotion downloads one automatically on first render; ffmpeg is bundled).
If `npm install` complains about versions, run `npx remotion versions` and align all `remotion`/`@remotion/*` packages to one version.
A full render takes roughly 5-15 minutes on a laptop.

## Voice-over
See `VOICEOVER_SCRIPT.txt`. Save 7 files to `public/audio/vo/scene1..7.mp3`, set `HAS_VO = true` in `src/config.ts`.

## Where each screenshot is used (`public/screens/*.png`)
| File | Original | Scene |
|---|---|---|
| home1 | IMG_2020 | 2 (countdown, mascot) |
| home2 | IMG_2021 | 2 (stats) and 4 (study modes) |
| rev1/rev2/rev3 | IMG_2022/2023/2024 | 2, 3 (reviewer editions) |
| level1/level2 | IMG_2026/2027 | 3 (exam level) |
| mockpick | IMG_2028 | 3, 4 (full mock / all-questions practice) |
| subjects1/subjects2 | IMG_2029/2030 | 3, 4 (subject cards) |
| briefing | IMG_2031 | 5 |
| exam / palette / submit | IMG_2032/2033/2034 | 5 |
| results | IMG_2035 | 6 |
| history | IMG_2025 | 6 |

To swap in a better capture, overwrite the PNG with the same name (crop to the app area, ratio 828:1440). Highlight boxes are in `src/scenes.tsx` (coordinates in that 828x1440 space).

## Owl and logo
`public/owl/owl-*.png` are crops (upscaled 3x) of the mascot from your screenshots, on a soft radial mask. For a crisp, transparent version, copy the repo's owl PNG over `public/owl/owl-read.png`. The app shows no standalone logo, so the title is a typographic wordmark; add the repo logo in `Scene1`/`Scene7` if one exists.

## Content rules followed
Only student-facing screens. No admin, credentials, or invented features. Stat counters (912 / 3 / 10 / 100%) are the exact figures on the live home page.
