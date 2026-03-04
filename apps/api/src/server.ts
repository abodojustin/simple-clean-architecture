import type * as trpcNext from "@trpc/server/adapters/next"
import { MySQLTodoRepository } from "../src/infrastructure/repositories/mysql-todo-repository"
import { pool } from "../src/infrastructure/database"

interface CreateContextOptions {
  // session: Session | null
}

export async function createContextInner(_opts: CreateContextOptions) {
  const todoRepository = new MySQLTodoRepository(pool)

  return {
    todoRepository,
  }
}

export type Context = Awaited<ReturnType<typeof createContextInner>>

export async function createContext(
  _opts: trpcNext.CreateNextContextOptions,
): Promise<Context> {
  return createContextInner({})
}