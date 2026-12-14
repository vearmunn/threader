import api from '../../utils/api';
import { setAuthUserActionCreator } from '../authUser/action';
import { setLoadingActionCreator } from '../isLoading/action';

const ActionType = {
  SET_IS_PRELOAD: 'SET_IS_PRELOAD',
};

function setIsPreloadActionCreator(isPreload) {
  return {
    type: ActionType.SET_IS_PRELOAD,
    payload: {
      isPreload,
    },
  };
}

function asyncPreloadProcess() {
  return async (dispatch) => {
    dispatch(setLoadingActionCreator(true));

    try {
      const authUser = await api.getOwnProfile();
      dispatch(setAuthUserActionCreator(authUser));
    } catch (error) {
      dispatch(setAuthUserActionCreator(null));
      console.log(`ERROR PRELOAD: ${error}`);
    } finally {
      dispatch(setIsPreloadActionCreator(false));
      dispatch(setLoadingActionCreator(false));
    }

  };
}

export {
  ActionType,
  setIsPreloadActionCreator,
  asyncPreloadProcess,
};