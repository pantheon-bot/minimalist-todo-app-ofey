import { createPool } from 'mysql2';
import { Kysely, MysqlDialect } from 'kysely';
import type { DB } from './schema';

// Parse DATABASE_URL or use individual connection parameters
const connectionConfig = process.env.DATABASE_URL
  ? { uri: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 4000),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };

const db = new Kysely<DB>({
  dialect: new MysqlDialect({
    pool: createPool({
      ...connectionConfig,
      ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true,
      },
    }),
  }),
});

export default db;