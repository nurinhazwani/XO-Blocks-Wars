
// ai.js
// Tic-Tac-Toe: Power Blocks
// AI = O (MAX), Human = X (MIN)

export const WINNING_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

export function createInitialState() {
    return {
        board: Array(9).fill(""),
        currentPlayer: "X",
        blocksUsed: {
            X: false,
            O: false
        },
        activeBlock: null,
        blockOwner: null
    };
}

export function cloneState(state) {
    return {
        board: [...state.board],
        currentPlayer: state.currentPlayer,
        blocksUsed: { ...state.blocksUsed },
        activeBlock: state.activeBlock,
        blockOwner: state.blockOwner
    };
}

// Check the winner
export function getWinner(state) {
    for (const line of WINNING_LINES) {
        const [a, b, c] = line;

        if (
            state.board[a] &&
            state.board[a] === state.board[b] &&
            state.board[b] === state.board[c]
        ) {
            return state.board[a];
        }
    }

    return null;
}

// Check terminal state
export function isTerminal(state) {
    return (
        getWinner(state) !== null ||
        state.board.every(cell => cell !== "")
    );
}

// Generate legal moves
export function getLegalMoves(state) {
    if (isTerminal(state)) return [];

    const moves = [];

    // Normal placement moves
    for (let i = 0; i < 9; i++) {
        if (
            state.board[i] === "" &&
            state.activeBlock !== i
        ) {
            moves.push({
                type: "place",
                cell: i
            });
        }
    }

    // Power Block move
    const emptyCells = state.board.filter(
        cell => cell === ""
    ).length;

    if (
        !state.blocksUsed[state.currentPlayer] &&
        state.activeBlock === null &&
        emptyCells >= 2
    ) {
        for (let i = 0; i < 9; i++) {
            if (state.board[i] === "") {
                moves.push({
                    type: "block",
                    cell: i
                });
            }
        }
    }

    return moves;
}

// Apply a move and return a new state
export function applyMove(state, move) {
    if (isTerminal(state)) {
        throw new Error("Game has already ended.");
    }

    const legalMoves = getLegalMoves(state);

    const isLegal = legalMoves.some(
        m => m.type === move.type && m.cell === move.cell
    );

    if (!isLegal) {
        throw new Error("Illegal move.");
    }

    const next = cloneState(state);
    const player = state.currentPlayer;

    if (move.type === "place") {
        next.board[move.cell] = player;

        // The opponent's normal move expires the block
        if (
            next.activeBlock !== null &&
            player !== next.blockOwner
        ) {
            next.activeBlock = null;
            next.blockOwner = null;
        }
    }

    if (move.type === "block") {
        next.activeBlock = move.cell;
        next.blockOwner = player;
        next.blocksUsed[player] = true;
    }

    next.currentPlayer = player === "X" ? "O" : "X";

    return next;
}

// Evaluation from AI (O) perspective
export function evaluateState(state) {
    const winner = getWinner(state);

    if (winner === "O") return 100;
    if (winner === "X") return -100;
    if (isTerminal(state)) return 0;

    let score = 0;

    for (const line of WINNING_LINES) {
        let oCount = 0;
        let xCount = 0;

        for (const index of line) {
            if (state.board[index] === "O") oCount++;
            if (state.board[index] === "X") xCount++;
        }

        if (oCount > 0 && xCount === 0) {
            score += [0, 1, 8, 100][oCount];
        }

        if (xCount > 0 && oCount === 0) {
            score -= [0, 1, 8, 100][xCount];
        }
    }

    return score;
}

// Plain Minimax
export function minimax(state, depth, nodes = { count: 0 }) {
    nodes.count++;

    // Terminal states must be checked first
    if (isTerminal(state)) {
        const winner = getWinner(state);

        if (winner === "O") return 100 + depth;
        if (winner === "X") return -100 - depth;

        return 0;
    }

    // Depth cutoff
    if (depth === 0) {
        return evaluateState(state);
    }

    const moves = getLegalMoves(state);

    if (state.currentPlayer === "O") {
        let bestScore = -Infinity;

        for (const move of moves) {
            const next = applyMove(state, move);

            bestScore = Math.max(
                bestScore,
                minimax(next, depth - 1, nodes)
            );
        }

        return bestScore;
    } else {
        let bestScore = Infinity;

        for (const move of moves) {
            const next = applyMove(state, move);

            bestScore = Math.min(
                bestScore,
                minimax(next, depth - 1, nodes)
            );
        }

        return bestScore;
    }
}

// Minimax with Alpha-Beta Pruning
export function alphaBeta(
    state,
    depth,
    alpha = -Infinity,
    beta = Infinity,
    nodes = { count: 0 }
) {
    nodes.count++;

    if (isTerminal(state)) {
        const winner = getWinner(state);

        if (winner === "O") return 100 + depth;
        if (winner === "X") return -100 - depth;

        return 0;
    }

    if (depth === 0) {
        return evaluateState(state);
    }

    const moves = getLegalMoves(state);

    if (state.currentPlayer === "O") {
        let bestScore = -Infinity;

        for (const move of moves) {
            const next = applyMove(state, move);

            const score = alphaBeta(
                next,
                depth - 1,
                alpha,
                beta,
                nodes
            );

            bestScore = Math.max(bestScore, score);
            alpha = Math.max(alpha, bestScore);

            // Pruning condition
            if (alpha >= beta) break;
        }

        return bestScore;

    } else {
        let bestScore = Infinity;

        for (const move of moves) {
            const next = applyMove(state, move);

            const score = alphaBeta(
                next,
                depth - 1,
                alpha,
                beta,
                nodes
            );

            bestScore = Math.min(bestScore, score);
            beta = Math.min(beta, bestScore);

            // Pruning condition
            if (alpha >= beta) break;
        }

        return bestScore;
    }
}

// Find the AI's best move
export function findBestMove(state, depth = 6) {
    const nodes = { count: 0 };
    let bestMove = null;
    let bestScore = -Infinity;
    let alpha = -Infinity;
    const beta = Infinity;

    const moves = getLegalMoves(state);

    for (const move of moves) {
        const next = applyMove(state, move);

        const score = alphaBeta(
            next,
            depth - 1,
            alpha,
            beta,
            nodes
        );

        if (score > bestScore) {
            bestScore = score;
            bestMove = move;
        }

        alpha = Math.max(alpha, bestScore);
    }

    return {
        move: bestMove,
        score: bestScore,
        nodesVisited: nodes.count
    };
}

// compare of efficiency Minimax with Alpha-Beta Pruning
export function compareAlgorithms(state, depth) {
    const minimaxNodes = { count: 0 };
    const alphaBetaNodes = { count: 0 };

    const minimaxScore = minimax(
        state,
        depth,
        minimaxNodes
    );

    const alphaBetaScore = alphaBeta(
        state,
        depth,
        -Infinity,
        Infinity,
        alphaBetaNodes
    );

    return {
        depth,
        minimaxScore,
        minimaxNodes: minimaxNodes.count,
        alphaBetaScore,
        alphaBetaNodes: alphaBetaNodes.count
    };
}
