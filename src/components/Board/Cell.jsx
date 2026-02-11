export default function Cell({ player, colIdx, onPlace, onMouseEnter, isDisabled, isWinningCell = false }) {
  // Base classes for the cell container (the "hole")
  const baseClasses =
    "aspect-square min-w-0 bg-dark-purple rounded-full cursor-pointer flex items-center justify-center transition-all duration-200 p-0 flex-1 relative overflow-hidden border-[2px] border-black";

  // Hover & Disabled states
  const interactClasses = isDisabled
    ? "cursor-not-allowed"
    : "hover:bg-purple/80";

  return (
    <button
      className={`${baseClasses} ${interactClasses}`}
      onClick={() => onPlace(colIdx)}
      onMouseEnter={() => onMouseEnter && onMouseEnter(colIdx)}
      disabled={isDisabled}
      aria-label={`Column ${colIdx + 1}`}
    >
      {player && (
        <div
          className={`w-full h-full rounded-full animate-dropDisc flex items-center justify-center ${player === "red" ? "bg-red" : "bg-yellow"
            }`}
        >
          {/* White circle indicator for winning cells */}
          {isWinningCell && (
            <div className="w-[60%] h-[60%] rounded-full border-[4px] border-white z-10"></div>
          )}
        </div>
      )}
      {/* Inner Shadow Overlay - Renders on top of everything to create depth */}
      <div className="absolute inset-0 rounded-full shadow-[inset_0_5px_0_0_rgba(0,0,0,0.25)] pointer-events-none z-20"></div>
    </button>
  );
}
