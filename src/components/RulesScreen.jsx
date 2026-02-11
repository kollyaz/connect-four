export default function RulesScreen({ onClose }) {
  const sectionTitleClass = "text-lg md:text-xl font-bold text-purple mb-3 uppercase tracking-[0.5px]";
  const sectionTextClass = "text-sm md:text-base text-black/70 leading-relaxed m-0 font-medium";
  const listClass = "text-sm md:text-base text-black/70 leading-relaxed m-0 pl-0 list-none font-medium space-y-4";

  return (
    <div className="fixed inset-0 bg-purple flex items-center justify-center z-[1000] p-5">
      <div className="bg-white rounded-[40px] max-w-[480px] w-full max-h-[90vh] flex flex-col shadow-3d border-[3px] border-black relative pb-12 animate-[slideUp_0.3s_ease-out]">
        <div className="flex justify-center items-center py-8 md:py-10">
          <h2 className="text-4xl md:text-[56px] font-bold text-black uppercase tracking-[1px] leading-none">Rules</h2>
        </div>

        <div className="overflow-y-auto px-6 md:px-10 flex-1">
          <section className="mb-8">
            <h3 className={sectionTitleClass}>Objective</h3>
            <p className={sectionTextClass}>
              Be the first player to connect 4 of the same colored discs in a
              row (either vertically, horizontally, or diagonally).
            </p>
          </section>

          <section className="mb-8">
            <h3 className={sectionTitleClass}>How to Play</h3>
            <ol className={listClass}>
              <li className="flex gap-4">
                <span className="font-bold text-black min-w-[20px]">1</span>
                <span>Red goes first in the first game.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-black min-w-[20px]">2</span>
                <span>Players must alternate turns, and only one disc can be dropped in each turn.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-black min-w-[20px]">3</span>
                <span>The game ends when there is a 4-in-a-row or a stalemate.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-black min-w-[20px]">4</span>
                <span>The starter of the previous game goes second on the next game.</span>
              </li>
            </ol>
          </section>
        </div>

        <button
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-red text-white border-[3px] border-black flex items-center justify-center cursor-pointer transition-all shadow-[0_5px_0_#000] hover:shadow-[0_5px_0_#5C2DD5] hover:border-dark-purple active:translate-y-[2px] active:shadow-[0_3px_0_#000] z-50"
          onClick={onClose}
          aria-label="Close Rules"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>
      </div>
    </div>
  );
}
