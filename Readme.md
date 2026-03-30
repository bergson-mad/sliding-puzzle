# 🧩 Neumorphic Sliding Puzzle

A sleek, high-performance web-based sliding puzzle featuring a responsive **"Gamer HUD"** aesthetic. Built with modern Neumorphic design principles, this project offers a classic 15-puzzle experience refined with advanced tracking, dual-theme support, and keyboard integration.

<p align="center">
<img src="https://img.shields.io/badge/status-active-brightgreen">
<img src="https://img.shields.io/badge/license-MIT-blue">
<img src="https://img.shields.io/badge/made%20with-HTML%20%7C%20CSS%20%7C%20JavaScript-yellow">
<img src="https://img.shields.io/badge/design-Neumorphic-orange">
<img src="https://img.shields.io/badge/AI%20Collaborator-Gemini-purple">
</p>

---

## 🎮 Overview

This application is a digital evolution of the classic sliding puzzle. Players can choose between different grid sizes, track their performance via a persistent leaderboard, and enjoy a polished UI that adapts to their preference for Light or Dark themes.

The project was developed as a collaborative effort between **Bergson Madureira** and **Google Gemini AI**, utilizing iterative prompting to refine game logic, accessibility, and the "Cyber-Carbon" visual identity.

---

## ✨ Key Features

* **Adaptive Difficulty:** Seamlessly switch between **3x3 (Easy)** and **4x4 (Classic)** grids.
* **Dual Control Systems:** Play using **Keyboard Arrow Keys** or traditional **Mouse Clicks**.
* **Gamer HUD (Heads-Up Display):**
    * Live **Game Status** indicator (Ready/Playing/Winner) 🕹️
    * Precision **Timer** (MM:SS) ⏱️
    * Real-time **Move Counter** 🔢
* **Neumorphic "Soft UI":** A tactile interface using layered shadows to create a 3D, physical feel.
* **Persistent Leaderboard:** A "Hall of Fame" that saves the top 10 records per difficulty level to `localStorage`.
* **Cyber Themes:** * **Soft Cyber (Light):** A clean, high-contrast professional look.
    * **Midnight Carbon (Dark):** A deep-space aesthetic with glowing cyan accents.
* **Anti-Cheat Timer:** The clock only begins ticking once the first move is made or the "Start" button is clicked.

---

## 📂 Project Structure

```text
/sliding-puzzle
   index.html      # UI Structure & Instructions
   style.css       # Neumorphic HUD & Dual-Theme Variables
   script.js       # Core Logic, Persistence & Keyboard Controller
   README.md       # Project Documentation
   /assets         # Logo, Screenshots & Icons

---

## 🚀 How to Run Locally

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/your-username/sliding-puzzle.git](https://github.com/your-username/sliding-puzzle.git)
    cd sliding-puzzle
    ```
2.  **Launch:**
    Open `index.html` in any modern web browser (Chrome, Firefox, or Edge).
3.  **Recommended:** Use the **Live Server** extension in VS Code for the best experience.

---

## 🧠 Technical Architecture

### 🔹 Intelligent Shuffling
To ensure every puzzle is 100% solvable, the engine does not just randomize tiles. Instead, it simulates **200 valid random moves** starting from a solved state, ensuring a fair challenge every time.

### 🔹 Logic Mapping
The 2D board is managed as a 1D array, with neighborhood detection calculated dynamically:
* **Vertical Move:** `index ± gridSize`
* **Horizontal Move:** `index ± 1` (with boundary checks for row overflows).

### 🔹 Typography & UX
Utilizes **Google Fonts API** to create a distinct visual hierarchy:
* **Orbitron:** High-tech font for HUD values and tile numbers.
* **Poppins:** Clean sans-serif for general UI and instructions.

---

## 🤝 Credits & AI Collaboration

This project was built as a modern showcase of human-AI pair programming.
* **Developer:** Bergson Madureira
* **AI Collaborator:** Google Gemini AI

Through a series of iterative prompts, we refined the UI contrast for accessibility, optimized the `localStorage` table views, and implemented the "Start-on-Click" timer logic.

---

## 📜 License

This project is open-source and available under the **MIT License**. Feel free to fork, modify, and level up your own version!

---

### 🛠️ Roadmap / Future Updates
- [ ] Add retro 8-bit sound effects for tile movements.
- [ ] Implement a "Best Move" hint system.
- [ ] Add smooth CSS `transform` animations for sliding transitions.
