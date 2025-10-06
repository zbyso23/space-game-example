import { describe, it, expect, beforeEach } from 'vitest';
import { InventoryStore } from '../src/stores/InventoryStore';
import type { Resource } from '../src/stores/types';

describe('InventoryStore', () => {
  let store: InventoryStore;

  beforeEach(() => {
    store = new InventoryStore();
  });

  it('should initialize empty store', () => {
    expect(store.getState()).toEqual([]);
  });

  it('shound load and unload cargo', () => {
    const resourceLoad: Resource = {
      type: 'helium3',
      quality: 'low',
      amount: 10
    };
    store.load(resourceLoad);
    expect(store.getState()).toEqual([resourceLoad]);
    const resourceUnload: Resource = {
      type: 'helium3',
      quality: 'low',
      amount: 10
    };
    store.unload(resourceUnload);
    expect(store.getState()).toEqual([]);
  });

  it('shound load different cargo', () => {
    const resourceLow: Resource = {
      type: 'helium3',
      quality: 'low',
      amount: 1
    };
    const resourceHigh: Resource = {
      type: 'helium3',
      quality: 'high',
      amount: 3
    };
    store.load(resourceLow);
    store.load(resourceHigh);
    expect(store.getState()).toEqual([resourceLow, resourceHigh]);
  });
});