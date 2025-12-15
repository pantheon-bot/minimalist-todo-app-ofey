This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Minimalist Todo List App

This template has been configured with a minimalist-style todo list application that demonstrates:
- Full-stack Next.js 16 with App Router and Server Components
- Type-safe database operations with Kysely and TiDB Cloud
- Clean, accessible UI with shadcn/ui components
- RESTful API routes for CRUD operations

### Features

- **Create todos** - Add new tasks with a simple input field
- **Toggle completion** - Mark tasks as complete or incomplete
- **Delete todos** - Remove tasks you no longer need
- **Persistent storage** - All todos are stored in TiDB Cloud Serverless
- **Minimalist design** - Clean, distraction-free interface with the new-york shadcn/ui style

### Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your database:**

   Create a `.env.local` file in the project root:
   ```bash
   DATABASE_URL=mysql://[user]:[password]@[host]/[database]
   ```

   Get your connection string from the [TiDB Cloud dashboard](https://tidbcloud.com/).

3. **Run database migrations:**
   ```bash
   npx tsx scripts/migrate.ts
   ```

   This creates the `todos` table in your TiDB database.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**

   Navigate to [http://localhost:3000](http://localhost:3000) to use the todo list.

## Application Structure

```
src/
├── app/
│   ├── page.tsx                    # Homepage with todo list
│   ├── layout.tsx                  # Root layout with fonts and metadata
│   └── api/
│       └── todos/
│           ├── route.ts            # GET (list) and POST (create) endpoints
│           └── [id]/route.ts       # PATCH (update) and DELETE endpoints
├── components/
│   ├── todo-list.tsx               # Client component for todo UI
│   └── ui/                         # shadcn/ui components (Button, Input, Checkbox)
└── lib/
    ├── db/
    │   ├── index.ts                # Database exports
    │   ├── db.ts                   # Kysely instance configuration
    │   └── schema.d.ts             # TypeScript database schema
    └── utils.ts                    # Utility functions (cn)

migrations/
└── 001_create_todos_table.sql      # SQL migration for todos table

scripts/
└── migrate.ts                      # Migration execution script
```

### API Routes

- `GET /api/todos` - List all todos (ordered by created_at desc)
- `POST /api/todos` - Create a new todo
  - Body: `{ "title": "Todo title" }`
- `PATCH /api/todos/[id]` - Toggle todo completion
  - Body: `{ "completed": true | false }`
- `DELETE /api/todos/[id]` - Delete a todo

### Database Schema

The `todos` table structure:
```sql
CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  completed TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Database Configuration

This template uses TiDB Cloud Serverless with the following stack:
- **mysql2** - MySQL client for Node.js with connection pooling
- **Kysely** - Type-safe SQL query builder with full TypeScript support
- **MysqlDialect** - Kysely's MySQL dialect for query generation

The database connection requires TLS 1.2+ for secure communication with TiDB Cloud. See `src/lib/db/db.ts` for the connection configuration.

**Note:** TiDB Cloud Serverless uses MySQL-compatible syntax but does not support `RETURNING` clauses. This template uses the pattern of `INSERT` + `SELECT` or `UPDATE` + `SELECT` for operations that need to return data.

## Learn More

To learn more about this template, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [TiDB Cloud Starter Documents](https://docs.pingcap.com/tidbcloud/) - learn about TiDB Cloud.
  - [Vector search in TiDB](https://pingcap.github.io/ai/guides/vector-search/#__tabbed_1_2)
- [Kysely](https://kysely.dev/) - the type-safe SQL query builder for TypeScript
- [mysql2](https://github.com/sidorares/node-mysql2) - MySQL client for Node.js
- [shadcn/ui](https://ui.shadcn.com/) - a popular UI library for React.
