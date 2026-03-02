import orderReducer, {
  placeOrder,
  fetchOrderFeed,
  clearOrder
} from './orderSlice';
import { TOrder } from '@utils-types';

describe('orderSlice extraReducers', () => {
  const initialState = {
    orderData: null,
    selectedOrder: null,
    userOrders: [],
    feed: [],
    total: 0,
    totalToday: 0,
    orderRequest: false,
    error: null
  };

  const mockOrder: TOrder = {
    _id: 'order123',
    status: 'done',
    name: 'Burger',
    createdAt: '2026-01-01',
    updatedAt: '2026-01-01',
    number: 1,
    ingredients: ['1', '2']
  };

  test(' orderRequest: true при placeOrder.pending', () => {
    const action = { type: placeOrder.pending.type };
    const state = orderReducer(initialState, action);

    expect(state.orderRequest).toBe(true);
    expect(state.error).toBeNull();
  });

  test('сохранение заказа при placeOrder.fulfilled', () => {
    const action = { type: placeOrder.fulfilled.type, payload: mockOrder };
    const state = orderReducer(initialState, action);

    expect(state.orderRequest).toBe(false);
    expect(state.orderData?.number).toBe(mockOrder.number);
    expect(state.orderData?.ingredients).toHaveLength(0);
  });

  test('обновление ленты при fetchOrderFeed.fulfilled', () => {
    const mockFeedResponse = {
      orders: [mockOrder],
      total: 100,
      totalToday: 10
    };
    const action = {
      type: fetchOrderFeed.fulfilled.type,
      payload: mockFeedResponse
    };
    const state = orderReducer(initialState, action);

    expect(state.feed).toEqual([mockOrder]);
    expect(state.total).toBe(100);
    expect(state.totalToday).toBe(10);
  });

  test('очистка данных при clearOrder', () => {
    const stateWithOrder = { ...initialState, orderData: mockOrder };
    const state = orderReducer(stateWithOrder, clearOrder());

    expect(state.orderData).toBeNull();
  });

  test(' установка ошибкии выключение orderRequest placeOrder.rejected', () => {
    const stateWithRequest = {
      ...initialState,
      orderRequest: true
    };

    const action = {
      type: placeOrder.rejected.type,
      error: { message: 'Ошибка оформления заказа' }
    };

    const state = orderReducer(stateWithRequest, action);

    expect(state.orderRequest).toBe(false);
    expect(state.error).toBe('Ошибка оформления заказа');
    expect(state.orderData).toBeNull();
  });

  test(' включает orderRequest и сбрасывает ошибку placeOrder.pending', () => {
    const stateWithError = {
      ...initialState,
      error: 'Старая ошибка',
      orderRequest: false
    };

    const action = { type: placeOrder.pending.type };
    const state = orderReducer(stateWithError, action);

    expect(state.orderRequest).toBe(true);
    expect(state.error).toBeNull();
  });

  test('обработка при пустых данных fetchOrderFeed.fulfilled', () => {
    const mockEmptyFeedResponse = {
      orders: [],
      total: 0,
      totalToday: 0
    };

    const action = {
      type: fetchOrderFeed.fulfilled.type,
      payload: mockEmptyFeedResponse
    };
    const state = orderReducer(initialState, action);

    expect(state.feed).toEqual([]);
    expect(state.total).toBe(0);
    expect(state.totalToday).toBe(0);
  });
});
