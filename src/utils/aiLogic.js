import { getValidMoves, checkWin } from "../utils/boardUtils";
import { BOARD_COLS, BOARD_ROWS, PLAYERS, getIndex } from "../utils/constants";

/**
 * Heuristic evaluation function for a board state
 * Higher score is better for the AI (currentPlayer)
 */
const evaluateBoard = (board, player, opponent) => {
  let score = 0;

  // 1. Center dominance: The middle column is the most important for wins
  const centerCol = Math.floor(BOARD_COLS / 2);
  let centerCount = 0;
  for (let row = 0; row < BOARD_ROWS; row++) {
    if (board[getIndex(row, centerCol)] === player) centerCount++;
    if (board[getIndex(row, centerCol)] === opponent) centerCount--;
  }
  score += centerCount * 10;

  // 2. Score based on potential windows of 4
  const directions = [
    [0, 1],   // Horizontal
    [1, 0],   // Vertical
    [1, 1],   // Diagonal ↘
    [1, -1],  // Diagonal ↙
  ];

  for (let row = 0; row < BOARD_ROWS; row++) {
    for (let col = 0; col < BOARD_COLS; col++) {
      for (const [dr, dc] of directions) {
        let playerDiscs = 0;
        let opponentDiscs = 0;
        let emptyCells = 0;
        let validWindow = true;

        for (let i = 0; i < 4; i++) {
          const r = row + dr * i;
          const c = col + dc * i;

          if (r < 0 || r >= BOARD_ROWS || c < 0 || c >= BOARD_COLS) {
            validWindow = false;
            break;
          }

          const cell = board[getIndex(r, c)];
          if (cell === player) playerDiscs++;
          else if (cell === opponent) opponentDiscs++;
          else emptyCells++;
        }

        if (validWindow) {
          // OFFENSIVE THREATS
          if (playerDiscs === 4) score += 100000;
          else if (playerDiscs === 3 && emptyCells === 1) score += 800; // Aggressively pursue wins
          else if (playerDiscs === 2 && emptyCells === 2) score += 50;

          // DEFENSIVE BLOCKS
          if (opponentDiscs === 4) score -= 100000;
          else if (opponentDiscs === 3 && emptyCells === 1) score -= 900; // Still prioritize blocking wins if they are immediate
          else if (opponentDiscs === 2 && emptyCells === 2) score -= 40;
        }
      }
    }
  }

  return score;
};

/**
 * Helper: Simulates placing a disc and returning a new board
 */
const simulateMove = (board, col, player) => {
  const newBoard = [...board];
  for (let row = BOARD_ROWS - 1; row >= 0; row--) {
    if (newBoard[getIndex(row, col)] === null) {
      newBoard[getIndex(row, col)] = player;
      return { board: newBoard, row, col };
    }
  }
  return null;
};

/**
 * Minimax algorithm with Alpha-Beta pruning
 */
const minimax = (board, depth, alpha, beta, isMaximizing, player, opponent) => {
  const validMoves = getValidMoves(board);
  const isTerminal = validMoves.length === 0 || depth === 0;

  // Check terminal state (win/loss/draw)
  // We need to check if someone ALREADY won on the previous move
  // But for simple checking we'll just evaluate if we hit depth
  if (isTerminal) {
    // Check if game ended in win/loss
    // (In a full implementation we'd check win condition here, 
    // but evaluateBoard handles 4-in-a-row with high coefficients)
    return { score: evaluateBoard(board, player, opponent), col: null };
  }

  if (isMaximizing) {
    let maxEval = -Infinity;
    let bestCol = validMoves[0];

    for (const col of validMoves) {
      const simulation = simulateMove(board, col, player);
      if (!simulation) continue;

      // check if this move wins immediately
      if (checkWin(simulation.board, simulation.row, simulation.col, player).won) {
        return { score: 100000 + depth, col: col }; // Favor faster wins
      }

      const evalScore = minimax(simulation.board, depth - 1, alpha, beta, false, player, opponent).score;

      if (evalScore > maxEval) {
        maxEval = evalScore;
        bestCol = col;
      }
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break;
    }
    return { score: maxEval, col: bestCol };

  } else {
    let minEval = Infinity;
    let bestCol = validMoves[0];

    for (const col of validMoves) {
      const simulation = simulateMove(board, col, opponent);
      if (!simulation) continue;

      // check if opponent wins immediately
      if (checkWin(simulation.board, simulation.row, simulation.col, opponent).won) {
        return { score: -100000 - depth, col: col }; // Avoid faster losses
      }

      const evalScore = minimax(simulation.board, depth - 1, alpha, beta, true, player, opponent).score;

      if (evalScore < minEval) {
        minEval = evalScore;
        bestCol = col;
      }
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break;
    }
    return { score: minEval, col: bestCol };
  }
};

/**
 * Main AI decision function
 */
export const getAIMove = (board, aiPlayer, opponent) => {
  const validMoves = getValidMoves(board);
  if (validMoves.length === 0) return -1;

  // 45% chance to make a random move (makes AI more beatable)
  if (Math.random() < 0.45) {
    return validMoves[Math.floor(Math.random() * validMoves.length)];
  }

  // Use Minimax with depth 2 (easier, more beatable but still strategic)
  const result = minimax(board, 2, -Infinity, Infinity, true, aiPlayer, opponent);

  return result.col !== null ? result.col : validMoves[Math.floor(Math.random() * validMoves.length)];
};
