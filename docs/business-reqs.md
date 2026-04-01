# Business Requirements for Sliding Puzzle Game

## 1. Introduction

The Sliding Puzzle Game is a web-based implementation of the classic 15-puzzle, featuring a modern neumorphic design aesthetic. This project aims to provide an engaging, accessible puzzle game with multiple difficulty levels, persistent leaderboards, and a polished user experience suitable for both casual and competitive players.

## 2. Purpose

The primary purpose of this project is to create an entertaining and challenging puzzle game that demonstrates modern web development techniques, including neumorphic UI design, responsive interactions, and local data persistence. The game serves as both a recreational activity and a showcase of human-AI collaborative development.

## 3. Stakeholders

- **Primary Developer**: Bergson Madureira - Project creator and maintainer
- **AI Collaborator**: Google Gemini AI - Assisted in development and code generation
- **End Users**: Puzzle game enthusiasts seeking entertainment and challenge
- **Potential Future Stakeholders**: Open-source contributors, educators, or game platform integrators

## 4. Functional Requirements

### 4.1 Core Gameplay
- **FR-1.1**: The game shall support three difficulty levels: 3x3 (Easy), 4x4 (Classic), and 5x5 (Hard)
- **FR-1.2**: The game shall generate solvable puzzles through a smart shuffling algorithm that performs 200 valid random moves from the solved state
- **FR-1.3**: Players shall be able to move tiles by clicking on them or using keyboard arrow keys
- **FR-1.4**: The game shall detect and announce when a puzzle is solved, displaying completion time and move count

### 4.2 User Interface
- **FR-2.1**: The game shall feature a neumorphic design with dual theme support (light "Soft Cyber" and dark "Midnight Carbon" modes)
- **FR-2.2**: The HUD shall display game status, timer, and move counter in real-time
- **FR-2.3**: The game shall include a leaderboard system showing top 10 scores per difficulty level
- **FR-2.4**: Players shall be able to enter their name when completing a puzzle for leaderboard entry

### 4.3 Data Persistence
- **FR-3.1**: The game shall save leaderboard data to browser localStorage
- **FR-3.2**: Theme preferences shall persist across browser sessions
- **FR-3.3**: Leaderboard entries shall include player name, grid size, completion time, move count, and timestamp

## 5. Non-Functional Requirements

### 5.1 Performance
- **NFR-1.1**: The game shall load and initialize within 2 seconds on standard web browsers
- **NFR-1.2**: Tile movements shall respond instantly to user input with no perceptible delay

### 5.2 Usability
- **NFR-2.1**: The game shall be accessible via keyboard navigation for users who cannot use a mouse
- **NFR-2.2**: The interface shall be responsive and work on desktop and mobile devices
- **NFR-2.3**: The game shall prevent accidental page scrolling during keyboard gameplay

### 5.3 Reliability
- **NFR-3.1**: All generated puzzles shall be 100% solvable
- **NFR-3.2**: Leaderboard data shall persist across browser sessions and not be lost due to game errors

### 5.4 Compatibility
- **NFR-4.1**: The game shall work on modern web browsers supporting ES6+ JavaScript and CSS custom properties
- **NFR-4.2**: The game shall function offline once loaded (no external dependencies required)

## 6. Constraints

- **CON-1**: The game must be implemented as a client-side web application using HTML, CSS, and JavaScript only
- **CON-2**: No server-side components or external APIs are allowed
- **CON-3**: All assets must be self-contained or use web fonts (Google Fonts for Orbitron and Poppins)
- **CON-4**: The project must maintain MIT license compatibility

## 7. Assumptions

- **ASS-1**: Users have access to modern web browsers with JavaScript enabled
- **ASS-2**: Users understand basic puzzle game mechanics
- **ASS-3**: Local storage is available and not disabled by browser settings
- **ASS-4**: The game will be played in environments where keyboard input is possible

## 8. Future Considerations

- **FC-1**: Potential addition of sound effects for enhanced user experience
- **FC-2**: Implementation of hint system for players stuck on puzzles
- **FC-3**: Smooth animations for tile movements to improve visual feedback
