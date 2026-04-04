# Functional Specification for Trap a Number Game

## 1. Overview

Trap a Number is a web-based number guessing game where players narrow down a range to isolate a hidden target number. The game features multiple difficulty levels with increasing ranges, a persistent leaderboard, dual themes, and intuitive controls. Players must strategically guess numbers to shrink the possible range without hitting the target, which would cause a "trap detonation."

## 2. Use Cases

### 2.1 Use Case: Start New Game
**Actor:** Player  
**Preconditions:** Application is loaded in browser  
**Main Flow:**
1. Player selects difficulty level from dropdown (Tutorial, Field Agent, System Analyst, Master Infiltrator, Ghost in the Machine)
2. Player clicks "Start Hunt" button
3. System generates a random target number within the selected range
4. System initializes game state (timer started, guess counter at 0, range set to full bounds)
5. System displays initial range and enables input controls
6. System updates HUD to show "Playing" status

**Alternative Flows:**
- A1: If player changes difficulty while game is in progress, system allows change and resets game state

**Postconditions:** Target number is secretly set, range is displayed, input is enabled, timer is running

### 2.2 Use Case: Make Guess
**Actor:** Player  
**Preconditions:** Game is active and input is enabled  
**Main Flow:**
1. Player enters a number in the input field or presses Enter
2. System validates the guess is within current safe range bounds
3. System increments guess counter
4. System updates timer display
5. System adjusts range boundaries based on guess vs target
6. System updates visual range display and progress bar
7. System provides feedback hint about guess direction
8. System checks for win/loss conditions

**Alternative Flows:**
- A1: If guess is outside valid range, system shows error message and ignores input
- A2: If guess equals target number, system triggers loss sequence
- A3: If range narrows to single number, system triggers win sequence

**Postconditions:** Guess counter incremented, range updated, win/loss checked

### 2.3 Use Case: Win Game
**Actor:** Player  
**Preconditions:** Range has narrowed to contain only the target number  
**Main Flow:**
1. System stops the timer
2. System displays victory overlay with completion time and guess count
3. System reveals the trapped target number
4. System prompts player to enter name for leaderboard
5. Player enters name (optional, defaults to "Anonymous")
6. Player clicks "Save & Play Again" button
7. System saves score to localStorage
8. System resets game board for new game

**Alternative Flows:**
- A1: Player can cancel and return to current state without saving

**Postconditions:** Score is saved, new game is initialized

### 2.4 Use Case: Lose Game
**Actor:** Player  
**Preconditions:** Player guessed the target number exactly  
**Main Flow:**
1. System stops the timer
2. System displays failure overlay with completion time and guess count
3. System reveals the hit target number
4. System shows "Try Again" button
5. Player clicks "Try Again" button
6. System resets game state for new attempt

**Postconditions:** Game state reset, ready for new attempt

### 2.5 Use Case: View Leaderboard
**Actor:** Player  
**Preconditions:** Application is loaded  
**Main Flow:**
1. Player clicks the leaderboard toggle button
2. System displays/hides the leaderboard sidebar
3. System shows top scores for current difficulty level
4. System displays scores sorted by guesses (primary) and time (secondary)

**Alternative Flows:**
- A1: If no scores exist, system displays "No successful traps yet" message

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
- **FR-1.1**: System shall support five difficulty levels with ranges: Tutorial (1-10), Field Agent (1-100), System Analyst (1-1000), Master Infiltrator (1-100000), Ghost in the Machine (1-1000000)
- **FR-1.2**: System shall generate random target numbers uniformly distributed within selected range
- **FR-1.3**: System shall maintain current safe range as [minBound+1, maxBound-1]
- **FR-1.4**: System shall adjust range boundaries based on guess comparison with target

### 3.2 Input Validation
- **FR-2.1**: System shall accept only numeric input within current safe range
- **FR-2.2**: System shall block guesses outside current bounds with error feedback
- **FR-2.3**: System shall support both button click and Enter key submission

### 3.3 Scoring and Timing
- **FR-3.1**: System shall start timer on game initialization and stop on win/loss
- **FR-3.2**: System shall display time in MM:SS format
- **FR-3.3**: System shall increment guess counter for each valid submission
- **FR-3.4**: System shall track total guesses and elapsed time for scoring

### 3.4 Win/Loss Detection
- **FR-4.1**: System shall detect win when range contains exactly one number (target isolated)
- **FR-4.2**: System shall detect loss when guess exactly equals target number
- **FR-4.3**: System shall reveal target number in both win and loss scenarios

