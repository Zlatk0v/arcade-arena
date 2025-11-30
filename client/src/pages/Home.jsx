import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="page page-home">
      <h1>Welcome to Arcade Arena</h1>
      <p>
        Create gaming challenges, compete with friends and try to beat the best scores in simple browser
        games.
      </p>
      <div className="home-actions">
        <Link to="/games" className="btn btn-primary">
          View Games
        </Link>
        <Link to="/challenges" className="btn btn-secondary">
          Browse Challenges
        </Link>
      </div>
    </section>
  );
}

export default Home;
