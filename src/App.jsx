import { useState, useEffect, useCallback } from "react";
import { useGameState } from "./hooks/useGameState";
import { useGameTimer } from "./hooks/useGameTimer";
import { useGameAI } from "./hooks/useGameAI";
import MainMenu from "./components/MainMenu";
import RulesScreen from "./components/RulesScreen";
import GameScreen from "./components/GameScreen";
import { GAME_MODE, GAME_STATUS, PLAYERS } from "./utils/constants";

function App() {
  const [screen, setScreen] = useState("mainMenu");
  const [gameMode, setGameMode] = useState(GAME_MODE.PVP);

  const gameState = useGameState(gameMode);
  const timer = useGameTimer(
    gameState.handleTimeout,
    gameState.gameStatus === GAME_STATUS.PLAYING && screen === "gameBoard",
    gameState.isPaused,
  );
  const ai = useGameAI(
    gameMode === GAME_MODE.PVC &&
    gameState.gameStatus === GAME_STATUS.PLAYING &&
    gameState.currentPlayer === PLAYERS.YELLOW,
    gameMode,
  );

  // --- Handlers ---

  const handlePlaceDisc = useCallback(
    (colIdx) => {
      const result = gameState.placeMove(colIdx);
      if (result.success) timer.resetTimer();
    },
    [gameState, timer.resetTimer],
  );

  const handlePlayAgain = useCallback(() => {
    gameState.resetBoard();
    timer.resetTimer();
  }, [gameState, timer.resetTimer]);

  const handleRestart = useCallback(() => {
    gameState.resetGame();
    timer.resetTimer();
  }, [gameState, timer.resetTimer]);

  const startGame = (mode) => {
    setGameMode(mode);
    gameState.resetGame();
    timer.resetTimer();
    setScreen("gameBoard");
  };

  const handleTogglePause = () => gameState.togglePause();

  const handleQuitGame = () => {
    gameState.togglePause();
    setScreen("mainMenu");
  };

  // --- Effects ---

  useEffect(() => {
    timer.resetTimer();
  }, [gameState.currentPlayer, timer.resetTimer]);

  useEffect(() => {
    if (gameState.gameStatus !== GAME_STATUS.PLAYING) {
      timer.stopTimer();
    }
  }, [gameState.gameStatus, timer.stopTimer]);

  useEffect(() => {
    if (ai.aiThinking) return;
    if (
      gameMode === GAME_MODE.PVC &&
      gameState.gameStatus === GAME_STATUS.PLAYING &&
      gameState.currentPlayer === PLAYERS.YELLOW
    ) {
      ai.makeMove(gameState.board, PLAYERS.YELLOW, handlePlaceDisc);
    }
  }, [
    gameState.currentPlayer,
    gameState.gameStatus,
    gameState.board,
    gameMode,
    ai,
    handlePlaceDisc,
  ]);

  // --- Routing ---

  if (screen === "mainMenu") {
    return (
      <MainMenu
        onPlayVsPlayer={() => startGame(GAME_MODE.PVP)}
        onPlayVsCPU={() => startGame(GAME_MODE.PVC)}
        onRules={() => setScreen("rules")}
      />
    );
  }

  if (screen === "rules") {
    return <RulesScreen onClose={() => setScreen("mainMenu")} />;
  }

  const isBoardDisabled =
    gameMode === GAME_MODE.PVC &&
    gameState.gameStatus === GAME_STATUS.PLAYING &&
    (gameState.currentPlayer === PLAYERS.YELLOW || ai.aiThinking);

  return (
    <GameScreen
      gameState={gameState}
      timer={timer}
      gameMode={gameMode}
      isBoardDisabled={isBoardDisabled}
      onPlaceDisc={handlePlaceDisc}
      onMenu={handleTogglePause}
      onRestart={handleRestart}
      onPlayAgain={handlePlayAgain}
      onQuit={handleQuitGame}
    />
  );
}

export default App;