### 3.5 Leaderboard System
- **FR-5.1**: System shall store leaderboard data in browser localStorage under key 'trap_leaderboard_stats'
- **FR-5.2**: System shall maintain separate leaderboards for each difficulty level
- **FR-5.3**: System shall sort scores by guess count (ascending), then by time (ascending)
- **FR-5.4**: System shall display top 10 scores with rank indicators
- **FR-5.5**: System shall include timestamp, player name, time, and guesses in each entry

### 3.6 User Interface
- **FR-6.1**: System shall display current safe range with min/max values
- **FR-6.2**: System shall show progress bar representing remaining range percentage
- **FR-6.3**: System shall provide status indicators: Safe (range > 20), Caution (range ≤ 20), Danger (range ≤ 5)
- **FR-6.4**: System shall show hint messages guiding player strategy

### 3.7 Theme System
- **FR-7.1**: System shall support two themes: Soft Cyber (light) and Midnight Carbon (dark)
- **FR-7.2**: System shall use CSS custom properties for theme colors
- **FR-7.3**: System shall persist theme preference in localStorage
- **FR-7.4**: System shall apply neumorphic styling with layered shadows

## 4. User Interface Specifications

### 4.1 Main Layout
- **Header**: Game title with theme toggle button
- **Game Area**: Central trap panel with range display and input controls
- **HUD Panel**: Status, range bounds, timer, guess counter
- **Leaderboard Sidebar**: Collapsible panel with score tables
- **Result Overlay**: Modal with win/loss messages and score entry

### 4.2 Visual Design
- **Typography**: Orbitron for HUD/technical elements, Poppins for general text
- **Colors**: Theme-dependent with neumorphic shadow effects
- **Range Display**: Visual progress bar that shrinks from both sides
- **Status Badges**: Color-coded status indicators (green/yellow/red)
- **Interactive Elements**: Hover effects and smooth transitions

### 4.3 Responsive Behavior
- **Desktop**: Full layout with sidebar visible
- **Mobile**: Stacked layout with collapsible elements
- **Touch Support**: Larger touch targets for mobile devices

## 5. Data Specifications

### 5.1 Game State Variables
- `trapTargetNumber`: number (secret target, 1 to max range)
- `trapMinBound`: number (lower boundary, initially 0)
- `trapMaxBound`: number (upper boundary, initially range+1)
- `trapTotalRange`: number (selected difficulty range)
- `trapGuessCount`: number (current guess count)
- `trapSeconds`: number (elapsed time in seconds)
- `trapTimerInterval`: number (active timer ID)
- `trapGameActive`: boolean (game state flag)
- `trapCurrentDifficultyLabel`: string (current difficulty name)

### 5.2 Leaderboard Data Structure
```javascript
{
  playerName: string,     // Player name or "Anonymous"
  difficulty: string,     // Difficulty level name
  time: number,          // Completion time in seconds
  guesses: number,       // Number of guesses taken
  date: string           // "DD/MM/YY HH:MM" format
}
```

### 5.3 LocalStorage Keys
- `trap_leaderboard_stats`: JSON array of leaderboard entries
- `theme`: string ("light" or "dark")

## 6. Error Handling

- **Invalid Input**: Non-numeric or out-of-range guesses ignored with user feedback
- **Storage Errors**: Graceful degradation if localStorage is unavailable
- **Browser Compatibility**: Fallback to basic functionality for older browsers
- **Data Corruption**: Reset to defaults if leaderboard data is malformed

## 7. Performance Requirements

- **Initialization**: Game setup completes within 500ms
- **Guess Processing**: Input validation and range update within 100ms
- **UI Updates**: Visual feedback updates within 16ms (60fps)
- **Storage Operations**: localStorage read/write within 10ms

## 8. Testing Scenarios

### 8.1 Unit Tests
- Target number generation produces valid random values within range
- Range boundary adjustments work correctly for higher/lower guesses
- Win detection triggers when range contains single number
- Loss detection triggers on exact target match
- Timer increments accurately over time

### 8.2 Integration Tests
- Full game flow from start to win/loss completion
- Leaderboard persistence across browser sessions
- Theme switching affects all UI elements
- Difficulty changes reset game state properly

### 8.3 User Acceptance Tests
- Game is playable on target devices/browsers
- Range narrowing provides clear visual feedback
- Leaderboard correctly ranks and displays scores
- Theme preference persists across sessions