import { Link } from 'react-router-dom';
import LoginInput from '../components/LoginInput';
import { useDispatch } from 'react-redux';
import { asyncSetAuthUser } from '../states/authUser/action';

function LoginPage() {
  const dispatch = useDispatch();

  const onLogin = ({ email, password }) => {
    dispatch(asyncSetAuthUser({ email, password }));
  };
  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1 className="auth-brand">Threader</h1>

        <div className="auth-heading">
          <h2>Welcome back!</h2>
          <p>Sign in to continue the conversation.</p>
        </div>

        <LoginInput login={onLogin} />

        <p className="auth-switch">
      Don't have an account?
          <Link to="/register"> Register</Link>
        </p>
      </div>
    </section>

  );
}
export default LoginPage;