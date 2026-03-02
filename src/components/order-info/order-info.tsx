import { FC, useMemo, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from '../../services/store';
import { fetchOrderByNumber } from '../../slices/orderSlice';
import { OrderInfoUI } from '../ui/order-info';
import { Preloader } from '../ui/preloader';
import { TIngredient } from '@utils-types';

import styles from './order-info.module.css';

export const OrderInfo: FC = () => {
  const { number } = useParams<{ number: string }>();
  const location = useLocation();
  const dispatch = useDispatch();

  const isModal = !!location.state?.background;

  const ingredients = useSelector((state) => state.ingredients.ingredients);

  const orderData = useSelector((state) => {
    const allOrders = [...state.order.feed, ...state.order.userOrders];
    const found = allOrders.find((o) => o.number === Number(number));
    return found || state.order.selectedOrder;
  });

  useEffect(() => {
    if (!orderData && number) {
      dispatch(fetchOrderByNumber(Number(number)));
    }
  }, [dispatch, orderData, number]);

  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);
    type TIngredientsWithCount = {
      [key: string]: TIngredient & { count: number };
    };

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) acc[item] = { ...ingredient, count: 1 };
        } else {
          acc[item].count++;
        }
        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return { ...orderData, ingredientsInfo, date, total };
  }, [orderData, ingredients]);

  if (!orderInfo) return <Preloader />;

  return (
    <div className={isModal ? '' : styles.container}>
      {!isModal && (
        <h2
          className='text text_type_digits-default mb-10'
          style={{ textAlign: 'center', width: '100%' }}
        >
          #{orderInfo.number}
        </h2>
      )}
      <OrderInfoUI orderInfo={orderInfo} />
    </div>
  );
};
