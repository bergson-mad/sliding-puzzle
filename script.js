// --- 1. State Management ---
let tiles = [];
let emptyIndex = 0;
let moveCount = 0;
let seconds = 0;
let timerInterval = null;
let currentGridSize = 4;
const STORAGE_KEY = 'puzzle_leaderboard_stats';

// DOM Elements
const board = document.getElementById('puzzle-board');
const statusLabel = document.getElementById('status-label');
const timerLabel = document.getElementById('timer-label');
const moveLabel = document.getElementById('move-label');
const gridSelect = document.getElementById('grid-size');
const leaderboardList = document.getElementById('history-list');
const themeToggle = document.getElementById('theme-toggle');

// --- 2. Game Core Functions ---

function initGame() {
    currentGridSize = parseInt(gridSelect.value);
    const totalTiles = currentGridSize * currentGridSize;
    
    // Create solved array: [1, 2, 3... 0]
    tiles = Array.from({ length: totalTiles }, (_, i) => (i + 1) % totalTiles);
    emptyIndex = totalTiles - 1;

    resetStats();
    shuffleTiles();
    renderBoard();
    updateLeaderboardView();
}

function resetStats() {
    clearInterval(timerInterval);
    timerInterval = null;
    seconds = 0;
    moveCount = 0;
    // Inside initGame or resetStats
    statusLabel.innerText = "🎮 Status: Ready"; // Default state
    timerLabel.innerText = "⏱️ Time: 0:00";
    moveLabel.innerText = "🔢 Moves: 0";

}

function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = (seconds % 60).toString().padStart(2, '0');
        statusLabel.innerText = "🕹️ Status: Playing"; // 🚩 Add this line
        timerLabel.innerText = `Time: ${mins}:${secs}`;
    }, 1000);
}

function shuffleTiles() {
    // To ensure solvability, we simulate 200 random valid moves
    for (let i = 0; i < 200; i++) {
        const neighbors = getNeighbors(emptyIndex);
        const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
        [tiles[emptyIndex], tiles[randomNeighbor]] = [tiles[randomNeighbor], tiles[emptyIndex]];
        emptyIndex = randomNeighbor;
    }
}

function getNeighbors(index) {
    const neighbors = [];
    const row = Math.floor(index / currentGridSize);
    const col = index % currentGridSize;

    if (row > 0) neighbors.push(index - currentGridSize); // Top
    if (row < currentGridSize - 1) neighbors.push(index + currentGridSize); // Bottom
    if (col > 0) neighbors.push(index - 1); // Left
    if (col < currentGridSize - 1) neighbors.push(index + 1); // Right
    return neighbors;
}

function renderBoard() {
    board.innerHTML = "";
    board.className = `board-${currentGridSize}x${currentGridSize}`; // For CSS grid scaling
    board.style.gridTemplateColumns = `repeat(${currentGridSize}, 1fr)`;

    tiles.forEach((value, index) => {
        const tileDiv = document.createElement('div');
        tileDiv.classList.add('tile');
        if (value === 0) {
            tileDiv.classList.add('empty');
        } else {
            tileDiv.innerText = value;
            tileDiv.addEventListener('click', () => moveTile(index));
        }
        board.appendChild(tileDiv);
    });
}

