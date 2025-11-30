import { useEffect, useState } from 'react';

function generateSecret() {
  return Math.floor(Math.random() * 100) + 1;
}

function GuessNumberGame() {
  const [secret, setSecret] = useState(generateSecret);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('Try to guess the number (1-100)');
  const [tries, setTries] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    return () => {
      // cleanup example
    };
  }, []);

  const onChange = e => {
    setGuess(e.target.value);
  };

  const onSubmit = e => {
    e.preventDefault();
    if (finished) return;

    const num = Number(guess);
    if (!num || num < 1 || num > 100) {
      setMessage('Please enter a valid number between 1 and 100.');
      return;
    }

    setTries(t => t + 1);

    if (num === secret) {
      setMessage(`Correct! You guessed it in ${tries + 1} tries.`);
      setFinished(true);
    } else if (num < secret) {
      setMessage('Too low, try a higher number.');
    } else {
      setMessage('Too high, try a lower number.');
    }
  };

  const onReset = () => {
    setSecret(generateSecret());
    setGuess('');
    setMessage('Try to guess the number (1-100)');
    setTries(0);
    setFinished(false);
  };

  return (
    <div className="game-container">
      <p>{message}</p>
      <p className="muted">Tries: {tries}</p>

      <form className="form-inline" onSubmit={onSubmit}>
        <input
          type="number"
          value={guess}
          onChange={onChange}
          min="1"
          max="100"
          disabled={finished}
        />
        <button className="btn btn-primary" type="submit" disabled={finished}>
          Guess
        </button>
        <button className="btn btn-secondary" type="button" onClick={onReset}>
          Reset
        </button>
      </form>
    </div>
  );
}

export default GuessNumberGame;
