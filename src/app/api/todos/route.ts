import { NextResponse } from 'next/server';
import db from '@/lib/db';

// GET /api/todos - List all todos
export async function GET() {
  try {
    const todos = await db
      .selectFrom('todos')
      .selectAll()
      .orderBy('created_at', 'desc')
      .execute();

    // Convert completed field from number to boolean
    const todosWithBooleans = todos.map((todo) => ({
      ...todo,
      completed: Boolean(todo.completed),
    }));

    return NextResponse.json(todosWithBooleans);
  } catch (error) {
    console.error('Failed to fetch todos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

// POST /api/todos - Create a new todo
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title } = body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return NextResponse.json(
        { error: 'Title is required and must be a non-empty string' },
        { status: 400 }
      );
    }

    // Insert the todo and get the insert ID
    const result = await db
      .insertInto('todos')
      .values({ title: title.trim() })
      .executeTakeFirst();

    if (!result.insertId) {
      throw new Error('Failed to create todo');
    }

    // Fetch the newly created todo
    const newTodo = await db
      .selectFrom('todos')
      .selectAll()
      .where('id', '=', Number(result.insertId))
      .executeTakeFirst();

    if (!newTodo) {
      throw new Error('Failed to fetch created todo');
    }

    return NextResponse.json({
      ...newTodo,
      completed: Boolean(newTodo.completed),
    });
  } catch (error) {
    console.error('Failed to create todo:', error);
    return NextResponse.json(
      { error: 'Failed to create todo' },
      { status: 500 }
    );
  }
}
