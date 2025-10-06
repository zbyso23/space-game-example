import { describe, it, beforeAll, expect } from 'vitest';
import request from 'supertest';
import { createServer } from '../src/createServer';

const app = createServer();

let token: string;

describe('API Integration', () => {
  const userState = {
    name: 'TestUser',
    money: expect.any(Number),
    inventory: expect.any(Array),
    markets: expect.any(Object)
  };

  beforeAll(async () => {
    const res = await request(app).post('/api/login').send({ name: 'TestUser' });
    expect(res.status).toBe(200);
    token = res.body.token;
    expect(typeof token).toBe('string');
  });

  it('should fetch /api/me with user state', async () => {
    const res = await request(app).get('/api/me').set('x-token', token);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject(userState);
  });

  it('should fetch market prices for earth', async () => {
    const res = await request(app).get('/api/market/earth').set('x-token', token);
    expect(res.status).toBe(200);
    expect(res.body.prices).toMatchObject({
      water: expect.any(Object),
      protein: expect.any(Object),
      helium3: expect.any(Object),
      thorium: expect.any(Object)
    });
  });

  it('should allow buying a resource', async () => {
    const buyRes = await request(app)
      .post('/api/buy')
      .set('x-token', token)
      .send({
        location: 'earth',
        resource: {
          type: 'water',
          quality: 'low',
          amount: 1
        }
      });
    expect(buyRes.status).toBe(200);
    expect(buyRes.body).toMatchObject(userState);
  });

  it('should allow selling the resource back', async () => {
    const sellRes = await request(app)
      .post('/api/sell')
      .set('x-token', token)
      .send({
        location: 'earth',
        resource: {
          type: 'water',
          quality: 'low',
          amount: 1
        }
      });
    expect(sellRes.status).toBe(200);
    expect(sellRes.body).toMatchObject(userState);
  });

  it('should fail with missing token', async () => {
    const res = await request(app).get('/api/me');
    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Missing or invalid token');
  });

  it('should fail when buying more than balance allows', async () => {
    const res = await request(app)
      .post('/api/buy')
      .set('x-token', token)
      .send({
        location: 'earth',
        resource: {
          type: 'helium3',
          quality: 'high',
          amount: 1000000
        }
      });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/Not\senough\scredit/i);
  });
});
