import { QueryClient } from '@tanstack/react-query';

export const createQueryClient = (retry: number | false = 1) =>
  new QueryClient({ defaultOptions: { queries: { retry, refetchOnWindowFocus: false } } });
