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
├── test.js
└── README.md
```

- `index.html` – Main game interface.
- `style.css` – Game layout and styling.
- `game.js` – Game controls, player interactions and AI gameplay.
- `ai.js` – Game logic, Minimax algorithm and Alpha-Beta Pruning.
- `test.js` – Contains test cases to verify game logic and AI functionality.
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

### 9. Worked Search Trace

This section demonstrates how the AI evaluates possible moves using Minimax and Alpha-Beta Pruning.

**Initial Game State**

- AI: O (MAX)
- Human: X (MIN)
- Current player: O
- Existing X symbol: Cell 5
- Search depth: 3
- Both Power Blocks are unused.

**Possible Actions**

The AI can perform two types of actions:

- Place: Put O in an empty cell.
- Block: Block an empty cell using Power Block.

#### 9.1 Minimax Search Tree

The Minimax algorithm evaluates possible game states by considering the best decisions for both players.

- MAX selects the highest score.
- MIN selects the lowest score.
- Leaf nodes contain evaluation scores.

**Minimax Calculation**

**Step 1: Evaluate the Leaf Nodes**

The AI evaluates possible game outcomes using the evaluation function implemented in `ai.js`. Each leaf node is assigned a score based on the resulting game state.

**Step 2: MIN Selects the Lowest Score**

The human player (X) acts as MIN and selects the lowest score from the available responses.

Examples:

- Place O at Cell 1: MIN selects 0.
- Place O at Cell 2: MIN selects -1.
- Block Cell 1: MIN selects -3.

**Step 3: MAX Selects the Highest Score**

The AI (O) acts as MAX and compares the scores returned by the MIN nodes.

The root values are:

| AI Action           | MIN Score |
| ------------------- | --------: |
| Place O at Cell 1   |         0 |
| Place O at Cell 2   |        -1 |
| Place O at Cell 3   |         0 |
| Place O at Cell 4   |        -1 |
| Place O at Cell 6   |        -1 |
| Place O at Cell 7   |         0 |
| Place O at Cell 8   |        -1 |
| Place O at Cell 9   |         0 |
| Legal Block Actions |        -3 |

MAX selects the highest score:

MAX = max (0, -1, 0, -1, -1, 0, -1, 0, -3)

**Best Move: Place O at Cell 1 (Score = 0).**

Cell 1 is selected because it is the first move among the actions with the highest score.

**Evaluation Function**

| Condition         | Score |
| ----------------- | ----: |
| O wins            |  +100 |
| X wins            |  -100 |
| O has 2 in a line |    +8 |
| X has 2 in a line |    -8 |
| O has 1 in a line |    +1 |
| X has 1 in a line |    -1 |
| Draw              |     0 |

#### 9.2 Alpha-Beta Pruning Search Tree

Alpha (α) represents the best score for MAX, while Beta (β) represents the best score for MIN.

When α ≥ β, the remaining branches are pruned because they cannot affect the final decision.

**Alpha-Beta Pruning Calculation**

**Step 1: Evaluate the First Branch**

The AI evaluates Place O at Cell 1.

- MIN returns a score of 0.
- MAX updates α = 0.

**Step 2: Evaluate the Second Branch**

The AI evaluates Place O at Cell 2.

- X places at Cell 1.
- The resulting score is -1.
- MIN updates β = -1.

**Step 3: Apply the Pruning Condition**

The algorithm checks the pruning condition:

α ≥ β

0 ≥ -1

Since α is greater than β, the remaining branches under this MIN node are pruned because they cannot affect MAX's final decision.

**Step 4: Select the Best Move**

After evaluating the necessary branches, MAX retains the best move found so far: Place O at Cell 1 with a score of 0.

#### 9.3 Comparison Results

Both Minimax and Alpha-Beta Pruning use the same initial game state and search depth of 3.

| Algorithm          | Search Depth | Score | Nodes Visited |
| ------------------ | -----------: | ----: | ------------: |
| Minimax            |            3 |     0 |          1585 |
| Alpha-Beta Pruning |            3 |     0 |           320 |

**Analysis**

Both algorithms produce the same evaluation score of 0. However, Minimax visits 1,585 nodes, while Alpha-Beta Pruning visits only 320 nodes.

Alpha-Beta Pruning visits 1,265 fewer nodes, reducing the number of visited nodes by approximately 79.8%.

Therefore, Alpha-Beta Pruning is more efficient because it skips unnecessary branches while maintaining the same evaluation result.

#### 9.4 Final Decision

The AI selects the action with the highest evaluation score. Both Minimax and Alpha-Beta Pruning produce the same decision when using the same search depth and move ordering.

For this search trace, the best move is **Place O at Cell 1 (Score = 0)**.

However, Alpha-Beta Pruning reduces the number of nodes explored by skipping unnecessary branches.
