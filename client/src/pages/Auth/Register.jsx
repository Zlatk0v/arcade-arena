import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    rePassword: '',
  });
  const [error, setError] = useState('');

  const onChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = async e => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.rePassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await register(formData.email, formData.password, formData.username);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <section className="page">
      <h2>Register</h2>
      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={onSubmit}>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Username
          <input
            name="username"
            type="text"
            value={formData.username}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Repeat password
          <input
            name="rePassword"
            type="password"
            value={formData.rePassword}
            onChange={onChange}
            required
          />
        </label>

        <button className="btn btn-primary" type="submit">
          Register
        </button>
      </form>
    </section>
  );
}

export default Register;
