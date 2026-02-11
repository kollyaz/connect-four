import { GAME_STATUS } from "../utils/constants";

export default function PlayerIndicator({
  currentPlayer,
  timeLeft,
  isPaused,
  gameStatus,
  winner,
  onPlayAgain,
  isCPU,
}) {
  const getPlayer2Name = () => (isCPU ? "CPU" : "Player 2");

  const getTurnText = () => {
    if (gameStatus === GAME_STATUS.WON) {
      return winner === "red" ? "Player 1" : getPlayer2Name();
    }
    if (gameStatus === GAME_STATUS.DRAW) return "Draw";
    return currentPlayer === "red" ? "Player 1's Turn" : `${getPlayer2Name()}'s Turn`;
  };

  const isGameOver = gameStatus === GAME_STATUS.WON || gameStatus === GAME_STATUS.DRAW;

  const fillColor = isGameOver
    ? gameStatus === GAME_STATUS.WON ? "#FFFFFF" : "#5C2DD5"
    : currentPlayer === "red" ? "#FD6687" : "#FFCE67";

  const textColor = currentPlayer === "yellow" || isGameOver ? "text-black" : "text-white";
  const timerClass = timeLeft <= 5 ? "animate-pulse" : "";

  return (
    <div
      className={`flex flex-col items-center justify-center absolute left-1/2 -translate-x-1/2 z-10 transition-all duration-500 ${isGameOver
          ? "w-[260px] h-[130px] md:w-[190px] md:h-[130px] top-[92%]"
          : "w-[160px] h-[165px] md:w-[130px] md:h-[130px] top-[90%] mt-0"
        }`}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* SVG Background Shape */}
        {!isGameOver && (
          <svg
            width="130"
            height="130"
            viewBox="0 0 190 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full drop-shadow-[0_10px_0_#000000]"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M95 0L177 35C184 38 190 45 190 55V130C190 146.569 176.569 160 160 160H30C13.4315 160 0 146.569 0 130V55C0 45 6 38 13 35L95 0Z"
              fill={fillColor}
              stroke="black"
              strokeWidth="3"
            />
          </svg>
        )}

        {/* Game Over Background */}
        {isGameOver && (
          <div
            className={`absolute inset-0 w-full h-[140px] rounded-[20px] border-[3px] border-black shadow-3d ${gameStatus === GAME_STATUS.WON ? "bg-white" : "bg-dark-purple"
              }`}
          />
        )}

        {/* Content */}
        <div className={`relative z-20 flex flex-col items-center transition-all duration-500 ${!isGameOver ? "pt-2" : "pt-0"}`}>
          <div className={`text-xs font-bold uppercase tracking-wide mb-1 ${!isGameOver ? textColor : "text-black"}`}>
            {getTurnText()}
          </div>

          {gameStatus === GAME_STATUS.PLAYING ? (
            <div className={`flex flex-col items-center ${textColor}`}>
              <span className={`text-[40px] font-bold leading-none ${timerClass}`}>
                {timeLeft}s
              </span>
              {isPaused && (
                <span className="text-[10px] font-bold uppercase text-white/80 tracking-wide mt-1">
                  PAUSED
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center animate-[fadeIn_0.5s_ease-out]">
              <span className="text-[40px] font-bold leading-none uppercase text-black">
                Wins
              </span>
              <button
                className="bg-dark-purple text-white py-2 px-6 rounded-[20px] font-bold uppercase text-sm cursor-pointer border-none mt-2 shadow-3d-small transition-all active:translate-y-[2px] active:shadow-none hover:bg-red"
                onClick={onPlayAgain}
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
