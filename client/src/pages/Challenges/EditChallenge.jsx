import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as challengesApi from '../../api/challengesApi.js';
import { useAuth } from '../../contexts/AuthContext.jsx';

function EditChallenge() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    gameType: 'guess-number',
    targetScore: '',
    targetTime: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    challengesApi
      .getOne(challengeId)
      .then(ch => {
        if (ch.ownerId !== user.id) {
          setError('You are not allowed to edit this challenge');
          setLoading(false);
          return;
        }
        setFormData({
          title: ch.title,
          description: ch.description,
          gameType: ch.gameType,
          targetScore: ch.targetScore ?? '',
          targetTime: ch.targetTime ?? '',
        });
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Error loading challenge');
        setLoading(false);
      });
  }, [challengeId, user.id]);

  const onChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.description) {
      setError('Title and description are required');
      return;
    }

    const payload = {
      title: formData.title,
      description: formData.description,
      gameType: formData.gameType,
      targetScore: formData.targetScore ? Number(formData.targetScore) : null,
      targetTime: formData.targetTime ? Number(formData.targetTime) : null,
    };

    try {
      await challengesApi.update(challengeId, payload, token);
      navigate(`/challenges/${challengeId}`);
    } catch (err) {
      setError(err.message || 'Failed to update challenge');
    }
  };

  if (loading) {
    return (
      <section className="page">
        <h2>Edit Challenge</h2>
        <p>Loading...</p>
      </section>
    );
  }

  if (error && !formData.title) {
    return (
      <section className="page">
        <h2>Edit Challenge</h2>
        <p className="error">{error}</p>
      </section>
    );
  }

  return (
    <section className="page">
      <h2>Edit Challenge</h2>
      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={onSubmit}>
        <label>
          Title
          <input
            name="title"
            type="text"
            value={formData.title}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Game type
          <select
            name="gameType"
            value={formData.gameType}
            onChange={onChange}
          >
            <option value="guess-number">Guess the Number</option>
          </select>
        </label>

        <label>
          Target score (optional)
          <input
            name="targetScore"
            type="number"
            value={formData.targetScore}
            onChange={onChange}
            min="0"
          />
        </label>

        <label>
          Target time in seconds (optional)
          <input
            name="targetTime"
            type="number"
            value={formData.targetTime}
            onChange={onChange}
            min="0"
          />
        </label>

        <button className="btn btn-primary" type="submit">
          Save changes
        </button>
      </form>
    </section>
  );
}

export default EditChallenge;
