import { describe, it, expect, beforeEach } from 'vitest';
import { storeManager } from '../src/stores/StoreManager';

describe('StoreManager', () => {
  beforeEach(() => {
    storeManager.clear();
  });

  it('creates a new user store if one doesnt exist', () => {
    const name = 'alice';
    const user = storeManager.getUserStore(name);
    expect(user.name).toBe(name);
  });

  it('returns the same instance for the same user name', () => {
    const name = 'bob';
    const first = storeManager.getUserStore(name);
    const second = storeManager.getUserStore(name);
    expect(first).toBe(second);
  });

  it('returns a new instance after clear()', () => {
    const name = 'charlie';
    const before = storeManager.getUserStore(name);
    storeManager.clear();
    const after = storeManager.getUserStore(name);
    expect(before).not.toBe(after);
  });
});