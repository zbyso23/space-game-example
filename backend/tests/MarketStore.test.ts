import { describe, it, expect, beforeEach } from 'vitest';
import { MarketStore } from '../src/stores/MarketStore';
import type { Location, PriceTable } from '../src/stores/types';

describe('MarketStore', () => {
    let store: MarketStore;
  
    beforeEach(() => {
      store = new MarketStore();
    });

    // Ensure price tiers are logically ordered: low < normal < high
    it('should initialize market prices conrrectly', () => {
      const location: Location = 'europa';
      const prices: PriceTable = store.getPrices(location);
      Object.entries(prices).forEach(([type, table]) => {

        const { low, normal, high } = table;
        expect(normal).toBeGreaterThan(low);
        expect(normal).toBeLessThan(high);
      });
    });

    it('should throw if location is invalid', () => {
      expect(() => store.getPrices('pluto' as Location)).toThrow();
    });
});
