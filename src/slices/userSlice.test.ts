import userReducer, {
  loginUser,
  registerUser,
  logoutUser,
  checkUserAuth,
  updateUser
} from './userSlice';
import { TUser } from '@utils-types';

describe('userSlice extraReducers', () => {
  const initialState = {
    data: null,
    isAuthChecked: false,
    error: null
  };

  const mockUser: TUser = {
    email: 'test@example.com',
    name: 'Test_User'
  };

  test('установка данных пользователя loginUser.fulfilled', () => {
    const action = { type: loginUser.fulfilled.type, payload: mockUser };
    const state = userReducer(initialState, action);

    expect(state.data).toEqual(mockUser);
    expect(state.isAuthChecked).toBe(true);
    expect(state.error).toBeNull();
  });

  test('должна быть ошибка при loginUser.rejected', () => {
    const action = {
      type: loginUser.rejected.type,
      error: { message: 'Ошибка входа' }
    };
    const state = userReducer(initialState, action);

    expect(state.error).toBe('Ошибка входа');
    expect(state.data).toBeNull();
  });

  test('должен устанавливать isAuthChecked: true при checkUserAuth.fulfilled', () => {
    const action = { type: checkUserAuth.fulfilled.type, payload: mockUser };
    const state = userReducer(initialState, action);

    expect(state.data).toEqual(mockUser);
    expect(state.isAuthChecked).toBe(true);
  });

  test('должна быть очистка при logoutUser.fulfilled', () => {
    const stateWithUser = {
      data: mockUser,
      isAuthChecked: true,
      error: null
    };
    const action = { type: logoutUser.fulfilled.type };
    const state = userReducer(stateWithUser, action);

    expect(state.data).toBeNull();
  });

  test('ошибка updateUser.rejected', () => {
    const action = {
      type: updateUser.rejected.type,
      error: { message: 'Ошибка обновления' }
    };
    const state = userReducer(initialState, action);

    expect(state.error).toBe('Ошибка обновления');
  });

  test(' установка данных пользователя registerUser.fulfilled', () => {
    const action = { type: registerUser.fulfilled.type, payload: mockUser };
    const state = userReducer(initialState, action);

    expect(state.data).toEqual(mockUser);
    expect(state.isAuthChecked).toBe(true);
    expect(state.error).toBeNull();
  });

  test('утановка ошибки registerUser.rejected', () => {
    const action = {
      type: registerUser.rejected.type,
      error: { message: 'Ошибка регистрации' }
    };
    const state = userReducer(initialState, action);

    expect(state.error).toBe('Ошибка регистрации');
    expect(state.data).toBeNull();
    expect(state.isAuthChecked).toBe(false);
  });

  test(' ошибка должна сбрасываться updateUser.pending', () => {
    const stateWithError = {
      ...initialState,
      error: 'Старая ошибка'
    };

    const action = { type: updateUser.pending.type };
    const state = userReducer(stateWithError, action);

    expect(state.error).toBeNull();
  });
});
