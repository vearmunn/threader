import api from '../../utils/api';
import { setLoadingActionCreator } from '../isLoading/action';

const ActionType = {
  RECEIVE_THREAD_DETAIL: 'RECEIVE_THREAD_DETAIL',
  CLEAR_COMMENT: 'CLEAR_COMMENT',
  ADD_COMMENT: 'ADD_COMMENT',
  UPVOTE_THREAD: 'UPVOTE_THREAD',
  DOWNVOTE_THREAD: 'DOWNVOTE_THREAD',
  NEUTRALVOTE_THREAD: 'NEUTRALVOTE_THREAD',
  UPVOTE_COMMENT: 'UPVOTE_COMMENT',
  DOWNVOTE_COMMENT: 'DOWNVOTE_COMMENT',
  NEUTRALVOTE_COMMENT: 'NEUTRALVOTE_COMMENT',
};

function receiveThreadDetailActionCreator(thread) {
  return {
    type: ActionType.RECEIVE_THREAD_DETAIL,
    payload: {
      thread,
    },
  };
}

function clearCommentActionCreator() {
  return {
    type: ActionType.CLEAR_COMMENT,
  };
}

function addCommentActionCreator(threadId, comment) {
  return {
    type: ActionType.ADD_COMMENT,
    payload: {
      threadId,
      comment
    },
  };
}

function upvoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.UPVOTE_THREAD,
    payload: {
      threadId,
      userId,
    },
  };
}

function downvoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.DOWNVOTE_THREAD,
    payload: {
      threadId,
      userId,
    },
  };
}

function neutralvoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.NEUTRALVOTE_THREAD,
    payload: {
      threadId,
      userId,
    },
  };
}

function upvoteCommentActionCreator({ threadId, commentId, userId }) {
  return {
    type: ActionType.UPVOTE_COMMENT,
    payload: {
      threadId,
      userId,
      commentId
    },
  };
}

function downvoteCommentActionCreator({ threadId, commentId, userId }) {
  return {
    type: ActionType.DOWNVOTE_COMMENT,
    payload: {
      threadId,
      userId,
      commentId
    },
  };
}

function neutralvoteCommentActionCreator({ threadId, commentId, userId }) {
  return {
    type: ActionType.NEUTRALVOTE_COMMENT,
    payload: {
      threadId,
      userId,
      commentId
    },
  };
}

function asyncReceiveThreadDetail(threadId) {
  return async (dispatch) => {
    dispatch(setLoadingActionCreator(true));
    try {
      const threadDetail = await api.getThreadDetail(threadId);
      dispatch(receiveThreadDetailActionCreator(threadDetail));
    } catch (error) {
      alert(error.message);
    } finally {
      dispatch(setLoadingActionCreator(false));
    }
  };
}

function asyncAddComment({ threadId, content }) {
  return async (dispatch) => {
    dispatch(setLoadingActionCreator(true));
    try {
      const comment = await api.createComment({ threadId, content });
      dispatch(addCommentActionCreator(threadId, comment));
    } catch (error) {
      alert(error.message);
    } finally {
      dispatch(setLoadingActionCreator(false));
    }
  };
}

function asyncUpvoteThread(threadId) {
  return async (dispatch, getState) => {
    const { authUser } = getState();
    dispatch(upvoteThreadActionCreator({ threadId, userId: authUser.id }));

    try {
      await api.upvoteThread(threadId);
    } catch (error) {
      alert(error.message);
      dispatch(upvoteThreadActionCreator({ threadId, userId: authUser.id }));
    }
  };
}

function asyncDownvoteThread(threadId) {
  return async (dispatch, getState) => {
    const { authUser } = getState();
    dispatch(downvoteThreadActionCreator({ threadId, userId: authUser.id }));

    try {
      await api.downvoteThread(threadId);
    } catch (error) {
      alert(error.message);
      dispatch(downvoteThreadActionCreator({ threadId, userId: authUser.id }));
    }
  };
}

function asyncNeutralvoteThread(threadId) {
  return async (dispatch, getState) => {
    const { authUser } = getState();
    dispatch(neutralvoteThreadActionCreator({ threadId, userId: authUser.id }));

    try {
      await api.neutrailizeVoteThread(threadId);
    } catch (error) {
      alert(error.message);
      dispatch(neutralvoteThreadActionCreator({ threadId, userId: authUser.id }));
    }
  };
}

function asyncUpvoteComment({ threadId, commentId }) {
  return async (dispatch, getState) => {
    const { authUser } = getState();
    const payload = { threadId, commentId, userId: authUser.id };

    dispatch(upvoteCommentActionCreator(payload));

    try {
      await api.upvoteComment(threadId, commentId);
    } catch (error) {
      alert(error.message);
      dispatch(upvoteCommentActionCreator(payload));
    }
  };
}

function asyncDownvoteComment({ threadId, commentId }) {
  return async (dispatch, getState) => {
    const { authUser } = getState();
    const payload = { threadId, commentId, userId: authUser.id };

    dispatch(downvoteCommentActionCreator(payload));

    try {
      await api.downvoteComment(threadId, commentId);
    } catch (error) {
      alert(error.message);
      dispatch(downvoteCommentActionCreator(payload));
    }
  };
}

function asyncNeutralvoteComment({ threadId, commentId }) {
  return async (dispatch, getState) => {
    const { authUser } = getState();
    const payload = { threadId, commentId, userId: authUser.id };

    dispatch(neutralvoteCommentActionCreator(payload));

    try {
      await api.neutrailizeVoteComment({ threadId, commentId });
    } catch (error) {
      alert(error.message);
      dispatch(neutralvoteCommentActionCreator(payload));
    }
  };
}

export {
  ActionType,
  receiveThreadDetailActionCreator,
  asyncReceiveThreadDetail,
  clearCommentActionCreator,
  addCommentActionCreator,
  upvoteThreadActionCreator,
  downvoteThreadActionCreator,
  neutralvoteThreadActionCreator,
  upvoteCommentActionCreator,
  downvoteCommentActionCreator,
  neutralvoteCommentActionCreator,
  asyncAddComment,
  asyncUpvoteThread,
  asyncDownvoteThread,
  asyncNeutralvoteThread,
  asyncUpvoteComment,
  asyncDownvoteComment,
  asyncNeutralvoteComment,
};