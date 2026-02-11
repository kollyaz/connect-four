import { useState } from "react";
import Cell from "./Cell";
import { BOARD_COLS, BOARD_ROWS, getIndex } from "../../utils/constants";
import { canPlaceDisc } from "../../utils/boardUtils";

export default function Board({ board, gameStatus, winningCells = [], onPlace, isDisabled: isTurnDisabled, currentPlayer }) {
  const isGameActive = gameStatus === "playing" && !isTurnDisabled;
  const [hoveredCol, setHoveredCol] = useState(null);

  const handleMouseEnter = (colIdx) => {
    if (isGameActive) {
      setHoveredCol(colIdx);
    }
  };

  const handleMouseLeave = () => {
    setHoveredCol(null);
  };

  return (
    <div className="relative w-full max-w-[450px] z-[2]">
      {/* Player Turn Indicator Arrow */}
      {/* Positioned absolutely relative to the board container */}
      <div
        className="hidden md:block absolute -top-8 md:-top-7 sm:-top-6 left-0 w-full px-3 md:px-2 sm:px-2 pointer-events-none"
        aria-hidden="true"
      >
        <div className="grid grid-cols-7 gap-2 md:gap-1.5 sm:gap-1 w-full">
          {Array.from({ length: BOARD_COLS }).map((_, colIdx) => (
            <div key={`arrow-${colIdx}`} className="flex justify-center items-end h-8">
              <svg
                width="38"
                height="36"
                viewBox="0 0 38 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`transition-opacity duration-200 transform scale-75 origin-bottom ${hoveredCol === colIdx && isGameActive ? "opacity-100" : "opacity-0"}`}
              >
                <g filter={`url(#filter0_d_arrow_${colIdx})`}>
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M3 14.1144C3 16.0081 3.89401 17.7907 5.41176 18.9232L15.3467 26.3365C17.4663 27.9181 20.3715 27.9254 22.499 26.3544L32.5641 18.9223C34.096 17.7911 35 15.9999 35 14.0956V9C35 5.68629 32.3137 3 29 3H9C5.68629 3 3 5.68629 3 9V14.1144Z"
                    fill={currentPlayer === "red" ? "#FD6687" : "#FFCE67"}
                  />
                  <path
                    d="M14.4492 27.5391C17.0986 29.516 20.7303 29.5249 23.3896 27.5615L33.4551 20.1289C35.3699 18.7149 36.5 16.476 36.5 14.0957V9C36.5 4.85787 33.1421 1.5 29 1.5H9C4.85786 1.5 1.5 4.85787 1.5 9V14.1143C1.5 16.4813 2.6176 18.7093 4.51465 20.125L14.4492 27.5391Z"
                    stroke="black"
                    strokeWidth="3"
                  />
                </g>
                <defs>
                  <filter id={`filter0_d_arrow_${colIdx}`} x="0" y="0" width="38" height="35.5277" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="5" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
                  </filter>
                </defs>
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`grid grid-cols-7 gap-2 md:gap-1.5 sm:gap-1 p-3 pb-10 md:p-2 md:pb-8 sm:p-2 sm:pb-6 bg-white rounded-[40px] md:rounded-[30px] sm:rounded-[20px] shadow-3d border-[3px] border-black w-full relative`}
        onMouseLeave={handleMouseLeave}
      >
        {/* Interactive Overlay Layer */}
        <div
          className="absolute inset-0 z-20 flex px-3 pb-10 md:px-2 md:pb-8 sm:px-2 sm:pb-6"
          aria-hidden="true"
        >
          {Array.from({ length: BOARD_COLS }).map((_, colIdx) => (
            <div
              key={`col-overlay-${colIdx}`}
              className="flex-1 h-full cursor-pointer hover:bg-white/5 active:bg-white/10 transition-colors rounded-lg"
              onMouseEnter={() => handleMouseEnter(colIdx)}
              onClick={() => onPlace(colIdx)}
              title={`Place disc in column ${colIdx + 1}`}
            />
          ))}
        </div>

        {Array.from({ length: BOARD_ROWS }).map((_, rowIdx) =>
          Array.from({ length: BOARD_COLS }).map((_, colIdx) => {
            const index = getIndex(rowIdx, colIdx);
            const cellValue = board[index];
            const canPlace = canPlaceDisc(board, colIdx);
            const isDisabled = !isGameActive || !canPlace;
            const isWinningCell = winningCells.includes(index);

            return (
              <Cell
                key={index}
                player={cellValue}
                colIdx={colIdx}
                onPlace={onPlace}
                isDisabled={isDisabled}
                isWinningCell={isWinningCell}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}
