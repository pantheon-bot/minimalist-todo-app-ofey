import { config } from 'dotenv';
import db from '../src/lib/db';

// Load .env.local
config({ path: '.env.local' });

async function testDatabase() {
  try {
    console.log('Testing database connection...');

    // Test selecting from todos table
    const todos = await db
      .selectFrom('todos')
      .selectAll()
      .execute();

    console.log(`✓ Database connected successfully`);
    console.log(`✓ Found ${todos.length} todos`);

    // Test inserting a todo
    console.log('\nTesting insert...');
    const newTodo = await db
      .insertInto('todos')
      .values({ title: 'Test todo from script' })
      .returningAll()
      .executeTakeFirst();

    console.log('✓ Insert successful:', newTodo);

    // Clean up - delete the test todo
    if (newTodo) {
      await db
        .deleteFrom('todos')
        .where('id', '=', newTodo.id)
        .execute();
      console.log('✓ Test todo cleaned up');
    }

    process.exit(0);
  } catch (error) {
    console.error('✗ Database test failed:', error);
    process.exit(1);
  }
}

testDatabase();
