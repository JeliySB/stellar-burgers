import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  orderBurgerApi,
  getOrdersApi,
  getFeedsApi,
  getOrderByNumberApi
} from '../utils/burger-api';
import { TOrder } from '@utils-types';

interface OrderState {
  orderData: TOrder | null;
  selectedOrder: TOrder | null;
  userOrders: TOrder[];
  feed: TOrder[];
  total: number;
  totalToday: number;
  orderRequest: boolean;
  error: string | null;
}

const initialState: OrderState = {
  orderData: null,
  selectedOrder: null,
  userOrders: [],
  feed: [],
  total: 0,
  totalToday: 0,
  orderRequest: false,
  error: null
};

export const fetchOrderByNumber = createAsyncThunk(
  'order/fetchOrderByNumber',
  async (number: number) => {
    const response = await getOrderByNumberApi(number);
    return response.orders[0];
  }
);

export const fetchOrderFeed = createAsyncThunk(
  'order/fetchOrderFeed',
  async () => await getFeedsApi()
);

export const fetchUserOrders = createAsyncThunk(
  'order/fetchUserOrders',
  async () => await getOrdersApi()
);
export const placeOrder = createAsyncThunk(
  'order/placeOrder',
  async (ingredientIds: string[]) => {
    const response = await orderBurgerApi(ingredientIds);
    return response.order;
  }
);

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrder: (state) => {
      state.orderData = null;
    },
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.orderRequest = false;
        const newOrder = {
          ...(action.payload as unknown as TOrder),
          ingredients: []
        };

        state.orderData = newOrder;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.orderRequest = false;
        state.error = action.error.message || 'Ошибка оформления заказа';
      })

      .addCase(fetchOrderByNumber.fulfilled, (state, action) => {
        state.selectedOrder = action.payload;
      })

      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.userOrders = action.payload;
      })

      .addCase(fetchOrderFeed.fulfilled, (state, action) => {
        state.feed = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      });
  }
});

export const { clearOrder, clearSelectedOrder } = orderSlice.actions;
export default orderSlice.reducer;
