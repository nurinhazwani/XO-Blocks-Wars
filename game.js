
// game.js

import {
    createInitialState,
    getWinner,
    isTerminal,
    getLegalMoves,
    applyMove,
    findBestMove
} from "./ai.js";

let gameState = createInitialState();
let powerBlockMode = false;
let aiThinking = false;

const difficultySelect = document.getElementById("difficulty");

const DIFFICULTY_DEPTH = {
    easy: 1,
    medium: 3,
    hard: 6
};

let currentDifficulty = difficultySelect.value;

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const blockButton = document.getElementById("blockButton");
const restartButton = document.getElementById("restartButton");
const searchInfo = document.getElementById("searchInfo");
const moveInfo = document.getElementById("moveInfo");

// Display the board
function renderBoard() {
    boardElement.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const button = document.createElement("button");

        button.className = "cell";
        button.textContent = gameState.board[i] || "";

        button.setAttribute(
            "aria-label",
            `Cell ${i + 1}: ${gameState.board[i] || "empty"}`
        );

        if (gameState.board[i] === "X") {
            button.classList.add("x");
        }

        if (gameState.board[i] === "O") {
            button.classList.add("o");
        }

        if (gameState.activeBlock === i) {
            button.classList.add("blocked");
            button.textContent = "BLOCK";
            button.setAttribute("aria-label", `Cell ${i + 1}: blocked`);
        }

        const isUnavailable =
            gameState.board[i] !== "" ||
            gameState.activeBlock === i;

        button.disabled =
            isUnavailable ||
            gameState.currentPlayer !== "X" ||
            aiThinking;

        button.addEventListener("click", () => {
            handleHumanMove(i);
        });

        boardElement.appendChild(button);
    }

    updateControls();
}

// Update Power Block button
function updateControls() {
    const emptyCells = gameState.board.filter(
        cell => cell === ""
    ).length;

    const canUseBlock =
        !gameState.blocksUsed.X &&
        gameState.activeBlock === null &&
        emptyCells >= 2 &&
        gameState.currentPlayer === "X" &&
        !isTerminal(gameState);

    blockButton.disabled = !canUseBlock || aiThinking;

    blockButton.textContent = powerBlockMode
        ? "Cancel Power Block"
        : "Use Power Block";

    blockButton.classList.toggle(
        "selected",
        powerBlockMode
    );
}

// Display game status
function updateStatus(message = "") {
    if (message) {
        statusElement.textContent = message;
        return;
    }

    if (isTerminal(gameState)) {
        const winner = getWinner(gameState);

        if (winner === "X") {
            statusElement.textContent = "You win! Congratulations!";
        } else if (winner === "O") {
            statusElement.textContent = "AI wins! Better luck next time.";
        } else {
            statusElement.textContent = "It's a draw!";
        }

        return;
    }

    if (aiThinking) {
        statusElement.textContent = "AI is thinking...";
    } else if (gameState.currentPlayer === "X") {
        statusElement.textContent = powerBlockMode
            ? "Select an empty cell to block."
            : "Your turn (X).";
    } else {
        statusElement.textContent = "AI's turn (O).";
    }
}

// Handle human action
function handleHumanMove(cell) {
    if (
        gameState.currentPlayer !== "X" ||
        aiThinking ||
        isTerminal(gameState)
    ) {
        return;
    }

    try {
        const move = {
            type: powerBlockMode ? "block" : "place",
            cell
        };

        gameState = applyMove(gameState, move);

        powerBlockMode = false;

        renderBoard();
        updateStatus();

        if (!isTerminal(gameState)) {
            makeAIMove();
        } else {
            updateStatus();
        }

    } catch (error) {
        updateStatus(error.message);
    }
}

function getEasyMove(state) {
    const legalMoves = getLegalMoves(state);

    // Easy AI only places symbols.
    const normalMoves = legalMoves.filter(
        move => move.type === "place"
    );

    if (normalMoves.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(
        Math.random() * normalMoves.length
    );

    return normalMoves[randomIndex];
}

// AI turn
function makeAIMove() {
    if (isTerminal(gameState)) return;

    aiThinking = true;
    renderBoard();
    updateStatus();

    setTimeout(() => {
let result;

if (currentDifficulty === "easy") {

    result = {
        move: getEasyMove(gameState),
        nodesVisited: 0,
        score: 0
    };

} else {

    const depth = DIFFICULTY_DEPTH[currentDifficulty];

    result = findBestMove(
        gameState,
        depth
    );
}

        if (result.move) {
            gameState = applyMove(
                gameState,
                result.move
            );

            searchInfo.textContent =
                `Nodes visited: ${result.nodesVisited}`;

            const action = result.move.type === "block"
                ? `Power Block at cell ${result.move.cell + 1}`
                : `Placed O at cell ${result.move.cell + 1}`;

            moveInfo.textContent =
                `AI decision: ${action} | Score: ${result.score}`;
        }

        aiThinking = false;

        renderBoard();
        updateStatus();

    }, 300);
}

// Power Block button
blockButton.addEventListener("click", () => {
    if (blockButton.disabled) return;

    powerBlockMode = !powerBlockMode;

    renderBoard();
    updateStatus();
});
// Change AI difficulty
difficultySelect.addEventListener("change", () => {

    currentDifficulty = difficultySelect.value;

    gameState = createInitialState();

    powerBlockMode = false;
    aiThinking = false;

    searchInfo.textContent = "Nodes visited: 0";

    moveInfo.textContent =
        "AI decision: Waiting for game";

    renderBoard();
    updateStatus();
});

// Restart game
restartButton.addEventListener("click", () => {
    gameState = createInitialState();

    powerBlockMode = false;
    aiThinking = false;

    searchInfo.textContent = "Nodes visited: 0";
    moveInfo.textContent = "AI decision: Waiting for game";

    renderBoard();
    updateStatus();
});

// Start game
renderBoard();
updateStatus();
