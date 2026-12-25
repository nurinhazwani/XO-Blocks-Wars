# XO-Blocks-Wars
# Tic-Tac-Toe: Power Blocks

## Game Description
Tic-Tac-Toe: Power Blocks is a two-player strategy game inspired by traditional Tic-Tac-Toe. It introduces a special Power Block ability that allows players to temporarily block an empty cell to restrict their opponent's available moves.

## Game Rules
1. The game uses a 3×3 grid.
2. Player X plays against Player O (AI).
3. Players take turns performing one action:
   - Place their symbol in an empty cell.
   - Activate their Power Block on an empty cell.
4. Each player can activate Power Block only once per game.
5. Activating Power Block consumes the player's turn.
6. A blocked cell cannot be occupied by either player.
7. The block expires after the opponent completes their next normal move.
8. Only one Power Block can be active at a time.
9. Power Block cannot be activated when fewer than two empty cells remain.

## Winning Conditions
- A player wins by forming three matching symbols horizontally, vertically or diagonally.
- The game ends in a draw if all cells are occupied without a winner.

## AI Algorithm
The game uses Minimax with Alpha-Beta Pruning to determine the AI's best move. The AI evaluates possible game states and selects the move that maximises its chances of winning while considering the opponent's best responses.

## Special Mechanic
The Power Block introduces an additional strategic decision because players must decide whether to place a symbol or temporarily restrict their opponent's movement.
