import constructorReducer, {
  addIngredient,
  removeIngredient,
  moveIngredientUp,
  moveIngredientDown,
  resetConstructor
} from './constructorSlice';
import { TIngredient, TConstructorIngredient } from '@utils-types';

describe('Тестирование burgerConstructor', () => {
  const initialState = {
    bun: null,
    ingredients: []
  };

  const mockBun: TIngredient = {
    _id: '1',
    name: 'Булка',
    type: 'bun',
    price: 100,
    proteins: 10,
    fat: 10,
    carbohydrates: 10,
    calories: 100,
    image: '',
    image_large: '',
    image_mobile: ''
  };

  const mockMain: TIngredient = {
    _id: '2',
    name: 'Начинка',
    type: 'main',
    price: 200,
    proteins: 20,
    fat: 20,
    carbohydrates: 20,
    calories: 200,
    image: '',
    image_large: '',
    image_mobile: ''
  };

  test('добавляет булку addIngredient', () => {
    const state = constructorReducer(initialState, addIngredient(mockBun));
    expect(state.bun).toEqual(
      expect.objectContaining({ _id: '1', type: 'bun' })
    );
    expect(state.bun).toHaveProperty('id');
  });

  test('добавляет ингредиент в массив ingredients', () => {
    const state = constructorReducer(initialState, addIngredient(mockMain));
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toEqual(
      expect.objectContaining({ _id: '2', type: 'main' })
    );
    expect(state.ingredients[0]).toHaveProperty('id');
  });

  test('удаление ингридеинта по id', () => {
    const stateWithItem = {
      bun: null,
      ingredients: [
        { ...mockMain, id: 'test-uuid-123' } as TConstructorIngredient
      ]
    };

    const state = constructorReducer(
      stateWithItem,
      removeIngredient('test-uuid-123')
    );
    expect(state.ingredients).toHaveLength(0);
  });

  test('перемещение ингридиента вверх (moveIngredientUp)', () => {
    const stateWithItems = {
      bun: null,
      ingredients: [
        { ...mockMain, _id: '1', id: 'id1' },
        { ...mockMain, _id: '2', id: 'id2' }
      ] as TConstructorIngredient[]
    };

    const state = constructorReducer(stateWithItems, moveIngredientUp(1));
    expect(state.ingredients[0]._id).toBe('2');
    expect(state.ingredients[1]._id).toBe('1');
  });

  test('перемещение ингридиента вниз (moveIngredientDown)', () => {
    const stateWithItems = {
      bun: null,
      ingredients: [
        { ...mockMain, _id: '1', id: 'id1' },
        { ...mockMain, _id: '2', id: 'id2' }
      ] as TConstructorIngredient[]
    };

    const state = constructorReducer(stateWithItems, moveIngredientDown(0));
    expect(state.ingredients[0]._id).toBe('2');
    expect(state.ingredients[1]._id).toBe('1');
  });

  test('очистка (resetConstructor)', () => {
    const filledState = {
      bun: mockBun,
      ingredients: [{ ...mockMain, id: 'id1' } as TConstructorIngredient]
    };

    const state = constructorReducer(filledState, resetConstructor());
    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(0);
  });
});
