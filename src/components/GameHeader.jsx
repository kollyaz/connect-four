import logo from "../assets/images/logo.svg";

export default function GameHeader({ onMenu, onRestart }) {
  const btnClass =
    "flex items-center justify-center py-2.5 px-5 md:py-2 md:px-4 bg-dark-purple text-white border-none rounded-[20px] text-xs md:text-base font-bold uppercase cursor-pointer transition-all  hover:bg-red hover:shadow-[0_5px_15px_rgba(0,0,0,0.1)] active:scale-95 gap-2";

  return (
    <header className="w-full max-w-[450px] mx-auto pb-10 pt-3 flex items-center justify-between gap-4 sm:pb-[15px]">
      <button className={btnClass} onClick={onMenu}>
        Menu
      </button>

      <img src={logo} alt="Connect Four Logo" className="w-[48px] md:w-[38px]" />

      <button className={btnClass} onClick={onRestart}>
        Restart
      </button>
    </header>
  );
}
