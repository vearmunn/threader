import useInput from '../hooks/useInput';

function LoginInput({ login }) {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  return (
    <form className="auth-form">
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input type="text" value={email} onChange={onEmailChange} placeholder="Email" />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input type="password" value={password} onChange={onPasswordChange} placeholder="Password" />
      </div>

      <button type="button" className="auth-submit" onClick={() => login({ email, password })}>Login</button>
    </form>
  );
}
export default LoginInput;