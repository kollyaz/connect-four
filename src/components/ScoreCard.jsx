export default function ScoreCard({ icon, iconAlt, label, score, iconPosition = "left", className = "" }) {
    const cardClass =
        "rounded-[20px] bg-white border-[3px] border-black text-black flex items-center justify-center relative shadow-3d flex-col py-3 px-4 min-w-[85px] md:flex-row md:gap-4 md:py-7 md:px-6 md:min-w-[240px] lg:flex-col lg:py-7 lg:px-6 lg:gap-0 lg:min-w-[140px]";

    const iconPositionClass =
        iconPosition === "left"
            ? "left-[-1.5rem] top-1/2 -translate-y-1/2 lg:top-[-1.5rem] lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0"
            : "right-[-1.5rem] top-1/2 -translate-y-1/2 lg:top-[-1.5rem] lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0";

    return (
        <div className={`${cardClass} ${className}`}>
            <img
                src={icon}
                alt={iconAlt}
                className={`absolute w-[54px] h-[54px] ${iconPositionClass}`}
            />
            <div className="text-xs font-bold uppercase text-black tracking-wide mt-0 md:mt-0 lg:mt-4">
                {label}
            </div>
            <div className="text-[32px] font-bold leading-none lg:text-[56px]">
                {score}
            </div>
        </div>
    );
}
