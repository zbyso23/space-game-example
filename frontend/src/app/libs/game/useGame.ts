import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRoutes, MarketParams, TradeParams } from '@/config/routes';
import { useGameContext } from './GameContext';
import { fetcher } from '../api/fetcher';
import { Location, Resource, UserStore } from '@/app/types';

export const useLogin = () => {
  const { setToken } = useGameContext();

  return useMutation({
    mutationFn: async (name: string) => {
      const route = apiRoutes.login({ name });
      const res = await fetcher<{ token: string }>(route.url, {
        method: route.method,
        headers: route.headers,
        body: JSON.stringify(route.body),
      });
      setToken(res.token);
      return res;
    },
  });
};

export const useMe = () => {
  const { token } = useGameContext();
  return useQuery({
    queryKey: ['me', token],
    queryFn: async () => {
      const route = apiRoutes.me({ token: token! });
      return await fetcher<UserStore>(route.url, { method: route.method, headers: route.headers });
    },
    enabled: !!token,
  });
};

export const useTravel = () => {
  const { token } = useGameContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ location }: { location: Location }) => {
      const route = apiRoutes.travel({ token: token!, location });
      return await fetcher(route.url, {
        method: route.method,
        headers: route.headers,
      });
    },
    onSuccess: (_data) => {
      queryClient.invalidateQueries({ queryKey: ['me', token] });
    }
  })
}

export const useMarket = (location: string) => {
  const { token } = useGameContext();
  return useQuery({
    queryKey: ['market', token, location],
    queryFn: async () => {
      const route = apiRoutes.market({ token: token!, location });
      return await fetcher(route.url, { method: route.method, headers: route.headers });
    },
    enabled: !!token && !!location,
  });
};

export const useBuy = () => {
  const { token } = useGameContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ location, resource }: Omit<TradeParams<Resource>, 'token'>) => {
      const route = apiRoutes.buy({ token: token!, location, resource });
      return await fetcher(route.url, {
        method: route.method,
        headers: route.headers,
        body: JSON.stringify(route.body),
      });
    },
    onSuccess: (_data, { location }) => {
      queryClient.invalidateQueries({ queryKey: ['me', token] });
      queryClient.invalidateQueries({ queryKey: ['market', token, location] });
    },
  });
};

export const useSell = () => {
  const { token } = useGameContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ location, resource }: Omit<TradeParams<Resource>, 'token'>) => {
      const route = apiRoutes.sell({ token: token!, location, resource });
      return await fetcher(route.url, {
        method: route.method,
        headers: route.headers,
        body: JSON.stringify(route.body),
      });
    },
    onSuccess: (_data, { location }) => {
      queryClient.invalidateQueries({ queryKey: ['me', token] });
      queryClient.invalidateQueries({ queryKey: ['market', token, location] });
    },
  });
};
