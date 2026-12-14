function ThreadItem({
  thread,
  users,
  authUserId,
  onUpVote,
  onDownVote,
  onClick,
}) {
  const {
    id,
    title,
    body,
    category,
    createdAt,
    ownerId,
    upVotesBy,
    downVotesBy,
  } = thread;

  const poster = users.find((user) => user.id === ownerId);

  const isUpVoted = upVotesBy.includes(authUserId);
  const isDownVoted = downVotesBy.includes(authUserId);

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const onUpVoteClick = (event) => {
    event.stopPropagation();
    onUpVote(id);
  };

  const onDownVoteClick = (event) => {
    event.stopPropagation();
    onDownVote(id);
  };

  return (
    <article className="thread-item" onClick={() => onClick(id)}>
      <div className="thread-header">
        <span className="thread-category">{category}</span>
        <span className="thread-date">{formattedDate}</span>
      </div>

      <h3 className="thread-title">{title}</h3>

      <p className="thread-body">
        {body.length > 150 ? `${body.slice(0, 150)}...` : body}
      </p>

      <div className="thread-footer">
        <div className='thread-detail-poster'>
          <img
            className="thread-detail-avatar"
            src={poster?.avatar}
          />
          <p>{poster?.name}</p>
        </div>

        <div className="thread-votes">
          <button
            type="button"
            className={isUpVoted ? 'voted' : ''}
            onClick={onUpVoteClick}
          >
            ▲ {upVotesBy.length}
          </button>

          <button
            type="button"
            className={isDownVoted ? 'voted' : ''}
            onClick={onDownVoteClick}
          >
            ▼ {downVotesBy.length}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ThreadItem;