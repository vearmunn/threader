import { useDispatch } from 'react-redux';
import { asyncDownvoteComment, asyncUpvoteComment } from '../states/threadDetail/action';

function CommentItem({ comment, authUserId, threadId }) {
  const {
    content,
    createdAt,
    owner,
    upVotesBy,
    downVotesBy,
  } = comment;

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const dispatch = useDispatch();

  const isUpVoted = upVotesBy.includes(authUserId);
  const isDownVoted = downVotesBy.includes(authUserId);

  const onUpVote = (threadId, commentId) => {
    dispatch(asyncUpvoteComment({ threadId, commentId }));
  };

  const onDownVote = (threadId, commentId) => {
    console.log(threadId);
    dispatch(asyncDownvoteComment({ threadId, commentId }));
  };

  return (
    <article className="comment-item">
      <div className="comment-header">
        <div className='thread-detail-poster'>
          <img
            className="thread-detail-avatar"
            src={owner.avatar}
          />
          <p>{owner.name}</p>
        </div>
        <span>{formattedDate}</span>
      </div>

      <p className="comment-content">{content}</p>

      <div className="comment-votes">
        <button
          type="button"
          onClick={()=> onUpVote(threadId, comment.id)}
          className={isUpVoted ? 'voted' : ''}
        >
          ▲ {upVotesBy.length}
        </button>

        <button
          type="button"
          onClick={()=> onDownVote(threadId, comment.id)}
          className={isDownVoted ? 'voted' : ''}
        >
          ▼ {downVotesBy.length}
        </button>
      </div>
    </article>
  );
}

export default CommentItem;
