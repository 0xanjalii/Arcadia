# Arcadia | Neo-Brutalist Retro Arcade Gaming Hub

Arcadia is a browser-based retro arcade gaming platform featuring neo-brutalist styling, low-latency playable mini-games, and dynamic 8-bit audio synthesis.

The platform replicates the high-contrast aesthetic and physical tactility of vintage 1980s coin-op cabinets, optimized for desktop and mobile layouts.

---

## 🛠️ Technology Stack
- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/)
- **Audio Service:** Web Audio API (Native Oscillator/Gain Node synthesizers)
- **Icons:** [Google Material Symbols Outlined](https://fonts.google.com/icons)

---

## 🎨 Visual Identity & Style Tokens (Neo-Brutalist Retro)
Based on the `DESIGN.md` specification, Arcadia operates on a high-contrast Cyber-Brutalist grid:
- **Base Palette:** Deep Charcoal backgrounds (`#131313`) contrasting with neon highlights:
  - **Electric Cyan:** Primary active states (`#00dce6`)
  - **Cyber Magenta:** Accents and secondary details (`#ff24e4`)
  - **Acid Lime:** Success logs and food indicators (`#bded00`)
  - **Stark White:** Rigid borders (`#e5e2e1`)
- **Typography:** 
  - **Space Grotesk:** Geometric uppercase construction for heavy headings.
  - **Space Mono:** Monospaced fixed-width for terminal logs, scores, and body data.
- **Physical Feedback:** 
  - Buttons translate 4px bottom-right and remove their solid offset shadows on press (`active:translate-x-1 active:translate-y-1 active:shadow-none`).
  - Strict 90-degree sharp corners (`0px` border radius) on all widgets and panels.

---

## 👾 Features & Playable Games

### 🕹️ 1. Cyber Chess (`ChessArena`)
- **Setup:** Initialized board state with custom Unicode chess character models.
- **Rules:** 2-player local chess match.
- **Features:** Click-to-select and click-to-move square mechanics. Tracks captured pieces and logs moves in standard chess notation to a scrollable sidebar log. King capture updates ELO stats (+25/-25) and triggers victory alerts.

### 🕹️ 2. Tic Tac Toe (`TicTacToeArena`)
- **Rules:** Match against a reactive CPU opponent.
- **Features:** Grid updates with animated bleep triggers. The CPU AI calculates blocks and win sequences. Wins, losses, and ties are recorded on a retro scoreboard card.

### 🕹️ 3. Cyber Snake (`SnakeArena`)
- **Rules:** Standard speed-increasing Snake.
- **Features:** HTML5 `<canvas>` rendering. Players steer the snake with WASD/Arrow keys to eat neon blocks. Scoreboards display current and high scores, and crash states trigger a red screen-flash.

### 🕹️ 4. Pixel Racer (`RacerArena`)
- **Rules:** Fast-paced vertical scroller lane-evasion racer.
- **Features:** HTML5 `<canvas>` rendering. Control your car to shift between 3 highway lanes to dodge oncoming traffic. Difficulty scales by incrementing scroll speeds.

---

## 🔊 Synthetic 8-Bit Audio Engine (`src/services/audio.ts`)
Arcadia does not load or download static sound files. Instead, it utilizes the browser's native **Web Audio API** to generate sound frequencies in real-time:
- **Coin Sound (`playCoin`):** High-frequency bleep arpeggio (B5 for 80ms, then E6 for 250ms).
- **Move Sound (`playMove`):** Fast pitch-down square tone.
- **Win Fanfare (`playWin`):** Rapid heptatonic ascending major scale chord.
- **Level Up Sound (`playLevelUp`):** Saturated square wave pitch increases.
- **Mute Controls:** Globally controlled in the top navbar header.

---

## 💻 Running the App

### 1. Installation
Install the npm dependencies:
```bash
npm install
```

### 2. Run Development Server
Start the local server with hot module reloading (HMR):
```bash
npm run dev
```
Open **http://localhost:5173/** in your browser.

### 3. Production Build
Compile and bundle assets for production hosting:
```bash
npm run build
```
The output directory will be compiled in `dist/`.
