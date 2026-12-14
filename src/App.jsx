import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Homepage from './pages/Homepage';
import RegisterPage from './pages/RegisterPage';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { asyncPreloadProcess } from './states/isPreload/action';
import Loading from './components/Loading';
import ThreadDetailPage from './pages/ThreadDetailPage';
import Navbar from './components/Navbar';
import LeaderboardPage from './pages/LeaderboardPage';
import AddThread from './components/AddThread';

function App() {
  const authUser = useSelector((state) => state.authUser);
  const isPreload = useSelector((state) => state.isPreload);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncPreloadProcess());

  }, [dispatch]);

  if (isPreload) {
    return null;
  }

  if (authUser === null){
    return (
      <>
        <Loading />
        <Routes>
          <Route path="/*" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>;
      </>
    );
  }

  return (
    <>
      <Loading />
      <main className="app-container">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/threadnew" element={<AddThread />} />
          <Route path="/leaderboards" element={<LeaderboardPage />} />
          <Route path="/threads/:id" element={<ThreadDetailPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;