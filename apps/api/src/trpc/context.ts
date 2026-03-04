import { MySQLTodoRepository } from "../infrastructure/repositories/mysql-todo-repository"
import { pool } from "../infrastructure/database"

// Le contexte injecté pour tRPC
export interface ContextProps {
  todoRepository: MySQLTodoRepository
}

export async function createContext() {
  const todoRepository = new MySQLTodoRepository(pool);

  return {
    todoRepository,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;