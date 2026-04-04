// Tower of Hanoi Game Logic
// Dedicated script for tower-of-hanoi.html

class TowerOfHanoi {
    constructor() {
        this.disks = 3;
        this.rodStacks = [[], [], []]; // Three rods, each containing arrays of disk sizes
        this.moveCount = 0;
        this.optimalMoves = 7;
        this.seconds = 0;
        this.timerInterval = null;
        this.gameActive = false;
        this.isDragging = false;
        this.draggedDisk = null;
        this.draggedFromRod = null;
        this.autoSolveSteps = [];
        this.autoSolveIndex = 0;
        this.autoSolveInterval = null;
        this.selectedDisk = null;
        this.selectedRod = 0;

        this.initializeElements();
        this.bindEvents();
        this.loadLeaderboard();
        this.updateLeaderboardView();
    }

    initializeElements() {
        this.container = document.querySelector('.hanoi-container');
        this.rods = document.querySelectorAll('.rod');
        this.difficultySelect = document.getElementById('difficulty-select');
        this.startBtn = document.getElementById('start-btn');
        this.autoSolveBtn = document.getElementById('auto-solve-btn');
        this.statusLabel = document.getElementById('status-label');
        this.timerLabel = document.getElementById('timer-label');
        this.moveLabel = document.getElementById('move-label');
        this.optimalLabel = document.getElementById('optimal-label');
        this.efficiencyValue = document.getElementById('efficiency-value');
        this.efficiencyFill = document.getElementById('efficiency-fill');
        this.resultOverlay = document.getElementById('result-overlay');
        this.resultTitle = document.getElementById('result-title');
        this.resultMessage = document.getElementById('result-message');
        this.resultStats = document.getElementById('result-stats');
        this.resultActionBtn = document.getElementById('result-action-btn');
        this.nameGroup = document.getElementById('name-group');
        this.playerNameInput = document.getElementById('player-name');
        this.autoSolveOverlay = document.getElementById('auto-solve-overlay');
        this.confirmAutoSolveBtn = document.getElementById('confirm-auto-solve');
        this.cancelAutoSolveBtn = document.getElementById('cancel-auto-solve');
    }

    bindEvents() {
        this.difficultySelect.addEventListener('change', () => this.updateOptimalMoves());
        this.startBtn.addEventListener('click', () => this.startNewGame());
        this.autoSolveBtn.addEventListener('click', () => this.showAutoSolveDialog());
        this.resultActionBtn.addEventListener('click', () => this.handleResultAction());
        this.confirmAutoSolveBtn.addEventListener('click', () => this.startAutoSolve());
        this.cancelAutoSolveBtn.addEventListener('click', () => this.hideAutoSolveDialog());

        // Drag and drop events
        this.rods.forEach((rod, index) => {
            rod.addEventListener('dragover', (e) => this.handleDragOver(e, index));
            rod.addEventListener('drop', (e) => this.handleDrop(e, index));
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'r' || e.key === 'R') {
                this.startNewGame();
            }
        });

