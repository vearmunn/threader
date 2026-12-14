/**
 * test scenario
 *
 * - asyncRegisterUser thunk
 *   - should call register API and dispatch loading action when registration succeeds
 *   - should dispatch loading action and call alert when registration fails
 */


import { describe, beforeEach, afterEach, it, vi, expect } from 'vitest';
import api from '../../utils/api';
import { asyncRegisterUser } from './action';
import { setLoadingActionCreator } from '../isLoading/action';

const fakeUser = {
  email: 'john@example.com',
  name: 'John Doe',
  password: '123456',
};

const fakeErrorResponse = new Error('Email already registered');

describe('asyncRegisterUser thunk', () => {
  beforeEach(() => {
    api._register = api.register;
  });

  afterEach(() => {
    api.register = api._register;

    delete api._register;
    vi.restoreAllMocks();
  });

  it('should call register API and dispatch loading action when registration succeeds', async () => {
    // arrange
    api.register = () => Promise.resolve();

    const dispatch = vi.fn();
    api.register = vi.fn().mockResolvedValue();

    // action
    await asyncRegisterUser(fakeUser)(dispatch);

    // assert
    expect(api.register).toHaveBeenCalledWith(fakeUser);
    expect(dispatch).toHaveBeenCalledWith(setLoadingActionCreator(true));
    expect(dispatch).toHaveBeenCalledWith(setLoadingActionCreator(false));
  });

  it('should dispatch loading action and call alert when registration failed', async () => {
    // arrange
    api.register = () => Promise.reject(fakeErrorResponse);

    const fakeError = new Error('Registration failed');
    api.register = vi.fn().mockRejectedValue(fakeError);
    const dispatch = vi.fn();
    window.alert = vi.fn();

    // action
    await asyncRegisterUser(fakeUser)(dispatch);

    // assert
    expect(api.register).toHaveBeenCalledWith(fakeUser);
    expect(window.alert).toHaveBeenCalledWith(fakeError.message);
    expect(dispatch).toHaveBeenCalledWith(setLoadingActionCreator(true));
    expect(dispatch).toHaveBeenCalledWith(setLoadingActionCreator(false));
  });
});
