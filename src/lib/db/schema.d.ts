import { Generated } from 'kysely';

export interface DB {
  todos: {
    id: Generated<number>;
    title: string;
    completed: Generated<number>; // TiDB uses TINYINT(1) for boolean, returns 0 or 1
    created_at: Generated<Date>;
    updated_at: Generated<Date>;
  };
}