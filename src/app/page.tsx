import { TodoList } from '@/components/todo-list';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-2">
            Todo
          </h1>
          <p className="text-muted-foreground">
            A minimalist todo list
          </p>
        </div>
        <TodoList />
      </main>
    </div>
  );
}
