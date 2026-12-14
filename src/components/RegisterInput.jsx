import useInput from '../hooks/useInput';

function RegisterInput({ register }) {
  const [email, onEmailChange] = useInput('');
  const [name, onNameChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  return (
    <form className="auth-form">
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input type="text" value={name} onChange={onNameChange} placeholder="Name..." />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input type="text" value={email} onChange={onEmailChange} placeholder="Email..." />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input type="password" value={password} onChange={onPasswordChange} placeholder="Password..." />
      </div>

      <button type="button" className="auth-submit" onClick={() => register({ email, name, password })}>Register</button>
    </form>
  );
}
export default RegisterInput;