import { Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header.jsx';
import Footer from './components/Layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Games from './pages/Games.jsx';
import ChallengesList from './pages/Challenges/ChallengesList.jsx';
import ChallengeDetails from './pages/Challenges/ChallengeDetails.jsx';
import CreateChallenge from './pages/Challenges/CreateChallenge.jsx';
import EditChallenge from './pages/Challenges/EditChallenge.jsx';
import PlayGame from './pages/Play/PlayGame.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';
import MyChallenges from './pages/Profile/MyChallenges.jsx';
import NotFound from './pages/NotFound.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import GuestRoute from './components/common/GuestRoute.jsx';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />

          <Route path="/challenges" element={<ChallengesList />} />
          <Route path="/challenges/:challengeId" element={<ChallengeDetails />} />

          <Route path="/play/:gameType" element={<PlayGame />} />
          <Route path="/play/:gameType/:challengeId" element={<PlayGame />} />

          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            }
          />

          <Route
            path="/create-challenge"
            element={
              <ProtectedRoute>
                <CreateChallenge />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-challenge/:challengeId"
            element={
              <ProtectedRoute>
                <EditChallenge />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-challenges"
            element={
              <ProtectedRoute>
                <MyChallenges />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
