import { BASE_PRICES } from "../constants";
import type { Location, Markets, PriceTable, ResourceType } from "./types";

export class MarketStore {
  private markets: Markets;

  constructor() {
    this.markets = this.initMarkets();
  }

  initMarkets(): Markets {
    const resources = Object.keys(BASE_PRICES) as ResourceType[];
    const locations: Location[] = ["earth","mars","venus","saturn","moon","europa"];

    const result: Markets = {} as Markets;
    for (const loc of locations) {
      const table = {} as PriceTable;
      for (const res of resources) {
        table[res] = this.generatePrices(res);
      }
      result[loc] = table;
    }

    return result;
  }

  generatePrices(type: ResourceType) {
    const basePrice = BASE_PRICES[type];

    // Normal price = base +/– 20 %
    const fluctuation = basePrice * (Math.random() * 0.4 - 0.2); // -20% až +20%
    const normal = Math.max(1, Math.round(basePrice + fluctuation));

    // High = normal + 10–30 %
    const high = Math.round(normal * (1 + 0.1 + Math.random() * 0.2));

    // Low = normal - 10–30 %
    const low = Math.max(1, Math.round(normal * (1 - (0.1 + Math.random() * 0.2))));

    return { low, normal, high };
  }

  updatePrices() {
    const resources = Object.keys(BASE_PRICES) as ResourceType[];
    for (const loc of Object.keys(this.markets) as Location[]) {
      for (const res of resources) {
        this.markets[loc][res] = this.generatePrices(res);
      }
    }
  }

  getPrices(location: Location) {
    if (!(location in this.markets)) {
      throw new Error('Invalid location');
    }
    return this.markets[location];
  }
}