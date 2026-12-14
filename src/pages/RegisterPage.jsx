import { Link, useNavigate } from 'react-router-dom';
import RegisterInput from '../components/RegisterInput';
import { useDispatch } from 'react-redux';
import { asyncRegisterUser } from '../states/users/action';

function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onRegister = ({ email, name, password }) => {
    dispatch(asyncRegisterUser({ email, name, password }));

    navigate('/');
  };
  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1 className="auth-brand">Threader</h1>

        <div className="auth-heading">
          <h2>Create your account</h2>
          <p>Join the community and start sharing your thoughts.</p>
        </div>

        <RegisterInput register={onRegister} />

        <p className="auth-switch">
      Already have an account?
          <Link to="/"> Login</Link>
        </p>
      </div>
    </section>

  );
}
export default RegisterPage;