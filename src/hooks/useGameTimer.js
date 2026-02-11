import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { TURN_TIME_SECONDS } from "../utils/constants";

export const useGameTimer = (onTimeout, isActive = true, isPaused = false) => {
  const [timeLeft, setTimeLeft] = useState(TURN_TIME_SECONDS);
  const intervalRef = useRef(null);
  const hasCalledTimeoutRef = useRef(false);

  /**
   * Stop the timer
   */
  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  /**
   * Reset timer to full time
   */
  const resetTimer = useCallback(() => {
    setTimeLeft(TURN_TIME_SECONDS);
    hasCalledTimeoutRef.current = false;
  }, []);

  /**
   * Start the timer countdown
   */
  useEffect(() => {
    if (!isActive || isPaused || timeLeft === 0) {
      stopTimer();
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => stopTimer();
  }, [isActive, isPaused, timeLeft, stopTimer]);

  /**
   * Handle timeout effect
   */
  useEffect(() => {
    if (timeLeft === 0 && isActive && !isPaused && !hasCalledTimeoutRef.current) {
      hasCalledTimeoutRef.current = true;
      if (onTimeout) {
        onTimeout();
      }
    }
  }, [timeLeft, isActive, isPaused, onTimeout]);

  return useMemo(
    () => ({
      timeLeft,
      resetTimer,
      stopTimer,
    }),
    [timeLeft, resetTimer, stopTimer],
  );
};
