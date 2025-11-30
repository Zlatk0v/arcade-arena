import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as challengesApi from '../../api/challengesApi.js';
import { useAuth } from '../../contexts/AuthContext.jsx';

function CreateChallenge() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    gameType: 'guess-number',
    targetScore: '',
    targetTime: '',
  });

  const [error, setError] = useState('');

  const onChange = e => {
    let { name, value } = e.target;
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
      const created = await challengesApi.create(payload, token);
      navigate(`/challenges/${created.id}`);
    } catch (err) {
      setError(err.message || 'Failed to create challenge');
    }
  };

  return (
    <section className="page">
      <h2>Create Challenge</h2>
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
          Create
        </button>
      </form>
    </section>
  );
}

export default CreateChallenge;
