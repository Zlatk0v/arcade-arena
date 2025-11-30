import { useParams } from "react-router-dom";
import GuessNumberGame from "./GuessNumberGame.jsx";
import RockPaperScissorsGame from "./RockPaperScissorsGame.jsx";
import MemoryGame from "./MemoryGame.jsx";

function PlayGame() {
  const { gameType } = useParams();

  let gameComponent = null;

  switch (gameType) {
    case "guess-number":
      gameComponent = <GuessNumberGame />;
      break;
    case "rock-paper-scissors":
      gameComponent = <RockPaperScissorsGame />;
      break;
    case "memory":
      gameComponent = <MemoryGame />;
      break;
    default:
      gameComponent = <p>Unknown game type: {gameType}</p>;
  }

  return (
    <section className="page">
      <h2>Play: {gameType}</h2>
      {gameComponent}
    </section>
  );
}

export default PlayGame;
