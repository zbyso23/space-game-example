import type { TranslationSchema } from './en';

export const cs: TranslationSchema = {
  trade: {
    buy: 'Koupit',
    sell: 'Prodat',
    price: 'Cena',
    amount: 'Mnozstvi',
    type: 'Typ',
    quality: 'Kvalita'
  },
  common: {
    items: {
      zero: 'Žádné produkty',
      one: '{{count}} produkt',
      two: '{{count}} produkty',
      few: '{{count}} produkty',
      many: '{{count}} produktů',
      other: '{{count}} produktů',
    },
    loading: '⏳ Načítání…',
    startGame: 'Zacit hru',
    shipName: 'Zadejte nazev lodi',
  },
  main: {
    name: 'Jmeno',
    location: 'Planeta',
    money: 'Kredity',
    travel: 'Cestovat',
  },
  planets: {
    'earth': 'Zeme',
    'mars': 'Mars',
    'venus': 'Venuse',
    'saturn': 'Saturn',
    'moon': 'Mesic',
    'europa': 'Europa',
  },
  resourceType: {
    water: 'Voda',
    protein: 'Protein',
    helium3: 'Helium-3',
    thorium: 'Torium',
  },
  resourceQuality: {
    low: 'nizka',
    normal: 'normalni',
    high: 'vysoka',
  },
  errors: {
    cannotFindResource: 'Nedostatek zdroju',
    somethingWrong: 'Něco se pokazilo 😢',
  }
};