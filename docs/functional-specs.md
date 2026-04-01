# Functional Specification for Sliding Puzzle Game

## 1. Overview

The Sliding Puzzle Game is a web-based application that implements the classic sliding tile puzzle with modern UI enhancements. Players arrange numbered tiles in sequential order by sliding them into an empty space. The application features multiple difficulty levels, a persistent leaderboard, dual themes, and intuitive controls.

## 2. Use Cases

### 2.1 Use Case: Start New Game
**Actor:** Player  
**Preconditions:** Application is loaded in browser  
**Main Flow:**
1. Player selects difficulty level (3x3, 4x4, or 5x5)
2. System generates a solvable puzzle configuration
3. System initializes game state (timer stopped, move counter at 0)
4. System displays shuffled tiles on the game board
5. System updates HUD to show "Ready" status

**Alternative Flows:**
- A1: If player changes difficulty while game is in progress, system prompts for confirmation before resetting

**Postconditions:** Game board shows shuffled tiles, ready for play

### 2.2 Use Case: Make Tile Move
**Actor:** Player  
**Preconditions:** Game is initialized and in "Ready" or "Playing" state  
**Main Flow:**
1. Player clicks on a tile adjacent to the empty space or presses arrow key
2. System validates the move is legal (tile is adjacent to empty space)
3. System swaps the selected tile with the empty space
4. System increments move counter
5. System starts timer if this is the first move
6. System updates HUD with new move count and elapsed time
7. System changes game status to "Playing" if not already
8. System checks if puzzle is solved

**Alternative Flows:**
- A1: If move is invalid (tile not adjacent), system ignores the input
- A2: If puzzle becomes solved, system triggers win sequence

**Postconditions:** Tile is moved, counters updated, win condition checked

### 2.3 Use Case: Complete Puzzle
**Actor:** Player  
**Preconditions:** Puzzle is in solved state  
**Main Flow:**
1. System stops the timer
2. System displays victory overlay with completion time and move count
3. System prompts player to enter name for leaderboard
4. Player enters name (optional, defaults to "Anonymous")
5. Player clicks "Save & Play Again" button
6. System saves score to localStorage
7. System resets game board for new game

**Alternative Flows:**
- A1: Player can cancel and return to current solved state without saving

**Postconditions:** Score is saved, new game is initialized

### 2.4 Use Case: View Leaderboard
**Actor:** Player  
**Preconditions:** Application is loaded  
**Main Flow:**
1. Player clicks the leaderboard toggle button
2. System displays/hides the leaderboard sidebar
3. System shows top 10 scores for current difficulty level
4. System displays scores sorted by time (primary) and moves (secondary)

**Alternative Flows:**
- A1: If no scores exist, system displays "No records yet" message

**Postconditions:** Leaderboard is visible/hidden as requested

### 2.5 Use Case: Change Theme
**Actor:** Player  
**Preconditions:** Application is loaded  
**Main Flow:**
1. Player clicks the theme toggle button (🌓)
2. System switches between "Soft Cyber" (light) and "Midnight Carbon" (dark) themes
3. System updates all UI elements with new color scheme
4. System saves theme preference to localStorage

**Postconditions:** Theme is changed and persisted

### 2.6 Use Case: Change Difficulty
**Actor:** Player  
**Preconditions:** Application is loaded  
**Main Flow:**
1. Player selects new difficulty level from radio buttons
2. System updates leaderboard display to show scores for selected difficulty
3. System initializes new game with selected grid size

**Alternative Flows:**
- A1: If game is in progress, system may prompt for confirmation (implementation dependent)

**Postconditions:** Difficulty is changed, leaderboard updated, new game ready

## 3. Functional Requirements

### 3.1 Game Board Management
- **FR-1.1**: System shall represent the game board as a 1D array of size N×N where N is the grid size
- **FR-1.2**: System shall track the empty space position as an index in the array
- **FR-1.3**: System shall validate moves by checking if selected tile is adjacent to empty space
- **FR-1.4**: System shall calculate valid neighbors using grid boundaries (up, down, left, right)

### 3.2 Puzzle Generation
- **FR-2.1**: System shall generate solvable puzzles by starting from solved state
- **FR-2.2**: System shall perform exactly 200 random valid moves to shuffle the puzzle
- **FR-2.3**: System shall ensure 100% solvability of all generated puzzles

