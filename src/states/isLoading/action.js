const ActionType = {
  SET_LOADING: 'SET_LOADING',
};

function setLoadingActionCreator(isLoading) {
  return {
    type: ActionType.SET_LOADING,
    payload: {
      isLoading,
    },
  };
}

export {
  ActionType,
  setLoadingActionCreator,
};