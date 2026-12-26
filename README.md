# XO: Blocks Wars
## Tic-Tac-Toe: Power Blocks

### 1. Game Description

Tic-Tac-Toe: Power Blocks is a strategy game based on the traditional Tic-Tac-Toe game. In this version, the player competes against an AI opponent and can use a special ability called Power Block to temporarily restrict the opponent's available moves.

The game uses the Minimax algorithm with Alpha-Beta Pruning to help the AI make decisions.

### 2. Game Rules

1. The game uses a 3×3 grid.
2. Player X represents the human player, while Player O represents the AI.
3. Players take turns performing one action:
   - Place their symbol in an empty cell.
   - Activate their Power Block on an empty cell.
4. Each player can activate Power Block only once per game.
5. Activating Power Block consumes the player's turn.
6. A blocked cell cannot be occupied by either player while the block is active.
7. The block expires after the opponent completes their next normal move.
8. Only one Power Block can be active at a time.
9. Power Block cannot be activated when fewer than two empty cells remain.

### 3. Winning Conditions

- A player wins by forming three matching symbols horizontally, vertically or diagonally.
- The game ends in a draw if there are no more available moves and neither player has won.

### 4. Power Block Mechanics

Power Block is a special ability that allows a player to temporarily block an empty cell on the board.

This ability introduces an additional strategic element because players must decide whether to place their symbol or use the Power Block to restrict the opponent's movement.

Each player can only use this ability once during the game, so it should be used carefully.

### 5. AI Algorithm

The game implements the Minimax algorithm and Alpha-Beta Pruning to support the AI decision-making process.

**Minimax Algorithm**

Minimax evaluates possible game states by considering the best possible moves for both players. The AI attempts to maximise its score, while assuming the human player will try to minimise it.

**Alpha-Beta Pruning**

Alpha-Beta Pruning improves the Minimax search process by skipping branches that cannot affect the final decision. This reduces the number of nodes that need to be explored.

**Difficulty Levels**

The game provides three difficulty levels:

- **Easy:** The AI selects a random legal move.
- **Medium:** The AI uses Alpha-Beta Pruning with a search depth of 3.
- **Hard:** The AI uses Alpha-Beta Pruning with a search depth of 6.

The game also displays search information, including the number of nodes visited and the AI's decision.

### 6. Project Files

The project contains the following main files:

```text
XO-Blocks-Wars/
│
├── index.html
├── style.css
├── game.js
├── ai.js
└── README.md
```

- `index.html` – Main game interface.
- `style.css` – Game layout and styling.
- `game.js` – Game controls, player interactions and AI gameplay.
- `ai.js` – Game logic, Minimax algorithm and Alpha-Beta Pruning.
- `README.md` – Project description and instructions.

### 7. How to Run the Game Offline

**Requirements:**
- A web browser.
- Python installed on your computer.

**Steps:**

1. Download or extract the project folder.
2. Open the project folder in Visual Studio Code or Command Prompt.
3. Open the terminal in the project folder.
4. Run the following command:

```bash
python -m http.server 8000
```

5. Open your web browser.
6. Visit:

```text
http://localhost:8000
```

7. The game interface will appear and you can start playing.

**Note:** Run the game using a local server because the project uses JavaScript modules. Opening `index.html` directly using `file://` may prevent the modules from loading correctly.

### 8. Additional Documentation

For further technical details, refer to `Documentation.pdf`, which contains:

- Minimax vs Alpha-Beta Comparison.
- Worked Search Trace.
- Testing Results.
- Team Contributions.
- Verification Steps.

