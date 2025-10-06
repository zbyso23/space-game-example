import { describe, it, beforeAll, expect } from 'vitest';
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:4000';

let token: string;

describe('API E2E Integration', () => {
  const userState = {
    name: 'TestUser',
    money: expect.any(Number),
    inventory: expect.any(Array),
    markets: expect.any(Object)
  };

  beforeAll(async () => {
    const res = await fetch(`${BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'TestUser' })
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    token = (data as any).token;
    expect(typeof token).toBe('string');
  });

  it('should fetch /api/me with user state', async () => {
    const res = await fetch(`${BASE_URL}/api/me`, {
      headers: { 'x-token': token }
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toMatchObject(userState);
  });

  it('should fetch market prices for earth', async () => {
    const res = await fetch(`${BASE_URL}/api/market/earth`, {
      headers: { 'x-token': token }
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect((data as any).prices).toMatchObject({
      water: expect.any(Object),
      protein: expect.any(Object),
      helium3: expect.any(Object),
      thorium: expect.any(Object)
    });
  });

  it('should allow buying a resource', async () => {
    const res = await fetch(`${BASE_URL}/api/buy`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-token': token
      },
      body: JSON.stringify({
        location: 'earth',
        resource: {
          type: 'water',
          quality: 'low',
          amount: 1
        }
      })
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toMatchObject(userState);
  });

  it('should allow selling the resource back', async () => {
    const res = await fetch(`${BASE_URL}/api/sell`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-token': token
      },
      body: JSON.stringify({
        location: 'earth',
        resource: {
          type: 'water',
          quality: 'low',
          amount: 1
        }
      })
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toMatchObject(userState);
  });

  it('should fail with missing token', async () => {
    const res = await fetch(`${BASE_URL}/api/me`);
    expect(res.status).toBe(401);
    const data = await res.json();
    expect((data as any).error).toBe('Missing or invalid token');
  });

  it('should fail when buying more than balance allows', async () => {
    const res = await fetch(`${BASE_URL}/api/buy`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-token': token
      },
      body: JSON.stringify({
        location: 'earth',
        resource: {
          type: 'helium3',
          quality: 'high',
          amount: 1000000
        }
      })
    });
    expect(res.status).toBe(400);
    const data = await res.json();
    expect((data as any).error).toMatch(/Not\senough\scredit/i);
  });
});