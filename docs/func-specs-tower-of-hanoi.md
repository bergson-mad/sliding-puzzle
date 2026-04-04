# Functional Specification for Tower of Hanoi Game

## 1. Overview

The Tower of Hanoi is a classic mathematical puzzle game where players move disks between three rods to recreate a stack in a different location. The game features multiple difficulty levels, drag-and-drop controls, a persistent leaderboard, dual themes, and visual feedback. Players must follow strict rules while minimizing the number of moves to achieve the optimal solution.

## 2. Use Cases

### 2.1 Use Case: Start New Game
**Actor:** Player  
**Preconditions:** Application is loaded in browser  
**Main Flow:**
1. Player selects difficulty level (3, 4, or 5 disks)
2. Player clicks "Start New Game" button
3. System initializes three rods with disks stacked on the leftmost rod
4. System resets move counter and timer
5. System displays initial game state
6. System updates HUD to show "Ready" status

**Alternative Flows:**
- A1: If player changes difficulty while game is in progress, system prompts for confirmation before resetting

**Postconditions:** Disks are arranged on first rod, move counter at 0, timer ready

### 2.2 Use Case: Move Disk
**Actor:** Player  
**Preconditions:** Game is active and disks are movable  
**Main Flow:**
1. Player drags a disk from one rod to another
2. System validates the move follows game rules (only top disk, no larger on smaller)
3. System moves disk to target rod if valid
4. System increments move counter
5. System starts timer if this is the first move
6. System updates visual representation
7. System checks for win condition
8. System provides audio/visual feedback

**Alternative Flows:**
- A1: If move is invalid, system prevents drop and shows error feedback
- A2: If move completes the puzzle, system triggers win sequence

**Postconditions:** Disk position updated, counters incremented, win condition checked

### 2.3 Use Case: Complete Puzzle
**Actor:** Player  
**Preconditions:** All disks are moved to the rightmost rod in correct order  
**Main Flow:**
1. System stops the timer
2. System calculates optimal moves (2^n - 1)
3. System displays victory overlay with completion time and move count
4. System shows efficiency rating (actual vs optimal moves)
5. System prompts player to enter name for leaderboard
6. Player enters name (optional, defaults to "Anonymous")
7. Player clicks "Save & Play Again" button
8. System saves score to localStorage
9. System resets game board for new game

**Alternative Flows:**
- A1: Player can cancel and return to current solved state without saving

**Postconditions:** Score is saved, new game is initialized

### 2.4 Use Case: Use Auto-Solve Feature
**Actor:** Player  
**Preconditions:** Game is active  
**Main Flow:**
1. Player clicks "Solve for Me" button
2. System displays confirmation dialog
3. Player confirms auto-solve request
4. System executes recursive algorithm to solve puzzle
5. System animates each move with delays
6. System shows solution path
7. System disables manual input during animation

**Alternative Flows:**
- A1: Player cancels auto-solve and continues manual play

**Postconditions:** Puzzle is solved, animation completes

### 2.5 Use Case: View Leaderboard
**Actor:** Player  
**Preconditions:** Application is loaded  
**Main Flow:**
1. Player clicks the leaderboard toggle button
2. System displays/hides the leaderboard sidebar
3. System shows top scores for current difficulty level
4. System displays scores sorted by efficiency (primary) and time (secondary)

**Alternative Flows:**
- A1: If no scores exist, system displays "No records yet" message

**Postconditions:** Leaderboard is visible/hidden as requested

### 2.6 Use Case: Change Theme
**Actor:** Player  
**Preconditions:** Application is loaded  
**Main Flow:**
1. Player clicks the theme toggle button (🌓)
2. System switches between "Soft Cyber" (light) and "Midnight Carbon" (dark) themes
3. System updates all UI elements with new color scheme
4. System saves theme preference to localStorage

**Postconditions:** Theme is changed and persisted

## 3. Functional Requirements

### 3.1 Game Logic Management
- **FR-1.1**: System shall support three difficulty levels: 3 disks, 4 disks, 5 disks
- **FR-1.2**: System shall enforce game rules: only top disk movable, larger disks cannot be placed on smaller disks
- **FR-1.3**: System shall track disk positions across three rods
- **FR-1.4**: System shall detect win condition when all disks are on rightmost rod in correct order

### 3.2 Drag and Drop Controls
- **FR-2.1**: System shall support HTML5 Drag and Drop API for disk movement
- **FR-2.2**: System shall provide visual feedback during drag operations
- **FR-2.3**: System shall validate drop targets before allowing moves
- **FR-2.4**: System shall prevent invalid moves with visual/audio cues

### 3.3 Scoring and Analytics
- **FR-3.1**: System shall track actual moves vs optimal moves (2^n - 1)
- **FR-3.2**: System shall calculate efficiency percentage
- **FR-3.3**: System shall start timer on first move and stop on completion
- **FR-3.4**: System shall display time in MM:SS format

