/**
 * Brew & Bloom — Static Configuration & Phase 1 Placeholder Data
 */

export const GAME_CONFIG = {
  title: 'BREW & BLOOM',
  subtitle: 'A little café, a lot of warmth.',
  version: 'v0.1.0 · Phase 1',
};

export const MENU_ITEMS = [
  {
    id: 'coffee',
    name: 'Coffee',
    price: 10,
    icon: 'assets/food/coffee.svg',
    hotkey: '1',
  },
  {
    id: 'matcha',
    name: 'Matcha',
    price: 15,
    icon: 'assets/food/matcha.svg',
    hotkey: '2',
  },
  {
    id: 'croissant',
    name: 'Croissant',
    price: 20,
    icon: 'assets/food/croissant.svg',
    hotkey: '3',
  },
  {
    id: 'cupcake',
    name: 'Cupcake',
    price: 15,
    icon: 'assets/food/cupcake.svg',
    hotkey: '4',
  },
  {
    id: 'cheesecake',
    name: 'Cheesecake',
    price: 25,
    icon: 'assets/food/cheesecake.svg',
    hotkey: '5',
  },
  {
    id: 'cookies',
    name: 'Cookies',
    price: 10,
    icon: 'assets/food/cookies.svg',
    hotkey: '6',
  },
];

export const PLACEHOLDER_HUD = {
  day: 1,
  coins: 120,
  remainingTime: '02:45',
  satisfaction: 4.8,
  satisfactionPercent: 92,
};

export const PLACEHOLDER_CUSTOMERS = [
  {
    slot: 1,
    name: 'Maple',
    sprite: 'assets/characters/customer-1.svg',
    orderId: 'coffee',
    patience: 86,
  },
  {
    slot: 2,
    name: 'Clover',
    sprite: 'assets/characters/customer-2.svg',
    orderId: 'cheesecake',
    patience: 60,
  },
  {
    slot: 3,
    name: 'Rowan',
    sprite: 'assets/characters/customer-3.svg',
    orderId: 'croissant',
    patience: 34,
  },
];

export const PLACEHOLDER_OBJECTIVES = [
  {
    id: 'obj-orders',
    text: 'Greet guests & serve 5 orders (0/5)',
    done: false,
  },
  {
    id: 'obj-rating',
    text: 'Keep satisfaction above 4.0★',
    done: true,
  },
  {
    id: 'obj-menu',
    text: 'Inspect all 6 kitchen items',
    done: false,
  },
];

export const TUTORIAL_STEPS = [
  {
    step: 'Step 01',
    title: 'Welcome Your Guests',
    text: 'Customers enter from the rainy street and wait along the wooden service counter.',
  },
  {
    step: 'Step 02',
    title: 'Read Order Bubbles',
    text: 'Check each customer’s order bubble and patience bar to prioritize who to serve first.',
  },
  {
    step: 'Step 03',
    title: 'Pick from the Kitchen',
    text: 'Select drinks and pastries in the kitchen tray (or press keys 1–6) to prepare an order.',
  },
  {
    step: 'Step 04',
    title: 'Bloom Your Café',
    text: 'Earn coins and satisfaction to unlock cozy upgrades in upcoming phases.',
  },
];

export const END_OF_DAY_PREVIEW = {
  day: 1,
  ordersServed: '8 / 10',
  coinsEarned: '+135 coins',
  satisfaction: '4.8 ★',
  objectivesCleared: '2 / 3',
  note: 'Phase 1 preview ledger — live day-cycle scoring arrives in Phase 2.',
};
