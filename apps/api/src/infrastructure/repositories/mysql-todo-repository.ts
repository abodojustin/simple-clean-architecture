import { Pool } from "mysql2/promise"
import { TodoRepository } from "@/todo/application/repositories/todo-repository"
import { Todo } from "@/todo/domain/entities/todo"
import { TodoMapper } from "@/todo/application/mappings/todo-mapper"

export class MySQLTodoRepository implements TodoRepository {
  constructor(private db: Pool) {}

  async save(todo: Todo): Promise<void> {
    const data = TodoMapper.toPersistence(todo)

    await this.db.query(
      `INSERT INTO todos (id, title, status, created_at)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=?, status=?`,
      [
        data.id,
        data.title,
        data.status,
        data.created_at,
        data.title,
        data.status,
      ]
    )
  }

  async findById(id: string): Promise<Todo | null> {
    const [rows]: any = await this.db.query(
      "SELECT * FROM todos WHERE id = ?",
      [id]
    )

    if (!rows.length) return null
    return TodoMapper.toDomain(rows[0])
  }

  async findAll(): Promise<Todo[]> {
    const [rows]: any = await this.db.query("SELECT * FROM todos")
    return rows.map((r: any) => TodoMapper.toDomain(r))
  }
}