
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import CommentItem from '../components/CommentItem';
import { asyncAddComment, asyncDownvoteThread, asyncReceiveThreadDetail, asyncUpvoteThread } from '../states/threadDetail/action';
import { useEffect, useState } from 'react';
import Loading from '../components/Loading';

function ThreadDetailPage() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const threadDetail = useSelector((state) => state.threadDetail);
  const isLoading = useSelector((state) => state.isLoading);
  const authUser = useSelector((state) => state.authUser);
  const [comment, setComment] = useState('');

  useEffect(() => {
    dispatch(asyncReceiveThreadDetail(id));

  }, [dispatch, id]);

  if (!threadDetail || isLoading) {
    return <Loading/>;
    // return <p>loading...</p>;
  }

  const {
    title,
    body,
    category,
    createdAt,
    owner,
    upVotesBy,
    downVotesBy,
    comments,
  } = threadDetail;

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const isUpVoted = upVotesBy.includes(authUser?.id);
  const isDownVoted = downVotesBy.includes(authUser?.id);

  const onCommentSubmit =  async (event) => {
    event.preventDefault();

    if (!comment.trim()) return;

    await dispatch(asyncAddComment({ threadId: threadDetail.id, content: comment }));

    console.log(threadDetail.id);

    setComment('');
  };

  const onUpVote = (threadId) => {
    dispatch(asyncUpvoteThread(threadId));
    console.log('Upvote:', threadId);
  };

  const onDownVote = (threadId) => {
    dispatch(asyncDownvoteThread(threadId));
    console.log('Downvote:', threadId);
  };

  return (
    <main className="thread-detail-page">
      <article className="thread-detail">
        <div className="thread-detail-header">
          <span className="thread-category">{category}</span>
          <span className="thread-date">{formattedDate}</span>
        </div>

        <h1 className="thread-detail-title">{title}</h1>

        <p className="thread-detail-body">{body}</p>

        <div className="thread-detail-footer">
          <div className='thread-detail-poster'>
            <img
              className="thread-detail-avatar"
              src={threadDetail.owner.avatar}
            />
            <p>{owner.name}</p>
          </div>

          <div className="thread-votes">
            <button
              type="button"
              onClick={()=> onUpVote(threadDetail.id)}
              className={isUpVoted ? 'voted' : ''}
            >
              ▲ {upVotesBy.length}
            </button>

            <button
              type="button"
              onClick={()=> onDownVote(threadDetail.id)}
              className={isDownVoted ? 'voted' : ''}
            >
              ▼ {downVotesBy.length}
            </button>
          </div>
        </div>
      </article>

      <form className="comment-form" onSubmit={onCommentSubmit}>
        <textarea
          placeholder="Write your comment..."
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          rows={4}
        />

        <button type="submit" disabled={!comment.trim()}>
          Post Comment
        </button>
      </form>

      <section className="comments-section">
        <h2>Comments ({comments.length})</h2>

        {comments.length > 0 ? (
          <div className="comment-list">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                authUserId={authUser?.id}
                threadId={threadDetail.id}
              />
            ))}
          </div>
        ) : (
          <p className="no-comments">No comments yet.</p>
        )}
      </section>
    </main>
  );
}

export default ThreadDetailPage;
