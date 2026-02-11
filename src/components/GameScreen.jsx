import GameHeader from "./GameHeader";
import Board from "./Board/Board";
import ScoreBoard from "./ScoreBoard";
import PlayerIndicator from "./PlayerIndicator";
import PauseMenu from "./PauseMenu";
import { GAME_MODE, GAME_STATUS } from "../utils/constants";

export default function GameScreen({
    gameState,
    timer,
    gameMode,
    isBoardDisabled,
    onPlaceDisc,
    onMenu,
    onRestart,
    onPlayAgain,
    onQuit,
}) {
    const bottomBarColor =
        gameState.gameStatus === GAME_STATUS.WON
            ? gameState.winner === "red"
                ? "bg-red"
                : "bg-yellow"
            : "bg-dark-purple";

    return (
        <div className="flex justify-center items-start h-screen w-[350px] md:w-full bg-dark-purple/5">
            <main className="flex flex-col items-center w-full max-w-[450px] lg:max-w-full pb-0 pt-5 md:pt-0 animate-[slideUp_0.4s_ease-out] lg:pb-2">
                <div className="w-full flex justify-center">
                    <GameHeader onMenu={onMenu} onRestart={onRestart} />
                </div>

                <div className="flex flex-col items-center w-full gap-8 md:gap-5 lg:mt-3 lg:grid lg:grid-cols-[140px_600px_140px] lg:gap-5 lg:items-center lg:justify-center xl:grid-cols-[142px_450px_142px] xl:gap-8">
                    <ScoreBoard
                        redScore={gameState.redScore}
                        yellowScore={gameState.yellowScore}
                        isCPU={gameMode === GAME_MODE.PVC}
                    />

                    <div className="flex flex-col items-center w-full relative lg:order-2">
                        <Board
                            board={gameState.board}
                            gameStatus={gameState.gameStatus}
                            winningCells={gameState.winningCells}
                            onPlace={onPlaceDisc}
                            isDisabled={isBoardDisabled}
                            currentPlayer={gameState.currentPlayer}
                        />
                        <PlayerIndicator
                            currentPlayer={gameState.currentPlayer}
                            timeLeft={timer.timeLeft}
                            isPaused={gameState.isPaused}
                            gameStatus={gameState.gameStatus}
                            winner={gameState.winner}
                            onPlayAgain={onPlayAgain}
                            isCPU={gameMode === GAME_MODE.PVC}
                        />
                    </div>
                </div>

                {/* Bottom colored bar */}
                <div
                    className={`fixed bottom-0 left-0 right-0 h-[410px] md:h-[200px] rounded-t-[60px] translate-y-[60px] transition-colors duration-300 pointer-events-none z-0 ${bottomBarColor}`}
                />

                {/* Pause Menu Overlay */}
                {gameState.isPaused && (
                    <PauseMenu
                        onContinue={onMenu}
                        onRestart={onRestart}
                        onQuit={onQuit}
                    />
                )}
            </main>
        </div>
    );
}
