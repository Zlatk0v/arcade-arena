import { useState } from "react";

const choices = ["rock", "paper", "scissors"];

function RockPaperScissorsGame() {
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);

  const playRound = (choice) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(computer);

    if (choice === computer) {
      setResult("Draw!");
    } else if (
      (choice === "rock" && computer === "scissors") ||
      (choice === "paper" && computer === "rock") ||
      (choice === "scissors" && computer === "paper")
    ) {
      setResult("You win!");
      setScore((s) => s + 1);
    } else {
      setResult("You lose!");
    }
  };

  const resetGame = () => {
    setPlayerChoice("");
    setComputerChoice("");
    setResult("");
  };

  return (
    <div className="game-container">
      <h3>Rock–Paper–Scissors</h3>
      <p>Choose your weapon:</p>
      <div className="form-inline">
        {choices.map((c) => (
          <button
            key={c}
            className="btn btn-primary"
            onClick={() => playRound(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {result && (
        <div style={{ marginTop: "1rem" }}>
          <p>
            You chose <b>{playerChoice}</b> – Computer chose{" "}
            <b>{computerChoice}</b>.
          </p>
          <p>
            <strong>{result}</strong>
          </p>
          <p className="muted">Score: {score}</p>
          <button className="btn btn-secondary" onClick={resetGame}>
            Play again
          </button>
        </div>
      )}
    </div>
  );
}

export default RockPaperScissorsGame;
