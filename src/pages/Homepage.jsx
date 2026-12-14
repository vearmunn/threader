import { useDispatch, useSelector } from 'react-redux';
import { asyncPopulateUsersAndThreads } from '../states/shared/action';
import { useEffect, } from 'react';
import ThreadItem from '../components/ThreadItem';
import {  asyncDownvoteThread, asyncUpvoteThread } from '../states/threads/action';
import { useNavigate } from 'react-router-dom';

function Homepage() {
  const threads = useSelector((state) => state.threads);
  const users = useSelector((state) => state.users);
  const authUser = useSelector((state) => state.authUser);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(asyncPopulateUsersAndThreads());

  }, [dispatch]);

  const onUpVote = (threadId) => {
    dispatch(asyncUpvoteThread(threadId));
    console.log('Upvote:', threadId);
  };

  const onDownVote = (threadId) => {
    dispatch(asyncDownvoteThread(threadId));
    console.log('Downvote:', threadId);
  };

  const onThreadClick = (id) => {
    navigate(`/threads/${id}`);
  };

  return (
    <div className='thread-list'>
      <button className='add-thread-btn' onClick={()=> navigate('/threadnew')}>+ Add Thread</button>
      {threads.map((thread) => (
        <ThreadItem
          key={thread.id}
          thread={thread}
          users={users}
          authUserId={authUser?.id}
          onUpVote={onUpVote}
          onDownVote={onDownVote}
          onClick={()=> onThreadClick(thread.id)}
        />
      ))}
    </div>
  );
}
export default Homepage;