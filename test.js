const test = require("node:test");
const assert = require("node:assert");
const a = require("./ai.js");

const state = (cells, player = "O") => ({
    ...a.createInitialState(),
    board: Array.from(cells, c => (c === "." ? "" : c)),
    currentPlayer: player
});

test("paper example: X in centre, depth 3", () => {
    const s = state("....X....");
    const best = a.findBestMove(s, 3);
    assert.deepStrictEqual(best.move, { type: "place", cell: 0 });
    assert.strictEqual(best.score, 0);
    const c = a.compareAlgorithms(s, 3);
    assert.strictEqual(c.minimaxScore, c.alphaBetaScore);
    assert.strictEqual(c.minimaxNodes, 1585);
    assert.strictEqual(c.alphaBetaNodes, 320);
});

test("illegal move: occupied cell", () => {
    assert.throws(() => a.applyMove(state("....X...."), { type: "place", cell: 4 }), /Illegal/);
});

test("illegal move: blocked cell, then block expires", () => {
    let s = a.applyMove(a.createInitialState(), { type: "block", cell: 4 });
    assert.throws(() => a.applyMove(s, { type: "place", cell: 4 }), /Illegal/);
    s = a.applyMove(s, { type: "place", cell: 0 });
    assert.strictEqual(s.activeBlock, null);
});

test("terminal state: X wins", () => {
    const s = state("XXXOO....");
    assert.strictEqual(a.getWinner(s), "X");
    assert.ok(a.isTerminal(s));
    assert.deepStrictEqual(a.getLegalMoves(s), []);
});

test("cutoff state returns evaluation", () => {
    const s = state("....X....");
    assert.strictEqual(a.evaluateState(s), -4);
    assert.strictEqual(a.minimax(s, 0), -4);
});
