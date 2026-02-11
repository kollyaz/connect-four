import playerOne from "../assets/images/player-one.svg";
import playerTwo from "../assets/images/player-two.svg";
import ScoreCard from "./ScoreCard";

export default function ScoreBoard({ redScore, yellowScore, isCPU }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-5 max-w-[320px] md:max-w-full mx-auto w-full justify-between lg:contents">
      <ScoreCard
        icon={playerOne}
        iconAlt="Player 1"
        label="Player 1"
        score={redScore}
        iconPosition="left"
        className="lg:order-1 lg:justify-self-end"
      />
      <ScoreCard
        icon={playerTwo}
        iconAlt={isCPU ? "CPU" : "Player 2"}
        label={isCPU ? "CPU" : "Player 2"}
        score={yellowScore}
        iconPosition="right"
        className="lg:order-3 lg:justify-self-start"
      />
    </div>
  );
}
