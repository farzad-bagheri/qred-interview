import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});

export function loadProxyEnv(mode: string) {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  return schema.parse(loadEnv(mode, root, 'PORT'));
}
