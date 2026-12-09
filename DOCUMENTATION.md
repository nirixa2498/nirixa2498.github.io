# Nirixa Sathavara — Digital Studio & App Vault Documentation

## 1. Architecture Overview

This interactive 8D digital studio and app showcase is structured as a modular React + TypeScript + Tailwind CSS v4 application running on Vite.

### Directory Map
- `index.html` — Entry HTML loading Google Fonts (`Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`) in Luxury Obsidian Dark mode (`class="dark"`).
- `src/index.css` — Tailwind CSS v4 configuration, theme tokens, `.fade-in-up` / `.fade-in-up-visible` scroll animation classes, tabular numeral utilities, and `prefers-reduced-motion` safeguards.
- `src/hooks/useFadeInUp.ts` — Custom `IntersectionObserver` hook applying `fade-in-up` classes to section headers and Bento grid items on viewport entry.
- `src/components/RevealOnScroll.tsx` — Wrapper component driven by `useFadeInUp` with configurable stagger delays.
- `src/components/SectionDivider.tsx` — Animated glassmorphic horizontal dividers separating major sections.
- `src/components/ScrollProgressBar.tsx` — Slim glowing Luxury Gold top progress indicator (`fixed top-0`) tracking scroll depth across all sections.
- `src/utils/audioManager.ts` — Web Audio API sound effects synthesizer for the playable HTML5 Canvas mini-game.
- `src/data/creations.ts` — Structured catalog and `STUDIO_URLS` registry binding verified Google Play, GitHub, Devpost, WhatsApp, and email links.
- `src/components/StarfieldCanvas.tsx` — Cursor-reactive multi-depth HTML5 particle & volumetric aurora background.
- `src/components/CustomCursor.tsx` — Smooth reticle cursor for fine-pointer desktop devices (`pointer: fine`).
- `src/components/TiltCard.tsx` — Hardware-accelerated `preserve-3d` mouse-tracking parallax tilt wrapper with cursor-tracking prismatic rim highlights.
- `src/components/VaultSection.tsx` — Category-filterable App & Game Vault grid (`#vault`) with direct external launch buttons and Arcade Universe showcase banner.
- `src/components/VaultModal.tsx` — Accessible detail modal (`Escape` key, backdrop dismiss, zero-broken-image fallback).
- `src/components/MiniGameArena.tsx` — Playable 60fps HTML5 Canvas **Space Meteor Dodge** mini-game (`#mini-game`, `#game-container`, `#game-canvas`) with keyboard (`WASD`/`Arrows`/`Space`) and touch/mouse drag controls, plus `localStorage` best-score persistence.
- `src/components/BentoArsenal.tsx` — Asymmetric Bento Grid highlighting Native Mobile Craft, Generative AI Engine, and Game Mechanics & Polish.
- `src/components/CollaborateFooter.tsx` — Validated contact form, clipboard email copy, and clickable portals (GitHub, Google Play Store, Devpost, WhatsApp, Email).

## 2. Keyboard Shortcuts

- **Global Shortcuts** (disabled automatically while typing in inputs/textareas or holding modifier keys):
  - `V` — Smooth scroll to **The App & Game Vault** (`#vault`)
  - `G` — Smooth scroll to **Space Meteor Dodge Arena** (`#mini-game`)
  - `C` — Smooth scroll to **Collaborate & Connect** (`#connect`)

## 3. Verified External URLs

All external links use `target="_blank" rel="noopener noreferrer"`:
- GitHub Profile: `https://github.com/nirixa2498`
- Google Play Developer Page: `https://play.google.com/store/apps/developer?id=Nirixa+Sathavara`
- Mahabali Panchmukhi Hanuman: `https://play.google.com/store/apps/details?id=nirixa.crystal.sathavara`
- DevPulse AI Demo (Devpost): `https://devpost.com/software/devpulse-ai-hxtz78`
- DevPulse AI Source (GitHub): `https://github.com/nirixa2498/devpulse-ai`
- PDF Editor, Scanner & AI Sign: `https://play.google.com/store/apps/details?id=pdf.docucraft.sign.pro`
- Tank Plane Warfare: `https://play.google.com/store/apps/details?id=nirixa.plane.sathavara&pcampaignid=web_share`
- Tic Tac Toe: Shiva X Rock: `https://play.google.com/store/apps/details?id=nirixa.shiva_rock.sathavara`
- Road Cross: Chicken Traffic Run: `https://play.google.com/store/apps/details?id=crosser.road.cross`
- Space Meteor Shoot: `https://play.google.com/store/apps/details?id=nirixa.space.sathavara&pcampaignid=web_share`
- Rainbow Ball Sort: `https://play.google.com/store/apps/details?id=nirixa.mix.sathavara&pcampaignid=web_share`
- Dino Speed Rush: `https://play.google.com/store/apps/details?id=nirixa.run.sathavara&pcampaignid=web_share`
- WhatsApp Direct: `https://wa.me/917572918939`
- Email Direct: `mailto:nirixasathavara2498@gmail.com`
