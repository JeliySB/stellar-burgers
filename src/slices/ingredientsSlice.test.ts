import { TIngredient } from '@utils-types';
import ingredientsReducer, { fetchIngredients } from './ingredientsSlice';

const mockIngredients: TIngredient[] = [
  {
    _id: '2',
    name: 'ингредиент',
    type: 'main',
    proteins: 800,
    fat: 800,
    carbohydrates: 300,
    calories: 2674,
    price: 3000,
    image: '',
    image_mobile: '',
    image_large: ''
  }
];

const initialState = {
  ingredients: [],
  loading: false,
  error: null
};

describe('Ingredient Slice', () => {
  test('должен возвращать начальное состояние', () => {
    expect(ingredientsReducer(undefined, { type: 'UNKNOWN' })).toEqual(
      initialState
    );
  });

  test('должен установить loading в true при pending', () => {
    const action = { type: fetchIngredients.pending.type };
    const actualState = ingredientsReducer(initialState, action);

    expect(actualState.loading).toBe(true);
    expect(actualState.error).toBeNull();
  });

  test('должен сохранить данные и выключить загрузку при fulfilled', () => {
    const action = {
      type: fetchIngredients.fulfilled.type,
      payload: mockIngredients
    };
    const actualState = ingredientsReducer(
      { ...initialState, loading: true },
      action
    );

    expect(actualState.loading).toBe(false);
    expect(actualState.ingredients).toEqual(mockIngredients);
    expect(actualState.error).toBeNull();
  });

  test('установка ошибкипри rejected', () => {
    const action = {
      type: fetchIngredients.rejected.type,
      error: { message: 'Ошибка сервера' }
    };
    const actualState = ingredientsReducer(
      { ...initialState, loading: true },
      action
    );

    expect(actualState.loading).toBe(false);
    expect(actualState.error).toBe('Ошибка сервера');
  });
});
