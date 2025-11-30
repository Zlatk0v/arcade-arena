import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';

function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          Arcade Arena
        </Link>

        <nav className="nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/games">Games</NavLink>
          <NavLink to="/challenges">Challenges</NavLink>

          {isAuthenticated && (
            <>
              <NavLink to="/create-challenge">Create</NavLink>
              <NavLink to="/my-challenges">My Challenges</NavLink>
            </>
          )}
        </nav>

        <div className="auth-area">
          {isAuthenticated ? (
            <>
              <span className="welcome">Hi, {user.username}</span>
              <button onClick={onLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
