import {
  BOARD_COLS,
  BOARD_ROWS,
  TOTAL_CELLS,
  getRowCol,
  getIndex,
} from "./constants";

/**
 * Create an empty board (array of nulls)
 */
export const createEmptyBoard = () => Array(TOTAL_CELLS).fill(null);

/**
 * Get the row index where a disc would land in a column (0-5)
 * Returns -1 if column is full
 */
export const getColumnHeight = (board, colIdx) => {
  // Start from bottom (row 5) and go up to find first empty cell
  for (let row = BOARD_ROWS - 1; row >= 0; row--) {
    if (board[getIndex(row, colIdx)] === null) {
      return row;
    }
  }
  return -1; // Column is full
};

/**
 * Check if a move is valid (column exists and has space)
 */
export const canPlaceDisc = (board, colIdx) => {
  if (colIdx < 0 || colIdx >= BOARD_COLS) return false;
  return getColumnHeight(board, colIdx) !== -1;
};

/**
 * Place a disc in a column and return new board state
 * Returns null if move is invalid
 */
export const placeDisc = (board, colIdx, player) => {
  const rowIdx = getColumnHeight(board, colIdx);
  if (rowIdx === -1) return null; // Invalid move

  const newBoard = [...board];
  newBoard[getIndex(rowIdx, colIdx)] = player;
  return { newBoard, rowIdx, colIdx };
};

/**
 * Get consecutive discs in one direction from a position
 * Returns array of cell indices
 */
const getCellsInDirection = (board, rowIdx, colIdx, player, dRow, dCol) => {
  const cells = [];
  let row = rowIdx + dRow;
  let col = colIdx + dCol;

  while (
    row >= 0 &&
    row < BOARD_ROWS &&
    col >= 0 &&
    col < BOARD_COLS &&
    board[getIndex(row, col)] === player
  ) {
    cells.push(getIndex(row, col));
    row += dRow;
    col += dCol;
  }

  return cells;
};

/**
 * Check if placing a disc at (rowIdx, colIdx) creates a win
 * Returns { won: boolean, winningCells: number[] }
 */
export const checkWin = (board, rowIdx, colIdx, player) => {
  // Directions: right, down, down-right, down-left
  const directions = [
    [0, 1], // Horizontal (→)
    [1, 0], // Vertical (↓)
    [1, 1], // Diagonal ↘
    [1, -1], // Diagonal ↙
  ];

  const placedIndex = getIndex(rowIdx, colIdx);

  for (const [dRow, dCol] of directions) {
    const leftCells = getCellsInDirection(board, rowIdx, colIdx, player, -dRow, -dCol);
    const rightCells = getCellsInDirection(board, rowIdx, colIdx, player, dRow, dCol);
    const total = leftCells.length + rightCells.length + 1; // +1 for the placed disc

    if (total >= 4) {
      // Return all winning cells
      const winningCells = [...leftCells, placedIndex, ...rightCells];
      return { won: true, winningCells };
    }
  }

  return { won: false, winningCells: [] };
};

/**
 * Check if the board is full (draw condition)
 */
export const checkDraw = (board) => {
  return board.every((cell) => cell !== null);
};

/**
 * Check if any valid moves remain
 */
export const hasValidMoves = (board) => {
  for (let col = 0; col < BOARD_COLS; col++) {
    if (canPlaceDisc(board, col)) return true;
  }
  return false;
};

/**
 * Get all valid column indices
 */
export const getValidMoves = (board) => {
  const moves = [];
  for (let col = 0; col < BOARD_COLS; col++) {
    if (canPlaceDisc(board, col)) moves.push(col);
  }
  return moves;
};
