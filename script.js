// --- 1. State Management ---
let tiles = [];
let emptyIndex = 0;
let moveCount = 0;
let seconds = 0;
let timerInterval = null;
let currentGridSize = 4;
const STORAGE_KEY = 'puzzle_leaderboard_stats';

const isPuzzlePage = !!document.getElementById('puzzle-board');
const isTrapPage = !!document.getElementById('shoot-btn');

// DOM Elements for Sliding Puzzle
const board = isPuzzlePage ? document.getElementById('puzzle-board') : null;
const statusLabel = isPuzzlePage ? document.getElementById('status-label') : null;
const timerLabel = isPuzzlePage ? document.getElementById('timer-label') : null;
const moveLabel = isPuzzlePage ? document.getElementById('move-label') : null;
const gridSelect = isPuzzlePage ? document.getElementById('grid-size') : null;
const leaderboardList = isPuzzlePage ? document.getElementById('history-list') : null;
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

if (isPuzzlePage) {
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

    initGame();
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Check for saved theme on load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}


// --- 5. Keyboard Controls ---

if (isPuzzlePage) {
    document.addEventListener('keydown', (event) => {
        // Only allow movement if the winner overlay isn't showing
        const winnerOverlay = document.getElementById('winner-overlay');
        if (winnerOverlay && !winnerOverlay.classList.contains('hidden')) return;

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
}

// Initialize on Load
if (isPuzzlePage) {
    initGame();
}

if (isTrapPage) {
    const HISTORY_KEY_TRAP = 'trap_leaderboard_stats';
    const trapDifficultySelect = document.getElementById('difficulty-select');
    const trapStartBtn = document.getElementById('start-btn');
    const trapShootBtn = document.getElementById('shoot-btn');
    const trapGuessInput = document.getElementById('guess-input');
    const trapStatusLabel = document.getElementById('status-label');
    const trapRangeLabel = document.getElementById('range-label');
    const trapTimerLabel = document.getElementById('timer-label');
    const trapGuessLabel = document.getElementById('guess-label');
    const trapMinValue = document.getElementById('min-value');
    const trapMaxValue = document.getElementById('max-value');
    const trapAvailableCount = document.getElementById('available-count');
    const trapRangeProgress = document.getElementById('range-progress');
    const trapHintMessage = document.getElementById('hint-message');
    const trapResultOverlay = document.getElementById('result-overlay');
    const trapResultTitle = document.getElementById('result-title');
    const trapResultMessage = document.getElementById('result-message');
    const trapResultStats = document.getElementById('result-stats');
    const trapResultActionBtn = document.getElementById('result-action-btn');
    const trapNameGroup = document.getElementById('name-group');
    const trapPlayerName = document.getElementById('player-name');
    const trapLeaderboardList = document.getElementById('history-list');
    const trapToggleHistory = document.getElementById('toggle-history');
    const trapCloseHistory = document.getElementById('close-history');
    const trapClearHistoryBtn = document.getElementById('clear-history-btn');
    const trapLeaderboardSidebar = document.getElementById('leaderboard-sidebar');

    let trapTargetNumber = null;
    let trapMinBound = 0;
    let trapMaxBound = 101;
    let trapTotalRange = 100;
    let trapGuessCount = 0;
    let trapSeconds = 0;
    let trapTimerInterval = null;
    let trapGameActive = false;
    let trapCurrentDifficultyLabel = 'Field Agent';

    function trapSetStatus(text, tone = 'default') {
        trapStatusLabel.innerText = `Status: ${text}`;
        if (tone === 'danger') {
            trapStatusLabel.style.background = 'rgba(255, 71, 87, 0.12)';
            trapStatusLabel.style.color = '#ff4757';
            trapStatusLabel.style.borderColor = 'rgba(255, 71, 87, 0.24)';
        } else if (tone === 'caution') {
            trapStatusLabel.style.background = 'rgba(255, 195, 0, 0.14)';
            trapStatusLabel.style.color = '#ffb142';
            trapStatusLabel.style.borderColor = 'rgba(255, 195, 0, 0.25)';
        } else {
            trapStatusLabel.style.background = 'rgba(0, 242, 255, 0.12)';
            trapStatusLabel.style.color = 'var(--accent)';
            trapStatusLabel.style.borderColor = 'rgba(0, 242, 255, 0.22)';
        }
    }

    function trapGetDifficultyDefinition(value) {
        switch (value) {
            case '10': return { label: 'Tutorial', range: 10 };
            case '100': return { label: 'Field Agent', range: 100 };
            case '1000': return { label: 'System Analyst', range: 1000 };
            case '100000': return { label: 'Master Infiltrator', range: 100000 };
            case '1000000': return { label: 'Ghost in the Machine', range: 1000000 };
            default: return { label: 'Field Agent', range: 100 };
        }
    }

    function trapFormatTime(secondsValue) {
        const mins = Math.floor(secondsValue / 60);
        const secs = (secondsValue % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    }

    function trapUpdateRangeDisplay() {
        const low = trapMinBound + 1;
        const high = trapMaxBound - 1;
        trapRangeLabel.innerText = `Range: ${low} - ${high}`;
        trapMinValue.innerText = low;
        trapMaxValue.innerText = high;

        const remaining = Math.max(1, high - low + 1);
        trapAvailableCount.innerText = `${remaining} number${remaining === 1 ? '' : 's'} left`;
        const percent = Math.max(6, (remaining / trapTotalRange) * 100);
        trapRangeProgress.style.width = `${percent}%`;

        if (remaining <= 5) {
            trapSetStatus('Danger zone', 'danger');
            trapHintMessage.innerText = 'Only a handful of numbers remain. Narrow carefully.';
        } else if (remaining <= Math.max(5, trapTotalRange * 0.2)) {
            trapSetStatus('Caution', 'caution');
            trapHintMessage.innerText = 'The trap is closing in. Avoid the hidden number.';
        } else {
            trapSetStatus(trapGameActive ? 'Playing' : 'Ready', 'default');
            trapHintMessage.innerText = 'Choose a number to narrow the range without hitting the hidden target.';
        }
    }

    function trapUpdateScoreboard() {
        const history = JSON.parse(localStorage.getItem(HISTORY_KEY_TRAP)) || [];
        const filtered = history
            .filter(entry => entry.difficulty === trapCurrentDifficultyLabel)
            .slice(0, 10);

        if (!filtered.length) {
            trapLeaderboardList.innerHTML = '<p style="text-align:center; opacity:0.6;">No successful traps yet.</p>';
            return;
        }

        const rows = filtered.map((entry, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${entry.name}</td>
                    <td>${trapFormatTime(entry.time)}</td>
                    <td>${entry.guesses}</td>
                    <td class="date-cell">${entry.date}</td>
                </tr>
            `).join('');

        trapLeaderboardList.innerHTML = `
                <table class="leaderboard-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Agent</th>
                            <th>Time</th>
                            <th>Guesses</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            `;
    }

    function trapEnableGameplay(enabled) {
        trapGuessInput.disabled = !enabled;
        trapShootBtn.disabled = !enabled;
        if (enabled) {
            trapGuessInput.focus();
        } else {
            trapGuessInput.value = '';
        }
    }

    function trapResetGameState() {
        clearInterval(trapTimerInterval);
        trapTimerInterval = null;
        trapSeconds = 0;
        trapGuessCount = 0;
        trapTimerLabel.innerText = 'Time: 0:00';
        trapGuessLabel.innerText = 'Guesses: 0';
        trapPlayerName.value = '';
    }

    function trapStartTimer() {
        trapTimerInterval = setInterval(() => {
            trapSeconds += 1;
            trapTimerLabel.innerText = `Time: ${trapFormatTime(trapSeconds)}`;
        }, 1000);
    }

    function trapStartGame() {
        const difficulty = trapGetDifficultyDefinition(trapDifficultySelect.value);
        trapTotalRange = difficulty.range;
        trapCurrentDifficultyLabel = difficulty.label;
        trapMinBound = 0;
        trapMaxBound = trapTotalRange + 1;
        trapTargetNumber = Math.floor(Math.random() * trapTotalRange) + 1;
        trapGameActive = true;

        trapResetGameState();
        trapUpdateRangeDisplay();
        trapEnableGameplay(true);
        trapSetStatus('Playing');
        trapHintMessage.innerText = 'Enter a number within the current range and press Shoot.';
        trapStartTimer();
        trapUpdateScoreboard();
        console.log('Hidden target:', trapTargetNumber);
    }

    function trapEndGame(result) {
        trapGameActive = false;
        clearInterval(trapTimerInterval);
        trapEnableGameplay(false);
        trapResultOverlay.classList.remove('hidden');
        trapResultStats.innerText = `Time: ${trapFormatTime(trapSeconds)} | Guesses: ${trapGuessCount}`;

        if (result === 'win') {
            trapResultTitle.innerText = 'TARGET TRAPPED!';
            trapResultMessage.innerText = `You trapped the number #${trapTargetNumber}#🔒.`;
            trapResultActionBtn.innerText = 'Save & Play Again';
            trapNameGroup.classList.remove('hidden');
            trapResultActionBtn.dataset.action = 'save';
        } else {
            trapResultTitle.innerText = 'BOOM! Mission Failed';
            trapResultMessage.innerText = `You hit the hidden target: ${trapTargetNumber} 💣. The trap detonated.`;
            trapResultActionBtn.innerText = 'Try Again';
            trapNameGroup.classList.add('hidden');
            trapResultActionBtn.dataset.action = 'restart';
        }
    }

    function trapSaveScoreAndRestart() {
        const name = trapPlayerName.value.trim() || 'Anonymous';
        const history = JSON.parse(localStorage.getItem(HISTORY_KEY_TRAP)) || [];
        history.push({
            name,
            difficulty: trapCurrentDifficultyLabel,
            time: trapSeconds,
            guesses: trapGuessCount,
            date: new Date().toLocaleString('en-GB', {
                day: '2-digit', month: '2-digit', year: '2-digit',
                hour: '2-digit', minute: '2-digit'
            })
        });
        history.sort((a, b) => a.guesses - b.guesses || a.time - b.time);
        localStorage.setItem(HISTORY_KEY_TRAP, JSON.stringify(history));
        trapResultOverlay.classList.add('hidden');
        trapStartGame();
    }

    function trapRestartWithoutSaving() {
        trapResultOverlay.classList.add('hidden');
        trapStartGame();
    }

    function trapHandleGuess() {
        if (!trapGameActive) {
            trapHintMessage.innerText = 'Press Start Hunt to begin the game.';
            return;
        }

        const guess = Number(trapGuessInput.value);
        if (!guess || Number.isNaN(guess)) {
            trapHintMessage.innerText = 'Enter a valid number before you shoot.';
            return;
        }

        const lower = trapMinBound + 1;
        const upper = trapMaxBound - 1;

        if (guess <= lower - 1 || guess >= upper + 1) {
            trapHintMessage.innerText = `The guess must be inside the current safe range (${lower}–${upper}).`;
            return;
        }

        if (guess <= trapMinBound || guess >= trapMaxBound) {
            trapHintMessage.innerText = `Choose a number between ${lower} and ${upper}.`;
            return;
        }

        trapGuessCount += 1;
        trapGuessLabel.innerText = `Guesses: ${trapGuessCount}`;

        if (guess === trapTargetNumber) {
            trapEndGame('lose');
            return;
        }

        if (guess < trapTargetNumber) {
            trapMinBound = Math.max(trapMinBound, guess);
            trapHintMessage.innerText = `The target is higher. The lower bound has shifted to ${guess + 1}.`;
        } else {
            trapMaxBound = Math.min(trapMaxBound, guess);
            trapHintMessage.innerText = `The target is lower. The upper bound has shifted to ${guess - 1}.`;
        }

        trapGuessInput.value = '';
        trapUpdateRangeDisplay();

        const remaining = trapMaxBound - trapMinBound - 1;
        if (remaining === 1) {
            trapEndGame('win');
        }
    }

    trapStartBtn.addEventListener('click', trapStartGame);
    trapShootBtn.addEventListener('click', trapHandleGuess);

    trapGuessInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            trapHandleGuess();
        }
    });

    trapToggleHistory.addEventListener('click', () => {
        trapLeaderboardSidebar.classList.toggle('hidden');
        trapUpdateScoreboard();
    });

    trapCloseHistory.addEventListener('click', () => trapLeaderboardSidebar.classList.add('hidden'));

    trapClearHistoryBtn.addEventListener('click', () => {
        if (confirm('Delete all leaderboard records?')) {
            localStorage.removeItem(HISTORY_KEY_TRAP);
            trapUpdateScoreboard();
        }
    });

    trapResultActionBtn.addEventListener('click', () => {
        if (trapResultActionBtn.dataset.action === 'save') {
            trapSaveScoreAndRestart();
        } else {
            trapRestartWithoutSaving();
        }
    });

    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    trapUpdateScoreboard();
    trapUpdateRangeDisplay();
}

// --- Tower of Hanoi Page Support ---
if (document.querySelector('.hanoi-container')) {
    const hanoiToggleHistory = document.getElementById('toggle-history');
    const hanoiCloseHistory = document.getElementById('close-history');
    const hanoiClearHistoryBtn = document.getElementById('clear-history-btn');
    const hanoiLeaderboardSidebar = document.getElementById('leaderboard-sidebar');

    if (hanoiToggleHistory) {
        hanoiToggleHistory.addEventListener('click', () => {
            hanoiLeaderboardSidebar.classList.toggle('hidden');
        });
    }

    if (hanoiCloseHistory) {
        hanoiCloseHistory.addEventListener('click', () => {
            hanoiLeaderboardSidebar.classList.add('hidden');
        });
    }

    if (hanoiClearHistoryBtn) {
        hanoiClearHistoryBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all leaderboard records?')) {
                localStorage.removeItem('hanoi_leaderboard_stats');
                if (window.hanoiGame) {
                    window.hanoiGame.updateLeaderboardView();
                }
            }
        });
    }
}
