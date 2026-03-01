import { FC } from 'react';
import { useSelector } from '../../services/store';
import { TOrder } from '@utils-types';
import { FeedInfoUI } from '../ui/feed-info';

const getOrders = (orders: TOrder[], status: string): number[] =>
  orders
    .filter((item) => item.status === status)
    .map((item) => item.number)
    .slice(0, 20);

export const FeedInfo: FC = () => {
  const { feed, total, totalToday } = useSelector((state) => state.order);

  const feedStats = {
    total,
    totalToday
  };

  const readyOrders = getOrders(feed, 'done');
  const pendingOrders = getOrders(feed, 'pending');

  return (
    <FeedInfoUI
      readyOrders={readyOrders}
      pendingOrders={pendingOrders}
      feed={feedStats}
    />
  );
};
