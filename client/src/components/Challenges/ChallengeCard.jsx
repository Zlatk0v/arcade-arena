import { Link } from 'react-router-dom';

function ChallengeCard({ challenge }) {
  const likesCount = challenge.likes ? challenge.likes.length : 0;

  return (
    <div className="card">
      <h3>{challenge.title}</h3>
      <p className="muted">
        Game: <strong>{challenge.gameType}</strong> • by {challenge.ownerName || 'Unknown'}
      </p>
      <p className="description">{challenge.description}</p>
      <p className="muted">Likes: {likesCount}</p>
      <Link to={`/challenges/${challenge.id}`} className="btn btn-primary">
        View details
      </Link>
    </div>
  );
}

export default ChallengeCard;
