# DP// DARK PLACE PRESS — Alan Wake 2 Design Identity (DP-665)

The design identity extracted from Alan Wake 2 for the motion reel — not the reel itself. Two realities / two palettes (Bright Falls fog, lake blue, sunset amber vs Dark Place neon red/green, wet asphalt), Anton/Oswald/Special Elite/Space Mono type system, manuscript + case-board + flashlight motifs, components, voice, and motion rules (kinetic type, read-time holds). Fictional terms only; no account branding on artwork.

Daily design-concept posts by [@malsookism](https://www.instagram.com/malsookism/), twice daily 09:00 + 18:00 WIB.

**Live site:** https://befadv77.github.io/alan-wake-design-reel/
**Design system:** https://github.com/befadv77/malsookism-design · https://befadv77.github.io/malsookism-design/

## Day 1 — Marathon (VELD//9, RS-001A)

Graphic retro-futurism Runner shell study: acid lime vs off-white, huge condensed type, red shoulder panels, blue legs, barcode small print, glitch dissolve. Hero rendered procedurally in Blender; 5 carousel slides (Cover / Idea / Detail / Process / Credits) built in Penpot via MCP.

- Poster: https://www.instagram.com/p/DhdIHCLDhpE/
- Carousel (Threads): https://www.threads.com/@malsookism/post/DhdKy8RDkhSRhR8ad9iWl40CaJK0Ag7n7m3WSY0
- Slides: `assets/carousel/01.png` … `05.png`

Original concept study inspired by Marathon — not official art.

## Alan Wake 2 reel (DP// DARK PLACE PRESS, DP-665)

34.7s, 1080×1920, 30fps Remotion reel: manuscript typewriter → kinetic ALAN WAKE II neon flicker → two realities / two palettes → case-board pins + red string → flashlight sweep “LIGHT IS THE INTERFACE.” → end card. Every text reveal completes **and holds for reading time** (≥ max(1.5s, words ÷ 2.5)) before the next scene.

Source composition: `src/Reel.tsx` (Remotion 4.0.340, React). Render:

```sh
npm install
# add audio first, see public/README-audio.md
npx remotion render src/index.ts Reel out.mp4
```

### Music credit (audio file not included in this repo)

Song: VOLT VISION, BRIGHTDVWN - Hide Your Heart [NCS Release]
Music provided by NoCopyrightSounds
Free Download/Stream: https://ncs.io/hideyourheart
@nocopyrightsounds #ncs

## Design system

Palette: acid `#C8F31D` · paper `#F2EFE6` · ink `#0B0B0B` · signal `#E63A2E` · electric `#2B3BFF` · glitch magenta `#FF2EA6` · cyan `#19E3FF` · muted `#6E6A5E`
Type (free/Google): Anton display · Space Grotesk body · Space Mono labels. Alan Wake reel adds Oswald + Special Elite (typewriter).

Captions used for posts live in `captions/`.