        // Keyboard controls for disk and rod selection
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    }

    handleKeyDown(e) {
        if (!this.gameActive) return;

        if (e.key >= '1' && e.key <= '9') {
            const num = parseInt(e.key);
            if (num <= this.disks) {
                // Check if this disk is on top of some rod (only movable disks can be selected)
                let canSelect = false;
                for (let i = 0; i < 3; i++) {
                    if (this.rodStacks[i].length > 0 && this.rodStacks[i][this.rodStacks[i].length - 1] === num) {
                        canSelect = true;
                        break;
                    }
                }
                if (canSelect) {
                    this.selectedDisk = num;
                    this.updateDisplay();
                }
            }
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.selectedRod = (this.selectedRod - 1 + 3) % 3;
            this.updateDisplay();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.selectedRod = (this.selectedRod + 1) % 3;
            this.updateDisplay();
        } else if (e.key === ' ' && this.selectedDisk !== null) {
            e.preventDefault(); // Prevent page scroll
            this.attemptMove();
        }
    }

    attemptMove() {
        // Find the rod where the selected disk is
        let fromRod = -1;
        for (let i = 0; i < 3; i++) {
            if (this.rodStacks[i][this.rodStacks[i].length - 1] === this.selectedDisk) {
                fromRod = i;
                break;
            }
        }
        if (fromRod !== -1 && this.isValidMove(this.selectedDisk, this.selectedRod, fromRod)) {
            this.makeMove(fromRod, this.selectedRod);
            this.selectedDisk = null; // Reset after move
            this.updateDisplay();
        } else {
            // Invalid move feedback
            this.showKeyboardInvalidMoveFeedback();
        }
    }

    updateOptimalMoves() {
        this.disks = parseInt(this.difficultySelect.value);
        this.optimalMoves = Math.pow(2, this.disks) - 1;
        this.optimalLabel.textContent = `Optimal: ${this.optimalMoves}`;
    }

    startNewGame() {
        this.disks = parseInt(this.difficultySelect.value);
        this.optimalMoves = Math.pow(2, this.disks) - 1;
        this.rodStacks = [[], [], []];
        this.moveCount = 0;
        this.seconds = 0;
        this.gameActive = true;
        this.selectedDisk = null;
        this.selectedRod = 0;

        // Initialize disks on first rod (largest at bottom)
        for (let i = this.disks; i >= 1; i--) {
            this.rodStacks[0].push(i);
        }

        this.clearTimer();
        this.updateDisplay();
        this.updateStatus('Playing');
        this.hideResultOverlay();
        this.hideAutoSolveDialog();
    }

    updateDisplay() {
        // Clear all rods
        this.rods.forEach((rod, index) => {
            rod.innerHTML = '';
            rod.classList.toggle('selected', index === this.selectedRod);
            const label = rod.querySelector('.rod-label');
            if (label) rod.appendChild(label);
        });

        // Render disks on each rod
        this.rodStacks.forEach((rodDisks, rodIndex) => {
            rodDisks.forEach(diskSize => {
                const disk = document.createElement('div');
                disk.className = `disk size-${diskSize}`;
                if (diskSize === this.selectedDisk) {
                    disk.classList.add('selected');
                }
                disk.draggable = true;
                disk.textContent = diskSize;
                disk.dataset.size = diskSize;
                disk.dataset.rod = rodIndex;

                disk.addEventListener('dragstart', (e) => this.handleDragStart(e, diskSize, rodIndex));
                disk.addEventListener('dragend', () => this.handleDragEnd());

                this.rods[rodIndex].appendChild(disk);
            });
        });

        this.updateStats();
    }

    updateStats() {
        this.timerLabel.textContent = `Time: ${this.formatTime(this.seconds)}`;
        this.moveLabel.textContent = `Moves: ${this.moveCount}`;
        this.optimalLabel.textContent = `Optimal: ${this.optimalMoves}`;

        const efficiency = this.moveCount > 0 ? Math.round((this.optimalMoves / this.moveCount) * 100) : 0;
        this.efficiencyValue.textContent = `${efficiency}%`;
        this.efficiencyFill.style.width = `${Math.min(efficiency, 100)}%`;
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    updateStatus(status) {
        this.statusLabel.textContent = `Status: ${status}`;
        this.statusLabel.className = `status-badge ${status.toLowerCase()}`;
    }

    handleDragStart(e, diskSize, fromRod) {
        if (!this.gameActive) return;

        this.isDragging = true;
        this.draggedDisk = diskSize;
        this.draggedFromRod = fromRod;

        e.dataTransfer.effectAllowed = 'move';
        e.target.classList.add('dragging');
    }

    handleDragEnd() {
        this.isDragging = false;
        this.draggedDisk = null;
        this.draggedFromRod = null;

        document.querySelectorAll('.disk.dragging').forEach(disk => {
            disk.classList.remove('dragging');
        });
    }

    handleDragOver(e, rodIndex) {
        if (!this.isDragging) return;

        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';

        // Highlight valid drop zones
        this.rods.forEach((rod, index) => {
            if (index === rodIndex && this.isValidMove(this.draggedDisk, rodIndex, this.draggedFromRod)) {
                rod.style.boxShadow = 'inset 0 0 10px rgba(0,255,0,0.3)';
            } else {
                rod.style.boxShadow = '';
            }
        });
    }

    handleDrop(e, toRod) {
        e.preventDefault();

        this.rods.forEach(rod => {
            rod.style.boxShadow = '';
        });

        if (!this.isDragging || !this.isValidMove(this.draggedDisk, toRod, this.draggedFromRod)) {
            this.showInvalidMoveFeedback();
            return;
        }

        this.makeMove(this.draggedFromRod, toRod);
        this.handleDragEnd();
    }

    isValidMove(diskSize, toRod, fromRod) {
        // Can't move to same rod
        if (toRod === fromRod) return false;

        // Can move to empty rod
        if (this.rodStacks[toRod].length === 0) return true;

        // Can only place on larger disk
        const topDisk = this.rodStacks[toRod][this.rodStacks[toRod].length - 1];
        return diskSize < topDisk;
    }

    makeMove(fromRod, toRod) {
        const diskSize = this.rodStacks[fromRod].pop();
        this.rodStacks[toRod].push(diskSize);
        this.moveCount++;

        if (this.moveCount === 1) {
            this.startTimer();
        }

        this.updateDisplay();

        if (this.checkWinCondition()) {
            this.endGame(true);
        }
    }

    checkWinCondition() {
        // Win when all disks are on the rightmost rod in correct order
        return this.rodStacks[2].length === this.disks &&
               this.rodStacks[2].every((disk, index) => disk === this.disks - index);
    }

    showInvalidMoveFeedback() {
        // Visual feedback for invalid moves
        const draggedElement = document.querySelector('.disk.dragging');
        if (draggedElement) {
            draggedElement.classList.add('invalid-move');
            setTimeout(() => {
                draggedElement.classList.remove('invalid-move');
            }, 500);
        }

        // Audio feedback if available
        if ('vibrate' in navigator) {
            navigator.vibrate(100);
        }
    }

    showKeyboardInvalidMoveFeedback() {
        // Visual feedback for invalid keyboard moves
        const selectedDiskElement = document.querySelector('.disk.selected');
        if (selectedDiskElement) {
            selectedDiskElement.classList.add('invalid-move');
            setTimeout(() => {
                selectedDiskElement.classList.remove('invalid-move');
            }, 500);
        }

        // Audio feedback if available
        if ('vibrate' in navigator) {
            navigator.vibrate(100);
        }
    }

    startTimer() {
        this.clearTimer();
        this.timerInterval = setInterval(() => {
            this.seconds++;
            this.updateStats();
        }, 1000);
    }

    clearTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    endGame(won = false) {
        this.gameActive = false;
        this.clearTimer();

        if (won) {
            this.updateStatus('Won!');
            this.showVictoryOverlay();
        } else {
            this.updateStatus('Game Over');
        }
    }

    showVictoryOverlay() {
        const efficiency = Math.round((this.optimalMoves / this.moveCount) * 100);
        const timeStr = this.formatTime(this.seconds);

        this.resultTitle.textContent = '🏆 Congratulations!';
        this.resultMessage.textContent = `You solved the ${this.disks}-disk Tower of Hanoi puzzle!`;
        this.resultStats.innerHTML = `
            <strong>Time:</strong> ${timeStr}<br>
            <strong>Moves:</strong> ${this.moveCount} (Optimal: ${this.optimalMoves})<br>
            <strong>Efficiency:</strong> ${efficiency}%
        `;

        this.nameGroup.classList.remove('hidden');
        this.playerNameInput.value = '';
        this.resultActionBtn.textContent = 'Save & Play Again';

        this.resultOverlay.classList.remove('hidden');
    }

    hideResultOverlay() {
        this.resultOverlay.classList.add('hidden');
        this.nameGroup.classList.add('hidden');
    }

    handleResultAction() {
        const playerName = this.playerNameInput.value.trim() || 'Anonymous';
        this.saveScore(playerName);
        this.hideResultOverlay();
        this.startNewGame();
    }

    showAutoSolveDialog() {
        if (!this.gameActive) return;
        this.autoSolveOverlay.classList.remove('hidden');
    }

    hideAutoSolveDialog() {
        this.autoSolveOverlay.classList.add('hidden');
    }

    startAutoSolve() {
        this.hideAutoSolveDialog();
        this.gameActive = false;
        this.clearTimer();

        // Generate solution steps
        this.autoSolveSteps = this.generateSolution(this.disks, 0, 2, 1);
        this.autoSolveIndex = 0;

        // Start animation
        this.autoSolveInterval = setInterval(() => {
            if (this.autoSolveIndex >= this.autoSolveSteps.length) {
                clearInterval(this.autoSolveInterval);
                this.endGame(true);
                return;
            }

            const [from, to] = this.autoSolveSteps[this.autoSolveIndex];
            this.animateMove(from, to);
            this.autoSolveIndex++;
        }, 800);
    }

    generateSolution(n, from, to, aux) {
        if (n === 1) {
            return [[from, to]];
        }

        const steps = [];
        steps.push(...this.generateSolution(n - 1, from, aux, to));
        steps.push([from, to]);
        steps.push(...this.generateSolution(n - 1, aux, to, from));
        return steps;
    }

    animateMove(fromRod, toRod) {
        const diskSize = this.rodStacks[fromRod].pop();
        this.rodStacks[toRod].push(diskSize);
        this.moveCount++;
        this.updateDisplay();
    }

    saveScore(playerName) {
        const efficiency = Math.round((this.optimalMoves / this.moveCount) * 100);
        const score = {
            playerName,
            difficulty: this.disks,
            time: this.seconds,
            moves: this.moveCount,
            efficiency,
            date: new Date().toLocaleString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        let leaderboard = this.loadLeaderboard();
        leaderboard.push(score);
        leaderboard.sort((a, b) => {
            if (a.difficulty !== b.difficulty) return b.difficulty - a.difficulty;
            if (a.efficiency !== b.efficiency) return b.efficiency - a.efficiency;
            return a.time - b.time;
        });

        // Keep only top 10 per difficulty
        const byDifficulty = {};
        leaderboard.forEach(score => {
            if (!byDifficulty[score.difficulty]) byDifficulty[score.difficulty] = [];
            byDifficulty[score.difficulty].push(score);
        });

        leaderboard = [];
        Object.values(byDifficulty).forEach(scores => {
            leaderboard.push(...scores.slice(0, 10));
        });

        localStorage.setItem('hanoi_leaderboard_stats', JSON.stringify(leaderboard));
        this.updateLeaderboardView();
    }

    loadLeaderboard() {
        try {
            return JSON.parse(localStorage.getItem('hanoi_leaderboard_stats') || '[]');
        } catch {
            return [];
        }
    }

    updateLeaderboardView() {
        const leaderboard = this.loadLeaderboard();
        const historyList = document.getElementById('history-list');

        if (leaderboard.length === 0) {
            historyList.innerHTML = '<p style="text-align: center; color: var(--text); opacity: 0.7;">No records yet</p>';
            return;
        }

        const currentDifficulty = this.disks;
        const filteredScores = leaderboard.filter(score => score.difficulty === currentDifficulty);

        if (filteredScores.length === 0) {
            historyList.innerHTML = `<p style="text-align: center; color: var(--text); opacity: 0.7;">No ${currentDifficulty}-disk records yet</p>`;
            return;
        }

        historyList.innerHTML = `
            <table class="leaderboard-table">
                <thead>
                    <tr>
                        <th>🏅</th>
                        <th>👤</th>
                        <th>🔢</th>
                        <th>⏱️</th>
                        <th>📅</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredScores.map((score, index) => `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${score.playerName}</td>
                            <td>${score.moves}</td>
                            <td>${this.formatTime(score.time)}</td>
                            <td>${score.date}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    clearLeaderboard() {
        if (confirm('Are you sure you want to clear all leaderboard records?')) {
            localStorage.removeItem('hanoi_leaderboard_stats');
            this.updateLeaderboardView();
        }
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.hanoi-container')) {
        window.hanoiGame = new TowerOfHanoi();
    }
});