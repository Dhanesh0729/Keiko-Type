# Themes and sound design

## 17 themes

Lavender mist, Liquid glass, Gotham night, Neon dreams, Terminal, Arc reactor, Paper & ink, Forest daydream, Retro arcade, Cloud nine, Shōnen spirit, Ocean midnight, Sakura night, Espresso, Aurora, Peach sunrise and Blueprint.

Theme tokens live in src/main.jsx. Preserve existing IDs so saved preferences still load. New dark palettes must be included in darkPalette so muted text/borders stay readable. Custom accent values use hex colors; Clerk modal appearance receives actual values because its portal is outside the app root. Check contrast for all normal, hover, focus and disabled states.

## 12 audible profiles plus Off

Mechanical, Bubble pop, Dark coder, Retro arcade, Shōnen, Soft rain, Typewriter, Marimba, Crystal, Space sonar, Paper tap and 8-bit coin. Definitions and the renderer are in src/sounds.js. Each profile has a distinct oscillator/noise recipe, timing, envelope or harmonic structure. Rain and Paper tap have no pitched oscillator; they are filtered-noise transients, not continuous ambience. Sounds are synthesized approximations, not recordings of particular keyboard hardware.

Selecting a profile retains the usual explicit Preview sound action. Its description explains the intended timbre. Preview plays the selected ordinary sound even during God Mode; live God Mode typing retains its special divine sound. Off and volume zero remain silent. Browser user-gesture audio restrictions still apply. Disconnect finished audio nodes and keep gain bounded.

## God Mode change

Falling/scattering letters are removed. KineticText is now a static text compatibility wrapper and imports no kinetic stylesheet. The obsolete geometry and kinetic CSS files have been deleted. Keep the costume, expressions, aura, special audio, pace-driven non-text effects, preview and session reset. Do not use the full God Mode revert script for this request.
