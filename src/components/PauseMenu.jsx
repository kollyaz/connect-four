export default function PauseMenu({ onContinue, onRestart, onQuit }) {
    const overlayClass =
        "fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] p-5 animate-[fadeIn_0.2s_ease-out]";
    const contentClass =
        "bg-purple p-6 md:p-10 rounded-[40px] text-center shadow-3d max-w-[480px] w-full animate-[slideUp_0.3s_ease-out] border-[3px] border-black";
    const btnClass =
        "w-full py-6 md:py-5 px-6 text-xl md:text-2xl font-bold uppercase border-[3px] border-black rounded-[20px] cursor-pointer tracking-wider transition-all shadow-3d hover:border-dark-purple hover:shadow-[0_10px_0_#5C2DD5] active:translate-y-[2px] active:shadow-3d-small text-center";

    const handleRestart = () => {
        onRestart();
        onContinue(); // Close the menu
    };

    return (
        <div className={overlayClass} onClick={onContinue}>
            <div className={contentClass} onClick={(e) => e.stopPropagation()}>
                <h2 className="text-[56px] font-bold text-white mb-10 uppercase leading-none">
                    Pause
                </h2>
                <div className="flex flex-col gap-6 md:gap-5">
                    <button className={`${btnClass} bg-white text-black`} onClick={onContinue}>
                        Continue Game
                    </button>
                    <button className={`${btnClass} bg-white text-black`} onClick={handleRestart}>
                        Restart
                    </button>
                    <button
                        className={`${btnClass} bg-red text-white hover:bg-dark-purple`}
                        onClick={onQuit}
                    >
                        Quit Game
                    </button>
                </div>
            </div>
        </div>
    );
}
