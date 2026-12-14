
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { asyncReceiveLeaderboards } from '../states/leaderboard/action';

function LeaderboardPage() {
  const dispatch = useDispatch();
  const leaderboards = useSelector((state) => state.leaderboards);

  useEffect(() => {
    dispatch(asyncReceiveLeaderboards());
  }, [dispatch]);

  if (leaderboards.length === 0) {
    return <p className="leaderboard-message">leaderboard kosong</p>;
  }

  return (
    <main className="leaderboard-page">
      <header className="leaderboard-header">
        <h1>Leaderboards</h1>
      </header>

      <section className="leaderboard-list">
        {leaderboards.map((item, index) => (
          <article className="leaderboard-item" key={item.user.id}>
            <span className="leaderboard-rank">
              {index + 1}
            </span>

            <img
              className="leaderboard-avatar"
              src={item.user.avatar}
            />

            <span className="leaderboard-name">
              {item.user.name}
            </span>

            <span className="leaderboard-score">
              {`${item.score} poin`}
            </span>
          </article>
        ))}
      </section>
    </main>
  );
}

export default LeaderboardPage;
