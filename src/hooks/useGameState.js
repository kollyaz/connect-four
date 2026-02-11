import { useState, useCallback } from "react";
import {
  createEmptyBoard,
  placeDisc,
  checkWin,
  checkDraw,
} from "../utils/boardUtils";
import { PLAYERS, GAME_STATUS, GAME_MODE } from "../utils/constants";

export const useGameState = (gameMode = GAME_MODE.PVP) => {
  const [board, setBoard] = useState(createEmptyBoard());
  const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.RED);
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.PLAYING);
  const [winner, setWinner] = useState(null);
  const [winningCells, setWinningCells] = useState([]);
  const [redScore, setRedScore] = useState(0);
  const [yellowScore, setYellowScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [moveHistory, setMoveHistory] = useState([]);
  const [startingPlayer, setStartingPlayer] = useState(PLAYERS.RED);

  /**
   * Place a disc in the specified column
   * Returns { success: boolean, hasWon: boolean }
   */
  const placeMove = useCallback((colIdx) => {
    if (gameStatus !== GAME_STATUS.PLAYING || isPaused) {
      return { success: false, hasWon: false };
    }

    const result = placeDisc(board, colIdx, currentPlayer);
    if (!result) return { success: false, hasWon: false };

    const { newBoard, rowIdx } = result;
    setBoard(newBoard);
    setMoveHistory((prev) => [...prev, colIdx]);

    // Check win
    const winResult = checkWin(newBoard, rowIdx, colIdx, currentPlayer);
    if (winResult.won) {
      setGameStatus(GAME_STATUS.WON);
      setWinner(currentPlayer);
      setWinningCells(winResult.winningCells);
      if (currentPlayer === PLAYERS.RED) {
        setRedScore((s) => s + 1);
      } else {
        setYellowScore((s) => s + 1);
      }
      return { success: true, hasWon: true };
    }

    // Check draw
    if (checkDraw(newBoard)) {
      setGameStatus(GAME_STATUS.DRAW);
      return { success: true, hasWon: false };
    }

    // Switch player
    setCurrentPlayer((prev) =>
      prev === PLAYERS.RED ? PLAYERS.YELLOW : PLAYERS.RED,
    );
    return { success: true, hasWon: false };
  }, [board, currentPlayer, gameStatus, isPaused]);


  /**
   * Reset board for new game (keeps scores)
   */
  const resetBoard = useCallback(() => {
    setBoard(createEmptyBoard());
    setGameStatus(GAME_STATUS.PLAYING);
    setWinner(null);
    setWinningCells([]);
    setMoveHistory([]);

    // Alternate starting player
    const nextStarter = startingPlayer === PLAYERS.RED ? PLAYERS.YELLOW : PLAYERS.RED;
    setStartingPlayer(nextStarter);
    setCurrentPlayer(nextStarter);
  }, [startingPlayer]);

  /**
   * Reset everything including scores
   */
  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setGameStatus(GAME_STATUS.PLAYING);
    setWinner(null);
    setWinningCells([]);
    setMoveHistory([]);
    setRedScore(0);
    setYellowScore(0);
    setStartingPlayer(PLAYERS.RED);
    setCurrentPlayer(PLAYERS.RED);
  }, []);

  /**
   * Handle opponent timeout (winner is other player)
   */
  const handleTimeout = useCallback(() => {
    const winnerPlayer =
      currentPlayer === PLAYERS.RED ? PLAYERS.YELLOW : PLAYERS.RED;
    setGameStatus(GAME_STATUS.WON);
    setWinner(winnerPlayer);

    if (winnerPlayer === PLAYERS.RED) {
      setRedScore((s) => s + 1);
    } else {
      setYellowScore((s) => s + 1);
    }
  }, [currentPlayer]);

  /**
   * Pause/unpause game (works even when game is over to access menu)
   */
  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  return {
    board,
    currentPlayer,
    gameStatus,
    winner,
    winningCells,
    redScore,
    yellowScore,
    isPaused,

    // Methods
    placeMove,
    resetBoard,
    resetGame,
    handleTimeout,
    togglePause,
  };
};
