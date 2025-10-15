export const en = {
  common: {
    items: {
      zero: 'No products',
      one: '{{count}} product',
      two: '{{count}} products',
      few: '{{count}} products',
      many: '{{count}} products',
      other: '{{count}} products'
    },
    loading: '⏳ Loading…',
    startGame: 'Start Game',
    shipName: 'Enter ship name',
  },
  main: {
    name: 'Name',
    location: 'Location',
    money: 'Money',
    travel: 'Travel',
  },
  trade: {
    buy: 'Buy',
    sell: 'Sell',
    price: 'Price',
    amount: 'Amount',
    type: 'Type',
    quality: 'Quality',
  },
  planets: {
    earth: 'Earth',
    mars: 'Mars',
    venus: 'Venus',
    saturn: 'Saturn',
    moon: 'Moon',
    europa: 'Europa',
  },
  resourceType: {
    water: 'Water',
    protein: 'Protein',
    helium3: 'Helium-3',
    thorium: 'Thorium',
  },
  resourceQuality: {
    low: 'low',
    normal: 'normal',
    high: 'high',
  },
  errors: {
    cannotFindResource: 'Cannot find resource',
    somethingWrong: 'Something is wrong 😢',

  }
} as const;

type DeepStringShape<T> = {
  [K in keyof T]: T[K] extends object ? DeepStringShape<T[K]> : string;
};

export type TranslationSchema = DeepStringShape<typeof en>;