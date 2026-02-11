// Board dimensions
export const BOARD_COLS = 7;
export const BOARD_ROWS = 6;
export const TOTAL_CELLS = BOARD_COLS * BOARD_ROWS; // 42

// Player colors
export const PLAYERS = {
  RED: "red",
  YELLOW: "yellow",
};

// Game states
export const GAME_STATUS = {
  PLAYING: "playing",
  WON: "won",
  DRAW: "draw",
};

// Game modes
export const GAME_MODE = {
  PVP: "pvp", // Player vs Player
  PVC: "pvc", // Player vs Computer
};

// Timer
export const TURN_TIME_SECONDS = 30;

// Helpers to convert between index and (row, col)
export const getRowCol = (index) => [
  Math.floor(index / BOARD_COLS),
  index % BOARD_COLS,
];

export const getIndex = (row, col) => row * BOARD_COLS + col;
