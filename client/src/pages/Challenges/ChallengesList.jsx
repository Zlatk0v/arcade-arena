import { useEffect, useState } from 'react';
import * as challengesApi from '../../api/challengesApi.js';
import ChallengeCard from '../../components/Challenges/ChallengeCard.jsx';

function ChallengesList() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    challengesApi
      .getAll()
      .then(data => {
        setChallenges(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Error loading challenges');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="page">
        <h2>Challenges</h2>
        <p>Loading challenges...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <h2>Challenges</h2>
        <p className="error">{error}</p>
      </section>
    );
  }

  return (
    <section className="page">
      <h2>Challenges</h2>
      {challenges.length === 0 ? (
        <p>No challenges yet. Be the first to create one!</p>
      ) : (
        <div className="card-grid">
          {challenges.map(ch => (
            <ChallengeCard key={ch.id} challenge={ch} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ChallengesList;
