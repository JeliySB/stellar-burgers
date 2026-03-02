import { rootReducer } from './store';

describe('Тест rootReducer', () => {
  test('возвращение при неизвестном экшене', () => {
    // вызов unknown
    const state = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });

    // сравнение
    expect(state).toEqual(rootReducer(undefined, { type: '@@INIT' }));
  });

  test('структура стейта должна содержать все необходимые слайсы', () => {
    const state = rootReducer(undefined, { type: '@@INIT' });

    // проверка
    expect(state).toHaveProperty('ingredients');
    expect(state).toHaveProperty('user');
    expect(state).toHaveProperty('burgerConstructor');
    expect(state).toHaveProperty('order');
  });
});
