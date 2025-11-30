import { Link } from 'react-router-dom';

function Games() {
  return (
    <section className="page">
      <h2>Available Games</h2>
      <div className="card-grid">
        <div className="card">
          <h3>Guess the Number</h3>
          <p>Try to guess the secret number in as few attempts as possible.</p>
          <Link to="/play/guess-number" className="btn btn-primary">
            Play now
          </Link>
        </div>

        <div className="card">
          <h3>Rock–Paper–Scissors</h3>
          <p>Challenge the computer and test your luck and logic.</p>
          <Link to="/play/rock-paper-scissors" className="btn btn-primary">
            Play now
          </Link>
        </div>

        <div className="card">
          <h3>Memory Cards</h3>
          <p>Flip cards and match pairs in as few moves as possible.</p>
          <Link to="/play/memory" className="btn btn-primary">
            Play now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Games;
