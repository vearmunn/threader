import { ActionType } from './action';

function threadDetailReducer(thread = null, action = {}) {
  switch (action.type) {
  case ActionType.RECEIVE_THREAD_DETAIL:
    return action.payload.thread;

  case ActionType.ADD_COMMENT:
    if (!thread) return thread;

    if (thread.id !== action.payload.threadId) return thread;

    return {
      ...thread,
      comments: [action.payload.comment, ...thread.comments],
    };

  case ActionType.UPVOTE_THREAD:
  case ActionType.DOWNVOTE_THREAD:
  case ActionType.NEUTRALVOTE_THREAD: {
    const { threadId, userId } = action.payload;

    if (!thread) return thread;

    if (thread.id !== threadId) return thread;

    return {
      ...thread,
      upVotesBy: _updateVotes(
        thread.upVotesBy,
        thread.downVotesBy,
        userId,
        action.type
      ).upVotesBy,
      downVotesBy: _updateVotes(
        thread.upVotesBy,
        thread.downVotesBy,
        userId,
        action.type
      ).downVotesBy,
    };
  }

  case ActionType.UPVOTE_COMMENT:
  case ActionType.DOWNVOTE_COMMENT:
  case ActionType.NEUTRALVOTE_COMMENT: {
    const { threadId, commentId, userId } = action.payload;

    if (thread.id !== threadId) return thread;

    return {
      ...thread,
      comments: thread.comments.map((comment) => {
        if (comment.id !== commentId) return comment;

        const updatedVotes = _updateVotes(
          comment.upVotesBy,
          comment.downVotesBy,
          userId,
          action.type
        );

        return {
          ...comment,
          ...updatedVotes,
        };
      }),
    };
  }

  default:
    return thread;
  }
}

function _updateVotes(upVotesBy, downVotesBy, userId, actionType) {
  let newUpVotesBy = [...upVotesBy];
  let newDownVotesBy = [...downVotesBy];

  switch (actionType) {
  case ActionType.UPVOTE_THREAD:
  case ActionType.UPVOTE_COMMENT:
    newDownVotesBy = newDownVotesBy.filter((id) => id !== userId);

    newUpVotesBy = newUpVotesBy.includes(userId)
      ? newUpVotesBy.filter((id) => id !== userId)
      : [...newUpVotesBy, userId];

    break;

  case ActionType.DOWNVOTE_THREAD:
  case ActionType.DOWNVOTE_COMMENT:
    newUpVotesBy = newUpVotesBy.filter((id) => id !== userId);

    newDownVotesBy = newDownVotesBy.includes(userId)
      ? newDownVotesBy.filter((id) => id !== userId)
      : [...newDownVotesBy, userId];

    break;

  case ActionType.NEUTRALVOTE_THREAD:
  case ActionType.NEUTRALVOTE_COMMENT:
    newUpVotesBy = newUpVotesBy.filter((id) => id !== userId);
    newDownVotesBy = newDownVotesBy.filter((id) => id !== userId);

    break;

  default:
    break;
  }

  return {
    upVotesBy: newUpVotesBy,
    downVotesBy: newDownVotesBy,
  };
}

export default threadDetailReducer;
