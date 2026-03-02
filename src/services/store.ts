import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';

import ingredientsReducer from '../slices/ingredientsSlice';
import userReducer from '../slices/userSlice';
import constructorReducer from '../slices/constructorSlice';
import orderReducer from '../slices/orderSlice';

export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  user: userReducer,
  burgerConstructor: constructorReducer,
  order: orderReducer
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export const selectOrders = (state: RootState) => state.order.feed;

export const selectOrderStats = (state: RootState) => ({
  total: state.order.total,
  totalToday: state.order.totalToday
});

/** заказы юз */
export const selectUserOrders = (state: RootState) => state.order.userOrders;

export const selectOrderRequest = (state: RootState) =>
  state.order.orderRequest;

export default store;
