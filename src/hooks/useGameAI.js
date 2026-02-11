import { useState, useRef, useCallback } from "react";
import { getAIMove } from "../utils/aiLogic";
import { PLAYERS } from "../utils/constants";

/**
 * Hook to manage AI opponent moves
 * Handles thinking delay and move selection
 */
export const useGameAI = (isAITurn, gameMode) => {
  const [aiThinking, setAiThinking] = useState(false);
  const timeoutRef = useRef(null);

  /**
   * Get AI's next move
   * @param {array} board - current board state
   * @param {string} aiPlayer - 'red' or 'yellow'
   * @returns {number} column index (0-6)
   */
  const selectMove = useCallback((board, aiPlayer) => {
    const opponent = aiPlayer === PLAYERS.RED ? PLAYERS.YELLOW : PLAYERS.RED;
    return getAIMove(board, aiPlayer, opponent);
  }, []);

  /**
   * Make AI move with delay (for better UX)
   * @param {array} board - current board state
   * @param {string} aiPlayer - 'red' or 'yellow'
   * @param {function} onMove - callback with column index
   */
  const makeMove = useCallback(
    (board, aiPlayer, onMove) => {
      if (!isAITurn || gameMode !== "pvc" || aiThinking) return;

      setAiThinking(true);

      // Delay AI move by 500-1200ms for natural feel
      const delay = Math.random() * 700 + 500;
      timeoutRef.current = setTimeout(() => {
        const col = selectMove(board, aiPlayer);
        if (col !== -1) {
          onMove(col);
        }
        setAiThinking(false);
      }, delay);
    },
    [isAITurn, gameMode, aiThinking, selectMove],
  );

  /**
   * Cancel pending AI move
   */
  const cancelMove = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setAiThinking(false);
  }, []);

  return {
    aiThinking,
    makeMove,
    cancelMove,
    selectMove,
  };
};
