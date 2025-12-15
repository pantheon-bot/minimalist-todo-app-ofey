import { NextResponse } from 'next/server';
import db from '@/lib/db';

type RouteContext = {
  params: Promise<{ id: string }>;
};

// PATCH /api/todos/[id] - Update todo completion status
export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const todoId = parseInt(id, 10);

    if (isNaN(todoId)) {
      return NextResponse.json({ error: 'Invalid todo ID' }, { status: 400 });
    }

    const body = await request.json();
    const { completed } = body;

    if (typeof completed !== 'boolean') {
      return NextResponse.json(
        { error: 'Completed must be a boolean' },
        { status: 400 }
      );
    }

    // Update the todo
    const result = await db
      .updateTable('todos')
      .set({ completed: completed ? 1 : 0 })
      .where('id', '=', todoId)
      .executeTakeFirst();

    if (result.numUpdatedRows === 0n) {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }

    // Fetch the updated todo
    const updatedTodo = await db
      .selectFrom('todos')
      .selectAll()
      .where('id', '=', todoId)
      .executeTakeFirst();

    if (!updatedTodo) {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }

    return NextResponse.json({
      ...updatedTodo,
      completed: Boolean(updatedTodo.completed),
    });
  } catch (error) {
    console.error('Failed to update todo:', error);
    return NextResponse.json(
      { error: 'Failed to update todo' },
      { status: 500 }
    );
  }
}

// DELETE /api/todos/[id] - Delete a todo
export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const todoId = parseInt(id, 10);

    if (isNaN(todoId)) {
      return NextResponse.json({ error: 'Invalid todo ID' }, { status: 400 });
    }

    // Delete the todo
    const result = await db
      .deleteFrom('todos')
      .where('id', '=', todoId)
      .executeTakeFirst();

    if (result.numDeletedRows === 0n) {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete todo:', error);
    return NextResponse.json(
      { error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}
