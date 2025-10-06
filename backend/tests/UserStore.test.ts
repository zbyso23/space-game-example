import { describe, it, expect, beforeEach } from 'vitest';
import { UserStore } from '../src/stores/UserStore';
import type { Resource } from '../src/stores/types';

describe('UserStore', () => {
  let store: UserStore;

  beforeEach(() => {
    store = new UserStore('TestShip');
  });

  it('should initialize with 1000 credits', () => {
    expect(store.getBalance()).toBe(1000);
  });

  it('should buy and sell correctly', () => {
    const resource: Resource = {
      type: 'water',
      quality: 'normal',
      amount: 5
    };

    const price = store.markets.getPrices('earth').water.normal;
    store.buy('earth', resource);
    expect(store.getBalance()).toBe(1000 - price * 5);

    store.sell('earth', resource);
    expect(store.getBalance()).toBe(1000);
  });
});
