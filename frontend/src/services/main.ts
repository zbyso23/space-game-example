import { apiRoutes } from "@/config/routes";

export async function getHello() {
  const res = await fetch(apiRoutes.hello(), { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch user');
  return res.json();
}