### 3.3 Timer and Scoring
- **FR-3.1**: System shall start timer on first move or explicit "Start" button click
- **FR-3.2**: System shall display time in MM:SS format
- **FR-3.3**: System shall increment move counter for each valid tile movement
- **FR-3.4**: System shall stop timer when puzzle is solved

### 3.4 Win Detection
- **FR-4.1**: System shall check win condition after each move
- **FR-4.2**: System shall verify tiles are in sequential order (1 to N²-1, with 0 at end)
- **FR-4.3**: System shall trigger victory sequence immediately upon win detection

### 3.5 Leaderboard System
- **FR-5.1**: System shall store leaderboard data in browser localStorage
- **FR-5.2**: System shall maintain separate leaderboards for each difficulty level
- **FR-5.3**: System shall sort scores by completion time (ascending), then by moves (ascending)
- **FR-5.4**: System shall display top 10 scores with rank indicators (🥇🥈🥉)
- **FR-5.5**: System shall include timestamp, player name, time, and moves in each entry

### 3.6 User Interface
- **FR-6.1**: System shall support mouse click and keyboard arrow key inputs
- **FR-6.2**: System shall prevent page scrolling during keyboard gameplay
- **FR-6.3**: System shall provide visual feedback for valid/invalid moves
- **FR-6.4**: System shall display game status (Ready/Playing/Winner) in HUD

### 3.7 Theme System
- **FR-7.1**: System shall support two themes: Soft Cyber (light) and Midnight Carbon (dark)
- **FR-7.2**: System shall use CSS custom properties for theme colors
- **FR-7.3**: System shall persist theme preference in localStorage
- **FR-7.4**: System shall apply neumorphic styling with layered shadows

## 4. User Interface Specifications

### 4.1 Main Layout
- **Header**: Game title with theme toggle button
- **Game Area**: Central grid board with tiles
- **HUD Panel**: Status, timer, move counter, difficulty selector
- **Leaderboard Sidebar**: Collapsible panel with score tables
- **Victory Overlay**: Modal with congratulations and score entry

### 4.2 Visual Design
- **Typography**: Orbitron for HUD/technical elements, Poppins for general text
- **Colors**: Theme-dependent with neumorphic shadow effects
- **Grid Layout**: Responsive CSS Grid adapting to difficulty level
- **Interactive Elements**: Hover effects and smooth transitions

### 4.3 Responsive Behavior
- **Desktop**: Full layout with sidebar visible
- **Mobile**: Stacked layout with collapsible elements
- **Touch Support**: Larger touch targets for mobile devices

## 5. Data Specifications

### 5.1 Game State Variables
- `tiles`: Array representing current board state
- `emptyIndex`: Position of empty space (0-8 for 3x3, 0-15 for 4x4, 0-24 for 5x5)
- `moveCount`: Integer counter of moves made
- `seconds`: Integer elapsed time in seconds
- `gameStatus`: String ("ready", "playing", "winner")
- `currentGridSize`: Integer (3, 4, or 5)

### 5.2 Leaderboard Data Structure
```javascript
{
  playerName: string,
  gridSize: string ("3x3", "4x4", "5x5"),
  time: number, // seconds
  moves: number,
  timestamp: string // "DD/MM/YY HH:MM"
}
```

### 5.3 LocalStorage Keys
- `puzzle_leaderboard_stats`: JSON array of leaderboard entries
- `puzzle_theme`: String ("light" or "dark")

## 6. Error Handling

- **Invalid Moves**: Silently ignored with no user feedback
- **Storage Errors**: Graceful degradation if localStorage is unavailable
- **Browser Compatibility**: Fallback to basic functionality for older browsers
- **Data Corruption**: Reset to defaults if leaderboard data is malformed

## 7. Performance Requirements

- **Initialization**: Game board renders within 100ms
- **Move Response**: Tile movement completes within 50ms
- **UI Updates**: HUD updates within 16ms (60fps)
- **Storage Operations**: localStorage read/write within 10ms

## 8. Testing Scenarios

### 8.1 Unit Tests
- Puzzle generation algorithm produces solvable configurations
- Move validation correctly identifies adjacent tiles
- Win detection accurately identifies solved state
- Timer increments correctly over time

### 8.2 Integration Tests
- Full game flow from start to completion
- Leaderboard persistence across browser sessions
- Theme switching affects all UI elements
- Keyboard and mouse inputs produce same results

### 8.3 User Acceptance Tests
- Game is playable on target devices/browsers
- Leaderboard correctly ranks and displays scores
- Theme preference persists across sessions
- Victory sequence provides appropriate feedback
