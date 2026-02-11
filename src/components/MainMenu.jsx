import pvp from "../assets/images/pvp.svg";
import cpu from "../assets/images/player-vs-cpu.svg";
import logo from "../assets/images/logo.svg";

export default function MainMenu({ onPlayVsPlayer, onPlayVsCPU, onRules }) {
  const btnBaseClass =
    "flex items-center justify-between gap-3 py-5 px-5 md:py-4 md:px-5 text-xl md:text-2xl font-bold border-[3px] border-black rounded-[20px] cursor-pointer uppercase tracking-wider transition-all w-full relative active:translate-y-[2px] active:shadow-3d-small hover:border-dark-purple hover:shadow-[0_10px_0_#5C2DD5] shadow-3d whitespace-nowrap";

  return (
    <div className="flex items-center justify-center min-h-screen p-5 bg-purple">
      <div className="bg-purple rounded-[40px] p-5 md:p-10 max-w-[480px] w-full text-center border-0 md:border-[3px] md:border-black md:shadow-[0_10px_0_#000] animate-[slideUp_0.4s_ease-out]">
        <img
          className="mb-16 md:mb-12 max-w-[52px] md:max-w-[60px] h-auto mx-auto"
          src={logo}
          alt="Connect Four Logo"
        />

        <div className="flex flex-col gap-5">
          {/* Play vs CPU - first on mobile per reference */}
          <button
            className={`${btnBaseClass} bg-red text-white`}
            onClick={onPlayVsCPU}
          >
            <span className="font-bold">Play vs CPU</span>
            <img src={cpu} alt="CPU" className="w-[82px] md:w-[82px] h-auto" />
          </button>

          <button
            className={`${btnBaseClass} bg-yellow text-black`}
            onClick={onPlayVsPlayer}
          >
            <span className="font-bold">Play vs Player</span>
            <img src={pvp} alt="PvP" className="w-[82px] md:w-[82px] h-auto" />
          </button>

          <button
            className={`${btnBaseClass} bg-white text-black justify-start`}
            onClick={onRules}
          >
            <span className="font-bold">Game Rules</span>
          </button>
        </div>
      </div>
    </div>
  );
}
