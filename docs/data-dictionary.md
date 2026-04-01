# Data Dictionary (Concise) for Sliding Puzzle Game

This document focuses strictly on the data elements present in the app, as requested.

## 1. Core Data Entities

### 1.1 Theme
- storage key: `puzzle_theme`
- type: string
- values: `"light"`, `"dark"`
- purpose: store user visual preference

### 1.2 Difficulty
- runtime variable: `currentGridSize`
- type: number
- values: 3, 4, 5
- derived text: `"3x3"`, `"4x4"`, `"5x5"`
- purpose: board dimension and game complexity

### 1.3 Game Tiles
- runtime variable: `tiles`
- type: Array<number>
- length: `currentGridSize * currentGridSize`
- value domain: 0..(N²-1) where 0 = empty
- `emptyIndex`: number position of 0 in array
- purpose: game state, move resolution, win check

### 1.4 Player Score Entry
Stored in localStorage key `puzzle_leaderboard_stats` as JSON array.
- `playerName`: string (default "Anonymous")
- `gridSize`: string (`"3x3"`, `"4x4"`, `"5x5"`)
- `time`: number (seconds)
- `moves`: number
- `timestamp`: string ("DD/MM/YY HH:MM")

### 1.5 Game Progress Metrics
- `moveCount`: number (int, increments on valid move)
- `seconds`: number (int, elapsed time)
- `gameStatus`: string (`"ready"`, `"playing"`, `"winner"`)
- `timerInterval`: interval ID (for clearInterval)

## 2. Derived and Calculated Data
- `totalTiles` = `currentGridSize ** 2`
- `isSolved` = `tiles` equals `[1..N²-1, 0]`
- `formattedTime` = `MM:SS` representation of `seconds`
- `validMoves` = neighbors of `emptyIndex` (up/down/left/right within bounds)

## 3. Local Storage/ Persistence
- `puzzle_theme`: persisted theme
- `puzzle_leaderboard_stats`: persisted leaderboard array

## 4. Additional effective data (optional but useful)
These are not currently in the app, and are good candidates for future tracking:
- `sessionId` or `gameId` (unique for each game instance)
- `shuffleSeed` (for reproducible shuffle pattern)
- `maxUndoMoves` and `undoStack` (if undo feature is added)
- `failedAttempts` (games started but aborted)
- `deviceType` / `inputMethod` (mouse vs keyboard vs touch) for analytics

## 5. Minimal data integrity rules
- `tiles` is unique set 0..N²-1 and length = N²
- `moveCount` and `seconds` are non-negative integers
- `playerName` is non-empty string or "Anonymous"
- leaderboard entry count per difficulty capped at 10
- invalid localStorage data resets to defaults
