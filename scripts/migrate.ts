import { config } from 'dotenv';
import { readFileSync } from 'fs';
import { join } from 'path';
import { createPool } from 'mysql2/promise';

// Load .env.local
config({ path: '.env.local' });

async function runMigrations() {
  let pool;

  try {
    console.log('Running migrations...');

    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set');
    }

    // Create a connection pool
    pool = createPool({
      uri: process.env.DATABASE_URL,
      ssl: {
        minVersion: 'TLSv1.2',
      }
    });

    const migrationPath = join(process.cwd(), 'migrations', '001_create_todos_table.sql');
    const sql = readFileSync(migrationPath, 'utf-8');

    // Execute the migration SQL
    await pool.query(sql);

    console.log('✓ Migration completed successfully');
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    if (pool) await pool.end();
    process.exit(1);
  }
}

runMigrations();