function moveTile(index) {
    // 🛡️ The Gatekeeper: If the timer isn't running, don't allow moves!
    if (timerInterval === null) {
        statusLabel.innerText = "⚠️ Click 'Start New Game' first!";
        return; 
    }

    if (getNeighbors(emptyIndex).includes(index)) {
        [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
        emptyIndex = index;
        moveCount++;
        moveLabel.innerText = `Moves: ${moveCount}`;
        renderBoard();
        checkWin();
    }
}

function checkWin() {
    const totalTiles = currentGridSize * currentGridSize;
    const isWin = tiles.every((val, i) => val === (i + 1) % totalTiles);
    
    if (isWin) {
        clearInterval(timerInterval);
        const mins = Math.floor(seconds / 60);
        const secs = (seconds % 60).toString().padStart(2, '0');
        document.getElementById('winner-stats').innerText = `Time: ${mins}:${secs} | Moves: ${moveCount}`;
        document.getElementById('winner-overlay').classList.remove('hidden');
    }
}

// --- 3. Leaderboard & Persistence ---

function saveAndReset() {
    const nameInput = document.getElementById('player-name').value.trim();
    const name = nameInput || "Anonymous";
    const history = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    history.push({
        name,
        grid: `${currentGridSize}x${currentGridSize}`,
        time: seconds,
        moves: moveCount,
        date: new Date().toLocaleString('en-GB', { 
            day:'2-digit', month:'2-digit', year:'2-digit', 
            hour:'2-digit', minute:'2-digit' 
        })
    });

    // Sort by Time (Ascending), then Moves (Ascending)
    history.sort((a, b) => a.time !== b.time ? a.time - b.time : a.moves - b.moves);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    document.getElementById('winner-overlay').classList.add('hidden');
    document.getElementById('player-name').value = ""; // Clear input
    initGame();
}

function updateLeaderboardView() {
    const history = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const category = `${currentGridSize}x${currentGridSize}`;
    document.getElementById('current-grid-label').innerText = category;

    const filtered = history
        .filter(entry => entry.grid === category)
        .slice(0, 10);

    const tableHeader = `
        <table class="leaderboard-table">
            <thead>
                <tr>
                    <th>📊</th>
                    <th>🕹️👤</th>
                    <th>⏱️</th>
                    <th>🔢</th>
                    <th>🗓️</th>
                </tr>
            </thead>
            <tbody>
    `;

    const tableRows = filtered.map((entry, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${entry.name}</td>
            <td>${Math.floor(entry.time / 60)}:${(entry.time % 60).toString().padStart(2, '0')}</td>
            <td>${entry.moves}</td>
            <td class="date-cell">${entry.date}</td>
        </tr>
    `).join('');

    leaderboardList.innerHTML = filtered.length > 0 
        ? `${tableHeader}${tableRows}</tbody></table>`
        : '<p style="text-align:center; opacity:0.5;">No records yet for this category!</p>';

}

// --- 4. Event Listeners ---

document.getElementById('start-btn').addEventListener('click', () => {
    initGame();     // Set up new game state
    startTimer();   // Start timer 
});

document.getElementById('save-score-btn').addEventListener('click', saveAndReset);
gridSelect.addEventListener('change', () => {
    updateLeaderboardView();
    initGame(); // Restart game when difficulty changes
});

document.getElementById('toggle-history').addEventListener('click', () => {
    document.getElementById('leaderboard-sidebar').classList.toggle('hidden');
});

document.getElementById('close-history').addEventListener('click', () => {
    document.getElementById('leaderboard-sidebar').classList.add('hidden');
});

document.getElementById('clear-history-btn').addEventListener('click', () => {
    // 🛡️ Safety first: Ask before deleting everything!
    const confirmClear = confirm("Are you sure you want to delete all leaderboard records? This cannot be undone! 😱");
    
    if (confirmClear) {
        localStorage.removeItem(STORAGE_KEY); //
        updateLeaderboardView(); // Refresh the list immediately
        alert("Leaderboard cleared! 🧹");
    }
});


themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Optional: Save preference to localStorage
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Check for saved theme on load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}


// --- 5. Keyboard Controls ---

document.addEventListener('keydown', (event) => {
    // Only allow movement if the winner overlay isn't showing
    if (!document.getElementById('winner-overlay').classList.contains('hidden')) return;

    // 🛡️ Block keyboard moves if the game hasn't started
    if (timerInterval === null) return;

    const row = Math.floor(emptyIndex / currentGridSize);
    const col = emptyIndex % currentGridSize;
    let targetIndex = -1;

    if (event.key === 'ArrowUp' && row < currentGridSize - 1) {
        // Move tile from below into the gap
        targetIndex = emptyIndex + currentGridSize;
    } else if (event.key === 'ArrowDown' && row > 0) {
        // Move tile from above into the gap
        targetIndex = emptyIndex - currentGridSize;
    } else if (event.key === 'ArrowLeft' && col < currentGridSize - 1) {
        // Move tile from the right into the gap
        targetIndex = emptyIndex + 1;
    } else if (event.key === 'ArrowRight' && col > 0) {
        // Move tile from the left into the gap
        targetIndex = emptyIndex - 1;
    }

    if (targetIndex !== -1) {
        // Prevent page scrolling when using arrows to play
        event.preventDefault();
        moveTile(targetIndex);
        
        // Ensure the status changes to playing if it was just "Ready"
        if (timerInterval === null) {
            startTimer();
        }
    }
});


// Initialize on Load
initGame();