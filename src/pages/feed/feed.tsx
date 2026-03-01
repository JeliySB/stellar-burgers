import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { FC, useEffect } from 'react';

import { useDispatch, useSelector } from '../../services/store';
import { fetchOrderFeed } from '../../slices/orderSlice';

export const Feed: FC = () => {
  const dispatch = useDispatch();

  const { feed, orderRequest } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchOrderFeed());
  }, [dispatch]);

  const handleGetFeeds = () => {
    dispatch(fetchOrderFeed());
  };

  if (orderRequest && !feed.length) {
    return <Preloader />;
  }

  return <FeedUI orders={feed} handleGetFeeds={handleGetFeeds} />;
};