### 3.4 Auto-Solve Feature
- **FR-4.1**: System shall implement recursive Tower of Hanoi algorithm
- **FR-4.2**: System shall animate solution moves with configurable delays
- **FR-4.3**: System shall show step-by-step solution path
- **FR-4.4**: System shall allow interruption of auto-solve animation

### 3.5 Leaderboard System
- **FR-5.1**: System shall store leaderboard data in browser localStorage under key 'hanoi_leaderboard_stats'
- **FR-5.2**: System shall maintain separate leaderboards for each difficulty level
- **FR-5.3**: System shall sort scores by efficiency percentage (descending), then by time (ascending)
- **FR-5.4**: System shall display top 10 scores with performance badges
- **FR-5.5**: System shall include timestamp, player name, time, moves, and efficiency in each entry

### 3.6 User Interface
- **FR-6.1**: System shall display three rods with disks of varying sizes
- **FR-6.2**: System shall use visual stacking with disks ordered by size
- **FR-6.3**: System shall provide drag preview and drop zone highlighting
- **FR-6.4**: System shall show move validation feedback

### 3.7 Theme System
- **FR-7.1**: System shall support two themes: Soft Cyber (light) and Midnight Carbon (dark)
- **FR-7.2**: System shall use CSS custom properties for theme colors
- **FR-7.3**: System shall persist theme preference in localStorage
- **FR-7.4**: System shall apply neumorphic styling with layered shadows

## 4. User Interface Specifications

### 4.1 Main Layout
- **Header**: Game title with theme toggle button
- **Game Area**: Three rods arranged horizontally with disks
- **HUD Panel**: Status, timer, move counter, optimal moves, efficiency
- **Control Panel**: Difficulty selector, start button, auto-solve button
- **Leaderboard Sidebar**: Collapsible panel with score tables
- **Victory Overlay**: Modal with congratulations and score entry

### 4.2 Visual Design
- **Typography**: Orbitron for HUD/technical elements, Poppins for general text
- **Colors**: Theme-dependent with neumorphic shadow effects
- **Disk Design**: Circular disks with size-based scaling and neumorphic shadows
- **Rod Design**: Vertical lines with drop zone indicators
- **Animations**: Smooth drag transitions and placement animations

### 4.3 Responsive Behavior
- **Desktop**: Horizontal rod layout with full sidebar
- **Mobile**: Stacked or scrollable rod layout with collapsible elements
- **Touch Support**: Touch-friendly drag targets and larger controls

## 5. Data Specifications

### 5.1 Game State Variables
- `disks`: number (3, 4, or 5 - difficulty level)
- `rods`: Array<Array<number>> (three arrays representing disk stacks)
- `moveCount`: number (current move count)
- `optimalMoves`: number (calculated as 2^disks - 1)
- `seconds`: number (elapsed time in seconds)
- `timerInterval`: number (active timer ID)
- `gameActive`: boolean (game state flag)
- `isDragging`: boolean (drag operation in progress)

### 5.2 Leaderboard Data Structure
```javascript
{
  playerName: string,     // Player name or "Anonymous"
  difficulty: number,     // Number of disks (3, 4, 5)
  time: number,          // Completion time in seconds
  moves: number,         // Actual moves taken
  efficiency: number,    // Percentage (optimalMoves / moves * 100)
  date: string           // "DD/MM/YY HH:MM" format
}
```

### 5.3 LocalStorage Keys
- `hanoi_leaderboard_stats`: JSON array of leaderboard entries
- `theme`: string ("light" or "dark")

## 6. Error Handling

- **Invalid Moves**: Drag operations blocked with visual feedback
- **Storage Errors**: Graceful degradation if localStorage is unavailable
- **Browser Compatibility**: Fallback to click-based controls if Drag & Drop unsupported
- **Data Corruption**: Reset to defaults if leaderboard data is malformed

## 7. Performance Requirements

- **Initialization**: Game setup completes within 300ms
- **Move Validation**: Drag/drop validation within 50ms
- **Animation**: Auto-solve moves animate smoothly (200-500ms per move)
- **UI Updates**: Visual feedback updates within 16ms (60fps)
- **Storage Operations**: localStorage read/write within 10ms

## 8. Testing Scenarios

### 8.1 Unit Tests
- Game rule validation prevents invalid disk placements
- Optimal move calculation produces correct values (2^n - 1)
- Win detection triggers when all disks are properly stacked
- Recursive algorithm generates correct solution sequence
- Efficiency calculation produces accurate percentages

### 8.2 Integration Tests
- Full game flow from start to completion with manual moves
- Auto-solve feature executes complete solution animation
- Leaderboard persistence across browser sessions
- Theme switching affects all UI elements
- Difficulty changes reset game state properly

### 8.3 User Acceptance Tests
- Game is playable on target devices/browsers with drag-and-drop support
- Visual feedback clearly indicates valid/invalid moves
- Leaderboard correctly ranks scores by efficiency
- Theme preference persists across sessions
- Auto-solve demonstrates optimal solution path