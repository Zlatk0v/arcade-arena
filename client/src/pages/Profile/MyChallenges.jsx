import { useEffect, useState } from 'react';
import * as challengesApi from '../../api/challengesApi.js';
import { useAuth } from '../../contexts/AuthContext.jsx';
import ChallengeCard from '../../components/Challenges/ChallengeCard.jsx';

function MyChallenges() {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    challengesApi
      .getAll()
      .then(data => {
        setChallenges(data.filter(ch => ch.ownerId === user.id));
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [user.id]);

  if (loading) {
    return (
      <section className="page">
        <h2>My Challenges</h2>
        <p>Loading...</p>
      </section>
    );
  }

  return (
    <section className="page">
      <h2>My Challenges</h2>
      {challenges.length === 0 ? (
        <p>You have not created any challenges yet.</p>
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

export default MyChallenges;
