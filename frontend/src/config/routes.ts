const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export const apiRoutes = {
  hello: () => `${API_URL}/hello`,
};
