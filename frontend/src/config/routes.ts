import { Resource } from "@/app/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;
const API_PREFIX = `/api`;

export type LoginParams = { name: string };
export type AuthParams = { token: string };
export type MarketParams = { token: string; location: string };
export type TradeParams<T> = {
  token: string;
  location: string;
  resource: T;
};

export const apiRoutes = {
  hello: () => `${API_URL}/hello`,

  // POST /login  (body: { name })
  login: ({ name }: LoginParams) => ({
    url: `${API_URL}${API_PREFIX}/login`,
    method: 'POST' as const,
    headers: { 'Content-Type': 'application/json' },
    body: { name },
  }),

  // GET /me  (header: Authorization: <token>)
  me: ({ token }: AuthParams) => ({
    url: `${API_URL}${API_PREFIX}/me`,
    method: 'GET' as const,
    headers: { 'x-token': token },
  }),

  // GET /market/:location  (header: Authorization, path param: location)
  market: ({ token, location }: MarketParams) => ({
    url: `${API_URL}${API_PREFIX}/market/${encodeURIComponent(location)}`,
    method: 'GET' as const,
    headers: { 'x-token': token },
  }),

  // POST /buy  (header: Authorization, body: { location, resource })
  buy: ({ token, location, resource }: TradeParams<Resource>) => ({
    url: `${API_URL}${API_PREFIX}/buy`,
    method: 'POST' as const,
    headers: { 'x-token': token, 'Content-Type': 'application/json' },
    body: { location, resource },
  }),

  // POST /sell  (header: Authorization, body: { location, resource })
  sell: ({ token, location, resource }: TradeParams<Resource>) => ({
    url: `${API_URL}${API_PREFIX}/sell`,
    method: 'POST' as const,
    headers: { 'x-token': token, 'Content-Type': 'application/json' },
    body: { location, resource },
  }),
};
