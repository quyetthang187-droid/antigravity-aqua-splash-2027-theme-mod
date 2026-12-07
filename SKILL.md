---
name: antigravity-aqua-splash-theme
description: Design, customize, build, install, or troubleshoot the PANTONE 14-4812 Aqua Splash (2027) custom theme engine for Antigravity.
---

# Antigravity Aqua Splash 2027 Theme Skill (PANTONE 14-4812)

Provides a vibrant, non-overlapping PANTONE 14-4812 Aqua Splash (`#85CED1`) glassmorphic theme engine for Antigravity powered by a pure-Rust CLI (`agy-theme.exe`), silent background daemon (`agy-theme-daemon.exe`), and Local HTTP Media Server (`127.0.0.1:47821`).

## Non-Negotiable Architecture Rules

- **Zero UI Overlap:** Wallpapers (`z-index: 0`), live video (`#agy-live-bg-layer`, `z-index: 0`), and GPU caustic shimmer + bubbles (`#agy-aqua-fx`, `z-index: 0`) always render strictly BEHIND all UI layers (`z-index: 1+`), never over tasks, chat cards, composer, or controls.
- **Zero Live Blur & Zero `:has()`:** Uses pre-baked offscreen canvas L-glass (`syncPrebakedGlass`) and GPU-composited `transform`/`opacity` keyframes that pause automatically when `document.hidden`.
- **Split Browser Hole Cutout:** Preserves `data-has-browser-hole="true"` + `evenodd` `clip-path` across wallpaper, video, and `#agy-aqua-fx` so embedded Chromium views stay sharp and untouched.
- **Safe Non-Invasive Injection:** Never modifies `app.asar` or Antigravity installation binaries.
