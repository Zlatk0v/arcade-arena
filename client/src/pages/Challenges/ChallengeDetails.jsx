import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as challengesApi from '../../api/challengesApi.js';
import { useAuth } from '../../contexts/AuthContext.jsx';

function ChallengeDetails() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const { user, token, isAuthenticated } = useAuth();

  const [challenge, setChallenge] = useState(null);
  const [error, setError] = useState('');
  const [likeError, setLikeError] = useState('');
  const [loading, setLoading] = useState(true);

  const isOwner = challenge && user && challenge.ownerId === user.id;
  const hasLiked =
    challenge && user ? (challenge.likes || []).includes(user.id) : false;

  useEffect(() => {
    challengesApi
      .getOne(challengeId)
      .then(data => {
        setChallenge(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Error loading challenge');
        setLoading(false);
      });
  }, [challengeId]);

  const onDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this challenge?');
    if (!confirmed) return;

    try {
      await challengesApi.remove(challengeId, token);
      navigate('/challenges');
    } catch (err) {
      setError(err.message || 'Failed to delete');
    }
  };

  const onToggleLike = async () => {
    if (!isAuthenticated) {
      setLikeError('You must be logged in to like challenges.');
      return;
    }
    setLikeError('');
    try {
      const updated = await challengesApi.toggleLike(challengeId, token);
      setChallenge(updated);
    } catch (err) {
      setLikeError(err.message || 'Failed to like');
    }
  };

  if (loading) {
    return (
      <section className="page">
        <h2>Challenge details</h2>
        <p>Loading...</p>
      </section>
    );
  }

  if (error || !challenge) {
    return (
      <section className="page">
        <h2>Challenge details</h2>
        <p className="error">{error || 'Challenge not found'}</p>
      </section>
    );
  }

  const likesCount = challenge.likes ? challenge.likes.length : 0;

  return (
    <section className="page">
      <h2>{challenge.title}</h2>
      <p className="muted">
        Game: <strong>{challenge.gameType}</strong> • by {challenge.ownerName || 'Unknown'}
      </p>
      <p>{challenge.description}</p>

      {challenge.targetScore && (
        <p className="muted">Target score: {challenge.targetScore}</p>
      )}
      {challenge.targetTime && (
        <p className="muted">Target time: {challenge.targetTime} seconds</p>
      )}

      <p className="muted">Likes: {likesCount}</p>

      {likeError && <p className="error">{likeError}</p>}

      <div className="actions">
        <button className="btn btn-secondary" onClick={onToggleLike}>
          {hasLiked ? 'Unlike' : 'Like'}
        </button>

        <Link
          to={`/play/${challenge.gameType}/${challenge.id}`}
          className="btn btn-primary"
        >
          Play this challenge
        </Link>

        {isOwner && (
          <>
            <Link
              to={`/edit-challenge/${challenge.id}`}
              className="btn btn-secondary"
            >
              Edit
            </Link>
            <button onClick={onDelete} className="btn btn-danger">
              Delete
            </button>
          </>
        )}
      </div>
    </section>
  );
}

export default ChallengeDetails;
