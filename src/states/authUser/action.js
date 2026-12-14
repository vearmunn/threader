import api from '../../utils/api';
import { setLoadingActionCreator } from '../isLoading/action';

const ActionType = {
  SET_AUTH_USER: 'SET_AUTH_USER',
  UNSET_AUTH_USER: 'UNSET_AUTH_USER',
};

function setAuthUserActionCreator(authUser) {
  return {
    type: ActionType.SET_AUTH_USER,
    payload: {
      authUser,
    },
  };
}

function unsetAuthUserActionCreator() {
  return {
    type: ActionType.UNSET_AUTH_USER,
    payload: {
      authUser: null,
    },
  };
}

function asyncSetAuthUser({ email, password }) {
  return async (dispatch) => {
    dispatch(setLoadingActionCreator(true));
    try {
      const token = await api.login({ email, password });
      console.log('LOGIN SUCCESS');

      api.saveAccessToken(token);

      const authUser = await api.getOwnProfile();
      console.log('PROFILE SUCCESS');

      dispatch(setAuthUserActionCreator(authUser));
    } catch (error) {
      console.error('AUTHENTICATION ERROR:', error);
      alert(error.message);
    } finally {
      dispatch(setLoadingActionCreator(false));
    }
  };
}

function asyncUnsetAuthUser() {
  return (dispatch) => {
    dispatch(unsetAuthUserActionCreator());
    api.saveAccessToken('');
  };
}

export {
  ActionType,
  setAuthUserActionCreator,
  unsetAuthUserActionCreator,
  asyncSetAuthUser,
  asyncUnsetAuthUser,
};