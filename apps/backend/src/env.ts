import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DB_HOST: z.string().min(1).default('127.0.0.1'),
  DB_PORT: z.coerce.number().int().min(1).max(65535).default(5433),
  DB_NAME: z.string().min(1),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
});

export const env = schema.parse(process.env) as {
    /**
   * The port on which the backend API will listen. Must be an integer between 1 and 65535. Defaults to 3000.
   */
  PORT: number;
  /**
   * The hostname or IP address of the PostgreSQL database server. Defaults to '127.0.0.1'.
   */
  DB_HOST: string;
  /**
   * The port on which the PostgreSQL database server is listening. Must be an integer between 1 and 65535. Defaults to 5433.
   */
  DB_PORT: number;
  /**
   * The name of the PostgreSQL database to connect to. Must be a non-empty string.
   */
  DB_NAME: string;
  /**
   * The username for authenticating with the PostgreSQL database. Must be a non-empty string.
   */
  DB_USER: string;
  /**
   * The password for authenticating with the PostgreSQL database. Must be a non-empty string.
   */
  DB_PASSWORD: string;
};
