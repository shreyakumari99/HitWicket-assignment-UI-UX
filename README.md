# ESPN Cricinfo: Gamified Player Profile Redesign
> **A Hitwicket UI/UX Design Assignment Submission**

## 🎮 Project Overview
**BattleCric** is a conceptual redesign of the ESPN Cricinfo player profile page (featuring Hardik Pandya), reimagined through the lens of a gritty, high-stakes **Battle Royale** game lobby (inspired by PUBG and Call of Duty). 

Instead of a standard sports spreadsheet, the user enters a tactical command center where the player is an "Operative," their stats are "Weapon Specs," and their career history is a "Kill Feed."

## ✨ Key Features
*   **Immersive "Lobby" UI**: Full-screen hero section featuring a 3D-style character inspection view with "Season Pass" XP progression.
*   **Tactical Data Viz**: A radar chart styled as a holographic scope with scanning animations and reticles.
*   **Gamified Stats**: 
    *   Batting Average → **K/D Ratio**
    *   Strike Rate → **Fire Rate**
    *   Matches Played → **XP Level**
*   **Interactive Elements**: 
    *   Hover effects that mimic game menu interactions (skewed buttons, glowing borders).
    *   "Live" number counters for statistics.
    *   Sound-design inspired visuals (glitch effects, scanlines).
*   **Atmosphere**: CRT monitor overlays, noise textures, and a military-industrial color palette (Asphalt Black, Warning Yellow, Alert Orange).

## 🛠️ Tech Stack
*   **Core**: React 18 + TypeScript (Vite)
*   **Styling**: Tailwind CSS (Extensive usage of `clip-path`, `backdrop-filter`, and custom animations)
*   **Icons**: Lucide React
*   **Charts**: Recharts
*   **Fonts**: Oswald (Headings), Rajdhani (HUD/UI), Share Tech Mono (Data)

## 🚀 How to Run Locally

### Prerequisites
*   Node.js (v16+)
*   npm or yarn

### Installation
1.  **Clone the repository** (or download source files):
    ```bash
    git clone <your-repo-link>
    cd battle-cric-profile
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Open in Browser**:
    Navigate to `http://localhost:5173` (or the port shown in your terminal).

## 🎨 Design Philosophy & UX Decisions

### 1. The Metaphor: "Player as Weapon"
In competitive games, players obsess over weapon stats (Recoil, Damage, Range). I mapped Cricket attributes to these gaming concepts to make the data feel more visceral and less academic.
*   *Why?* To trigger the dopamine response associated with leveling up and upgrading gear.

### 2. Visual Hierarchy & "Z-Layout"
The layout guides the eye from the **Player Identity (Top Left)** → **Character Model (Center)** → **Key Actions (Bottom Left)** → **Detailed Stats (Right Panel)**.
*   *Why?* Mimics the natural scanning pattern of a gamer checking their loadout before a match.

### 3. "Juice" (Game Feel)
"Juice" refers to the non-essential visual feedback that makes an interface feel good.
*   **Implementation**: Glitch text effects on load, "ticking" numbers, subtle grid movements, and a CRT vignette.
*   **Goal**: To make the static web page feel like a living, breathing digital environment.

### 4. Color Psychology
*   **#050505 (Void Black)**: Creates depth and contrast, making the content pop.
*   **#FFB400 (PUBG Yellow)**: Used strictly for primary actions and high-tier stats (Gold tier).
*   **#FF5E00 (Alert Orange)**: Used for aggressive stats (Power, Strike Rate) and warnings.

## 📂 Project Structure
```
src/
├── components/
│   ├── HeroSection.tsx       # Main character showcase & XP bar
│   ├── StatsGrid.tsx         # "Ammo Crate" style career stats
│   ├── RadarChart.tsx        # Holographic attribute scanner
│   ├── AbilitiesSection.tsx  # Special perks/skills cards
│   └── MatchHistory.tsx      # "Kill Feed" recent match list
├── constants.ts              # Mock data for Hardik Pandya
├── types.ts                  # TypeScript interfaces
├── App.tsx                   # Main layout & Global overlays
├── index.html                # Fonts & Global CSS Variables
└── main.tsx                  # Entry point
```
## Pictures
<img width="1906" height="830" alt="Screenshot 2025-11-24 165011" src="https://github.com/user-attachments/assets/ad544fba-f061-4628-850a-a3ec8f222c75" />
<img width="1919" height="841" alt="Screenshot 2025-11-24 165103" src="https://github.com/user-attachments/assets/8477e4a1-4565-4295-9d7b-c5c2b4f93b52" />
<img width="1918" height="796" alt="Screenshot 2025-11-24 165129" src="https://github.com/user-attachments/assets/be1a176c-6a64-4032-b65e-ba4cccc8daf3" />


---
*Designed & Developed for the Hitwicket Assignment.*
