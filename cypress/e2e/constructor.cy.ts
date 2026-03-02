const BUN_NAME = 'Краторная булка N-200i';
const MAIN_NAME = 'Биокотлета из марсианской Магнолии';
const ORDER_NUMBER = '12345';

describe('Конструктор бургера', () => {
  beforeEach(() => {

    cy.intercept('GET', '**/api/ingredients', { fixture: 'ingredients.json' }).as('getIngredients');
    cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' }).as('getUser');
    cy.intercept('POST', '**/api/orders', { fixture: 'order.json' }).as('postOrder');

    // Авторизация
    cy.setCookie('accessToken', 'test-token');
    window.localStorage.setItem('refreshToken', 'test-refresh-token');

    cy.visit('/');
    cy.wait('@getIngredients');
  });

  afterEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  describe('работа с ингредиентами', () => {
    it('прорисовка ингридиентов и добавление в конструктор', () => {
      cy.contains(BUN_NAME).should('exist');
      
      // булка
      cy.contains(BUN_NAME).parents('[data-cy="ingredient"]').find('button').click({ force: true });
      
      // начинка
      cy.contains(MAIN_NAME).parents('[data-cy="ingredient"]').find('button').click({ force: true });

      // проверка
      cy.get('[data-cy="constructor-container"]').should('contain', BUN_NAME);
      cy.get('[data-cy="constructor-container"]').should('contain', MAIN_NAME);
    });
  });

  describe('Модальные окна', () => {
    it('открытие и закрытие моального окна ингредиента', () => {
      cy.contains(BUN_NAME).click({ force: true });
      
      cy.get('[data-cy="modal"]').should('be.visible').and('contain', 'Детали ингредиента');
      cy.get('[data-cy="modal"]').should('contain', BUN_NAME);

      cy.get('[data-cy="modal-close-button"]').click({ force: true });
      cy.get('[data-cy="modal"]').should('not.exist');
    });

    it('закрытие окна по клику вне окна (оверлей)', () => {
      cy.contains(BUN_NAME).click({ force: true });
      
      cy.get('[data-cy="modal-overlay"]').click({ force: true });
      cy.get('[data-cy="modal"]').should('not.exist');
    });
  });

  describe('оформление заказа', () => {
    it('Все вместе, сборка, заказ, очистка', () => {

      // Собираем бургер
      cy.contains(BUN_NAME).parents('[data-cy="ingredient"]').find('button').click({ force: true });
      cy.contains(MAIN_NAME).parents('[data-cy="ingredient"]').find('button').click({ force: true });

      // Нажимаем оформить
      cy.get('button').contains('Оформить заказ').click({ force: true });

      // Ждем ответа и проверяем номер заказа в окне
      cy.wait('@postOrder');
      cy.get('[data-cy="modal"]').should('exist').and('contain', ORDER_NUMBER);

      // Закрываем окно заказа
      cy.get('[data-cy="modal-close-button"]').click({ force: true });
      cy.get('[data-cy="modal"]').should('not.exist');

      // Проверяем очистку конструктора
      cy.get('[data-cy="constructor-container"]')
        .should('not.contain', MAIN_NAME)
        .and('contain', 'Выберите булки');
    });
  });
});
