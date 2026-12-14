/**
 * test scenario for threadDetailReducer
 *
 * - threadDetailReducer function
 *   - should return the initial state when given by unknown action
 *   - should return the thread detail when given by RECEIVE_THREAD_DETAIL action
 *   - should add a comment to the thread when given ADD_COMMENT action
 *   - should return the thread with the toggled upvote when given UPVOTE_THREAD action
 *   - should return the thread with the toggled downvote when given DOWNVOTE_THREAD action
 *   - should remove upvote when user downvotes a thread
 *   - should remove downvote when user upvotes a thread
 */

import { describe, it, expect  } from 'vitest';
import threadDetailReducer from './reducer';

describe('threadDetailReducer function', () => {
  it('should return the initial state when given by unknown action', () => {
    const initialState = [];
    const action = { type: 'UNKNOWN' };

    const nextState = threadDetailReducer(initialState, action);

    expect(nextState).toEqual(initialState);

  });

  it('should return the thread detail when given RECEIVE_THREAD_DETAIL action', () => {

    const initialState = null;

    const action = {
      type: 'RECEIVE_THREAD_DETAIL',
      payload: {
        thread: {
          id: 'thread-1',
          title: 'Thread Pertama',
          body: 'Ini adalah thread pertama',
          category: 'General',
          createdAt: '2021-06-21T07:00:00.000Z',
          owner: {
            id: 'users-1',
            name: 'John Doe',
            avatar: 'https://generated-image-url.jpg',
          },
          upVotesBy: [],
          downVotesBy: [],
          comments: [
            {
              id: 'comment-1',
              content: 'Ini adalah komentar pertama',
              createdAt: '2021-06-21T07:00:00.000Z',
              owner: {
                id: 'users-1',
                name: 'John Doe',
                avatar: 'https://generated-image-url.jpg',
              },
              upVotesBy: [],
              downVotesBy: [],
            },
          ],
        },
      },
    };

    const nextState = threadDetailReducer(initialState, action);

    expect(nextState).toEqual(action.payload.thread);
  });

  it('should add a comment to the thread when given ADD_COMMENT action', () => {
    const thread = {
      id: 'thread-1',
      title: 'Thread Pertama',
      comments: [],
    };

    const action = {
      type: 'ADD_COMMENT',
      payload: {
        threadId: 'thread-1',
        comment: {
          id: 'comment-1',
          content: 'Ini adalah komentar pertama',
          createdAt: '2021-06-21T07:00:00.000Z',
          upVotesBy: [],
          downVotesBy: [],
          owner: {
            id: 'users-1',
            name: 'John Doe',
            email: 'john@example.com',
          },
        },
      },
    };

    const nextState = threadDetailReducer(thread, action);

    expect(nextState.comments).toEqual([action.payload.comment]);
  });

  it('should add an upvote to the thread when given UPVOTE_THREAD action', () => {
    const initialState = {
      id: 'thread-1',
      title: 'Thread Pertama',
      body: 'Ini adalah thread pertama',
      category: 'General',
      createdAt: '2021-06-21T07:00:00.000Z',
      owner: {
        id: 'users-1',
        name: 'John Doe',
        avatar: 'https://generated-image-url.jpg',
      },
      upVotesBy: [],
      downVotesBy: [],
      comments: [
        {
          id: 'comment-1',
          content: 'Ini adalah komentar pertama',
          createdAt: '2021-06-21T07:00:00.000Z',
          owner: {
            id: 'users-1',
            name: 'John Doe',
            avatar: 'https://generated-image-url.jpg',
          },
          upVotesBy: [],
          downVotesBy: [],
        },
      ],
    };

    const action = {
      type: 'UPVOTE_THREAD',
      payload: {
        threadId: 'thread-1',
        userId: 'users-1',
      },
    };

    const nextState = threadDetailReducer(initialState, action);

    expect(nextState.upVotesBy).toEqual(['users-1']);
  });

  it('should add a downvote to the thread when given DOWNVOTE_THREAD action', () => {
    const initialState = {
      id: 'thread-1',
      title: 'Thread Pertama',
      body: 'Ini adalah thread pertama',
      category: 'General',
      createdAt: '2021-06-21T07:00:00.000Z',
      owner: {
        id: 'users-1',
        name: 'John Doe',
        avatar: 'https://generated-image-url.jpg',
      },
      upVotesBy: [],
      downVotesBy: [],
      comments: [
        {
          id: 'comment-1',
          content: 'Ini adalah komentar pertama',
          createdAt: '2021-06-21T07:00:00.000Z',
          owner: {
            id: 'users-1',
            name: 'John Doe',
            avatar: 'https://generated-image-url.jpg',
          },
          upVotesBy: [],
          downVotesBy: [],
        },
      ],
    };

    const action = {
      type: 'DOWNVOTE_THREAD',
      payload: {
        threadId: 'thread-1',
        userId: 'users-1',
      },
    };

    const nextState = threadDetailReducer(initialState, action);

    expect(nextState.downVotesBy).toEqual(['users-1']);
  });

  it('should add an upvote to the thread when given UPVOTE_THREAD action', () => {
    const thread = {
      id: 'thread-1',
      upVotesBy: [],
      downVotesBy: [],
    };

    const action = {
      type: 'UPVOTE_THREAD',
      payload: {
        threadId: 'thread-1',
        userId: 'users-1',
      },
    };

    const nextState = threadDetailReducer(thread, action);

    expect(nextState.upVotesBy).toEqual(['users-1']);
  });

  it('should add a downvote to the thread when given DOWNVOTE_THREAD action', () => {
    const thread = {
      id: 'thread-1',
      upVotesBy: [],
      downVotesBy: [],
    };

    const action = {
      type: 'DOWNVOTE_THREAD',
      payload: {
        threadId: 'thread-1',
        userId: 'users-1',
      },
    };

    const nextState = threadDetailReducer(thread, action);

    expect(nextState.downVotesBy).toEqual(['users-1']);
  });
});