import { createApp } from './app.ts';
import { checkDatabaseReadiness, pool } from './db.ts';
import { env } from './env.ts';
import { createRepository } from './repository/companies.repository.ts';

createApp(createRepository(pool), checkDatabaseReadiness).listen(env.PORT, '127.0.0.1', () => {
  console.log(`API listening on http://localhost:${env.PORT}`);
});
