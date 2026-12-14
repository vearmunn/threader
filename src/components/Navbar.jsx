
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { asyncUnsetAuthUser } from '../states/authUser/action';

function Navbar() {
  const dispatch = useDispatch();

  const onSignOut = () => {
    dispatch(asyncUnsetAuthUser());
  };

  return (
    <nav className="navbar">
      <div className="navbar-menu">
        <NavLink to="/" className="navbar-link">
          Threads
        </NavLink>

        <NavLink to="/leaderboards" className="navbar-link">
          Leaderboards
        </NavLink>

        <button
          type="button"
          className="navbar-link navbar-signout"
          onClick={onSignOut}
        >
          Signout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
