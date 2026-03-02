import { FC } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { useSelector } from '../../services/store';
import { Preloader } from '../ui/preloader';
import { IngredientDetailsUI } from '../ui/ingredient-details';
import styles from './ingredient-details.module.css';

export const IngredientDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  const isModal = !!(location.state as any)?.background;

  const { ingredients } = useSelector((state) => state.ingredients);
  const ingredientData = ingredients.find((item) => item._id === id);

  if (!ingredientData) {
    return <Preloader />;
  }

  return (
    <div
      className={styles.container}
      style={{ marginTop: isModal ? '0' : '80px' }}
    >
      {!isModal && (
        <h2 className={`${styles.title} text text_type_main-large mb-8`}>
          Детали ингредиента
        </h2>
      )}
      <IngredientDetailsUI ingredientData={ingredientData} />
    </div>
  );
};
