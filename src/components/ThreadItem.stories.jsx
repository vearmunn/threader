
import ThreadItem from './ThreadItem';

export default {
  title: 'Components/ThreadItem',
  component: ThreadItem,
  tags: ['autodocs'],
  argTypes: {
    onUpVote: { action: 'upvoted' },
    onDownVote: { action: 'downvoted' },
    onClick: { action: 'thread clicked' },
  },
};

const mockThread = {
  id: 'thread-1',
  title: 'How to improve my React skills?',
  body: 'I have been learning React for a while now. I understand components, props, state, and hooks, but I still struggle with structuring larger applications. What are some good ways to improve?',
  category: 'Programming',
  createdAt: '2026-12-20T10:00:00.000Z',
  ownerId: 'user-1',
  upVotesBy: ['user-2', 'user-3'],
  downVotesBy: ['user-4'],
};

const mockUsers = [
  {
    id: 'user-1',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
];

const defaultArgs = {
  thread: mockThread,
  users: mockUsers,
  authUserId: 'user-2',
};

export const Default = {
  args: {
    ...defaultArgs,
  },
};

export const UpVoted = {
  args: {
    ...defaultArgs,
    authUserId: 'user-2',
  },
};

export const DownVoted = {
  args: {
    ...defaultArgs,
    authUserId: 'user-4',
  },
};

export const LongBody = {
  args: {
    ...defaultArgs,
    thread: {
      ...mockThread,
      body: 'This is a longer thread body. '.repeat(15),
    },
  },
};
