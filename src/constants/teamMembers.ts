export interface TeamMember {
  id: string;
  name: string;
  githubLogin: string;
  githubUrl: string;
  role: string;
  contributions: string[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dev-1',
    name: 'Олег Мельников',
    githubLogin: '@Oleg-Melnikow',
    githubUrl: 'https://github.com/Oleg-Melnikow',
    role: 'Frontend Developer',
    contributions: [
      'Спроектировал и реализовал управление состоянием корзины на Zustand с сохранением данных в localStorage (persist + partialize) и автоматическим пересчётом итогов',
      'Написал маппер преобразования товаров из WordPress / WooCommerce REST API в плоскую модель корзины (mapProductToCartItem) с защитой от некорректных цен и медиафайлов',
      'Разработал интерфейс корзины (CartPage, CartItemCard, CartSummary, EmptyCart) с изменением количества, блокировкой уменьшения ниже 1 и очисткой заказа',
      'Реализовал систему промокодов (PromoCodeForm) с регистронезависимой валидацией, защитой от повторного применения и динамическим пересчётом скидки',
      'Сверстал страницу детальной информации о товаре (/catalog/:id) с загрузкой данных по API (useProduct + AbortController), техническими характеристиками (ProductSpecs), хлебными крошками и экраном «Товар не найден» (ProductNotFound)',
      'Настроил тестовое окружение (Vitest + jsdom), покрыл бизнес-логику unit-тестами по TDD и настроил автоматическую проверку качества кода перед коммитами через Husky и lint-staged',
    ],
  },
  {
    id: 'dev-2',
    name: 'Александр Хохряков',
    githubLogin: '@alexandrkhokh',
    githubUrl: 'https://github.com/alexandrkhokh',
    role: 'Frontend Developer',
    contributions: [
      'Настроил сборку с dev-прокси к WordPress REST API',
      'Интегрировал каталог товаров с WordPress REST API: типизация Product, компонент вывода карточки товара ArchiveProductCard в категории, состояния загрузки, ошибки и пустого результата',
      'Расширил API на стороне WordPress: добавил цены и характеристики насосов (ACF), эндпоинт диапазонов значений и фильтрацию товаров по ним',
      'Разработал слайдер диапазона InputRange с двумя ползунками на нативных input[type="range"]',
      'Реализовал серверную фильтрацию по мощности, напору и расходу с debounce и отменой устаревших запросов через AbortController',
      'Реализовал пагинацию каталога и выбор количества товаров на странице (Dropdown) с тестом',
      'Построил основу стилей на SCSS: переменные, сетка, типографика, миксины и утилиты',
      'Сверстал шапку, подвал, логотип и карточки каталога',
      'Разработал слайдер товаров на главной странице (ProductSlider) на CSS scroll-snap со стрелками и адаптивным числом карточек',
      'Добавил в меню ссылку на корзину (CartLink) со счётчиком товаров',
      'Покрыл тестами ограничение ползунков InputRange, отложенную отправку фильтров и возврат каталога на первую страницу',
    ],
  },
];
